"""Wetter: Vorhersage aus Home Assistant, dazu Regenradar und Warnungen vom DWD."""

from __future__ import annotations

import logging
import pathlib

from homeassistant.components import panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN, PANEL_PATH, PANEL_URL, STATIC_URL, VERSION
from .coordinator import WeatherCenter
from .websocket import async_register_websocket

_LOGGER = logging.getLogger(__name__)

PLATFORMS = ["binary_sensor", "sensor", "weather"]

type WeatherConfigEntry = ConfigEntry[WeatherCenter]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    folder = pathlib.Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(folder), False)])
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="weather-center-panel",
        module_url=f"{PANEL_URL}?v={VERSION}",
        sidebar_title="Wetter",
        sidebar_icon="mdi:weather-partly-rainy",
        require_admin=False,
        config={},
        embed_iframe=False,
    )
    async_register_websocket(hass)

    async def refresh(call: ServiceCall) -> None:
        for entry in hass.config_entries.async_entries(DOMAIN):
            if getattr(entry, "runtime_data", None) is not None:
                await entry.runtime_data.async_refresh(force=True)

    hass.services.async_register(DOMAIN, "refresh", refresh)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: WeatherConfigEntry) -> bool:
    center = WeatherCenter(hass, entry)
    entry.runtime_data = center
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    if hass.is_running:
        await center.async_start()
    else:
        async def _started(_event) -> None:
            await center.async_start()

        entry.async_on_unload(hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _started))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: WeatherConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.async_stop()
    return unloaded
