"""Reine Logik: Zeitangaben, Capabilities, Radar am Punkt, Regenaussagen, Warnungen."""

from __future__ import annotations

import pathlib
import sys
import types
from datetime import datetime, timedelta, timezone

PKG_DIR = pathlib.Path(__file__).parent.parent / "custom_components" / "weather_center"
pkg = types.ModuleType("wc_logic")
pkg.__path__ = [str(PKG_DIR)]
sys.modules["wc_logic"] = pkg

from wc_logic import logic  # noqa: E402

UTC = timezone.utc
NOW = datetime(2026, 12, 31, 12, 0, tzinfo=UTC)


def t(minutes):
    return NOW + timedelta(minutes=minutes)


def test_parse_iso():
    assert logic.parse_iso("2026-12-31T12:05:00.000Z") == datetime(2026, 12, 31, 12, 5, tzinfo=UTC)
    assert logic.parse_iso("2026-12-31T13:05:00+01:00") == datetime(2026, 12, 31, 12, 5, tzinfo=UTC)
    assert logic.parse_iso("2026-12-31T12:05:00").tzinfo is not None
    assert logic.parse_iso("quatsch") is None and logic.parse_iso(None) is None


def test_time_dimension_range_and_list():
    r = logic.parse_time_dimension("2026-12-31T12:00:00.000Z/2026-12-31T12:20:00.000Z/PT5M")
    assert [d.minute for d in r] == [0, 5, 10, 15, 20]
    mixed = logic.parse_time_dimension("2026-12-31T11:00:00Z, 2026-12-31T12:00:00Z/2026-12-31T12:10:00Z/PT10M")
    assert len(mixed) == 3 and mixed == sorted(mixed)
    assert logic.parse_time_dimension("") == [] and logic.parse_time_dimension(None) == []


def test_time_dimension_limit_keeps_newest():
    r = logic.parse_time_dimension("2026-01-01T00:00:00Z/2026-12-31T00:00:00Z/PT5M", limit=10)
    assert len(r) == 10 and r[-1] == datetime(2026, 12, 31, tzinfo=UTC)


CAPS = """<?xml version="1.0"?>
<WMS_Capabilities xmlns="http://www.opengis.net/wms" version="1.3.0"><Capability><Layer>
 <Title>DWD</Title>
 <Layer><Name>dwd:Niederschlagsradar</Name><Title>Niederschlagsradar</Title>
   <Dimension name="time" units="ISO8601" default="current">2026-12-31T11:00:00.000Z/2026-12-31T13:00:00.000Z/PT5M</Dimension></Layer>
 <Layer><Name>dwd:RBSN_T2m</Name><Title>Temperatur Stationen</Title></Layer>
 <Layer><Title>Gruppe ohne Namen</Title></Layer>
</Layer></Capability></WMS_Capabilities>"""


def test_capabilities():
    layers = logic.parse_capabilities(CAPS)
    assert [l["name"] for l in layers] == ["dwd:Niederschlagsradar", "dwd:RBSN_T2m"]
    assert layers[0]["time"].endswith("PT5M") and layers[1]["time"] is None
    assert [l["name"] for l in logic.radar_candidates(layers)] == ["dwd:Niederschlagsradar"]
    assert logic.parse_capabilities("kein xml") == []


def test_feature_info_url():
    url = logic.feature_info_url("dwd:Niederschlagsradar", 52.4, 13.6, NOW)
    assert "request=GetFeatureInfo" in url and "crs=EPSG%3A4326" in url
    assert "time=2026-12-31T12%3A00%3A00.000Z" in url
    assert "bbox=52.38000%2C13.58000%2C52.42000%2C13.62000" in url  # Breite zuerst
    assert "time=" not in logic.feature_info_url("x", 1, 2)


def test_parse_feature_value():
    pv = logic.parse_feature_value
    assert pv({"features": [{"properties": {"GRAY_INDEX": 1.5}}]}) == 1.5
    assert pv({"features": [{"properties": {"foo": "x", "bar": 3}}]}) == 3.0
    assert pv({"features": []}) is None
    assert pv({"features": [{"properties": {"GRAY_INDEX": -1}}]}) is None
    assert pv({"features": [{"properties": {"GRAY_INDEX": float("nan")}}]}) is None
    assert pv("kaputt") is None and pv(None) is None


def test_nowcast_times():
    times = [t(m) for m in range(-30, 131, 5)]
    chosen = logic.nowcast_times(times, NOW, 10, 120)
    assert chosen[0] == NOW  # letzter Stand
    assert chosen[1] == t(10) and chosen[-1] == t(120)
    assert all((b - a) >= timedelta(minutes=10) for a, b in zip(chosen[1:], chosen[2:]))
    assert logic.nowcast_times([], NOW, 10, 120) == []
    assert logic.nowcast_times([t(-5)], NOW, 10, 120) == [t(-5)]


def test_intensity_label():
    assert logic.intensity_label(None) == "unbekannt"
    assert logic.intensity_label(0.0) == "trocken"
    assert logic.intensity_label(1.0) == "leichter Regen"
    assert logic.intensity_label(5) == "mäßiger Regen"
    assert logic.intensity_label(20) == "starker Regen"
    assert logic.intensity_label(80) == "extremer Regen"


