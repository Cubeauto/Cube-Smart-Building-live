"""Blog: AI-drafted articles that an admin approves before they go live."""
import hmac
import json
import logging
import os
import re
import uuid
from datetime import datetime, timedelta, timezone
from html import escape
from urllib.parse import quote
from typing import Callable, List, Literal, Optional
from xml.sax.saxutils import escape as xml_escape

from emergentintegrations.llm.chat import LlmChat, StreamDone, TextDelta, UserMessage
from fastapi import APIRouter, BackgroundTasks, Depends, Header, HTTPException, Request, Response
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, ConfigDict, Field
from pymongo.errors import DuplicateKeyError

try:
    from backend.cron_auth import accept_cron
except ImportError:
    from cron_auth import accept_cron

logger = logging.getLogger(__name__)

IMG = "https://static.prod-images.emergentagent.com/jobs/4eefcdf8-fb91-4836-96b8-87a2ff766e69/images/"
# Illustrative covers already used on the site; an admin can swap any of them in the editor.
COVERS = [IMG + n + ".jpeg" for n in (
    "8a20b5363033eed7a9ff9adb50c85262731c152a319238682f565b912aa248a2",
    "cb3c0b72d73bcbf1d34870d646aad3988bac9aa212aac6ec591775ad0ec27597",
    "a424eb9698cccaca48e6626e901559c0388cf989b6293c5dffd36c6a501c6d82",
    "4e3d047faaa1cdcd2d300f909fca36e343b19299ea7c90a3fffbaf64d8227d8b",
    "8a68d8c5feb987d441520a8a435304308985a68591840107194edd60732b74ac",
    "b2564e33adbfc0e8fe5ae25a977d2c79a1acc09628a31e4f37c07e3d5e2d59ac",
)]

SYSTEM_PROMPT = """You write blog articles for Cube Smart Building Group, an Australian company that supplies single and double storey modular homes with smart systems built in: ABB-free@home automation, Ajax wireless alarms and NYX 24-hour colour CCTV, UniFi WiFi 6 networking, solar with Sigenergy battery storage, and EV charging. It also upgrades existing homes. It services customers Australia-wide.

Write for Australian homeowners, builders and developers, in Australian English, in plain and friendly language.

Search and AI-answer rules:
- Open with a two or three sentence direct answer to the question the title asks.
- Use clear H2 headings (## ) phrased the way people search, short paragraphs and bullet lists.
- Use the main search phrase naturally in the title, the first paragraph and one heading, and say "Australia" or "Australia-wide" where it reads naturally.
- Make it relevant across Australia. Where it genuinely helps, mention how things differ between states, climates or city and regional areas. Never stuff place names.
- End the body with a short "Next step" paragraph inviting the reader to talk to Cube Smart Building.

Construction method: about 95% of each Cube modular home is built in the factory and about 5% is finished on site. You may state this, in your own words, when modular construction is relevant.

Honesty rules (strict):
- General education only. Do NOT state prices, costs, savings figures, rebate amounts, timeframes, warranties, licence numbers, certifications, statistics or legal requirements as facts. Say that these vary and the reader should check current rules for their state or get a quote.
- Do NOT invent Cube projects, customers, reviews, awards, staff, partnerships or guarantees. Do not claim Cube is an official ABB partner.
- Do not mention civil works, hoists or electrical contracting services.

Return ONLY a JSON object, no code fences, with these keys:
"title" (max 70 characters), "excerpt" (one or two sentences, max 200 characters), "meta_title" (max 60 characters), "meta_description" (140 to 160 characters), "keywords" (5 to 8 short search phrases), "body" (markdown, 700 to 1000 words, no H1, no images), "faq" (3 or 4 objects with "q" and "a"; each answer two or three sentences following the honesty rules)."""

