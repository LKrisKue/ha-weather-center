"""Wetter-Entität fürs Zuhause – für Dashboards, Widgets und Automationen."""

from __future__ import annotations

from datetime import datetime
from typing import Any

from homeassistant.components.weather import Forecast, WeatherEntity, WeatherEntityFeature
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from . import WeatherConfigEntry
from .const import OPEN_METEO
from .entity import CenterEntity

# Name in Home Assistant → Name in unseren Daten
FORECAST_KEYS = {
    "condition": "condition",
    "native_temperature": "temperature",
    "native_templow": "templow",
    "native_apparent_temperature": "apparent_temperature",
    "native_dew_point": "dew_point",
    "native_precipitation": "precipitation",
    "precipitation_probability": "precipitation_probability",
    "native_pressure": "pressure",
    "native_wind_speed": "wind_speed",
    "native_wind_gust_speed": "wind_gust_speed",
    "wind_bearing": "wind_bearing",
    "humidity": "humidity",
    "cloud_coverage": "cloud_coverage",
    "uv_index": "uv_index",
}


async def async_setup_entry(
    hass: HomeAssistant, entry: WeatherConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([HomeWeather(entry.runtime_data)])


def _utc(stamp: str) -> str:
    """Home Assistant erwartet UTC; Tage ohne Zeitzone meinen den Mittag vor Ort."""
    when: datetime | None = dt_util.parse_datetime(stamp)
    return dt_util.as_utc(when).isoformat() if when else stamp


class HomeWeather(CenterEntity, WeatherEntity):
    _attr_supported_features = WeatherEntityFeature.FORECAST_DAILY | WeatherEntityFeature.FORECAST_HOURLY

    def __init__(self, center) -> None:
        super().__init__(center, "weather", "home")
        self._seen: float | None = None

    @callback
    def _handle_update(self) -> None:
        super()._handle_update()
        # Vorhersagen nur weitergeben, wenn wirklich neu geladen wurde
        if (stamp := self.center.updated.get("weather")) != self._seen:
            self._seen = stamp
            self.hass.async_create_task(self.async_update_listeners(None))

    def _now(self, key: str, default: Any = None) -> Any:
        value = self.center.weather.get(key)
        return default if value is None else value

    @property
    def available(self) -> bool:
        return bool(self.center.weather.get("condition"))

    @property
    def attribution(self) -> str:
        if self.center.settings["weather_entity"] == OPEN_METEO:
            return "Open-Meteo.com (CC BY 4.0)"
        return f"Übernommen aus {self.center.settings['weather_entity']}"

    @property
    def condition(self) -> str | None:
        return self._now("condition")

    @property
    def native_temperature(self) -> float | None:
        return self._now("temperature")

    @property
    def native_apparent_temperature(self) -> float | None:
        return self._now("apparent_temperature")

    @property
    def native_dew_point(self) -> float | None:
        return self._now("dew_point")

    @property
    def humidity(self) -> float | None:
        return self._now("humidity")

    @property
    def native_pressure(self) -> float | None:
        return self._now("pressure")

    @property
    def native_wind_speed(self) -> float | None:
        return self._now("wind_speed")

    @property
    def native_wind_gust_speed(self) -> float | None:
        return self._now("wind_gust_speed")

    @property
    def wind_bearing(self) -> float | str | None:
        return self._now("wind_bearing")

    @property
    def cloud_coverage(self) -> float | None:
        return self._now("cloud_coverage")

    @property
    def uv_index(self) -> float | None:
        return self._now("uv_index")

    @property
    def native_visibility(self) -> float | None:
        return self._now("visibility")

    @property
    def native_temperature_unit(self) -> str:
        return self._now("temperature_unit", "°C")

    @property
    def native_pressure_unit(self) -> str:
        return self._now("pressure_unit", "hPa")

    @property
    def native_wind_speed_unit(self) -> str:
        return self._now("wind_speed_unit", "km/h")

    @property
    def native_visibility_unit(self) -> str:
        return self._now("visibility_unit", "km")

    @property
    def native_precipitation_unit(self) -> str:
        return self._now("precipitation_unit", "mm")

    @staticmethod
    def _forecast(items: list[dict[str, Any]]) -> list[Forecast]:
        return [
            Forecast(
                datetime=_utc(item["datetime"]),
                **{ha: item[ours] for ha, ours in FORECAST_KEYS.items() if item.get(ours) is not None},
            )
            for item in items
            if item.get("datetime")
        ]

    async def async_forecast_daily(self) -> list[Forecast]:
        return self._forecast(self.center.daily)

    async def async_forecast_hourly(self) -> list[Forecast]:
        return self._forecast(self.center.hourly)
