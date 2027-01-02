"""Kern des Wetter-Moduls: Wetter und Prognose aus der HA-Wetterentität, Radar und Warnungen vom DWD."""

from __future__ import annotations

import asyncio
import json
import logging
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any
from urllib.parse import quote

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util, slugify

from .const import (
    AIR_EVERY,
    CAPS_EVERY,
    CLIMATE_KEEP_DAYS,
    CLIMATE_NEAR_KM,
    ENTITY_PREFIX,
    DOMAIN,
    EVENT_UPDATED,
    CAPS_TIMEOUT,
    HTTP_TIMEOUT,
    LAYER_WMS_URL,
    MOVED_KM,
    MY_PLACE,
    NEAR_HOME_KM,
    OPEN_METEO,
    PLACE_EVERY,
    LEVEL_LABEL,
    NOWCAST_MAX_MIN,
    NOWCAST_STEP_MIN,
    RADAR_EVERY,
    STORAGE_VERSION,
    TICK_SECONDS,
    VERSION,
    WARN_EVERY,
    WEATHER_EVERY,
    WMS_URL,
)
from .logic import (
    feature_info_url,
    iso_z,
    max_level,
    nowcast_times,
    parse_capabilities,
    parse_feature_value,
    parse_time_dimension,
    parse_warnings,
    air_url,
    archive_url,
    bare_name,
    country_from,
    distance_km,
    geocode_url,
    is_quiet,
    meteo_url,
    parse_air,
    parse_climate,
    parse_geocode,
    parse_meteo,
    per_hour,
    town_from,
    warnings_at_urls,
    find_layer,
    pick_layer,
    parse_iso,
    radar_candidates,
    rain_summary,
    settings_from_options,
)

_LOGGER = logging.getLogger(__name__)

WEATHER_KEYS = (
    "temperature", "apparent_temperature", "humidity", "pressure", "wind_speed", "wind_gust_speed",
    "wind_bearing", "cloud_coverage", "visibility", "uv_index", "dew_point", "temperature_unit",
    "wind_speed_unit", "pressure_unit", "precipitation_unit", "visibility_unit",
)


