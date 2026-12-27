import asyncio
import os
import logging
import time
import uuid
from collections import defaultdict, deque
from contextlib import suppress
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from typing import List, Literal, Optional

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request, BackgroundTasks
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.concurrency import run_in_threadpool
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

try:
    from backend.clerk_auth import clerk_router, require_user
    from backend.emailer import EMAIL_FROM_NAME, send_email
    from backend.portfolio import build_router as build_portfolio_router, seed_projects
    from backend.blog import build_router as build_blog_router
    from backend.chat import build_router as build_chat_router
except ModuleNotFoundError:
    from clerk_auth import clerk_router, require_user
    from emailer import EMAIL_FROM_NAME, send_email
    from portfolio import build_router as build_portfolio_router, seed_projects
    from blog import build_router as build_blog_router
    from chat import build_router as build_chat_router

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "enquiries": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("created_at", DESCENDING)], name="created_desc"),
        IndexModel([("kind", ASCENDING), ("status", ASCENDING)], name="kind_status"),
    ],
    "admins": [IndexModel([("user_id", ASCENDING)], name="user_id", unique=True)],
    "projects": [IndexModel([("id", ASCENDING)], name="id", unique=True)],
    "posts": [IndexModel([("id", ASCENDING)], name="id", unique=True)],
    "cron_runs": [IndexModel([("run_id", ASCENDING)], name="run_id", unique=True)],
    "chat_messages": [IndexModel([("session_id", ASCENDING), ("at", ASCENDING)], name="session_at")],
    "blog_settings": [IndexModel([("id", ASCENDING)], name="id", unique=True)],
    "files": [IndexModel([("storage_path", ASCENDING)], name="storage_path")],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

STATUSES = ["new", "contacted", "quoted", "won", "closed"]
Kind = Literal["quote", "build", "booking", "chat"]


class EnquiryIn(BaseModel):
    kind: Kind
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=30)
    location: str = Field(default="", max_length=120)
    message: str = Field(default="", max_length=3000)
    home_model: str = Field(default="", max_length=80)
    storeys: str = Field(default="", max_length=20)
    facade: str = Field(default="", max_length=40)
    automation: str = Field(default="", max_length=80)
    addons: List[str] = Field(default_factory=list, max_length=12)
    preferred_date: str = Field(default="", max_length=20)
    preferred_time: str = Field(default="", max_length=20)
    contact_method: str = Field(default="", max_length=30)
    project_type: str = Field(default="", max_length=60)
    source_project: str = Field(default="", max_length=100)


class Enquiry(EnquiryIn):
    model_config = ConfigDict(extra="ignore")
    email: str = ""  # chat call-back requests may have a phone number only
    chat_session: str = ""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class StatusIn(BaseModel):
    status: Literal["new", "contacted", "quoted", "won", "closed"]


_hits: dict[str, deque] = defaultdict(deque)


def rate_limit(request: Request) -> None:
    ip = (request.headers.get("x-forwarded-for", "").split(",")[0].strip()
          or (request.client.host if request.client else "unknown"))
    now, q = time.time(), _hits[ip]
    while q and now - q[0] > 600:
        q.popleft()
    if len(q) >= 6:
        raise HTTPException(429, "Too many requests, please try again in a few minutes")
    q.append(now)


def _admin_emails() -> set[str]:
    return {e.strip().lower() for e in os.environ.get("ADMIN_EMAIL", "").split(",") if e.strip()}


def _notify_emails() -> list[str]:
    """Where enquiry alerts and blog draft notices are sent. Separate from ADMIN_EMAIL, which controls who may sign in."""
    return sorted({e.strip().lower() for e in os.environ["NOTIFY_EMAIL"].split(",") if e.strip()})


def _is_admin_email(user_id: str) -> bool:
    r = requests.get(f"https://api.clerk.com/v1/users/{user_id}", timeout=10,
                     headers={"Authorization": f"Bearer {os.environ['CLERK_SECRET_KEY']}", "User-Agent": "emergent-app"})
    r.raise_for_status()
    admins = _admin_emails()
    return any(e["email_address"].lower() in admins and (e.get("verification") or {}).get("status") == "verified"
               for e in r.json().get("email_addresses", []))


ADMIN_RECHECK_SECONDS = 600


