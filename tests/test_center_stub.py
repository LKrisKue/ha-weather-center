"""Koordinator mit Home-Assistant-Attrappen: Wetter, Radar, Warnungen, Hinweise."""

from __future__ import annotations

import asyncio
import json
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace

from conftest import install

UTC = timezone.utc
CLOCK = {"now": datetime(2026, 12, 31, 12, 0, tzinfo=UTC), "session": None}
install(CLOCK)

from wc.coordinator import WeatherCenter  # noqa: E402


class Resp:
    def __init__(self, body, status=200):
        self.body, self.status = body, status

    def raise_for_status(self):
        if self.status >= 400:
            raise RuntimeError(f"HTTP {self.status}")

    async def text(self):
        return self.body if isinstance(self.body, str) else json.dumps(self.body)


class Session:
    """Antwortet je nach Teil der Adresse; protokolliert alle Abrufe."""

    def __init__(self):
        self.routes = []  # (Teilstring, Antwort oder Funktion)
        self.calls = []

    def add(self, part, body, status=200):
        self.routes.append((part, body, status))

    async def get(self, url, headers=None):
        self.calls.append(url)
        for part, body, status in reversed(self.routes):  # zuletzt Hinzugefügtes gewinnt
            if part in url:
                return Resp(body(url) if callable(body) else body, status)
        return Resp("nicht gefunden", 404)


CAPS = """<WMS_Capabilities xmlns="http://www.opengis.net/wms"><Capability><Layer>
<Layer><Name>dwd:Niederschlagsradar</Name><Title>Radar</Title>
<Dimension name="time">2026-12-31T11:00:00.000Z/2026-12-31T14:00:00.000Z/PT5M</Dimension></Layer></Layer></Capability></WMS_Capabilities>"""


