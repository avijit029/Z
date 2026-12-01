"""Tell the Next.js frontend to revalidate cached CMS content."""

import logging
import threading

import httpx

from app.config import FRONTEND_REVALIDATE_URL, REVALIDATE_SECRET

log = logging.getLogger("app.revalidate")


def _post() -> None:
    try:
        resp = httpx.post(
            FRONTEND_REVALIDATE_URL,
            json={"tags": ["cms"]},
            headers={"x-revalidate-secret": REVALIDATE_SECRET},
            timeout=3.0,
        )
        if resp.status_code >= 400:
            log.warning("Revalidation returned HTTP %s", resp.status_code)
    except Exception as exc:  # never break the request
        log.warning("Revalidation request failed: %s", exc)


def trigger_revalidate() -> None:
    """Fire-and-forget revalidation (3s timeout). No-op when no secret is set."""
    if not REVALIDATE_SECRET or not FRONTEND_REVALIDATE_URL:
        return
    threading.Thread(target=_post, name="revalidate", daemon=True).start()
