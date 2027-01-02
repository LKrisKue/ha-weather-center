"""Lädt die Integration ohne Home Assistant: leeres Paket + Attrappen für die HA-Module."""

from __future__ import annotations

import pathlib
import sys
import types

PKG_DIR = pathlib.Path(__file__).parent.parent / "custom_components" / "weather_center"
PKG = "wc"


def _mod(name, **attrs):
    m = types.ModuleType(name)
    m.__dict__.update(attrs)
    sys.modules[name] = m
    return m


class _Any:
    def __class_getitem__(cls, item):
        return cls


def install(clock: dict) -> None:
    """HA-Attrappen und das Paket „wc“. clock["session"] ist die Attrappe für HTTP-Abrufe."""
    _mod("homeassistant")
    _mod("homeassistant.config_entries", ConfigEntry=_Any)
    _mod("homeassistant.core", HomeAssistant=_Any, callback=lambda f: f)
    _mod("homeassistant.helpers")
    _mod("homeassistant.helpers.event", async_track_time_interval=lambda hass, cb, iv: (lambda: None))
    _mod("homeassistant.helpers.aiohttp_client", async_get_clientsession=lambda hass: clock["session"])

    class Store(_Any):
        def __init__(self, hass, version, key):
            self.data = None

        async def async_load(self):
            return self.data

        def async_delay_save(self, fn, delay):
            self.data = fn()

        async def async_save(self, data):
            self.data = data

    _mod("homeassistant.helpers.storage", Store=Store)
    _mod("homeassistant.helpers.entity_registry")
    sys.modules["homeassistant.helpers"].entity_registry = sys.modules["homeassistant.helpers.entity_registry"]
    _mod("homeassistant.util", slugify=lambda x: x.lower().replace("-", "_").replace(" ", "_"))
    _mod("homeassistant.util.dt", now=lambda: clock["now"])
    sys.modules["homeassistant"].util = sys.modules["homeassistant.util"]
    sys.modules["homeassistant.util"].dt = sys.modules["homeassistant.util.dt"]

    for key in [k for k in sys.modules if k == PKG or k.startswith(PKG + ".")]:
        del sys.modules[key]
    pkg = types.ModuleType(PKG)
    pkg.__path__ = [str(PKG_DIR)]
    sys.modules[PKG] = pkg
