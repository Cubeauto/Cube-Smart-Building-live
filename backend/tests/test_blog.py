"""Blog API tests. Admin auth is overridden; test records are titled TEST_ and archived afterwards. No AI calls are made."""
import os
import sys
import uuid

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
    # Soft delete only: archived posts are hidden from the site and the admin list.
    db.posts.update_many({"title": {"$regex": "^TEST_"}}, {"$set": {"archived": True, "status": "draft"}})


def test_draft_is_hidden_until_published(c):
    post = c.post("/api/admin/blog", json={"title": "TEST_ Draft article", "body": "## Heading\n\nText"}).json()
    assert post["status"] == "draft" and post["id"].startswith("test-draft-article")
    assert c.get(f"/api/blog/{post['id']}").status_code == 404
    assert post["id"] not in [p["id"] for p in c.get("/api/blog").json()]

    live = c.post(f"/api/admin/blog/{post['id']}/publish").json()
    assert live["status"] == "published" and live["published_at"]
    assert c.get(f"/api/blog/{post['id']}").json()["title"] == "TEST_ Draft article"
    assert f"/blog/{post['id']}" in c.get("/api/sitemap.xml").text
    share = c.get(f"/api/share/blog/{post['id']}")
    assert share.status_code == 200 and 'og:title" content="TEST_ Draft article' in share.text

    assert c.post(f"/api/admin/blog/{post['id']}/unpublish").json()["status"] == "draft"
    assert c.get(f"/api/blog/{post['id']}").status_code == 404
    assert c.get(f"/api/share/blog/{post['id']}").status_code == 404


def test_edit_and_remove(c):
    post = c.post("/api/admin/blog", json={"title": "TEST_ Edit me"}).json()
    edited = c.put(f"/api/admin/blog/{post['id']}", json={"title": "TEST_ Edited", "faq": [{"q": "Q?", "a": "A."}]}).json()
    assert edited["title"] == "TEST_ Edited" and edited["faq"][0]["q"] == "Q?" and edited["id"] == post["id"]
    assert c.delete(f"/api/admin/blog/{post['id']}").status_code == 204
    assert post["id"] not in [p["id"] for p in c.get("/api/admin/blog").json()["posts"]]


def test_cron_needs_secret_and_respects_pause(c):
    assert c.post("/api/cron/blog-draft", json={}).status_code == 401
    assert c.post("/api/cron/blog-draft", json={}, headers={"Authorization": "Bearer wrong"}).status_code == 401
    before = c.get("/api/admin/blog").json()["settings"]["auto_enabled"]
    assert c.put("/api/admin/blog/settings", json={"auto_enabled": False}).json()["auto_enabled"] is False
    try:
        auth = {"Authorization": f"Bearer {os.environ['WEBHOOK_CRON_SECRET']}", "X-Webhook-Id": f"TEST_{uuid.uuid4()}"}
        assert c.post("/api/cron/blog-draft", json={"event": "schedule.triggered"}, headers=auth).json() == {"status": "paused"}
        assert c.post("/api/cron/blog-draft", json={"event": "schedule.triggered"}, headers=auth).json() == {"status": "duplicate"}
    finally:
        c.put("/api/admin/blog/settings", json={"auto_enabled": before})
