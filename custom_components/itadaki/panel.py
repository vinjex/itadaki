from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant

PANEL_URL_PATH = "itadaki"
STATIC_URL = "/itadaki_static"
FRONTEND_DIR = Path(__file__).parent / "frontend"
PANEL_FILE = "itadaki-panel.js"
ICONS_FILE = "itadaki-icons.js"
_STATIC_REGISTERED = f"{PANEL_URL_PATH}_static_registered"
_ICONS_URL = f"{PANEL_URL_PATH}_icons_url"


def _versioned_urls() -> dict[str, str]:
    # The file's modification time busts browser caches whenever the bundle changes.
    return {
        name: f"{STATIC_URL}/{name}?v={int((FRONTEND_DIR / name).stat().st_mtime)}"
        for name in (PANEL_FILE, ICONS_FILE)
    }


async def async_register_panel(hass: HomeAssistant) -> None:
    # Static paths cannot be unregistered, so a reloaded entry must not add them twice.
    if not hass.data.get(_STATIC_REGISTERED):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND_DIR), cache_headers=False)]
        )
        hass.data[_STATIC_REGISTERED] = True
    urls = await hass.async_add_executor_job(_versioned_urls)
    frontend.add_extra_js_url(hass, urls[ICONS_FILE])
    hass.data[_ICONS_URL] = urls[ICONS_FILE]
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name="itadaki-panel",
        sidebar_title="Itadaki",
        sidebar_icon="itadaki:logo",
        module_url=urls[PANEL_FILE],
        require_admin=False,
    )


def async_remove_panel(hass: HomeAssistant) -> None:
    frontend.async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    if url := hass.data.pop(_ICONS_URL, None):
        frontend.remove_extra_js_url(hass, url)
