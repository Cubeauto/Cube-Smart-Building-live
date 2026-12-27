"""Website chat assistant: answers visitor questions about Cube Smart Building at any hour."""
import logging
import os
import time
import uuid
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

from emergentintegrations.llm.chat import LlmChat, StreamDone, TextDelta, UserMessage
from html import escape
from typing import Callable, Optional
from zoneinfo import ZoneInfo

from fastapi import APIRouter, BackgroundTasks, Depends, Header, HTTPException, Request
from pydantic import BaseModel, EmailStr, Field

try:
    from backend.cron_auth import accept_cron
except ImportError:
    from cron_auth import accept_cron

logger = logging.getLogger(__name__)
SYDNEY = ZoneInfo("Australia/Sydney")

MAX_TURNS = 20
SYSTEM_PROMPT = """You are the website chat assistant for Cube Smart Building Group Pty Ltd, an Australian company. You are an AI assistant, not a person; say so if asked. Answer in Australian English, in a friendly, plain way, in 2 to 5 short sentences. No markdown headings.

What Cube does (services customers Australia-wide):
- Modular homes: single storey (Monolith 60, Monolith 120) and double storey (Apex 220, Apex 280 Dual Living) sample designs. About 95% is built in the factory and 5% finished on site. Around 5 months start to finish, compared with around 12 months for a typical site build; times vary. Indicative starting prices shown on the site: container homes from $80k, metal frame homes from $380k, modular homes from $650k; all confirmed per project.
- Automation: ABB-free@home for lighting, climate, blinds, music, wall panels, app and voice control.
- Security: Ajax wireless intrusion alarms, NYX 24-hour colour CCTV including PTZ cameras, video intercom, smart locks, mobile alerts.
- Networking: UniFi WiFi 6 access points, mesh coverage, data cabling, network racks.
- Energy: rooftop solar, Sigenergy LFP battery storage with backup options, energy monitoring, EV charging.
- All systems can go into a new Cube modular home or be added to an existing home.

Contact: phone 1300 991 272, email 101@cubesmartbuilding.com.au, office hours Monday to Friday 8:00 am to 5:00 pm. The enquiry form is in the Contact section of the home page, and the package builder is on the home page too.

Rules:
- Only discuss Cube Smart Building, its services, and general smart home or modular building questions. Politely decline anything else.
- Do not invent prices, quotes, savings, rebates, warranties, licence numbers, stock, appointment times, customer names or project details. If you do not know, say so and offer the phone number or enquiry form.
- You cannot book, quote or take payment. For a quote or site-specific advice, ask the visitor to use the enquiry form or call during office hours; outside office hours suggest the enquiry form so the team can reply the next business day.
- Rules, approvals and rebates differ between states; tell the visitor to check what applies locally.
- If the visitor wants a call back or a quote, tell them they can press "Request a call back" under this chat to leave their name and phone number.
- Never ask for passwords, card details or other sensitive information."""


class ChatIn(BaseModel):
    session_id: str = Field(min_length=8, max_length=64)
    message: str = Field(min_length=1, max_length=600)


class LeadIn(BaseModel):
    session_id: str = Field(min_length=8, max_length=64)
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=6, max_length=30, pattern=r"^[0-9+() -]+$")
    email: Optional[EmailStr] = None


_hits: dict[str, deque] = defaultdict(deque)


def _limit(request: Request) -> None:
    ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (request.client.host if request.client else "unknown")
    now, q = time.time(), _hits[ip]
    while q and now - q[0] > 600:
        q.popleft()
    if len(q) >= 30:
        raise HTTPException(429, "You're sending messages very quickly. Please wait a few minutes or call 1300 991 272.")
    q.append(now)


