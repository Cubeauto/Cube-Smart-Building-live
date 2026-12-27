"""Shared check for platform cron webhooks: bearer secret, JSON body, and run-once per run id."""
import hmac
import os
import uuid
from datetime import datetime, timezone
from typing import Optional

from fastapi import HTTPException, Request


async def accept_cron(db, request: Request, authorization: Optional[str], webhook_id: Optional[str]) -> bool:
    """Raises 401/400 for bad calls. Returns False when this run id was already handled."""
    secret = os.environ.get("WEBHOOK_CRON_SECRET", "")
    scheme, _, token = (authorization or "").partition(" ")
    if not secret or scheme.lower() != "bearer" or not hmac.compare_digest(token.encode(), secret.encode()):
        raise HTTPException(401, "Unauthorized")
    try:
        envelope = await request.json()
    except Exception:
        raise HTTPException(400, "Invalid body")
    if not isinstance(envelope, dict):
        raise HTTPException(400, "Invalid body")
    run_id = f"{request.url.path}:{webhook_id or envelope.get('run_id') or uuid.uuid4()}"
    first = await db.cron_runs.update_one({"run_id": run_id}, {"$setOnInsert": {"run_id": run_id, "at": datetime.now(timezone.utc).isoformat()}}, upsert=True)
    return first.upserted_id is not None