def test_rain_summary_dry_then_rain():
    s = logic.rain_summary([(t(0), 0.0), (t(10), 0.0), (t(20), 0.4), (t(30), 2.0)], NOW, 0.1, 60)
    assert not s["raining"] and s["minutes_to_rain"] == 20 and s["expected"]
    assert s["peak_mmh"] == 2.0 and s["has_forecast"]


def test_rain_summary_rain_then_dry():
    s = logic.rain_summary([(t(0), 1.0), (t(10), 0.6), (t(20), 0.0)], NOW, 0.1, 60)
    assert s["raining"] and s["minutes_to_dry"] == 20 and s["minutes_to_rain"] is None and not s["expected"]


def test_rain_summary_beyond_horizon_and_no_forecast():
    s = logic.rain_summary([(t(0), 0.0), (t(90), 3.0)], NOW, 0.1, 60)
    assert s["minutes_to_rain"] == 90 and not s["expected"]
    only = logic.rain_summary([(t(-2), 0.0)], NOW, 0.1, 60)
    assert not only["has_forecast"] and only["minutes_to_rain"] is None and only["mmh"] == 0.0
    assert logic.rain_summary([], NOW, 0.1, 60)["mmh"] is None


WARN = {"features": [
    {"properties": {"IDENTIFIER": "a", "EVENT": "STURMBÖEN", "SEVERITY": "Moderate", "HEADLINE": "Amtliche WARNUNG vor STURMBÖEN",
                    "ONSET": "2026-12-31T10:00:00Z", "EXPIRES": "2026-12-31T20:00:00Z"}},
    {"properties": {"IDENTIFIER": "b", "EVENT": "GLATTEIS", "SEVERITY": "Severe", "HEADLINE": "Amtliche UNWETTERWARNUNG vor GLATTEIS",
                    "ONSET": "2026-12-31T18:00:00Z", "EXPIRES": "2027-01-01T06:00:00Z"}},
    {"properties": {"IDENTIFIER": "old", "EVENT": "FROST", "SEVERITY": "Minor", "EXPIRES": "2026-12-31T08:00:00Z"}},
    {"properties": {"IDENTIFIER": "c", "EVENT": "NEBEL", "SEVERITY": "Minor", "MSGTYPE": "Cancel", "EXPIRES": "2026-12-31T23:00:00Z"}},
    {"properties": {"IDENTIFIER": "a", "EVENT": "doppelt", "SEVERITY": "Extreme"}},
]}


def test_parse_warnings():
    w = logic.parse_warnings(WARN, NOW)
    assert [x["id"] for x in w] == ["b", "a"]  # schwerste zuerst, abgelaufene/abgesagte/doppelte fehlen
    assert w[0]["level"] == 3 and not w[0]["active"]  # beginnt erst abends
    assert w[1]["level"] == 2 and w[1]["active"]
    assert logic.max_level(w) == 2  # nur aktive zählen
    assert logic.max_level(w, active_only=False) == 3
    assert logic.max_level([]) == 0
    assert logic.parse_warnings(None, NOW) == []


def test_warning_urls_try_both_axis_orders():
    a, b = logic.warnings_at_urls(52.4, 13.6)
    assert "bbox=13.5980%2C52.3980%2C13.6020%2C52.4020%2CEPSG%3A4326" in a and "bbox=52.3980%2C13.5980" in b


def test_values_per_hour():
    assert logic.per_hour("dwd:Niederschlagsradar") == 12 and logic.per_hour("RADOLAN-RY") == 12
    assert logic.per_hour("RADOLAN-RW") == 1


def test_only_live_rain_layers_are_offered():
    names = ["Niederschlagsradar", "RADOLAN-RW", "RADOLAN-W4", "Icon_reg025_fd_sl_TOTPREC", "Radar_wn-product_1x1km_ger",
             "dwd:Radar_rv_product_1x1km_ger"]
    layers = [{"name": n, "title": n, "time": "x"} for n in names] + [{"name": "Niederschlagsradar", "title": "", "time": None}]
    assert [l["name"] for l in logic.radar_candidates(layers)] == [names[0], names[1], names[5]]


def test_settings_defaults_and_clamping():
    s = logic.settings_from_options({}, 52.5, 13.4)
    assert s["latitude"] == 52.5 and s["radar_layer"] == "dwd:Niederschlagsradar" and s["nowcast"]
    assert s["rain_horizon"] == 60 and s["warn_min_level"] == 2 and s["notify_rain"] is False
    s = logic.settings_from_options(
        {"latitude": 999, "rain_horizon": 5, "value_scale": 0, "map_zoom": 20}, 52.5, 13.4)
    assert s["latitude"] == 90 and s["rain_horizon"] == 10 and "warncell_id" not in s
    assert s["value_scale"] == 0.001 and s["map_zoom"] == 11


def test_targets_are_cleaned_and_night_hours():
    assert logic.clean_targets(["notify.mobile_app_a", "mobile_app_a", "b c", "", "x"]) == ["mobile_app_a", "x"]
    assert logic.clean_targets("x") == []
    assert [logic.is_quiet(h) for h in (21, 22, 3, 6, 7)] == [False, True, True, True, False]


def test_distance_and_town():
    assert 510 < logic.distance_km(52.52, 13.40, 48.78, 9.18) < 513
    assert logic.town_from("Straße 1\n70327 Stuttgart\nDeutschland", {}) == "Stuttgart"
    assert logic.town_from("x", {"Locality": "Ulm"}) == "Ulm" and logic.town_from("x", {"Locality": "N/A"}) == ""
