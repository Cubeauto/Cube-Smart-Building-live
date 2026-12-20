"""Portfolio API tests. Admin auth is overridden; test records are titled TEST_ and archived afterwards."""
import io
import os
import sys

import pytest
from fastapi.testclient import TestClient
from pymongo import MongoClient

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import server  # noqa: E402

server.app.dependency_overrides[server.require_admin] = lambda: {"user_id": "TEST_admin"}


@pytest.fixture(scope="module")
def c():
    with TestClient(server.app) as client:
        yield client
    db = MongoClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    # Soft delete only: archived projects and deleted-flagged files are hidden everywhere.
    db.projects.update_many({"title": {"$regex": "^TEST_"}}, {"$set": {"archived": True, "published": False, "homepage": False}})
    db.files.update_many({"owner_id": "TEST_admin"}, {"$set": {"is_deleted": True}})


def test_public_lists(c):
    allp = c.get("/api/projects").json()
    assert len(allp) >= 18
    home = c.get("/api/projects?homepage=true").json()
    assert 1 <= len(home) <= 3
    assert c.get("/api/projects/byron-bay-villas").json()["systems"]


def test_share_page_and_enquiry_source(c):
    r = c.get("/api/share/portfolio/lin-residence", headers={"x-forwarded-proto": "https", "x-forwarded-host": "example.com"})
    assert r.status_code == 200
    assert 'og:title" content="Lin Residence | Cube Smart Building"' in r.text
    assert 'og:image" content="https://example.com/portfolio/lin-residence.jpg"' in r.text
    assert "https://example.com/portfolio/lin-residence" in r.text
    assert c.get("/api/share/portfolio/nope").status_code == 404


def test_crud_upload_and_review(c):
    up = c.post("/api/admin/uploads", files={"file": ("a.png", io.BytesIO(b"\x89PNG fake"), "image/png")})
    assert up.status_code == 200, up.text
    url = up.json()["url"]
    assert c.get(url).status_code == 200
    bad = c.post("/api/admin/uploads", files={"file": ("a.exe", io.BytesIO(b"x"), "application/octet-stream")})
    assert bad.status_code == 400

    body = {"title": "TEST_Project", "category": "Smart Home", "photos": [url], "systems": ["CCTV"],
            "before_photo": url, "after_photo": url, "review": {"quote": "Great job", "name": "TEST"}}
    p = c.post("/api/admin/projects", json=body)
    assert p.status_code == 201, p.text
    pid = p.json()["id"]
    got = c.get(f"/api/projects/{pid}").json()
    assert got["review"]["quote"] == "Great job" and got["before_photo"] == url

    # home page is already full (3 seeded favourites)
    assert c.put(f"/api/admin/projects/{pid}", json={**body, "homepage": True}).status_code == 400
    assert c.put(f"/api/admin/projects/{pid}", json={**body, "published": False}).status_code == 200
    assert c.get(f"/api/projects/{pid}").status_code == 404

    assert c.delete(f"/api/admin/projects/{pid}").status_code == 200
    assert all(x["id"] != pid for x in c.get("/api/admin/projects").json())
