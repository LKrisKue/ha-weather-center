"""Sensoren: Regen jetzt, Minuten bis Regen, Warnungen."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import WeatherConfigEntry
from .entity import CenterEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: WeatherConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    c = entry.runtime_data
    async_add_entities([RainNow(c), MinutesToRain(c), WarningLevel(c), WarningCount(c)])


class RainNow(CenterEntity, SensorEntity):
    _attr_native_unit_of_measurement = "mm/h"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1

    def __init__(self, center) -> None:
        super().__init__(center, "sensor", "rain_now")

    @property
    def native_value(self) -> float | None:
        mmh = self.center.rain.get("mmh")
        return None if mmh is None else round(mmh, 2)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        r = self.center.rain
        return {"intensity": r.get("label"), "peak_next_hour_mmh": r.get("peak_mmh"), "forecast": self.center.series}


class MinutesToRain(CenterEntity, SensorEntity):
    """Minuten bis zum Regen. Leer, wenn in den nächsten zwei Stunden keiner kommt oder es schon regnet."""

    _attr_native_unit_of_measurement = "min"

    def __init__(self, center) -> None:
        super().__init__(center, "sensor", "minutes_to_rain")

    @property
    def native_value(self) -> int | None:
        return self.center.rain.get("minutes_to_rain")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        r = self.center.rain
        return {"raining": r.get("raining"), "minutes_to_dry": r.get("minutes_to_dry")}


class WarningLevel(CenterEntity, SensorEntity):
    """Höchste aktive Warnstufe 0–4 (0 = keine)."""

    def __init__(self, center) -> None:
        super().__init__(center, "sensor", "warning_level")

    @property
    def native_value(self) -> int:
        return self.center.summary()["level"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"warnings": [{k: w[k] for k in ("event", "headline", "level", "onset", "expires")} for w in self.center.warnings]}


class WarningCount(CenterEntity, SensorEntity):
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, center) -> None:
        super().__init__(center, "sensor", "warning_count")

    @property
    def native_value(self) -> int:
        return self.center.summary()["warning_count"]