def value_for(url):
    """Trocken bis 12:20, danach Regen – je nach TIME in der Adresse."""
    import re
    from urllib.parse import unquote

    m = re.search(r"time=([^&]+)", url)
    minute = 0
    if m:
        d = datetime.fromisoformat(unquote(m.group(1)).replace("Z", "+00:00"))
        minute = int((d - datetime(2026, 12, 31, 12, 0, tzinfo=UTC)).total_seconds() // 60)
    v = 0.0 if minute < 20 else 0.125  # mm in fünf Minuten = 1,5 mm/h
    return {"features": [{"properties": {"GRAY_INDEX": v}}]}


class Services:
    def __init__(self):
        self.calls = []
        self.have = {("notification_center", "send")}
        self.forecast_fail = False

    def has_service(self, d, s):
        return (d, s) in self.have

    async def async_call(self, domain, service, data, blocking=False, target=None, return_response=False):
        if (domain, service) == ("weather", "get_forecasts"):
            if self.forecast_fail:
                raise RuntimeError("nicht unterstützt")
            return {"weather.berlin": {"forecast": [{"datetime": "x", "temperature": 3, "condition": "rainy"}] * 3}}
        self.calls.append((domain, service, data))


class Hass:
    def __init__(self):
        self.config = SimpleNamespace(latitude=52.4, longitude=13.6)
        self.states = SimpleNamespace(get=self._state)
        self.services = Services()
        self.bus = SimpleNamespace(async_fire=lambda n: None)
        self.config_entries = SimpleNamespace(async_update_entry=self._update)
        self.tasks = []
        self.entity = SimpleNamespace(
            state="rainy", attributes={"friendly_name": "Berlin", "temperature": 3.0, "humidity": 90, "junk": 1}
        )

    def _state(self, eid):
        return self.entity if eid == "weather.berlin" else None

    def _update(self, entry, options=None):
        entry.options = options

    def async_create_task(self, coro):
        self.tasks.append(coro)

    async def settle(self):
        while self.tasks:
            await self.tasks.pop(0)


def make(options=None):
    session = Session()
    session.add("GetCapabilities", CAPS)
    session.add("GetFeatureInfo", value_for)
    session.add("request=GetFeature&", {"features": []})
    CLOCK["session"] = session
    CLOCK["now"] = datetime(2026, 12, 31, 12, 0, tzinfo=UTC)
    hass = Hass()
    entry = SimpleNamespace(options={"weather_entity": "weather.berlin", **(options or {})},
                            entry_id="e1")
    return hass, entry, session, WeatherCenter(hass, entry)


def run(coro):
    return asyncio.run(coro)


def test_weather_and_forecasts():
    hass, entry, session, c = make()

    async def go():
        await c.async_refresh(force=True)
        assert c.weather["condition"] == "rainy" and c.weather["temperature"] == 3.0 and "junk" not in c.weather
        assert len(c.hourly) == 3 and len(c.daily) == 3
        assert "weather" not in c.errors

    run(go())


def test_forecast_failure_is_not_fatal():
    hass, entry, session, c = make()
    hass.services.forecast_fail = True

    async def go():
        await c.async_refresh(force=True)
        assert c.weather and c.hourly == [] and "forecast_hourly" in c.errors

    run(go())


def test_no_entity_and_unavailable_entity():
    hass, entry, session, c = make({"weather_entity": ""})

    async def go():
        await c.async_refresh(force=True)
        assert c.errors["weather"] and c.weather == {}
        entry.options = {"weather_entity": "weather.berlin"}
        hass.entity.state = "unavailable"
        await c.async_refresh(force=True)
        assert "nicht verfügbar" in c.errors["weather"]

    run(go())


def test_radar_nowcast_finds_rain_in_20_minutes():
    hass, entry, session, c = make()

    async def go():
        await c.async_refresh(force=True)
        assert c.layers and c.layers[0]["name"] == "dwd:Niederschlagsradar"
        r = c.rain
        assert not r["raining"] and r["minutes_to_rain"] == 20 and r["expected"]
        assert c.series[0]["mmh"] == 0.0 and c.series[-1]["mmh"] == 1.5
        info = [u for u in session.calls if "GetFeatureInfo" in u]
        assert 3 <= len(info) <= 14  # Raster statt jedem Fünf-Minuten-Schritt
        assert c.radar_times and c.radar_times[0] >= "2026-12-31T10:30"
        assert c.as_dict()["radar"]["layer"] == "dwd:Niederschlagsradar"

    run(go())


def test_radar_without_nowcast_asks_once():
    hass, entry, session, c = make({"nowcast": False})

    async def go():
        await c.async_refresh(force=True)
        assert len([u for u in session.calls if "GetFeatureInfo" in u]) == 1
        assert not c.rain["has_forecast"]

    run(go())


def test_radar_scale_and_unknown_times():
    hass, entry, session, c = make({"value_scale": 0.5})
    session.routes = [r for r in session.routes if r[0] != "GetCapabilities"]
    session.add("GetCapabilities", "kaputt")
    session.routes = [r for r in session.routes if r[0] != "GetFeatureInfo"]
    session.add("GetFeatureInfo", {"features": [{"properties": {"GRAY_INDEX": 4}}]})

    async def go():
        await c.async_refresh(force=True)
        assert c.rain["mmh"] == 24.0  # 4 × 12 × 0,5, einmal ohne TIME gefragt
        assert len([u for u in session.calls if "GetFeatureInfo" in u]) == 1
        assert "time=" not in [u for u in session.calls if "GetFeatureInfo" in u][0]

    run(go())


def test_radar_http_error_is_recorded():
    hass, entry, session, c = make()
    session.routes = [r for r in session.routes if r[0] != "GetFeatureInfo"]
    session.add("GetFeatureInfo", "Fehler", status=503)

    async def go():
        await c.async_refresh(force=True)
        assert "radar" in c.errors and c.rain == {}

    run(go())


WARN = {"features": [
    {"properties": {"IDENTIFIER": "w1", "EVENT": "STURM", "SEVERITY": "Severe", "HEADLINE": "Amtliche UNWETTERWARNUNG vor STURM",
                    "ONSET": "2026-12-31T10:00:00Z", "EXPIRES": "2026-12-31T20:00:00Z"}},
    {"properties": {"IDENTIFIER": "w2", "EVENT": "FROST", "SEVERITY": "Minor", "HEADLINE": "Frost",
                    "ONSET": "2026-12-31T10:00:00Z", "EXPIRES": "2026-12-31T20:00:00Z"}},
]}


def test_warnings_notify_once_and_only_from_min_level():
    hass, entry, session, c = make()
    session.routes = [r for r in session.routes if r[0] != "GetFeature&"]
    session.add("request=GetFeature&", WARN)

    async def go():
        await c.async_refresh(force=True)
        assert [w["id"] for w in c.warnings] == ["w1", "w2"] and c.summary()["level"] == 3
        sent = [x for x in hass.services.calls if x[0] == "notification_center"]
        assert len(sent) == 1 and sent[0][2]["urgent"] is True and sent[0][2]["category"] == "weather"
        assert "STURM" in sent[0][2]["message"]
        await c.async_refresh(force=True)
        assert len([x for x in hass.services.calls if x[0] == "notification_center"]) == 1  # nicht noch einmal
        # Warnung läuft ab -> wird vergessen, kommt sie wieder, gibt es einen neuen Hinweis
        session.routes = [r for r in session.routes if r[0] != "request=GetFeature&"]
        session.add("request=GetFeature&", {"features": []})
        await c.async_refresh(force=True)
        assert c.notified  # bis zum Ablauf gemerkt, auch wenn das Handy den Ort wechselt
        CLOCK["now"] = datetime(2027, 1, 2, tzinfo=UTC)
        await c._notify_changes()
        assert c.notified == {}

    run(go())


def test_warnings_need_no_id_and_notify_off():
    hass, entry, session, c = make()

    async def go():
        await c.async_refresh(force=True)
        assert "warnings" not in c.errors and c.warnings == []
        entry.options = {"weather_entity": "weather.berlin", "notify": False}
        session.add("bbox=13.59", WARN)
        await c.async_refresh(force=True)
        assert len(c.warnings) == 2 and not hass.services.calls

    run(go())


def test_rain_notice_is_opt_in_and_fires_once():
    hass, entry, session, c = make({"notify_rain": True})

    async def go():
        await c.async_refresh(force=True)
        sent = [x for x in hass.services.calls if x[0] == "notification_center" and x[2]["tag"] == "wc_rain"]
        assert len(sent) == 1 and "20 Minuten" in sent[0][2]["message"]
        await c.async_refresh(force=True)
        assert len([x for x in hass.services.calls if x[2].get("tag") == "wc_rain"]) == 1

    run(go())


def test_fallback_to_persistent_notification():
    hass, entry, session, c = make()
    hass.services.have.clear()
    session.add("request=GetFeature&", WARN)

    async def go():
        await c.async_refresh(force=True)
        assert hass.services.calls[0][:2] == ("persistent_notification", "create")

    run(go())


def test_save_settings_filters_keys_and_refreshes():
    hass, entry, session, c = make()

    async def go():
        c.save_settings({"rain_horizon": 90, "evil": 1})
        assert entry.options["rain_horizon"] == 90 and "evil" not in entry.options
        await hass.settle()
        assert c.rain  # frisch geladen

    run(go())


def test_refresh_respects_intervals():
    hass, entry, session, c = make()

    async def go():
        await c.async_refresh(force=True)
        n = len(session.calls)
        await c.async_refresh()  # nichts fällig
        assert len(session.calls) == n

    run(go())


def test_layer_name_without_workspace_still_has_times():
    """Der Dienst nennt die Ebene ohne „dwd:“ – früher blieb die Karte dann leer."""
    hass, entry, session, c = make()
    session.add("GetCapabilities", CAPS.replace("dwd:Niederschlagsradar", "Niederschlagsradar"))

    async def go():
        await c.async_refresh(force=True)
        assert c.radar_times and c.rain["minutes_to_rain"] == 20

    run(go())


def test_times_move_on_without_new_layer_list():
    hass, entry, session, c = make()

    async def go():
        await c.async_refresh(force=True)
        CLOCK["now"] = datetime(2026, 12, 31, 14, 0, tzinfo=UTC)
        session.add("/Niederschlagsradar/wms", CAPS.replace("T11:00", "T13:00").replace("T14:00", "T16:00"))
        await c.async_refresh()
        assert c.radar_times[-1].startswith("2026-12-31T16:00")

    run(go())


def test_times_fall_back_to_full_list():
    hass, entry, session, c = make()
    session.add("/Niederschlagsradar/wms", "weg", status=404)

    async def go():
        await c.async_refresh(force=True)
        assert c.radar_times

    run(go())


def test_unknown_layer_is_replaced():
    hass, entry, session, c = make()
    session.add("GetCapabilities", CAPS.replace("dwd:Niederschlagsradar", "Radar_rv_product_1x1km_ger"))

    async def go():
        await c.async_refresh(force=True)
        assert c.radar_layer == "Radar_rv_product_1x1km_ger" and c.radar_times

    run(go())


METEO = {
    "utc_offset_seconds": 3600,
    "current": {"time": "2026-12-31T13:00", "temperature_2m": 7.1, "apparent_temperature": 1.2, "weather_code": 61,
                "is_day": 1, "wind_speed_10m": 20, "wind_direction_10m": 230, "relative_humidity_2m": 80, "pressure_msl": 1001},
    "hourly": {"time": ["2026-12-31T11:00", "2026-12-31T13:00", "2026-12-31T14:00", "2027-01-01T00:00"],
               "temperature_2m": [5, 7, 6, 4], "weather_code": [3, 61, 0, 0], "is_day": [1, 1, 1, 0],
               "relative_humidity_2m": [70, 80, 90, None], "precipitation": [0, 0.4, 0, 0]},
    "daily": {"time": ["2026-12-31", "2027-01-01"], "weather_code": [61, 71], "temperature_2m_max": [8, 6],
              "temperature_2m_min": [4, None], "precipitation_hours": [3, 0], "sunshine_duration": [1200, 0]},
}
STUTTGART = {"name": "Stuttgart", "latitude": 48.78232, "longitude": 9.17702, "country": "DE", "region": "Baden-Württemberg"}


def test_places_are_cleaned_and_saved():
    hass, entry, session, c = make()
    session.add("geocoding-api", {"results": [{"name": "Stuttgart", "latitude": 48.78, "longitude": 9.18, "country_code": "DE",
                                              "admin1": "Baden-Württemberg", "country": "Deutschland"}, {"name": "ohne Ort"}]})

    async def go():
        assert await c.async_find_place("S") == []
        found = await c.async_find_place("Stuttgart")
        assert found == [{"name": "Stuttgart", "region": "Baden-Württemberg, Deutschland", "latitude": 48.78,
                          "longitude": 9.18, "country": "DE"}]
        c.save_settings({"places": [STUTTGART, STUTTGART, {"name": "kaputt"}, {"name": "x", "latitude": 99, "longitude": 0}]})
        await hass.settle()
        assert [p["id"] for p in c.settings["places"]] == ["48.7823,9.177"]

    run(go())


def test_place_has_forecast_radar_and_warnings():
    hass, entry, session, c = make({"places": [STUTTGART]})
    session.add("api.open-meteo.com", METEO)
    session.add("bbox=9.17", WARN)

    async def go():
        await c.async_refresh(force=True)
        assert await c.async_place("weg") is None
        d = await c.async_place("48.7823,9.177")
        assert d["place"] and d["weather"]["condition"] == "rainy" and d["weather"]["name"] == "Stuttgart"
        assert [h["datetime"] for h in d["hourly"]] == ["2026-12-31T12:00:00.000Z", "2026-12-31T13:00:00.000Z", "2026-12-31T23:00:00.000Z"]
        assert [h["condition"] for h in d["hourly"]] == ["rainy", "sunny", "clear-night"]
        assert d["daily"][0]["humidity"] == 80 and d["daily"][0]["precipitation_duration"] == 10800
        assert d["daily"][1]["condition"] == "snowy" and "templow" not in d["daily"][1]
        assert d["rain"]["minutes_to_rain"] == 20 and d["radar"]["lat"] == 48.7823
        assert [w["id"] for w in d["warnings"]] == ["w1", "w2"] and d["warning_level"] == 3 and not d["errors"]
        # Zuhause bleibt unberührt, und der zweite Aufruf kommt aus dem Zwischenspeicher
        assert c.weather["name"] == "Berlin" and c.warnings == [] and c.as_dict()["radar"]["lat"] == 52.4
        n = len(session.calls)
        await c.async_place("48.7823,9.177")
        assert len(session.calls) == n

    run(go())


def test_place_abroad_and_failures():
    hass, entry, session, c = make({"places": [{**STUTTGART, "name": "Wien", "country": "AT"}, {**STUTTGART, "latitude": 50}]})

    async def go():
        await c.async_refresh(force=True)
        n = len(session.calls)
        d = await c.async_place("48.7823,9.177")  # Open-Meteo nicht erreichbar
        fresh = [u for u in session.calls[n:] if "archive-api" not in u]
        assert len(fresh) == 2 and "weather" in d["errors"] and d["rain"] == {} and d["warnings"] == []
        CLOCK["now"] += timedelta(seconds=61)
        session.add("api.open-meteo.com", METEO)
        assert (await c.async_place("48.7823,9.177"))["weather"]["temperature"] == 7.1
        session.add("request=GetFeature&", "Fehler", status=503)
        assert "warnings" in (await c.async_place("50.0,9.177"))["errors"]

    run(go())


def test_home_can_use_open_meteo():
    hass, entry, session, c = make({"weather_entity": "open_meteo"})

    async def go():
        session.add("api.open-meteo.com", METEO)
        await c.async_refresh(force=True)
        assert c.weather["temperature"] == 7.1 and c.weather["name"] == "Zuhause" and "weather" not in c.errors
        assert len(c.hourly) == 3 and len(c.daily) == 2
        assert any("latitude=52.400&longitude=13.600" in u for u in session.calls)
        assert c.rain["minutes_to_rain"] == 20  # Radar weiter direkt vom DWD
        session.add("api.open-meteo.com", "weg", status=500)
        await c.async_refresh(force=True)
        assert "weather" in c.errors and c.weather["temperature"] == 7.1 and c.hourly  # alte Werte bleiben

    run(go())


def air_payload(pollen=True):
    times = [f"2026-12-31T{h:02d}:00" for h in range(24)] + [f"2027-01-01T{h:02d}:00" for h in range(24)]
    return {"utc_offset_seconds": 3600, "hourly": {
        "time": times, "european_aqi": [10] * 13 + [35] + [30] * 34, "pm2_5": [8.4] * 48, "ozone": [None] * 48,
        "birch_pollen": ([80] * 24 + [5] * 24) if pollen else [None] * 48,
        "grass_pollen": [0] * 48 if pollen else [None] * 48}}


def test_air_and_pollen():
    hass, entry, session, c = make({"places": [STUTTGART]})
    session.add("air-quality-api", air_payload())
    session.add("//api.open-meteo.com", METEO)

    async def go():
        await c.async_refresh(force=True)
        assert c.air["now"] == {"aqi": 35, "pm2_5": 8.4}  # 12 Uhr UTC = 13 Uhr vor Ort
        assert [d["aqi"] for d in c.air["days"]] == [35, 30]
        assert c.air["pollen"] == [{"name": "Birke", "levels": [3, 1]}, {"name": "Gräser", "levels": [0, 0]}]
        assert (await c.async_place("48.7823,9.177"))["air"]["now"]["aqi"] == 35
        session.add("air-quality-api", air_payload(pollen=False))
        await c.async_refresh(force=True)
        assert c.air["pollen"] is None and c.air["now"]
        session.add("air-quality-api", "weg", status=500)
        await c.async_refresh(force=True)
        assert "air" in c.errors and c.air["now"]

    run(go())


def test_snow_and_felt_temperature():
    hass, entry, session, c = make({"weather_entity": "open_meteo"})
    data = {**METEO, "hourly": {**METEO["hourly"], "snow_depth": [0, 0.07, 0.08, 0], "snowfall": [0, 1.4, 0, 0], "apparent_temperature": [1, 2, 3, 4]},
            "daily": {**METEO["daily"], "snowfall_sum": [3.5, 0], "apparent_temperature_max": [5, 4], "apparent_temperature_min": [-2, -3]}}
    session.add("//api.open-meteo.com", data)

    async def go():
        await c.async_refresh(force=True)
        assert c.weather["snow_depth"] == 7 and c.hourly[0]["snowfall"] == 1.4 and c.hourly[0]["apparent_temperature"] == 2
        assert c.daily[0]["snowfall"] == 3.5 and c.daily[0]["apparent_templow"] == -2

    run(go())


def test_air_compares_with_yesterday_and_uv_is_current():
    hass, entry, session, c = make({"weather_entity": "open_meteo"})
    CLOCK["now"] = datetime(2027, 1, 1, 12, 0, tzinfo=UTC)
    session.add("air-quality-api", air_payload())
    session.add("//api.open-meteo.com", {**METEO, "hourly": {"time": ["2027-01-01T13:00"], "uv_index": [1.4]}})

    async def go():
        await c.async_refresh(force=True)
        assert c.air["now"]["aqi"] == 30 and c.air["now"]["aqi_yesterday"] == 35
        assert len(c.air["days"]) == 1  # gestern taucht in der Übersicht nicht auf
        assert c.weather["uv_index"] == 1.4 and c.hourly[0]["uv_index"] == 1.4

    run(go())


def test_last_hours_and_normal_high():
    hass, entry, session, c = make({"weather_entity": "open_meteo"})
    CLOCK["now"] = datetime(2027, 1, 2, 9, 20, tzinfo=UTC)
    start = datetime(2027, 1, 1)
    n = 24 * 4
    hourly = {
        "time": [(start + timedelta(hours=i)).strftime("%Y-%m-%dT%H:%M") for i in range(n)],
        "precipitation": [0.5 if i <= 34 else 0.0 for i in range(n)],  # bis 10 Uhr Ortszeit
        "pressure_msl": [1000 + i * 0.5 for i in range(n)],
        "visibility": [24140] * n, "dew_point_2m": [1.5] * n,
    }
    days = ["2027-01-01", "2027-01-02", "2027-01-03"]
    daily = {"time": days, "temperature_2m_max": [1, 5, 6], "temperature_2m_min": [0, 1, 2]}
    session.add("//api.open-meteo.com", {**METEO, "utc_offset_seconds": 3600, "hourly": hourly, "daily": daily})
    stamps = [(datetime(2016, 1, 1) + timedelta(days=i)).strftime("%Y-%m-%d") for i in range(3653)]
    session.add("archive-api", {"daily": {"time": stamps, "temperature_2m_max": [None if i == 5 else 3.0 for i in range(3653)]}})

    async def go():
        await c.async_refresh(force=True)
        w = c.weather
        assert w["rain_last_24h"] == 12.0 and w["rain_next_24h"] == 0.0
        assert w["pressure_trend"] == 1.5 and w["visibility"] == 24.1 and w["dew_point"] == 1.5
        assert c.daily[0]["datetime"].startswith("2027-01-02")  # gestern fehlt in der Vorhersage
        assert all("visibility" not in h for h in c.hourly)
        assert c.as_dict()["normal_high"] == 3.0
        asked = [u for u in session.calls if "archive-api" in u]
        assert len(asked) == 1 and "start_date=2016-01-01" in asked[0] and "end_date=2025-12-31" in asked[0]
        await c.async_refresh(force=True)
        assert len([u for u in session.calls if "archive-api" in u]) == 1  # aus dem Speicher
        assert c._dump()["climate"]

    run(go())
