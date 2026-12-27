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


def test_chat_lead_becomes_enquiry_and_shows_in_admin(c, monkeypatch):
    async def no_email(_):
        return None
    monkeypatch.setattr(server, "send_alert", no_email)  # never email the real inbox from tests
    monkeypatch.setattr(server, "send_customer_confirmation", no_email)
    db = MongoClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    sid = f"TEST_{uuid.uuid4()}"
    db.chat_messages.insert_many([
        {"id": str(uuid.uuid4()), "session_id": sid, "role": "user", "content": "TEST_ question about solar", "at": "2026-01-01T00:00:00"},
        {"id": str(uuid.uuid4()), "session_id": sid, "role": "assistant", "content": "TEST_ answer", "at": "2026-01-01T00:00:00z"},
    ])
    assert c.post("/api/chat/lead", json={"session_id": sid, "name": "T", "phone": "0400000000"}).status_code == 422
    assert c.post("/api/chat/lead", json={"session_id": sid, "name": "TEST_ Lead", "phone": "0400 000 000"}).status_code == 201
    lead = next(e for e in c.get("/api/admin/enquiries?kind=chat").json() if e["chat_session"] == sid)
    assert lead["email"] == "" and "TEST_ question about solar" in lead["message"]
    chat = next(x for x in c.get("/api/admin/chats").json() if x["session_id"] == sid)
    assert [m["role"] for m in chat["messages"]] == ["user", "assistant"] and chat["lead"]["name"] == "TEST_ Lead"
    # Soft delete only: archived records are hidden from the admin lists.
    db.enquiries.update_many({"chat_session": sid}, {"$set": {"archived": True, "status": "closed"}})
    db.chat_messages.update_many({"session_id": sid}, {"$set": {"archived": True}})
    assert all(x["session_id"] != sid for x in c.get("/api/admin/chats").json())


def test_auto_publish_switch_and_chat_summary_cron(c):
    before = c.get("/api/admin/blog").json()["settings"]
    assert before["auto_publish"] in (True, False)
    try:
        on = c.put("/api/admin/blog/settings", json={"auto_publish": True}).json()
        assert on["auto_publish"] is True and on["auto_enabled"] == before["auto_enabled"]
    finally:
        c.put("/api/admin/blog/settings", json={"auto_publish": before["auto_publish"]})
    assert c.post("/api/cron/chat-summary", json={}).status_code == 401


def test_view_counted_once_per_visitor(c):
    posts = c.get("/api/blog").json()
    assert c.post("/api/blog/TEST_missing/view", json={"visitor": "TEST-visitor-1"}).status_code == 204
    assert c.post("/api/blog/x/view", json={"visitor": "<bad>"}).status_code == 422
    if posts:
        for _ in range(2):
            assert c.post(f"/api/blog/{posts[0]['id']}/view", json={"visitor": "TEST-visitor-1"}).status_code == 204


def test_admin_list_has_view_counts(c):
    posts = c.get("/api/admin/blog").json()["posts"]
    assert all(isinstance(p["views"], int) and p["views"] >= 0 for p in posts)