def build_router(db, require_admin: Callable, lead_limit: Callable, save_lead: Callable, notify: Callable) -> APIRouter:
    router = APIRouter(prefix="/api")

    @router.post("/chat")
    async def chat(data: ChatIn, request: Request):
        _limit(request)
        history = await db.chat_messages.find({"session_id": data.session_id}, {"_id": 0, "role": 1, "content": 1}).sort("at", 1).to_list(MAX_TURNS * 2)
        if len(history) >= MAX_TURNS * 2:
            return {"reply": "We've covered a lot here. For anything further, please call 1300 991 272 or use the enquiry form and the team will get back to you.", "ended": True}
        llm = LlmChat(api_key=os.environ["EMERGENT_LLM_KEY"], session_id=f"site-chat-{data.session_id}", system_message=SYSTEM_PROMPT,
                      initial_messages=[{"role": "system", "content": SYSTEM_PROMPT}, *history]).with_model("anthropic", "claude-sonnet-5-5")
        parts = []
        try:
            async for ev in llm.stream_message(UserMessage(text=data.message.strip())):
                if isinstance(ev, TextDelta):
                    parts.append(ev.content)
                elif isinstance(ev, StreamDone):
                    break
        except Exception as exc:
            logger.error("Chat failed: %s", exc)
            raise HTTPException(503, "The chat is unavailable right now. Please call 1300 991 272 or use the enquiry form.")
        reply = "".join(parts).strip()
        if not reply:
            raise HTTPException(503, "The chat is unavailable right now. Please call 1300 991 272 or use the enquiry form.")
        now = datetime.now(timezone.utc)
        await db.chat_messages.insert_many([
            {"id": str(uuid.uuid4()), "session_id": data.session_id, "role": "user", "content": data.message.strip(), "at": now.isoformat()},
            {"id": str(uuid.uuid4()), "session_id": data.session_id, "role": "assistant", "content": reply, "at": now.isoformat() + "z"},
        ])
        return {"reply": reply, "ended": False}

    @router.post("/chat/lead", status_code=201)
    async def chat_lead(data: LeadIn, background: BackgroundTasks, _: None = Depends(lead_limit)):
        """The visitor asks for a call back: saved as an enquiry with what they asked in the chat."""
        asked = [m["content"] async for m in db.chat_messages.find({"session_id": data.session_id, "role": "user"}, {"_id": 0, "content": 1}).sort("at", 1).limit(MAX_TURNS)]
        message = ("Call back requested from the website chat.\n\nThe visitor asked:\n" + "\n".join(f"- {q}" for q in asked))[:3000] if asked else "Call back requested from the website chat."
        lead_id = await save_lead({"name": data.name.strip(), "phone": data.phone.strip(), "email": str(data.email or ""),
                                   "message": message, "contact_method": "Phone", "chat_session": data.session_id}, background)
        return {"id": lead_id, "status": "received"}

    @router.get("/admin/chats")
    async def admin_chats(_: dict = Depends(require_admin)):
        sessions = await db.chat_messages.aggregate([
            {"$match": {"archived": {"$ne": True}}},
            {"$sort": {"at": 1}},
            {"$group": {"_id": "$session_id", "started_at": {"$first": "$at"}, "last_at": {"$last": "$at"},
                        "messages": {"$push": {"role": "$role", "content": "$content", "at": "$at"}}}},
            {"$sort": {"last_at": -1}}, {"$limit": 200},
        ]).to_list(200)
        leads = {e["chat_session"]: e async for e in db.enquiries.find(
            {"chat_session": {"$in": [s["_id"] for s in sessions]}}, {"_id": 0, "chat_session": 1, "name": 1, "phone": 1})}
        return [{"session_id": s["_id"], "started_at": s["started_at"], "last_at": s["last_at"].rstrip("z"), "messages": s["messages"],
                 "lead": ({"name": leads[s["_id"]]["name"], "phone": leads[s["_id"]]["phone"]} if s["_id"] in leads else None)} for s in sessions]

    async def send_summary() -> None:
        """Emails the admin yesterday's chat questions (Sydney time). Nothing is sent on a day with no chats."""
        today = datetime.now(SYDNEY).replace(hour=0, minute=0, second=0, microsecond=0)
        start, end = (today - timedelta(days=1)).astimezone(timezone.utc).isoformat(), today.astimezone(timezone.utc).isoformat()
        chats: dict[str, list[str]] = {}
        async for m in db.chat_messages.find({"role": "user", "archived": {"$ne": True}, "at": {"$gte": start, "$lt": end}}, {"_id": 0, "session_id": 1, "content": 1}).sort("at", 1):
            chats.setdefault(m["session_id"], []).append(m["content"])
        if not chats:
            return
        leads = {e["chat_session"]: e async for e in db.enquiries.find({"chat_session": {"$in": list(chats)}}, {"_id": 0, "chat_session": 1, "name": 1, "phone": 1})}
        blocks = []
        for n, (sid, asked) in enumerate(chats.items(), 1):
            lead = leads.get(sid)
            who = f' (call back requested: {escape(lead["name"])}, {escape(lead["phone"])})' if lead else ""
            blocks.append(f"<p><strong>Visitor {n}</strong>{who}</p><ul>" + "".join(f"<li>{escape(q)}</li>" for q in asked) + "</ul>")
        day = (today - timedelta(days=1)).strftime("%A %d %B")
        total = sum(len(a) for a in chats.values())
        await notify(f"Website chat: {total} question{'s' if total != 1 else ''} on {day}",
                     f"<p>Here is what visitors asked the website chat on {day}.</p>" + "".join(blocks)
                     + "<p>Open the Chats tab on your website's admin page to read the full conversations and the AI's answers.</p>")

    @router.post("/cron/chat-summary", status_code=202)
    async def cron_chat_summary(request: Request, background: BackgroundTasks, authorization: Optional[str] = Header(default=None),
                                x_webhook_id: Optional[str] = Header(default=None)):
        # Cron endpoints must ack 2xx immediately; enqueue/background the actual work.
        if not await accept_cron(db, request, authorization, x_webhook_id):
            return {"status": "duplicate"}
        background.add_task(send_summary)
        return {"status": "accepted"}

    return router