TOPIC_IDEAS = [
    "what a modular home is and how it differs from a traditional build",
    "single storey versus double storey modular homes",
    "what ABB-free@home is and what it can control in a home",
    "planning smart lighting, blinds and climate control in a new home",
    "home security, CCTV and video intercom basics for a new build",
    "why home networking and Wi-Fi should be planned before the walls close",
    "solar and battery basics for Australian homes",
    "getting a home ready for EV charging",
    "adding smart home systems to an existing house",
    "dual-living and multi-generational modular home layouts",
    "questions to ask before choosing a modular home builder",
    "smart home scenes for everyday family life",
    "energy monitoring and reducing wasted power at home",
    "modular homes for regional and remote blocks in Australia",
    "granny flats and secondary dwellings as modular builds",
    "voice assistants and app control in a smart home",
    "how a wireless alarm system such as Ajax works in a home",
    "what 24-hour colour CCTV is and where to place cameras",
    "what WiFi 6 and mesh Wi-Fi mean for a busy household",
    "what an LFP home battery is and how backup power works",
    "factory-built versus site-built homes: how the two methods differ",
    "planning a smart modular home in a hot, cold or coastal Australian climate",
]


class Faq(BaseModel):
    q: str = Field(max_length=200)
    a: str = Field(max_length=800)


class PostIn(BaseModel):
    title: str = Field(min_length=4, max_length=120)
    excerpt: str = Field(default="", max_length=300)
    body: str = Field(default="", max_length=30000)
    meta_title: str = Field(default="", max_length=80)
    meta_description: str = Field(default="", max_length=200)
    keywords: List[str] = Field(default_factory=list, max_length=12)
    faq: List[Faq] = Field(default_factory=list, max_length=8)
    cover: str = Field(default="", max_length=400)


class Post(PostIn):
    model_config = ConfigDict(extra="ignore")
    id: str
    status: Literal["draft", "published"] = "draft"
    source: Literal["ai", "manual"] = "manual"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    published_at: str = ""


