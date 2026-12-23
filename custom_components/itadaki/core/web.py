"""Getting pages and photos from the web."""

from __future__ import annotations

from urllib.parse import urlparse
from urllib.request import Request, urlopen

from .errors import InvalidRequestError

USER_AGENT = "Mozilla/5.0 (compatible; recipe app)"
TIMEOUT = 20


def fetch(url: str, accept: str, limit: int) -> tuple[bytes, str | None]:
    """At most `limit` bytes of the body at url, and the charset the server declares.
    No compression is requested, so every answer is readable as it arrives."""
    if urlparse(url).scheme not in ("http", "https"):
        raise InvalidRequestError(f"not a web address: {url}")
    request = Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept})
    try:
        with urlopen(request, timeout=TIMEOUT) as response:
            return response.read(limit), response.headers.get_content_charset()
    except (OSError, ValueError) as err:
        raise InvalidRequestError(f"could not fetch {url}: {err}", key="fetch_failed") from err
