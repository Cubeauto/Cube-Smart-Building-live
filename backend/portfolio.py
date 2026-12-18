"""Portfolio projects: public read routes, admin CRUD and photo uploads (Emergent Object Storage)."""
import uuid
from datetime import datetime, timezone
from html import escape
from urllib.parse import quote
from typing import Callable, List, Optional

from fastapi import APIRouter, Depends, File, HTTPException, Request, Response, UploadFile
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, ConfigDict, Field
from starlette.concurrency import run_in_threadpool

try:
    from backend.storage import APP_NAME, get_object, put_object
    from backend.portfolio_seed import SEED
except ModuleNotFoundError:
    from storage import APP_NAME, get_object, put_object
    from portfolio_seed import SEED

MAX_BYTES = 8 * 1024 * 1024
IMAGE_TYPES = {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "webp": "image/webp"}
HOMEPAGE_LIMIT = 3


class Review(BaseModel):
    quote: str = Field(default="", max_length=600)
    name: str = Field(default="", max_length=80)


class ProjectIn(BaseModel):
    title: str = Field(min_length=2, max_length=100)
    category: str = Field(min_length=2, max_length=40)
    location: str = Field(default="", max_length=80)
    summary: str = Field(default="", max_length=1500)
    systems: List[str] = Field(default_factory=list, max_length=20)
    photos: List[str] = Field(default_factory=list, max_length=20)
    before_photo: str = Field(default="", max_length=300)
    after_photo: str = Field(default="", max_length=300)
    review: Review = Field(default_factory=Review)
    homepage: bool = False
    published: bool = True
    order: int = 100


class Project(ProjectIn):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


def _slug(title: str) -> str:
    base = "".join(c if c.isalnum() else "-" for c in title.lower()).strip("-")
    return "-".join(p for p in base.split("-") if p)[:60] or str(uuid.uuid4())


LIVE = {"archived": {"$ne": True}}


async def seed_projects(db) -> None:
    if await db.projects.count_documents({}) == 0:
        await db.projects.insert_many([Project(**p).model_dump() for p in SEED])