async def is_admin(user: dict) -> bool:
    # The allow-list result is remembered for a few minutes only, so removing someone from the list takes effect.
    uid = user["user_id"]
    cached = await db.admins.find_one({"user_id": uid}, {"_id": 0})
    if cached and time.time() - cached.get("checked_at", 0) < ADMIN_RECHECK_SECONDS:
        return True
    if await run_in_threadpool(_is_admin_email, uid):
        await db.admins.update_one({"user_id": uid}, {"$set": {"user_id": uid, "checked_at": time.time()}}, upsert=True)
        return True
    if cached:
        await db.admins.update_one({"user_id": uid}, {"$set": {"checked_at": 0, "revoked": True}})
    return False


async def require_admin(user: dict = Depends(require_user)) -> dict:
    if not await is_admin(user):
        raise HTTPException(403, "This account does not have admin access")
    return user


KIND_LABEL = {"quote": "Quote request", "build": "Home package build", "booking": "Consultation booking", "chat": "Chat call-back request"}


def _alert_html(e: Enquiry) -> str:
    rows = [("Type", KIND_LABEL[e.kind]), ("Enquired about", e.source_project), ("Name", e.name), ("Email", e.email), ("Phone", e.phone),
            ("Location", e.location), ("Home model", e.home_model), ("Facade", e.facade), ("Storeys", e.storeys),
            ("Automation", e.automation), ("Add-ons", ", ".join(e.addons)),
            ("Preferred date", e.preferred_date), ("Preferred time", e.preferred_time),
            ("Contact method", e.contact_method), ("Project type", e.project_type), ("Message", e.message)]
    body = "".join(
        f'<tr><td style="padding:6px 12px;color:#64748b;font-size:13px;width:140px">{escape(k)}</td>'
        f'<td style="padding:6px 12px;color:#0f172a;font-size:14px">{escape(v)}</td></tr>'
        for k, v in rows if v)
    return (f'<table role="presentation" width="100%" style="background:#f8f9fa"><tr><td style="padding:24px;font-family:Arial,sans-serif">'
            f'<h2 style="margin:0 0 12px;color:#0b0d11">New {escape(KIND_LABEL[e.kind].lower())}</h2>'
            f'<table role="presentation" style="background:#ffffff;border:1px solid #e2e8f0">{body}</table>'
            f'<p style="font-size:12px;color:#64748b;margin-top:16px">Open the admin page on your website to update its status.</p>'
            f'<p style="font-size:12px;color:#888">Sent by {escape(EMAIL_FROM_NAME)}.</p></td></tr></table>')


async def send_alert(e: Enquiry) -> None:
    to = _notify_emails()
    if not to:
        return
    try:
        await send_email(to=to, subject=f"{KIND_LABEL[e.kind]} from {e.name}", html=_alert_html(e),
                         idempotency_key=f"enquiry-{e.id}")
    except Exception as exc:
        logger.warning("Enquiry alert email failed for %s: %s", e.id, exc)


CUSTOMER_INTRO = {
    "chat": "Thanks for chatting with us and leaving your details. Our team will contact you during office hours.",
    "build": "Thanks for building your Cube package. Here's a summary of the home and smart systems you chose. Our team will prepare a written quote and contact you within one business day.",
    "quote": "Thanks for your enquiry. Here's a copy of what you sent us. Our team will contact you within one business day.",
    "booking": "Thanks for booking a consultation. Here are the details you requested. We'll contact you to confirm the time.",
}