class PostCard(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    excerpt: str = ""
    cover: str = ""
    published_at: str = ""


class GenerateIn(BaseModel):
    topic: str = Field(default="", max_length=200)


class ViewIn(BaseModel):
    visitor: str = Field(min_length=8, max_length=64, pattern=r"^[A-Za-z0-9-]+$")


class SettingsIn(BaseModel):
    auto_enabled: Optional[bool] = None
    auto_publish: Optional[bool] = None


GUIDE_IDS = ("new-south-wales", "victoria", "queensland", "western-australia", "south-australia", "tasmania",
             "australian-capital-territory", "northern-territory",
             "sydney", "melbourne", "brisbane", "perth", "adelaide", "gold-coast", "hobart", "darwin")
STALE_MINUTES = 5
LIVE = {"archived": {"$ne": True}}
PUBLIC = {**LIVE, "status": "published"}


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _slug(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:70] or str(uuid.uuid4())


def _parse(text: str) -> dict:
    match = re.search(r"\{.*\}", text, re.S)
    if not match:
        raise ValueError("The AI reply was not in the expected format")
    return json.loads(match.group(0))


async def _ask_model(prompt: str) -> str:
    chat = LlmChat(api_key=os.environ["EMERGENT_LLM_KEY"], session_id=f"blog-{uuid.uuid4()}",
                   system_message=SYSTEM_PROMPT).with_model("anthropic", "claude-sonnet-5-5")
    parts = []
    async for ev in chat.stream_message(UserMessage(text=prompt)):
        if isinstance(ev, TextDelta):
            parts.append(ev.content)
        elif isinstance(ev, StreamDone):
            break
    return "".join(parts)


def build_router(db, require_admin: Callable, notify: Callable) -> APIRouter:
    router = APIRouter(prefix="/api")

    async def settings() -> dict:
        doc = await db.blog_settings.find_one({"id": "blog"}, {"_id": 0}) or {}
        stale = (datetime.now(timezone.utc) - timedelta(minutes=STALE_MINUTES)).isoformat()
        return {"auto_enabled": doc.get("auto_enabled", True), "auto_publish": doc.get("auto_publish", False), "generating": bool(doc.get("generating")) and doc.get("started_at", "") >= stale,
                "last_error": doc.get("last_error", ""), "last_run_at": doc.get("last_run_at", "")}

    async def set_settings(**fields) -> None:
        await db.blog_settings.update_one({"id": "blog"}, {"$set": fields}, upsert=True)

    async def unique_id(title: str) -> str:
        base, slug, n = _slug(title), _slug(title), 2
        while await db.posts.find_one({"id": slug}, {"_id": 0, "id": 1}):
            slug, n = f"{base}-{n}", n + 1
        return slug

    async def readers_line() -> str:
        """One line for the Monday email: how many visitors opened the latest published article in the last 7 days."""
        last = await db.posts.find_one(PUBLIC, {"_id": 0, "id": 1, "title": 1}, sort=[("published_at", -1)])
        if not last:
            return ""
        since = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()
        n = await db.blog_views.count_documents({"post_id": last["id"], "at": {"$gte": since}})
        return f"<p>Your latest published article, <strong>{escape(last['title'])}</strong>, was opened by {n} visitor{'' if n == 1 else 's'} in the last 7 days.</p>"

    async def write_draft(topic: str, weekly: bool = False) -> None:
        """Runs in the background: asks the model for one article and saves it as a draft."""
        try:
            titles = [p["title"] async for p in db.posts.find(LIVE, {"_id": 0, "title": 1}).sort("created_at", -1).limit(60)]
            brief = (f"Write an article about: {topic}." if topic else
                     "Pick ONE topic from this list that is not already covered, or a closely related one:\n- " + "\n- ".join(TOPIC_IDEAS))
            done = ("\n\nArticles already written (do not repeat these):\n- " + "\n- ".join(titles)) if titles else ""
            data = _parse(await _ask_model(brief + done))
            count = await db.posts.count_documents({})
            post = Post(id=await unique_id(data["title"]), source="ai", cover=COVERS[count % len(COVERS)],
                        title=data["title"][:120], excerpt=data.get("excerpt", "")[:300], body=data.get("body", ""),
                        meta_title=data.get("meta_title", "")[:80], meta_description=data.get("meta_description", "")[:200],
                        keywords=[str(k)[:60] for k in data.get("keywords", [])][:12],
                        faq=[Faq(q=str(f["q"])[:200], a=str(f["a"])[:800]) for f in data.get("faq", [])][:8])
            # Only the weekly article can go live on its own, only when the admin switched that on, and never if it came back thin.
            report = await readers_line() if weekly else ""
            live = weekly and (await settings())["auto_publish"] and len(post.body) >= 1500
            if live:
                post.status, post.published_at = "published", _now()
            await db.posts.insert_one(post.model_dump())
            await set_settings(generating=False, last_error="", last_run_at=_now())
            if live:
                await notify("New blog article published", f"<p>This week's article was published automatically:</p><p><strong>{escape(post.title)}</strong></p>"
                             "<p>You can read, edit or hide it from the Blog tab on your website's admin page.</p>" + report)
                return
            await notify("New blog draft ready to review", f"<p>A new blog draft is waiting for your approval:</p><p><strong>{escape(post.title)}</strong></p>"
                         "<p>Open the Blog tab on your website's admin page to read, edit and publish it. It is not visible to visitors until you publish.</p>" + report)
        except Exception as exc:
            logger.error("Blog draft failed: %s", exc)
            message = "Your AI balance has run out. Top up the Universal Key in your Emergent profile." if "budget" in str(exc).lower() else "The article could not be written. Please try again."
            await set_settings(generating=False, last_error=message, last_run_at=_now())

    async def start_draft(background: BackgroundTasks, topic: str = "", weekly: bool = False) -> bool:
        # One article at a time. The claim is a single atomic upsert, so two requests cannot both start.
        # A claim older than STALE_MINUTES is treated as abandoned (restart or stalled call) and can be retaken.
        stale = (datetime.now(timezone.utc) - timedelta(minutes=STALE_MINUTES)).isoformat()
        free = {"$or": [{"generating": {"$ne": True}}, {"started_at": {"$lt": stale}}, {"started_at": {"$exists": False}}]}
        try:
            await db.blog_settings.update_one({"id": "blog", **free}, {"$set": {"generating": True, "last_error": "", "started_at": _now()}}, upsert=True)
        except DuplicateKeyError:
            return False
        background.add_task(write_draft, topic, weekly)
        return True

    @router.get("/blog", response_model=List[PostCard])
    async def list_posts():
        return await db.posts.find(PUBLIC, {"_id": 0}).sort("published_at", -1).to_list(200)

    @router.get("/blog/{post_id}", response_model=Post)
    async def get_post(post_id: str):
        doc = await db.posts.find_one({**PUBLIC, "id": post_id}, {"_id": 0})
        if not doc:
            raise HTTPException(404, "Article not found")
        return doc

    @router.post("/blog/{post_id}/view", status_code=204)
    async def count_view(post_id: str, data: ViewIn):
        # One row per browser per article, so reloading the page does not inflate the count.
        if await db.posts.find_one({**PUBLIC, "id": post_id}, {"_id": 0, "id": 1}):
            await db.blog_views.update_one({"post_id": post_id, "visitor": data.visitor}, {"$setOnInsert": {"at": _now()}}, upsert=True)

    @router.get("/share/blog/{post_id}", response_class=HTMLResponse)
    async def share_page(post_id: str, request: Request):
        """Link-preview page for WhatsApp/Facebook: crawlers read the tags, people are sent on to the article."""
        doc = await db.posts.find_one({**PUBLIC, "id": post_id}, {"_id": 0})
        proto = request.headers.get("x-forwarded-proto", request.url.scheme).split(",")[0].strip()
        base = f"{proto}://{request.headers.get('x-forwarded-host') or request.headers.get('host', '')}"
        if not doc:
            return HTMLResponse(f'<meta http-equiv="refresh" content="0;url={base}/blog">', status_code=404)
        page = escape(f"{base}/blog/{quote(post_id)}")
        cover = doc.get("cover", "")
        image = escape(f"{base}{cover}" if cover.startswith("/") else cover)
        title = escape(f"{doc['title']} | Cube Smart Building")
        desc = escape((doc.get("meta_description") or doc.get("excerpt") or "An article from Cube Smart Building.")[:200])
        return HTMLResponse(
            '<!doctype html><html lang="en-AU"><head><meta charset="utf-8">'
            f'<title>{title}</title><meta name="description" content="{desc}">'
            '<meta property="og:type" content="article"><meta property="og:site_name" content="Cube Smart Building">'
            f'<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">'
            f'<meta property="og:image" content="{image}"><meta property="og:url" content="{page}">'
            f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{image}">'
            f'<link rel="canonical" href="{page}"><meta http-equiv="refresh" content="0;url={page}">'
            f'</head><body><a href="{page}">Read {escape(doc["title"])}</a></body></html>')

    @router.get("/sitemap.xml")
    async def sitemap(request: Request):
        proto = request.headers.get("x-forwarded-proto", request.url.scheme).split(",")[0].strip()
        base = f"{proto}://{request.headers.get('x-forwarded-host') or request.headers.get('host', '')}"
        urls = [("/", ""), ("/portfolio", ""), ("/blog", ""), ("/guides", ""), ("/modular-homes", ""), ("/privacy", ""), ("/terms", "")]
        urls += [(f"/guides/{g}", "") for g in GUIDE_IDS]
        urls += [(f"/services/{s}", "") for s in ("automation", "security", "networking", "energy")]
        urls += [(f"/homes/{h}", "") for h in ("monolith-60", "monolith-120", "apex-220", "apex-280")]
        urls += [(f"/portfolio/{p['id']}", "") async for p in db.projects.find({**LIVE, "published": True}, {"_id": 0, "id": 1})]
        urls += [(f"/blog/{p['id']}", p.get("published_at", "")[:10]) async for p in db.posts.find(PUBLIC, {"_id": 0, "id": 1, "published_at": 1})]
        body = "".join(f"<url><loc>{xml_escape(base + path)}</loc>{f'<lastmod>{mod}</lastmod>' if mod else ''}</url>" for path, mod in urls)
        return Response(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{body}</urlset>',
                        media_type="application/xml")

    @router.get("/admin/blog")
    async def admin_list(_: dict = Depends(require_admin)):
        posts = await db.posts.find(LIVE, {"_id": 0}).sort("created_at", -1).to_list(500)
        views = {v["_id"]: v["n"] async for v in db.blog_views.aggregate([{"$group": {"_id": "$post_id", "n": {"$sum": 1}}}])}
        return {"posts": [{**Post(**p).model_dump(), "views": views.get(p["id"], 0)} for p in posts], "settings": await settings()}

    @router.post("/admin/blog", response_model=Post, status_code=201)
    async def admin_create(data: PostIn, _: dict = Depends(require_admin)):
        post = Post(id=await unique_id(data.title), **data.model_dump())
        await db.posts.insert_one(post.model_dump())
        return post

    @router.put("/admin/blog/settings")
    async def admin_settings(data: SettingsIn, _: dict = Depends(require_admin)):
        changes = data.model_dump(exclude_none=True)
        if changes:
            await set_settings(**changes)
        return await settings()

    @router.post("/admin/blog/generate", status_code=202)
    async def admin_generate(data: GenerateIn, background: BackgroundTasks, _: dict = Depends(require_admin)):
        if not await start_draft(background, data.topic.strip()):
            raise HTTPException(409, "An article is already being written. Please wait a minute.")
        return {"status": "writing"}

    @router.put("/admin/blog/{post_id}", response_model=Post)
    async def admin_update(post_id: str, data: PostIn, _: dict = Depends(require_admin)):
        doc = await db.posts.find_one_and_update({**LIVE, "id": post_id}, {"$set": data.model_dump()}, projection={"_id": 0}, return_document=True)
        if not doc:
            raise HTTPException(404, "Article not found")
        return doc

    @router.post("/admin/blog/{post_id}/{action}", response_model=Post)
    async def admin_publish(post_id: str, action: Literal["publish", "unpublish"], _: dict = Depends(require_admin)):
        current = await db.posts.find_one({**LIVE, "id": post_id}, {"_id": 0})
        if not current:
            raise HTTPException(404, "Article not found")
        fields = {"status": "draft"} if action == "unpublish" else {"status": "published", "published_at": current.get("published_at") or _now()}
        return await db.posts.find_one_and_update({"id": post_id}, {"$set": fields}, projection={"_id": 0}, return_document=True)

    @router.delete("/admin/blog/{post_id}", status_code=204)
    async def admin_remove(post_id: str, _: dict = Depends(require_admin)):
        res = await db.posts.update_one({**LIVE, "id": post_id}, {"$set": {"archived": True, "status": "draft"}})
        if not res.matched_count:
            raise HTTPException(404, "Article not found")

    @router.post("/cron/blog-draft", status_code=202)
    async def cron_blog_draft(request: Request, background: BackgroundTasks, authorization: Optional[str] = Header(default=None),
                              x_webhook_id: Optional[str] = Header(default=None)):
        # Cron endpoints must ack 2xx immediately; enqueue/background the actual work.
        if not await accept_cron(db, request, authorization, x_webhook_id):
            return {"status": "duplicate"}
        if not (await settings())["auto_enabled"]:
            return {"status": "paused"}
        return {"status": "writing" if await start_draft(background, weekly=True) else "busy"}

    return router