def build_router(db, require_admin: Callable) -> APIRouter:
    router = APIRouter(prefix="/api")

    async def check_homepage(data: ProjectIn, exclude_id: Optional[str] = None) -> None:
        if not data.homepage:
            return
        q = {**LIVE, "homepage": True, **({"id": {"$ne": exclude_id}} if exclude_id else {})}
        if await db.projects.count_documents(q) >= HOMEPAGE_LIMIT:
            raise HTTPException(400, f"Only {HOMEPAGE_LIMIT} projects can show on the home page. Untick another first.")

    @router.get("/projects", response_model=List[Project])
    async def list_projects(homepage: bool = False):
        q = {**LIVE, "published": True, **({"homepage": True} if homepage else {})}
        return await db.projects.find(q, {"_id": 0}).sort([("order", 1), ("created_at", 1)]).to_list(500)

    @router.get("/projects/{project_id}", response_model=Project)
    async def get_project(project_id: str):
        doc = await db.projects.find_one({**LIVE, "id": project_id, "published": True}, {"_id": 0})
        if not doc:
            raise HTTPException(404, "Project not found")
        return doc

    @router.get("/portfolio/files/{path:path}")
    async def portfolio_file(path: str):
        record = await db.files.find_one({"storage_path": path, "is_deleted": False}, {"_id": 0})
        if not record:
            raise HTTPException(404, "File not found")
        data, content_type = await run_in_threadpool(get_object, path)
        return Response(content=data, media_type=record.get("content_type", content_type),
                        headers={"Cache-Control": "public, max-age=31536000, immutable"})

    @router.get("/share/portfolio/{project_id}", response_class=HTMLResponse)
    async def share_page(project_id: str, request: Request):
        """Link-preview page for WhatsApp/Facebook: crawlers read the tags, people are sent on to the real page."""
        doc = await db.projects.find_one({**LIVE, "id": project_id, "published": True}, {"_id": 0})
        proto = request.headers.get("x-forwarded-proto", request.url.scheme).split(",")[0].strip()
        host = request.headers.get("x-forwarded-host") or request.headers.get("host", "")
        base = f"{proto}://{host}"
        if not doc:
            return HTMLResponse(f'<meta http-equiv="refresh" content="0;url={base}/portfolio">', status_code=404)
        page = f"{base}/portfolio/{quote(project_id)}"
        img = (doc.get("photos") or [""])[0]
        image = f"{base}{img}" if img.startswith("/") else img
        title = escape(f"{doc['title']} | Cube Smart Building")
        desc = escape((doc.get("summary") or "A Cube Smart Building project.")[:200])
        return HTMLResponse(
            '<!doctype html><html lang="en"><head><meta charset="utf-8">'
            f'<title>{title}</title><meta name="description" content="{desc}">'
            f'<meta property="og:type" content="article"><meta property="og:site_name" content="Cube Smart Building">'
            f'<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">'
            f'<meta property="og:image" content="{escape(image)}"><meta property="og:url" content="{escape(page)}">'
            f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{escape(image)}">'
            f'<link rel="canonical" href="{escape(page)}"><meta http-equiv="refresh" content="0;url={escape(page)}">'
            f'</head><body><a href="{escape(page)}">View {escape(doc["title"])}</a></body></html>')

    @router.get("/admin/projects", response_model=List[Project])
    async def admin_list(_: dict = Depends(require_admin)):
        return await db.projects.find(LIVE, {"_id": 0}).sort([("order", 1), ("created_at", 1)]).to_list(500)

    @router.post("/admin/projects", response_model=Project, status_code=201)
    async def admin_create(data: ProjectIn, _: dict = Depends(require_admin)):
        await check_homepage(data)
        pid = _slug(data.title)
        if await db.projects.find_one({"id": pid}):
            pid = f"{pid}-{uuid.uuid4().hex[:6]}"
        project = Project(id=pid, **data.model_dump())
        await db.projects.insert_one(project.model_dump())
        return project

    @router.put("/admin/projects/{project_id}", response_model=Project)
    async def admin_update(project_id: str, data: ProjectIn, _: dict = Depends(require_admin)):
        await check_homepage(data, exclude_id=project_id)
        doc = await db.projects.find_one_and_update({**LIVE, "id": project_id}, {"$set": data.model_dump()},
                                                   projection={"_id": 0}, return_document=True)
        if not doc:
            raise HTTPException(404, "Project not found")
        return doc

    @router.delete("/admin/projects/{project_id}")
    async def admin_delete(project_id: str, _: dict = Depends(require_admin)):
        res = await db.projects.update_one({**LIVE, "id": project_id}, {"$set": {"archived": True, "homepage": False, "published": False}})
        if not res.matched_count:
            raise HTTPException(404, "Project not found")
        return {"deleted": project_id}

    @router.post("/admin/uploads")
    async def admin_upload(file: UploadFile = File(...), user: dict = Depends(require_admin)):
        data = await file.read()
        if len(data) > MAX_BYTES:
            raise HTTPException(413, "Photo is too large (max 8 MB)")
        ext = file.filename.rsplit(".", 1)[-1].lower() if "." in (file.filename or "") else ""
        if ext not in IMAGE_TYPES:
            raise HTTPException(400, "Please upload a JPG, PNG or WebP photo")
        path = f"{APP_NAME}/portfolio/{uuid.uuid4()}.{ext}"
        try:
            result = await run_in_threadpool(put_object, path, data, IMAGE_TYPES[ext])
        except Exception as exc:
            code = getattr(getattr(exc, "response", None), "status_code", None)
            msg = {402: "Storage is out of credits right now", 439: "Storage quota reached"}.get(code, "Upload failed, please try again")
            raise HTTPException(502, msg)
        record = {"id": str(uuid.uuid4()), "owner_id": user["user_id"], "storage_path": result["path"],
                  "original_filename": file.filename, "content_type": IMAGE_TYPES[ext], "size": result["size"],
                  "is_deleted": False, "created_at": datetime.now(timezone.utc).isoformat()}
        await db.files.insert_one(record.copy())
        return {"url": f"/api/portfolio/files/{result['path']}"}

    return router