def _customer_html(e: Enquiry) -> str:
    rows = [("Enquired about", e.source_project), ("Home", e.home_model), ("Facade", e.facade), ("Storeys", {"single": "Single storey", "double": "Double storey"}.get(e.storeys, "")),
            ("ABB free@home", e.automation), ("Smart add-ons", ", ".join(e.addons)),
            ("Preferred date", e.preferred_date), ("Preferred time", e.preferred_time),
            ("Project", e.project_type), ("How we'll reach you", e.contact_method), ("Build location", e.location), ("Your message", e.message),
            ("Your phone", e.phone)]
    body = "".join(
        f'<tr><td style="padding:10px 16px;color:#5f6368;font-size:13px;width:150px;border-bottom:1px solid #ededed">{escape(k)}</td>'
        f'<td style="padding:10px 16px;color:#111111;font-size:14px;border-bottom:1px solid #ededed">{escape(v)}</td></tr>'
        for k, v in rows if v)
    return (
        '<table role="presentation" width="100%" style="background:#fafaf8"><tr><td align="center" style="padding:32px 16px">'
        '<table role="presentation" width="600" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #ededed;font-family:Arial,sans-serif">'
        '<tr><td style="padding:28px 32px;background:#1a1a1a;border-bottom:4px solid #f26a1b">'
        '<span style="font-size:24px;font-weight:800;letter-spacing:3px;color:#f26a1b">CUBE</span>'
        '<span style="display:block;font-size:11px;letter-spacing:3px;color:#ffffff">SMART BUILDING</span>'
        '<span style="display:block;margin-top:10px;font-size:13px;color:#ffffff">Engineered to think. <span style="color:#f26a1b">Built to last.</span></span></td></tr>'
        f'<tr><td style="padding:28px 32px 8px"><h1 style="margin:0 0 12px;font-size:22px;color:#111111">Hi {escape(e.name)},</h1>'
        f'<p style="margin:0;font-size:15px;line-height:1.6;color:#5f6368">{escape(CUSTOMER_INTRO[e.kind])}</p></td></tr>'
        f'<tr><td style="padding:16px 32px"><p style="margin:0 0 8px;font-size:11px;letter-spacing:2px;color:#111111">{escape(KIND_LABEL[e.kind].upper())}</p>'
        f'<table role="presentation" width="100%" style="background:#fafaf8">{body}</table></td></tr>'
        '<tr><td style="padding:16px 32px 28px"><p style="margin:0;font-size:14px;color:#5f6368">Need us sooner? Call '
        '<a href="tel:1300991272" style="color:#111111;font-weight:bold">1300 991 272</a> or simply reply to this email.</p></td></tr>'
        f'<tr><td style="padding:18px 32px;background:#fafaf8;font-size:12px;color:#5f6368">Sent by {escape(EMAIL_FROM_NAME)} because this email address was entered on our website. '
        'If that wasn\'t you, you can ignore this email. We never ask for passwords or card details by email.</td></tr>'
        '</table></td></tr></table>')


async def send_customer_confirmation(e: Enquiry) -> None:
    if not e.email:
        return
    try:
        await send_email(to=[e.email], subject=f"Your {KIND_LABEL[e.kind].lower()} with {EMAIL_FROM_NAME}",
                         html=_customer_html(e), idempotency_key=f"enquiry-customer-{e.id}")
    except Exception as exc:
        logger.warning("Customer confirmation email failed for %s: %s", e.id, exc)


@api_router.get("/")
async def root():
    return {"message": "Cube Smart Building API"}


@api_router.post("/enquiries", status_code=201)
async def create_enquiry(data: EnquiryIn, background: BackgroundTasks, _: None = Depends(rate_limit)):
    enquiry = Enquiry(**data.model_dump())
    await db.enquiries.insert_one(enquiry.model_dump())
    background.add_task(send_alert, enquiry)
    background.add_task(send_customer_confirmation, enquiry)
    return {"id": enquiry.id, "status": "received"}


@api_router.get("/me")
async def me(user: dict = Depends(require_user)):
    return {"user_id": user["user_id"], "is_admin": await is_admin(user)}


@api_router.get("/admin/enquiries", response_model=List[Enquiry])
async def list_enquiries(kind: Optional[Kind] = None, status: Optional[str] = None, _: dict = Depends(require_admin)):
    q = {"archived": {"$ne": True}}
    if kind:
        q["kind"] = kind
    if status in STATUSES:
        q["status"] = status
    return await db.enquiries.find(q, {"_id": 0}).sort("created_at", -1).to_list(1000)


@api_router.patch("/admin/enquiries/{enquiry_id}", response_model=Enquiry)
async def update_status(enquiry_id: str, body: StatusIn, _: dict = Depends(require_admin)):
    doc = await db.enquiries.find_one_and_update({"id": enquiry_id}, {"$set": {"status": body.status}},
                                                 projection={"_id": 0}, return_document=True)
    if not doc:
        raise HTTPException(404, "Not found")
    return doc


app.include_router(api_router)
app.include_router(build_portfolio_router(db, require_admin))


async def notify_admins(subject: str, html: str) -> None:
    to = _notify_emails()
    if not to:
        return
    try:
        await send_email(to=to, subject=subject, html=f'<div style="font-family:Arial,sans-serif;font-size:14px;color:#111111">{html}</div>')
    except Exception as exc:
        logger.warning("Admin notification failed: %s", exc)


app.include_router(build_blog_router(db, require_admin, notify_admins))


async def save_chat_lead(fields: dict, background: BackgroundTasks) -> str:
    enquiry = Enquiry(kind="chat", **fields)
    await db.enquiries.insert_one(enquiry.model_dump())
    background.add_task(send_alert, enquiry)
    background.add_task(send_customer_confirmation, enquiry)
    return enquiry.id


app.include_router(build_chat_router(db, require_admin, rate_limit, save_chat_lead, notify_admins))
app.include_router(clerk_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    try:
        await seed_projects(db)
    except Exception as exc:
        logger.error("seed_projects: %s", exc)


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
