"""Fetching a web page and reducing it to what an LLM needs to read."""

from __future__ import annotations

from dataclasses import dataclass

import trafilatura

from .errors import InvalidRequestError
from .web import fetch

# Far above any real page (an Instagram post is about 0.6 MB); longer pages are cut.
MAX_PAGE_BYTES = 5 * 1024 * 1024
# Roughly 3 to 4k tokens: enough for any real recipe, and a hard ceiling on what
# a page with runaway comments or an endless blog intro can cost.
MAX_TEXT_CHARS = 12_000


@dataclass
class PageText:
    text: str
    image_url: str | None


def fetch_html(url: str) -> str:
    body, charset = fetch(url, "text/html,application/xhtml+xml", MAX_PAGE_BYTES)
    if not body:
        raise InvalidRequestError(f"could not fetch {url}", key="fetch_failed")
    try:
        return body.decode(charset or "utf-8", errors="replace")
    except LookupError:
        return body.decode("utf-8", errors="replace")


def main_text(html: str, url: str) -> PageText | None:
    """The article body without navigation, ads and comments, plus the page's
    preview image, which is the photo the author chose to represent it. The page's
    own description leads, since social posts behind a login wall carry only that."""
    body = trafilatura.extract(html, url=url, include_comments=False, include_tables=True) or ""
    meta = trafilatura.extract_metadata(html, default_url=url)
    description = (meta.description if meta else None) or ""
    text = body if description in body else f"{description}\n\n{body}".strip()
    if not text:
        return None
    return PageText(text=text[:MAX_TEXT_CHARS], image_url=meta.image if meta else None)
