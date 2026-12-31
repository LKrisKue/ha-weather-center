"""Binärsensoren: Regen erwartet, Warnung aktiv."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorDeviceClass, BinarySensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import WeatherConfigEntry
from .entity import CenterEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: WeatherConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    c = entry.runtime_data
    async_add_entities([RainExpected(c), WarningActive(c)])


class RainExpected(CenterEntity, BinarySensorEntity):
    """An, wenn es gerade trocken ist, aber innerhalb des eingestellten Zeitraums regnen soll."""

    def __init__(self, center) -> None:
        super().__init__(center, "binary_sensor", "rain_expected")

    @property
    def is_on(self) -> bool:
        return bool(self.center.rain.get("expected"))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"minutes": self.center.rain.get("minutes_to_rain")}


class WarningActive(CenterEntity, BinarySensorEntity):
    _attr_device_class = BinarySensorDeviceClass.SAFETY

    def __init__(self, center) -> None:
        super().__init__(center, "binary_sensor", "warning_active")

    @property
    def is_on(self) -> bool:
        return self.center.summary()["level"] >= self.center.settings["warn_min_level"]