class WeatherCenter:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self._store: Store = Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry.entry_id}")
        self.notified: dict[str, str] = {}
        self.rain_sent: dict[str, list[float]] = {}  # Handy → Ort des letzten Regen-Hinweises
        self._spots: dict[tuple[float, float, str], tuple[float, Any]] = {}
        self.weather: dict[str, Any] = {}
        self.hourly: list[dict[str, Any]] = []
        self.daily: list[dict[str, Any]] = []
        self.air: dict[str, Any] = {}
        self.rain: dict[str, Any] = {}
        self.series: list[dict[str, Any]] = []
        self.warnings: list[dict[str, Any]] = []
        self.layers: list[dict[str, Any]] = []
        self.radar_times: list[str] = []
        self.errors: dict[str, str] = {}
        self.updated: dict[str, float] = {}
        self._due: dict[str, float] = {}
        self._listeners: list[Callable[[], None]] = []
        self._unsub: Callable[[], None] | None = None
        self._lock = asyncio.Lock()
        self._places: dict[str, tuple[float, dict[str, Any]]] = {}
        self._place_locks: dict[str, asyncio.Lock] = {}
        self._mine: dict[str, tuple[float, dict[str, Any]]] = {}  # Nutzer → zuletzt gezeigter eigener Standort
        self.climate: dict[str, dict[str, Any]] = {}  # "52.4,13.6" → {"at": …, "high": {"01-02": 3.9, …}}
        self._climate_retry: dict[str, float] = {}
        self.normal_high: float | None = None

    # ------------------------------------------------------------------ Lebenszyklus

    async def async_start(self) -> None:
        data = await self._store.async_load() or {}
        self.notified = {k: str(v) for k, v in data.get("notified", {}).items()}
        self.rain_sent = dict(data.get("rain_sent") or {})
        self.climate = dict(data.get("climate") or {})
        await self.async_refresh(force=True)
        self._unsub = async_track_time_interval(self.hass, self._tick, timedelta(seconds=TICK_SECONDS))

    async def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None
        await self._store.async_save(self._dump())

    def _dump(self) -> dict[str, Any]:
        return {"notified": self.notified, "rain_sent": self.rain_sent, "climate": self.climate}

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(listener)

        def remove() -> None:
            if listener in self._listeners:
                self._listeners.remove(listener)

        return remove

    @callback
    def _changed(self) -> None:
        self._store.async_delay_save(self._dump, 30)
        for listener in list(self._listeners):
            listener()
        self.hass.bus.async_fire(EVENT_UPDATED)

    async def _tick(self, now: datetime | None = None) -> None:
        await self.async_refresh()

    @property
    def settings(self) -> dict[str, Any]:
        return settings_from_options(
            dict(self.entry.options), self.hass.config.latitude, self.hass.config.longitude
        )

    def _write_options(self, patch: dict[str, Any]) -> None:
        self.hass.config_entries.async_update_entry(self.entry, options={**dict(self.entry.options), **patch})

    # ------------------------------------------------------------------ Abruf

    async def _fetch(self, url: str, *, as_json: bool, timeout: int = HTTP_TIMEOUT) -> Any:
        session = async_get_clientsession(self.hass)
        async with asyncio.timeout(timeout):
            resp = await session.get(url, headers={"User-Agent": f"HomeAssistant weather_center/{VERSION}"})
            resp.raise_for_status()
            return json.loads(await resp.text()) if as_json else await resp.text()

    def _ok(self, key: str) -> None:
        self.errors.pop(key, None)
        self.updated[key] = dt_util.now().timestamp()

    def _fail(self, key: str, err: Exception) -> None:
        self.errors[key] = f"{type(err).__name__}: {err}"[:200]
        _LOGGER.debug("Abruf %s fehlgeschlagen: %s", key, err)

    def _due_now(self, key: str, every: int, now: float, force: bool) -> bool:
        if force or now >= self._due.get(key, 0):
            self._due[key] = now + every
            return True
        return False

    async def async_refresh(self, force: bool = False) -> None:
        async with self._lock:
            now = dt_util.now().timestamp()
            if self._due_now("weather", WEATHER_EVERY, now, force):
                await self._refresh_weather()
                cfg = self.settings
                self.normal_high = await self._normal_high(cfg["latitude"], cfg["longitude"], self.daily)
            if self._due_now("caps", CAPS_EVERY, now, force):
                await self._refresh_caps()
            if self._due_now("radar", RADAR_EVERY, now, force):
                await self._refresh_radar()
            if self._due_now("air", AIR_EVERY, now, force):
                await self._refresh_air()
            if self._due_now("warnings", WARN_EVERY, now, force):
                await self._refresh_warnings()
            self._changed()
        await self._notify_changes()

    # ------------------------------------------------------------------ Wetter

    async def _refresh_weather(self) -> None:
        entity = self.settings["weather_entity"]
        if not entity:
            self.weather, self.hourly, self.daily = {}, [], []
            self.errors["weather"] = "Keine Wetterentität gewählt"
            return
        if entity == OPEN_METEO:
            cfg = self.settings
            try:
                data = parse_meteo(
                    await self._fetch(meteo_url(cfg["latitude"], cfg["longitude"]), as_json=True), dt_util.now()
                )
            except Exception as err:  # noqa: BLE001 - die letzten Werte bleiben stehen
                self._fail("weather", err)
                self._due["weather"] = dt_util.now().timestamp() + 120
                return
            self.weather = {**data["weather"], "name": "Zuhause"}
            self.hourly, self.daily = data["hourly"], data["daily"]
            for key in ("forecast_hourly", "forecast_daily"):
                self.errors.pop(key, None)
            self._ok("weather")
            return
        if entity == f"weather.{ENTITY_PREFIX}_home":
            self.errors["weather"] = "Die eigene Entität kann nicht ihre Quelle sein"
            return
        state = self.hass.states.get(entity)
        if state is None or state.state in ("unavailable", "unknown"):
            self.errors["weather"] = f"{entity} ist nicht verfügbar"
            return
        attrs = dict(state.attributes)
        self.weather = {"entity_id": entity, "condition": state.state, "name": attrs.get("friendly_name", entity)}
        self.weather.update({k: attrs[k] for k in WEATHER_KEYS if k in attrs})
        for kind, attr in (("hourly", "hourly"), ("daily", "daily")):
            try:
                resp = await self.hass.services.async_call(
                    "weather", "get_forecasts", {"type": kind}, target={"entity_id": entity},
                    blocking=True, return_response=True,
                )
                items = (resp or {}).get(entity, {}).get("forecast", [])
                setattr(self, attr, [dict(i) for i in items][: 48 if kind == "hourly" else 10])
            except Exception as err:  # noqa: BLE001 - nicht jede Entität kann jeden Typ
                setattr(self, attr, [])
                self._fail(f"forecast_{kind}", err)
        self._ok("weather")

    async def _normal_high(self, lat: float, lon: float, daily: list[dict[str, Any]]) -> float | None:
        """Üblicher Höchstwert für heute. Die Archivdaten werden nur alle paar Monate je Gegend geholt."""
        now = dt_util.now()
        stamp = now.timestamp()

        def near() -> dict[str, Any] | None:
            for key, item in self.climate.items():
                if stamp - item["at"] < CLIMATE_KEEP_DAYS * 86400:
                    if distance_km(lat, lon, *map(float, key.split(","))) < CLIMATE_NEAR_KM:
                        return item
            return None

        item, key = near(), f"{lat:.1f},{lon:.1f}"
        if item is None and stamp >= self._climate_retry.get(key, 0):
            self._climate_retry[key] = stamp + 3600
            try:
                high = parse_climate(await self._fetch(archive_url(lat, lon, now), as_json=True))
                item = {"at": stamp, "high": high}
                self.climate[key] = item
                for old in sorted(self.climate, key=lambda k: self.climate[k]["at"])[:-15]:
                    del self.climate[old]
            except Exception as err:  # noqa: BLE001 - dann fehlt nur der Vergleich
                _LOGGER.debug("Durchschnittswerte nicht abrufbar: %s", err)
        day = str(daily[0].get("datetime", "")) if daily else ""
        return item["high"].get(day[5:10]) if item else None

    # ------------------------------------------------------------------ Ebenen und Radar

    async def _refresh_caps(self) -> None:
        try:
            xml = await self._fetch(f"{WMS_URL}?service=WMS&version=1.3.0&request=GetCapabilities", as_json=False,
                                    timeout=CAPS_TIMEOUT)
            self.layers = radar_candidates(parse_capabilities(xml))
            self._ok("caps")
        except Exception as err:  # noqa: BLE001
            self._fail("caps", err)

    @property
    def radar_layer(self) -> str:
        return pick_layer(self.layers, self.settings["radar_layer"])

    async def _layer_times(self) -> list[datetime]:
        """Zeitschritte frisch holen: Sie wandern alle fünf Minuten weiter, die Ebenenliste ist Stunden alt."""
        name = self.radar_layer
        url = LAYER_WMS_URL.format(layer=quote(bare_name(name)))
        try:
            xml = await self._fetch(f"{url}?service=WMS&version=1.3.0&request=GetCapabilities", as_json=False)
            layer = find_layer(parse_capabilities(xml), name)
            if layer and layer.get("time"):
                return parse_time_dimension(layer["time"])
        except Exception as err:  # noqa: BLE001 - dann eben über die Gesamtliste
            _LOGGER.debug("Zeitschritte für %s nicht einzeln abrufbar: %s", name, err)
        if dt_util.now().timestamp() - self.updated.get("caps", 0) > RADAR_EVERY / 2:
            await self._refresh_caps()
        layer = find_layer(self.layers, name)
        return parse_time_dimension(layer["time"]) if layer and layer.get("time") else []

    def _radar_steps(self, times: list[datetime], now: datetime) -> list[datetime | None]:
        steps: list[datetime | None]
        if times and self.settings["nowcast"]:
            steps = list(nowcast_times(times, now, NOWCAST_STEP_MIN, NOWCAST_MAX_MIN))
        elif times:
            steps = [t for t in times if t <= now][-1:]
        else:
            steps = [None]  # keine Zeitangabe bekannt: einfach den neuesten Stand fragen
        return steps

    async def _radar_points(
        self, layer: str, lat: float, lon: float, steps: list[datetime | None], now: datetime
    ) -> tuple[list[tuple[datetime, float]], Exception | None]:
        """Radarwerte an einem Punkt, wenige Abfragen gleichzeitig."""
        scale = self.settings["value_scale"] * per_hour(layer)
        gate = asyncio.Semaphore(3)

        async def one(when: datetime | None) -> tuple[datetime, float]:
            async with gate:
                payload = await self._fetch(feature_info_url(layer, lat, lon, when), as_json=True)
            # „kein Treffer“ heißt bei den Radarebenen meist: kein Niederschlag
            return when or now, (parse_feature_value(payload) or 0.0) * scale

        results = await asyncio.gather(*(one(w) for w in steps), return_exceptions=True)
        failed = next((x for x in results if isinstance(x, Exception)), None)
        return [x for x in results if not isinstance(x, BaseException)], failed

    async def _refresh_radar(self) -> None:
        cfg = self.settings
        now = dt_util.now()
        times = await self._layer_times()
        layer = self.radar_layer
        self.radar_times = [iso_z(t) for t in times if t >= now - timedelta(minutes=90)
                            and t <= now + timedelta(minutes=NOWCAST_MAX_MIN)]
        steps = self._radar_steps(times, now)
        points, failed = await self._radar_points(layer, cfg["latitude"], cfg["longitude"], steps, now)
        if not points:
            if failed:
                self._fail("radar", failed)
            return
        self.series = [{"time": iso_z(t), "mmh": round(v, 2)} for t, v in points]
        self.rain = rain_summary(points, now, cfg["rain_threshold"], cfg["rain_horizon"])
        self._ok("radar")

    # ------------------------------------------------------------------ Weitere Orte

    async def async_find_place(self, query: str) -> list[dict[str, Any]]:
        if len((query or "").strip()) < 2:
            return []
        return parse_geocode(await self._fetch(geocode_url(query), as_json=True))

    async def async_place(self, place_id: str) -> dict[str, Any] | None:
        """Alles für einen gespeicherten Ort, in derselben Form wie as_dict()."""
        place = next((p for p in self.settings["places"] if p["id"] == place_id), None)
        return None if place is None else await self._place_data(place_id, place_id, place)

    async def async_my_place(self, user_id: str) -> dict[str, Any]:
        """Wetter dort, wo der angemeldete Nutzer gerade ist. „here“ ist leer, wenn Home Assistant das nicht weiß."""
        place = self._user_place(user_id)
        if place is None or place["home"]:
            return {**self.as_dict(), "here": place and {"name": place["name"], "home": True}}
        now = dt_util.now().timestamp()
        at, last = self._mine.get(user_id, (0.0, {}))
        # Unterwegs nicht bei jedem Kilometer alles neu laden
        if last and now - at < PLACE_EVERY and distance_km(
            last["latitude"], last["longitude"], place["latitude"], place["longitude"]
        ) < NEAR_HOME_KM:
            place = last
        else:
            self._mine[user_id] = (now, place)
        for key in [k for k, v in self._places.items() if k.startswith(f"{MY_PLACE}:") and now - v[0] > 3600]:
            self._places.pop(key)
            self._place_locks.pop(key, None)
        data = await self._place_data(f"{MY_PLACE}:{place['latitude']},{place['longitude']}", MY_PLACE, place)
        return {**data, "here": {"name": place["name"], "home": False, "country": place["country"]}}

    async def _place_data(self, key: str, place_id: str, place: dict[str, Any]) -> dict[str, Any]:
        """Zehn Minuten zwischengespeichert."""
        async with self._place_locks.setdefault(key, asyncio.Lock()):
            at, data = self._places.get(key, (0.0, {}))
            now = dt_util.now().timestamp()
            if not data or now - at >= PLACE_EVERY:
                data = await self._load_place(place, data)
                # nach einem Fehler schon nach einer Minute erneut versuchen
                self._places[key] = (now - (PLACE_EVERY - 60 if data["errors"] else 0), data)
        base = self.as_dict()
        return {**base, **data, "place": place_id,
                "radar": {**base["radar"], "lat": place["latitude"], "lon": place["longitude"]}}

    async def _load_place(self, place: dict[str, Any], old: dict[str, Any]) -> dict[str, Any]:
        lat, lon = place["latitude"], place["longitude"]
        cfg, now = self.settings, dt_util.now()
        errors: dict[str, str] = {}
        out: dict[str, Any] = {"weather": old.get("weather", {}), "hourly": old.get("hourly", []),
                               "daily": old.get("daily", []), "air": old.get("air", {}), "rain": {}, "series": [], "warnings": [],
                               "warning_level": 0, "normal_high": old.get("normal_high"), "errors": errors}

        def note(key: str, err: Exception) -> None:
            errors[key] = f"{type(err).__name__}: {err}"[:200]

        async def forecast() -> None:
            try:
                out.update(parse_meteo(await self._fetch(meteo_url(lat, lon), as_json=True), now))
                out["weather"]["name"] = place["name"]
            except Exception as err:  # noqa: BLE001
                note("weather", err)
            out["normal_high"] = await self._normal_high(lat, lon, out["daily"])

        async def air() -> None:
            try:
                out["air"] = parse_air(await self._fetch(air_url(lat, lon), as_json=True), now)
            except Exception as err:  # noqa: BLE001
                note("air", err)

        async def radar() -> None:
            times = [t for t in (parse_iso(x) for x in self.radar_times) if t]
            points, failed = await self._radar_points(self.radar_layer, lat, lon, self._radar_steps(times, now), now)
            if points:
                out["series"] = [{"time": iso_z(t), "mmh": round(v, 2)} for t, v in points]
                out["rain"] = rain_summary(points, now, cfg["rain_threshold"], cfg["rain_horizon"])
            elif failed:
                note("radar", failed)

        async def warn() -> None:
            try:
                out["warnings"] = await self._warnings_at(lat, lon)
                out["warning_level"] = max_level(out["warnings"])
            except Exception as err:  # noqa: BLE001
                note("warnings", err)

        # Radarwerte und Warnungen des DWD gelten nur für Deutschland.
        await asyncio.gather(forecast(), air(), *((radar(), warn()) if place["country"] == "DE" else ()))
        return out

    # ------------------------------------------------------------------ Warnungen

    async def _refresh_air(self) -> None:
        cfg = self.settings
        try:
            url = air_url(cfg["latitude"], cfg["longitude"])
            self.air = parse_air(await self._fetch(url, as_json=True), dt_util.now())
            self._ok("air")
        except Exception as err:  # noqa: BLE001 - die letzten Werte bleiben stehen
            self._fail("air", err)
            self._due["air"] = dt_util.now().timestamp() + 600

    async def _warnings_at(self, lat: float, lon: float) -> list[dict[str, Any]]:
        parts = await asyncio.gather(*(self._fetch(u, as_json=True) for u in warnings_at_urls(lat, lon)))
        return parse_warnings({"features": [f for part in parts for f in part.get("features") or []]}, dt_util.now())

    async def _refresh_warnings(self) -> None:
        cfg = self.settings
        try:
            self.warnings = await self._warnings_at(cfg["latitude"], cfg["longitude"])
            self._ok("warnings")
        except Exception as err:  # noqa: BLE001
            self._fail("warnings", err)

    # ------------------------------------------------------------------ Hinweise

    def _phone_place(self, target: str) -> dict[str, Any]:
        """Wo ist das Handy gerade? Ohne brauchbaren Standort gilt das Zuhause."""
        cfg = self.settings
        home = {"name": "Zuhause", "latitude": cfg["latitude"], "longitude": cfg["longitude"], "home": True}
        if not cfg["follow_phone"]:
            return home
        entry = next(
            (e for e in self.hass.config_entries.async_entries("mobile_app")
             if slugify(f"mobile_app_{e.data.get('device_name')}") == target),
            None,
        )
        return home if entry is None else self._entry_place(entry, home)

    def _user_place(self, user_id: str) -> dict[str, Any] | None:
        """Standort der Person, die zu diesem Nutzer gehört. None, wenn es keine mit Standort gibt."""
        cfg = self.settings
        home = {"name": "Zuhause", "latitude": cfg["latitude"], "longitude": cfg["longitude"], "home": True}
        person = next((s for s in self.hass.states.async_all("person") if s.attributes.get("user_id") == user_id), None)
        if person is None or person.state in ("unavailable", "unknown"):
            return None
        source = er.async_get(self.hass).async_get(person.attributes.get("source") or "")
        entry = self.hass.config_entries.async_get_entry(source.config_entry_id or "") if source else None
        if entry is not None and entry.domain == "mobile_app":
            return self._entry_place(entry, home)
        return self._located(person, None, {}, home)

    def _entry_place(self, entry: ConfigEntry, home: dict[str, Any]) -> dict[str, Any]:
        """Standort eines Handys mit der Home-Assistant-App."""
        tracker = town = None
        address: dict[str, Any] = {}
        registry = er.async_get(self.hass)
        for ent in er.async_entries_for_config_entry(registry, entry.entry_id):
            state = self.hass.states.get(ent.entity_id)
            if state is None or state.state in ("unavailable", "unknown"):
                continue
            if ent.entity_id.startswith("device_tracker."):
                tracker = state
            elif ent.unique_id.endswith("geocoded_location"):
                address = dict(state.attributes)
                town = town_from(state.state, address)
        return self._located(tracker, town, address, home)

    def _located(self, tracker: Any, town: str | None, address: dict[str, Any], home: dict[str, Any]) -> dict[str, Any]:
        if tracker is None or tracker.state == "home":
            return home
        lat, lon = tracker.attributes.get("latitude"), tracker.attributes.get("longitude")
        if lat is None or lon is None or distance_km(lat, lon, home["latitude"], home["longitude"]) < NEAR_HOME_KM:
            return home
        # Auf rund einen Kilometer gerundet: reicht für das Wetter und verrät keine Adresse.
        place = {"latitude": round(lat, 2), "longitude": round(lon, 2), "home": False,
                 "country": country_from(address, lat, lon)}
        saved = next((p["name"] for p in self.settings["places"]
                      if distance_km(lat, lon, p["latitude"], p["longitude"]) < 10), None)
        zone = tracker.state if tracker.state != "not_home" else None
        return {**place, "name": zone or town or saved or "Aktueller Standort"}

    async def _spot(self, place: dict[str, Any], kind: str, every: float, load: Callable[[], Any]) -> Any:
        """Werte für einen Ort unterwegs, kurz zwischengespeichert. Handys am selben Ort teilen sie sich."""
        key = (place["latitude"], place["longitude"], kind)
        now = dt_util.now().timestamp()
        self._spots = {k: v for k, v in self._spots.items() if now - v[0] < 3600}
        if key not in self._spots or now - self._spots[key][0] >= every:
            self._spots[key] = (now, await load())
        return self._spots[key][1]

    async def _rain_at(self, place: dict[str, Any]) -> dict[str, Any]:
        now, cfg = dt_util.now(), self.settings
        times = [t for t in (parse_iso(x) for x in self.radar_times) if t]
        points, failed = await self._radar_points(
            self.radar_layer, place["latitude"], place["longitude"], self._radar_steps(times, now), now
        )
        if not points:
            raise failed or ValueError("keine Radarwerte")
        return rain_summary(points, now, cfg["rain_threshold"], cfg["rain_horizon"])

    async def _notify_changes(self) -> None:
        cfg = self.settings
        if not cfg["notify"]:
            return
        now = dt_util.now()
        # Nachtruhe nur beim direkten Versand, die Benachrichtigungs-Zentrale hat eine eigene. Nichts wird vergessen:
        # Was nach der Ruhe noch gilt, kommt dann. Ab Stufe 3 wird immer sofort gemeldet.
        quiet = bool(cfg["notify_targets"]) and cfg["quiet_night"] and is_quiet(now.hour)
        # Nachricht → Empfänger; gleiche Nachrichten gehen gesammelt hinaus. None = ohne Handy-Auswahl
        outbox: dict[tuple[str, str, str, bool], list[str | None]] = {}
        for target in cfg["notify_targets"] or [None]:
            if target:
                place = self._phone_place(target)
            else:
                place = {"name": "Zuhause", "latitude": cfg["latitude"], "longitude": cfg["longitude"], "home": True}
            warnings, rain = self.warnings, self.rain
            if not place["home"]:
                try:
                    lat, lon = place["latitude"], place["longitude"]
                    warnings = rain = None
                    if cfg["notify_warnings"]:
                        warnings = await self._spot(place, "warn", WARN_EVERY, lambda: self._warnings_at(lat, lon))
                    if cfg["notify_rain"] and not quiet:
                        rain = await self._spot(place, "rain", RADAR_EVERY, lambda: self._rain_at(place))
                except Exception as err:  # noqa: BLE001 - nächste Minute erneut
                    _LOGGER.debug("Wetter für %s nicht abrufbar: %s", place["name"], err)
            for w in (warnings or []) if cfg["notify_warnings"] else []:
                key = f"{target}|{w['id']}" if target else w["id"]
                if key in self.notified or w["id"] in self.notified or w["level"] < cfg["warn_min_level"]:
                    continue
                if quiet and w["level"] < 3:
                    continue
                self.notified[key] = w["expires"] or (now + timedelta(days=2)).isoformat()
                title = f"{place['name']}: {LEVEL_LABEL.get(w['level'], 'Warnung')}"
                msg = (title, w["headline"] or w["event"], f"wc_warn_{w['id']}", w["level"] >= 3)
                outbox.setdefault(msg, []).append(target)
            if cfg["notify_rain"] and rain:
                self._note_rain(target, place, rain, quiet, outbox)
        # abgelaufene vergessen, damit die Liste klein bleibt
        self.notified = {k: v for k, v in self.notified.items() if not (t := parse_iso(v)) or t > now}
        for (title, message, tag, urgent), targets in outbox.items():
            await self._send("weather", title, message, tag, urgent, [t for t in targets if t])

    def _note_rain(
        self, target: str | None, place: dict[str, Any], rain: dict[str, Any], quiet: bool,
        outbox: dict[tuple[str, str, str, bool], list[str | None]],
    ) -> None:
        """Einmal je Regen und Ort. Wer weiterreist, bekommt am neuen Ort wieder einen Hinweis."""
        key = target or "home"
        last = self.rain_sent.get(key)
        if last and distance_km(*last, place["latitude"], place["longitude"]) > MOVED_KM:
            last = None
        if rain.get("expected"):
            if not last and not quiet:
                self.rain_sent[key] = [place["latitude"], place["longitude"]]
                text = f"In etwa {rain.get('minutes_to_rain')} Minuten beginnt es zu regnen."
                outbox.setdefault((f"{place['name']}: Regen kommt", text, "wc_rain", False), []).append(target)
        elif not rain.get("raining"):
            self.rain_sent.pop(key, None)

    async def _push(self, title: str, message: str, tag: str, urgent: bool, targets: list[str]) -> int:
        """Direkt an die gewählten Handys. Gibt zurück, wie viele Nachrichten angenommen wurden."""
        data: dict[str, Any] = {"tag": tag, "url": "/wetter", "clickAction": "/wetter", "group": "wetter"}
        if urgent:
            data["push"] = {"interruption-level": "time-sensitive"}
        sent = 0
        for target in targets:
            try:
                await self.hass.services.async_call(
                    "notify", target, {"title": title, "message": message, "data": dict(data)}, blocking=True
                )
                sent += 1
            except Exception as err:  # noqa: BLE001 - ein fehlendes Handy darf die anderen nicht aufhalten
                _LOGGER.warning("Hinweis an notify.%s nicht gesendet: %s", target, err)
        return sent

    async def async_test_push(self) -> int:
        sent = 0
        for target in self.settings["notify_targets"]:
            name = self._phone_place(target)["name"]
            sent += await self._push(f"{name}: Test", f"Hinweise kommen an. Verwendeter Ort: {name}.", "wc_test", False, [target])
        return sent

    async def _send(
        self, category: str, title: str, message: str, tag: str, urgent: bool, targets: list[str]
    ) -> None:
        if targets and await self._push(title, message, tag, urgent, targets):
            return
        try:
            if self.hass.services.has_service("notification_center", "send"):
                await self.hass.services.async_call(
                    "notification_center", "send",
                    {"category": category, "title": title, "message": message, "tag": tag,
                     "url": "/wetter", "urgent": urgent},
                    blocking=True,
                )
            else:
                await self.hass.services.async_call(
                    "persistent_notification", "create",
                    {"title": title, "message": message, "notification_id": tag}, blocking=True,
                )
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Hinweis konnte nicht gesendet werden: %s", err)

    # ------------------------------------------------------------------ Befehle aus dem Panel

    def save_settings(self, patch: dict[str, Any]) -> None:
        keys = (
            "weather_entity", "latitude", "longitude", "radar_layer", "nowcast", "rain_horizon",
            "rain_threshold", "value_scale", "warn_min_level", "notify",
            "notify_warnings", "notify_rain", "map_zoom", "places", "notify_targets", "quiet_night", "follow_phone",
        )
        self._write_options({k: patch[k] for k in keys if k in patch})
        self.hass.async_create_task(self.async_refresh(force=True))

    # ------------------------------------------------------------------ Darstellung

    def summary(self) -> dict[str, Any]:
        active = [w for w in self.warnings if w["active"]]
        return {
            "level": max_level(self.warnings),
            "warning_count": len(active),
            "rain": self.rain,
        }

    def as_dict(self) -> dict[str, Any]:
        cfg = self.settings
        return {
            "version": VERSION,
            "settings": cfg,
            "weather": self.weather,
            "hourly": self.hourly,
            "daily": self.daily,
            "normal_high": self.normal_high,
            "air": self.air,
            "rain": self.rain,
            "series": self.series,
            "warnings": self.warnings,
            "warning_level": max_level(self.warnings),
            "radar": {"layer": self.radar_layer, "times": self.radar_times, "wms": WMS_URL,
                      "lat": cfg["latitude"], "lon": cfg["longitude"], "zoom": cfg["map_zoom"]},
            "layers": self.layers,
            "errors": self.errors,
            "updated": self.updated,
        }
