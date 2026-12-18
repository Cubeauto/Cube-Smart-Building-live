"""Portfolio API tests. Admin auth is overridden; test records are titled TEST_ and removed afterwards."""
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
    db.projects.delete_many({"title": {"$regex": "^TEST_"}})
    db.files.delete_many({"owner_id": "TEST_admin"})


def test_public_lists(c):
    allp = c.get("/api/projects").json()
    assert len(allp) >= 18
    home = c.get("/api/projects?homepage=true").json()
    assert 1 <= len(home) <= 3
    assert c.get("/api/projects/byron-bay-villas").json()["systems"]


def test_crud_upload_and_review(c):
    up = c.post("/api/admin/uploads", files={"file": ("a.png", io.BytesIO(b"\x89PNG fake"), "image/png")})
    assert up.status_code == 200, up.text
    url = up.json()["url"]
    assert c.get(url).status_code == 200
    bad = c.post("/api/admin/uploads", files={"file": ("a.exe", io.BytesIO(b"x"), "application/octet-stream")})
    assert bad.status_code == 400

    body = {"title": "TEST_Project", "category": "Smart Home", "photos": [url], "systems": ["CCTV"],
            "review": {"quote": "Great job", "name": "TEST"}}
    p = c.post("/api/admin/projects", json=body)
    assert p.status_code == 201, p.text
    pid = p.json()["id"]
    assert c.get(f"/api/projects/{pid}").json()["review"]["quote"] == "Great job"

    # home page is already full (3 seeded favourites)
    assert c.put(f"/api/admin/projects/{pid}", json={**body, "homepage": True}).status_code == 400
    assert c.put(f"/api/admin/projects/{pid}", json={**body, "published": False}).status_code == 200
    assert c.get(f"/api/projects/{pid}").status_code == 404

    assert c.delete(f"/api/admin/projects/{pid}").status_code == 200
    assert all(x["id"] != pid for x in c.get("/api/admin/projects").json())
