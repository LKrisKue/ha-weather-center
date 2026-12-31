"""Basisklasse der Entitäten."""

from __future__ import annotations

from homeassistant.core import callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity

from .const import DOMAIN, ENTITY_PREFIX
from .coordinator import WeatherCenter


class CenterEntity(Entity):
    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, center: WeatherCenter, platform: str, key: str) -> None:
        self.center = center
        self._attr_translation_key = key
        self._attr_unique_id = f"{center.entry.entry_id}_{key}"
        self.entity_id = f"{platform}.{ENTITY_PREFIX}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, center.entry.entry_id)}, name="Wetter",
            manufacturer="Wetter", model="Radar und Warnungen",
        )

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.center.async_add_listener(self._handle_update))

    @callback
    def _handle_update(self) -> None:
        self.async_write_ha_state()
