import threading
from compression import zstd
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

from core.page import MAX_TEXT_CHARS, fetch_html, main_text


@pytest.fixture
def site():
    """Serves `site.page` (bytes, content type) chunked, compressed with zstd
    whenever the client accepts it, as Instagram does."""

    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def do_GET(self):
            body, content_type = server.page
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            if "zstd" in self.headers.get("Accept-Encoding", ""):
                body = zstd.compress(body)
                self.send_header("Content-Encoding", "zstd")
            self.send_header("Transfer-Encoding", "chunked")
            self.send_header("Connection", "close")
            self.end_headers()
            self.wfile.write(b"%x\r\n%s\r\n0\r\n\r\n" % (len(body), body))

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    server.url = f"http://127.0.0.1:{server.server_port}/"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield server
    server.shutdown()
    server.server_close()


def test_fetches_a_page_whatever_compression_the_site_offers(site):
    site.page = ("<html><body>Oyakodon</body></html>".encode(), "text/html; charset=utf-8")
    assert fetch_html(site.url) == "<html><body>Oyakodon</body></html>"


def test_fetched_page_is_decoded_with_its_declared_charset(site):
    site.page = ("<html><body>親子丼</body></html>".encode("shift_jis"), "text/html; charset=shift_jis")
    assert "親子丼" in fetch_html(site.url)

ARTICLE = """<html lang="en"><head><title>Grandma's oyakodon</title>
<meta property="og:image" content="https://e.x/photo.jpg"></head><body>
<nav><a href="/">Home</a> <a href="/shop">Shop our knives</a></nav>
<article><h1>Grandma's oyakodon</h1>
<p>This is the oyakodon my grandmother made every Sunday, simmered in a light dashi broth.</p>
<p>You need two eggs, one chicken thigh, half an onion and a cup of dashi for two bowls.</p>
<p>Simmer the onion and chicken in the dashi for five minutes, then pour over the beaten eggs.</p>
<p>Cover and cook for one more minute, then slide everything onto a bowl of hot rice.</p>
</article><footer>Subscribe to our newsletter for weekly deals!</footer></body></html>"""


def test_keeps_the_article_and_drops_the_chrome():
    page = main_text(ARTICLE, "https://e.x/oyakodon")
    assert "dashi broth" in page.text
    assert "Shop our knives" not in page.text and "newsletter" not in page.text
    assert page.image_url == "https://e.x/photo.jpg"


LOGIN_WALL = """<html><head><title>Instagram</title>
<meta property="og:image" content="https://cdn.e.x/reel.jpg">
<meta property="og:description" content="Crispy gyoza rolls. Ingredients: 400 g minced pork, 4 spring roll wrappers.
Roll the pork in the wrappers, cut and fry until crisp."></head>
<body><div>Instagram</div><a href="/login">Log In</a> <a href="/signup">Sign Up</a></body></html>"""


def test_a_post_behind_a_login_wall_is_read_from_its_description():
    page = main_text(LOGIN_WALL, "https://e.x/reel/1")
    assert "400 g minced pork" in page.text and "fry until crisp" in page.text
    assert page.image_url == "https://cdn.e.x/reel.jpg"


def test_a_description_already_in_the_article_is_not_repeated():
    sentence = "This is the oyakodon my grandmother made every Sunday, simmered in a light dashi broth."
    html = ARTICLE.replace("</head>", f'<meta name="description" content="{sentence}"></head>')
    assert main_text(html, "https://e.x/oyakodon").text.count(sentence) == 1


def test_a_page_with_neither_text_nor_description_has_nothing():
    assert main_text("<html><head><title>Empty</title></head><body></body></html>", "https://e.x/") is None


def test_text_is_capped():
    huge = ARTICLE.replace("</article>", "<p>" + "More family stories. " * 2000 + "</p></article>")
    assert len(main_text(huge, "https://e.x/oyakodon").text) == MAX_TEXT_CHARS
