"""Reine Logik des Wetter-Moduls (ohne Home Assistant, gut testbar).

Alles, was Antworten des DWD-GeoServers liest oder daraus Aussagen macht.
"""

from __future__ import annotations

import math
import re
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from typing import Any
from urllib.parse import urlencode

from .const import (
    ARCHIVE_URL,
    CLIMATE_YEARS,
    DEFAULT_MAP_ZOOM,
    DEFAULT_NOTIFY,
    DEFAULT_NOTIFY_RAIN,
    DEFAULT_NOTIFY_WARN,
    QUIET_FROM,
    QUIET_TO,
    DEFAULT_NOWCAST,
    DEFAULT_RADAR_LAYER,
    DEFAULT_RAIN_HORIZON,
    DEFAULT_RAIN_THRESHOLD,
    DEFAULT_VALUE_SCALE,
    DEFAULT_WARN_MIN_LEVEL,
    OWS_URL,
    SEVERITY_LEVEL,
    WARN_TYPE,
    AIR_URL,
    GEOCODE_URL,
    MAX_PLACES,
    METEO_URL,
    WMS_URL,
)

UTC = timezone.utc


# ---------------------------------------------------------------- Zeitangaben

def parse_iso(text: str | None) -> datetime | None:
    """„2026-12-31T12:05:00.000Z“ → Datum mit Zeitzone (UTC, wenn keine angegeben)."""
    if not text:
        return None
    t = text.strip().replace("Z", "+00:00")
    t = re.sub(r"\.(\d{1,6})\d*(?=[+-]\d\d:\d\d$|$)", lambda m: "." + m.group(1).ljust(6, "0"), t)
    try:
        d = datetime.fromisoformat(t)
    except ValueError:
        return None
    return d if d.tzinfo else d.replace(tzinfo=UTC)


def _period(text: str) -> timedelta | None:
    m = re.fullmatch(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?", text.strip())
    if not m or not any(m.groups()):
        return None
    d, h, mi, s = (int(x or 0) for x in m.groups())
    return timedelta(days=d, hours=h, minutes=mi, seconds=s)


def parse_time_dimension(text: str | None, limit: int = 400) -> list[datetime]:
    """WMS-Zeitangabe: Liste „a,b,c“ und/oder Bereiche „start/ende/PT5M“."""
    out: list[datetime] = []
    for part in (text or "").split(","):
        part = part.strip()
        if not part:
            continue
        if "/" in part:
            bits = part.split("/")
            start, end = parse_iso(bits[0]), parse_iso(bits[1]) if len(bits) > 1 else None
            step = _period(bits[2]) if len(bits) > 2 else None
            if start and end and step:
                # nur die neuesten Schritte erzeugen – eine Ebene kann Jahre an Archiv melden
                n = int((end - start) / step)
                out.extend(start + step * i for i in range(max(0, n - limit), n + 1))
                continue
            if start:
                out.append(start)
            if end:
                out.append(end)
        else:
            d = parse_iso(part)
            if d:
                out.append(d)
    out = sorted(set(out))
    return out[-limit:]


def iso_z(d: datetime) -> str:
    return d.astimezone(UTC).strftime("%Y-%m-%dT%H:%M:%S.000Z")


# ---------------------------------------------------------------- Capabilities

def _local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def parse_capabilities(xml_text: str) -> list[dict[str, Any]]:
    """Alle benannten Ebenen mit Titel und Zeitangabe (falls vorhanden)."""
    try:
        root = ET.fromstring(xml_text)
    except ET.ParseError:
        return []
    layers: list[dict[str, Any]] = []
    for el in root.iter():
        if _local(el.tag) != "Layer":
            continue
        name = title = None
        times = None
        for child in el:
            tag = _local(child.tag)
            if tag == "Name":
                name = (child.text or "").strip()
            elif tag == "Title":
                title = (child.text or "").strip()
            elif tag in ("Dimension", "Extent") and (child.get("name") or "").lower() == "time":
                times = (child.text or "").strip()
        if name:
            layers.append({"name": name, "title": title or name, "time": times})
    return layers


def radar_candidates(layers: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Nur Ebenen, die laufend Regenmengen liefern – der Dienst hat Dutzende weitere (Modelle, Tages- und Monatssummen)."""
    pat = re.compile(r"^(Niederschlagsradar|Radar_rv.*|RADOLAN-R[YW])$", re.I)
    return [l for l in layers if l.get("time") and pat.match(bare_name(l["name"]))]


def per_hour(layer: str) -> float:
    """Faktor auf mm/h. RV (auch hinter „Niederschlagsradar“) und RY nennen die Menge aus fünf Minuten,
    obwohl die Beschreibung der Ebene mm/h sagt; RW ist schon eine Stundensumme."""
    return 1.0 if bare_name(layer).upper().endswith("RW") else 12.0


def bare_name(name: str) -> str:
    """Name ohne Arbeitsbereich. Der Dienst nennt Ebenen mal „dwd:X“, mal nur „X“."""
    return name.rsplit(":", 1)[-1]


def find_layer(layers: list[dict[str, Any]], name: str) -> dict[str, Any] | None:
    return next((l for l in layers if bare_name(l["name"]) == bare_name(name)), None)


def pick_layer(layers: list[dict[str, Any]], name: str) -> str:
    """Gewählte Ebene; kennt der Dienst sie nicht, die passendste mit Zeitangabe."""
    if not layers or find_layer(layers, name):
        return name
    timed = [l for l in layers if l.get("time")]
    for pat in (r"niederschlagsradar", r"radar.*rv|rv.*radar", r"radar"):
        for l in timed:
            if re.search(pat, l["name"], re.I):
                return l["name"]
    return name


# ---------------------------------------------------------------- Radar am Punkt

def point_bbox(lat: float, lon: float, half_deg: float = 0.02) -> str:
    """WMS 1.3.0 mit EPSG:4326: Reihenfolge Breite, Länge."""
    return f"{lat - half_deg:.5f},{lon - half_deg:.5f},{lat + half_deg:.5f},{lon + half_deg:.5f}"


def feature_info_url(layer: str, lat: float, lon: float, when: datetime | None = None) -> str:
    q = {
        "service": "WMS",
        "version": "1.3.0",
        "request": "GetFeatureInfo",
        "layers": layer,
        "query_layers": layer,
        "styles": "",
        "crs": "EPSG:4326",
        "bbox": point_bbox(lat, lon),
        "width": 101,
        "height": 101,
        "i": 50,
        "j": 50,
        "info_format": "application/json",
        "feature_count": 1,
    }
    if when is not None:
        q["time"] = iso_z(when)
    return f"{WMS_URL}?{urlencode(q)}"


def parse_feature_value(payload: Any) -> float | None:
    """Erste Zahl aus der GetFeatureInfo-Antwort (GeoServer: features[0].properties)."""
    try:
        feats = payload.get("features") or []
    except AttributeError:
        return None
    if not feats:
        return None
    props = feats[0].get("properties") or {}
    for key in ("GRAY_INDEX", "value", "VALUE", "PALETTE_INDEX"):
        if key in props:
            props = {key: props[key]}
            break
    for v in props.values():
        if isinstance(v, bool):
            continue
        if isinstance(v, (int, float)):
            f = float(v)
            return None if f != f or f < 0 or f > 10_000 else f
    return None


def nowcast_times(times: list[datetime], now: datetime, step_min: int, max_min: int) -> list[datetime]:
    """Welche Zeitschritte abgefragt werden: letzter Stand bis jetzt, dann Zukunft im Raster."""
    if not times:
        return []
    past = [t for t in times if t <= now]
    future = [t for t in times if now < t <= now + timedelta(minutes=max_min)]
    chosen: list[datetime] = [past[-1]] if past else []
    last = chosen[-1] if chosen else None
    for t in future:
        if last is None or (t - last) >= timedelta(minutes=step_min):
            chosen.append(t)
            last = t
    return chosen


# ---------------------------------------------------------------- Regen-Aussagen

def intensity_label(mmh: float | None) -> str:
    if mmh is None:
        return "unbekannt"
    if mmh < 0.1:
        return "trocken"
    if mmh < 2.5:
        return "leichter Regen"
    if mmh < 7.6:
        return "mäßiger Regen"
    if mmh < 50:
        return "starker Regen"
    return "extremer Regen"


def rain_summary(
    series: list[tuple[datetime, float]], now: datetime, threshold: float, horizon_min: int
) -> dict[str, Any]:
    """Aus Zeitreihe (Zeit, mm/h) die Aussagen „regnet jetzt“, „Regen in x Min.“, „trocken in x Min.“."""
    pts = sorted(series)
    past = [p for p in pts if p[0] <= now]
    future = [p for p in pts if p[0] > now]
    current = past[-1][1] if past else (future[0][1] if future else None)
    raining = current is not None and current >= threshold
    to_rain = to_dry = None
    if raining:
        for t, v in future:
            if v < threshold:
                to_dry = max(0, round((t - now).total_seconds() / 60))
                break
    else:
        for t, v in future:
            if v >= threshold:
                to_rain = max(0, round((t - now).total_seconds() / 60))
                break
    window = [v for t, v in future if (t - now).total_seconds() <= horizon_min * 60]
    peak = max([current or 0.0, *window]) if (current is not None or window) else None
    return {
        "mmh": current,
        "label": intensity_label(current),
        "raining": raining,
        "minutes_to_rain": to_rain,
        "minutes_to_dry": to_dry,
        "expected": (not raining) and to_rain is not None and to_rain <= horizon_min,
        "peak_mmh": peak,
        "has_forecast": bool(future),
    }


# ---------------------------------------------------------------- Warnungen

def parse_warnings(payload: Any, now: datetime) -> list[dict[str, Any]]:
    """Aktive und bevorstehende Warnungen, schwerste zuerst."""
    try:
        feats = payload.get("features") or []
    except AttributeError:
        return []
    out: list[dict[str, Any]] = []
    seen: set[str] = set()
    for f in feats:
        p = f.get("properties") or {}
        expires = parse_iso(p.get("EXPIRES"))
        onset = parse_iso(p.get("ONSET"))
        if expires and expires < now:
            continue
        if str(p.get("MSGTYPE") or "").lower() == "cancel":
            continue
        level = SEVERITY_LEVEL.get(str(p.get("SEVERITY") or "").lower(), 0)
        wid = str(p.get("IDENTIFIER") or p.get("ID") or f"{p.get('EVENT')}|{p.get('ONSET')}")
        if wid in seen:
            continue
        seen.add(wid)
        out.append(
            {
                "id": wid,
                "event": p.get("EVENT") or "",
                "headline": p.get("HEADLINE") or p.get("EVENT") or "",
                "description": p.get("DESCRIPTION") or "",
                "instruction": p.get("INSTRUCTION") or "",
                "level": level,
                "severity": p.get("SEVERITY") or "",
                "onset": onset.isoformat() if onset else None,
                "expires": expires.isoformat() if expires else None,
                "active": not onset or onset <= now,
            }
        )
    out.sort(key=lambda w: (-w["level"], not w["active"], w["onset"] or ""))
    return out


def max_level(warnings: list[dict[str, Any]], active_only: bool = True) -> int:
    return max([w["level"] for w in warnings if w["active"] or not active_only] or [0])


def warnings_at_urls(lat: float, lon: float) -> list[str]:
    """Warnungen an einem Punkt. Die Achsenfolge von BBOX ist je nach Dienst verschieden, deshalb beide:
    Die falsche liegt weit außerhalb Deutschlands und liefert nichts."""
    d = 0.002
    out = []
    for x, y in ((lon, lat), (lat, lon)):
        q = {
            "service": "WFS",
            "version": "2.0.0",
            "request": "GetFeature",
            "typeName": WARN_TYPE,
            "outputFormat": "application/json",
            "bbox": f"{x - d:.4f},{y - d:.4f},{x + d:.4f},{y + d:.4f},EPSG:4326",
        }
        out.append(f"{OWS_URL}?{urlencode(q)}")
    return out


# ---------------------------------------------------------------- Weitere Orte (Open-Meteo)

_HOURLY = {
    "temperature_2m": "temperature", "precipitation_probability": "precipitation_probability",
    "precipitation": "precipitation", "wind_speed_10m": "wind_speed", "wind_gusts_10m": "wind_gust_speed",
    "wind_direction_10m": "wind_bearing", "relative_humidity_2m": "humidity", "dew_point_2m": "dew_point",
    "pressure_msl": "pressure", "cloud_cover": "cloud_coverage",
    "apparent_temperature": "apparent_temperature", "snowfall": "snowfall", "snow_depth": "snow_depth",
    "uv_index": "uv_index", "visibility": "visibility",
}
_DAILY = {
    "temperature_2m_max": "temperature", "temperature_2m_min": "templow", "precipitation_sum": "precipitation",
    "precipitation_probability_max": "precipitation_probability", "wind_speed_10m_max": "wind_speed",
    "wind_gusts_10m_max": "wind_gust_speed", "wind_direction_10m_dominant": "wind_bearing",
    "uv_index_max": "uv_index", "sunshine_duration": "sun_duration",
    "apparent_temperature_max": "apparent_temperature", "apparent_temperature_min": "apparent_templow",
    "snowfall_sum": "snowfall",
}
_CURRENT = {
    "temperature_2m": "temperature", "apparent_temperature": "apparent_temperature",
    "relative_humidity_2m": "humidity", "wind_speed_10m": "wind_speed", "wind_direction_10m": "wind_bearing",
    "wind_gusts_10m": "wind_gust_speed", "pressure_msl": "pressure", "cloud_cover": "cloud_coverage",
}


def meteo_url(lat: float, lon: float) -> str:
    q = {
        "latitude": f"{lat:.3f}",
        "longitude": f"{lon:.3f}",
        "current": ",".join([*_CURRENT, "weather_code", "is_day"]),
        "hourly": ",".join([*_HOURLY, "weather_code", "is_day"]),
        "daily": ",".join([*_DAILY, "weather_code", "precipitation_hours"]),
        "timezone": "auto",
        "forecast_days": 10,
        "past_days": 1,  # für die Regenmenge und den Luftdruck der letzten Stunden
    }
    return f"{METEO_URL}?{urlencode(q)}"


def wmo_condition(code: Any, is_day: Any = 1) -> str:
    """Wettercode der WMO → Wetterlage in Home Assistant."""
    if not isinstance(code, (int, float)):
        return "cloudy"
    c = int(code)
    if c <= 1:
        return "sunny" if is_day != 0 else "clear-night"
    if c == 2:
        return "partlycloudy"
    if c in (45, 48):
        return "fog"
    if c in (56, 57, 66, 67):
        return "snowy-rainy"
    if c in (65, 82):
        return "pouring"
    if 51 <= c <= 64 or c in (80, 81):
        return "rainy"
    if 71 <= c <= 77 or c in (85, 86):
        return "snowy"
    if 95 <= c <= 99:
        return "lightning-rainy"
    return "cloudy"


def _columns(block: dict[str, Any], names: dict[str, str]) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    for i, stamp in enumerate(block.get("time") or []):
        row: dict[str, Any] = {"time": stamp}
        for src, dst in {**names, "weather_code": "code", "is_day": "is_day", "precipitation_hours": "wet"}.items():
            values = block.get(src) or []
            if i < len(values) and values[i] is not None:
                row[dst] = values[i]
        rows.append(row)
    return rows


def _around(rows: list[tuple[datetime, dict[str, Any]]], now: datetime) -> dict[str, Any]:
    """Was sich aus den Stunden rund um jetzt ergibt: Regenmengen, Luftdruck-Tendenz, Sicht und Taupunkt."""
    out: dict[str, Any] = {}
    day = timedelta(hours=24)
    # Der Wert einer Stunde ist die Summe der Stunde davor.
    for key, start, end in (("rain_last_24h", now - day, now), ("rain_next_24h", now, now + day)):
        values = [r["precipitation"] for at, r in rows if start < at <= end and "precipitation" in r]
        if len(values) >= 23:
            out[key] = round(sum(values), 1)
    past = [(at, r) for at, r in rows if at <= now]
    if not past or now - past[-1][0] > timedelta(hours=1):
        return out
    at, row = past[-1]
    if "visibility" in row:
        out["visibility"], out["visibility_unit"] = round(row["visibility"] / 1000, 1), "km"
    if "dew_point" in row:
        out["dew_point"] = row["dew_point"]
    before = next((r.get("pressure") for t, r in past if t == at - timedelta(hours=3)), None)
    if before is not None and "pressure" in row:
        out["pressure_trend"] = round(row["pressure"] - before, 1)
    return out


def archive_url(lat: float, lon: float, now: datetime) -> str:
    last = (now - timedelta(days=10)).year - 1  # das Archiv hinkt ein paar Tage hinterher
    q = {
        "latitude": f"{lat:.1f}",
        "longitude": f"{lon:.1f}",
        "start_date": f"{last - CLIMATE_YEARS + 1}-01-01",
        "end_date": f"{last}-12-31",
        "daily": "temperature_2m_max",
        "timezone": "auto",
    }
    return f"{ARCHIVE_URL}?{urlencode(q)}"


def parse_climate(payload: dict[str, Any]) -> dict[str, float]:
    """Üblicher Höchstwert je Kalendertag („01-31“), gemittelt über alle Jahre und je sieben Tage davor und danach."""
    sums = [[0.0, 0] for _ in range(366)]
    first = datetime(2024, 1, 1)  # ein Schaltjahr, damit es jeden Tag gibt
    for stamp, value in zip(payload["daily"]["time"], payload["daily"]["temperature_2m_max"]):
        if value is None:
            continue
        slot = sums[(datetime.fromisoformat(f"2024-{stamp[5:]}") - first).days]
        slot[0] += value
        slot[1] += 1
    out = {}
    for i in range(366):
        near = [sums[(i + k) % 366] for k in range(-7, 8)]
        count = sum(n for _, n in near)
        if count:
            out[(first + timedelta(days=i)).strftime("%m-%d")] = round(sum(v for v, _ in near) / count, 1)
    if not out:
        raise ValueError("keine Werte im Archiv")
    return out


def parse_meteo(payload: dict[str, Any], now: datetime) -> dict[str, Any]:
    """Antwort von Open-Meteo in dieselbe Form bringen wie Wetter und Vorhersagen aus Home Assistant."""
    offset = timedelta(seconds=payload.get("utc_offset_seconds") or 0)
    current = payload["current"]
    weather = {dst: current[src] for src, dst in _CURRENT.items() if current.get(src) is not None}
    weather["condition"] = wmo_condition(current.get("weather_code"), current.get("is_day"))
    weather.update({"temperature_unit": "°C", "wind_speed_unit": "km/h", "pressure_unit": "hPa"})

    hourly: list[dict[str, Any]] = []
    per_day: dict[str, list[dict[str, Any]]] = {}
    rows: list[tuple[datetime, dict[str, Any]]] = []
    for row in _columns(payload.get("hourly") or {}, _HOURLY):
        stamp = row.pop("time")
        if "snow_depth" in row:
            row["snow_depth"] = round(row["snow_depth"] * 100, 1)  # m → cm wie der Neuschnee
        per_day.setdefault(stamp[:10], []).append(row)
        at = datetime.fromisoformat(stamp).replace(tzinfo=UTC) - offset
        rows.append((at, row))
        if at > now - timedelta(hours=1) and len(hourly) < 48:
            item = {k: v for k, v in row.items() if k not in ("code", "is_day", "visibility")}
            hourly.append({"datetime": iso_z(at), "condition": wmo_condition(row.get("code"), row.get("is_day")), **item})

    if hourly and "snow_depth" in hourly[0]:
        weather["snow_depth"] = hourly[0]["snow_depth"]
    if hourly and "uv_index" in hourly[0]:
        weather["uv_index"] = hourly[0]["uv_index"]
    weather.update(_around(rows, now))

    daily: list[dict[str, Any]] = []
    today = (now.astimezone(UTC) + offset).strftime("%Y-%m-%d")
    for row in _columns(payload.get("daily") or {}, _DAILY):
        day = row.pop("time")
        if day < today:
            continue
        item = {k: v for k, v in row.items() if k not in ("code", "is_day", "wet")}
        if "wet" in row:
            item["precipitation_duration"] = row["wet"] * 3600
        for key in ("humidity", "dew_point", "pressure", "cloud_coverage"):
            values = [h[key] for h in per_day.get(day, []) if key in h]
            if values:
                item[key] = round(sum(values) / len(values), 1)
        # Mittag ohne Zeitzone: So bleibt es überall derselbe Kalendertag.
        daily.append({"datetime": f"{day}T12:00:00", "condition": wmo_condition(row.get("code")), **item})
    return {"weather": weather, "hourly": hourly, "daily": daily}


# Grenzen für schwach, mäßig, stark, sehr stark (Tagesmittel, Pollen/m³) nach MeteoSchweiz, Stand 2024.
# Für Olive gibt es dort keine Klassen; sie kommt in Deutschland kaum vor und bleibt weg.
POLLEN = {
    "alder_pollen": ("Erle", (1, 11, 70, 250)),
    "birch_pollen": ("Birke", (1, 11, 70, 300)),
    "grass_pollen": ("Gräser", (1, 20, 50, 150)),
    "mugwort_pollen": ("Beifuß", (1, 6, 15, 50)),
    "ragweed_pollen": ("Ambrosia", (1, 6, 11, 40)),
}
_AIR = {"european_aqi": "aqi", "pm2_5": "pm2_5", "pm10": "pm10", "nitrogen_dioxide": "no2", "ozone": "o3"}


def air_url(lat: float, lon: float) -> str:
    q = {
        "latitude": f"{lat:.3f}",
        "longitude": f"{lon:.3f}",
        "hourly": ",".join([*_AIR, *POLLEN]),
        "timezone": "auto",
        "forecast_days": 4,
        "past_days": 1,  # für den Vergleich mit gestern
    }
    return f"{AIR_URL}?{urlencode(q)}"


def pollen_level(value: float, limits: tuple[int, ...]) -> int:
    """0 = keine bis 4 = sehr stark."""
    return sum(round(value) >= limit for limit in limits)


def parse_air(payload: dict[str, Any], now: datetime) -> dict[str, Any]:
    """Luftwerte für jetzt, höchster Index je Tag und Pollenstufen je Tag. Ohne Werte bleibt „pollen“ leer (None)."""
    offset = timedelta(seconds=payload.get("utc_offset_seconds") or 0)
    hourly = payload["hourly"]
    stamps = hourly["time"]
    local = (now.astimezone(UTC) + offset).strftime("%Y-%m-%dT%H:00")
    at = stamps.index(local) if local in stamps else None

    def values(key: str, day: str | None = None) -> list[float]:
        return [v for t, v in zip(stamps, hourly.get(key) or []) if v is not None and (day is None or t[:10] == day)]

    current = {}
    for src, dst in _AIR.items():
        column = hourly.get(src) or []
        if at is not None and at < len(column) and column[at] is not None:
            current[dst] = column[at]
    index = hourly.get("european_aqi") or []
    if at is not None and 24 <= at < len(index) and index[at - 24] is not None:
        current["aqi_yesterday"] = index[at - 24]
    days = [d for d in sorted({t[:10] for t in stamps}) if d >= local[:10]]
    pollen: list[dict[str, Any]] = []
    for key, (name, limits) in POLLEN.items():
        # Die Klassen gelten für Tagesmittel; angebrochene letzte Tage zählen erst ab zwölf Stunden.
        per_day = [values(key, d) for d in days]
        levels = [pollen_level(sum(v) / len(v), limits) if len(v) >= 12 else None for v in per_day]
        if any(x is not None for x in levels):
            pollen.append({"name": name, "levels": levels})
    return {
        "now": current,
        "days": [{"datetime": f"{d}T12:00:00", "aqi": max(values("european_aqi", d), default=None)} for d in days],
        "pollen": pollen or None,
    }


def geocode_url(query: str) -> str:
    return f"{GEOCODE_URL}?{urlencode({'name': query.strip()[:80], 'count': 8, 'language': 'de', 'format': 'json'})}"


def parse_geocode(payload: Any) -> list[dict[str, Any]]:
    out = []
    for r in (payload or {}).get("results") or []:
        if r.get("latitude") is None or r.get("longitude") is None or not r.get("name"):
            continue
        region = [x for x in (r.get("admin3"), r.get("admin1"), r.get("country")) if x and x != r["name"]]
        out.append({"name": r["name"], "region": ", ".join(dict.fromkeys(region)), "latitude": r["latitude"],
                    "longitude": r["longitude"], "country": r.get("country_code") or ""})
    return out


def clean_targets(raw: Any) -> list[str]:
    """Namen von notify-Diensten ohne „notify.“, zum Beispiel mobile_app_iphone."""
    names = (str(x).removeprefix("notify.") for x in raw) if isinstance(raw, list) else ()
    return list(dict.fromkeys(n for n in names if re.fullmatch(r"[a-z0-9_]+", n)))[:10]


def distance_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Entfernung, für kurze Strecken genau genug."""
    dy = (lat2 - lat1) * 111.2
    dx = (lon2 - lon1) * 111.2 * math.cos(math.radians((lat1 + lat2) / 2))
    return math.hypot(dx, dy)


def town_from(state: str, attrs: dict[str, Any]) -> str:
    """Ort aus dem Adress-Sensor der Handy-App: Merkmal „Locality“, sonst die Zeile mit der Postleitzahl."""
    for key, value in attrs.items():
        if key.lower() == "locality" and value and str(value) != "N/A":
            return str(value)
    found = re.search(r"^\d{4,5}\s+(.+)$", state or "", re.M)
    return found.group(1).strip() if found else ""


def country_from(attrs: dict[str, Any], lat: float, lon: float) -> str:
    """Land aus dem Adress-Sensor der Handy-App. Fehlt es, zählt grob die Lage: DWD-Daten gibt es nur für Deutschland."""
    for key, value in attrs.items():
        if key.lower().replace(" ", "").replace("_", "") == "isocountrycode" and re.fullmatch(r"[A-Za-z]{2}", str(value)):
            return str(value).upper()
    return "DE" if 47.2 <= lat <= 55.1 and 5.8 <= lon <= 15.1 else ""


def is_quiet(hour: int) -> bool:
    return hour >= QUIET_FROM or hour < QUIET_TO


def clean_places(raw: Any) -> list[dict[str, Any]]:
    """Gespeicherte Orte prüfen: nur vollständige, ohne Doppelte."""
    out: dict[str, dict[str, Any]] = {}
    for p in raw if isinstance(raw, list) else []:
        try:
            lat, lon = round(float(p["latitude"]), 4), round(float(p["longitude"]), 4)
            name = str(p["name"]).strip()[:60]
        except (KeyError, TypeError, ValueError):
            continue
        if not name or not (-90 <= lat <= 90 and -180 <= lon <= 180):
            continue
        pid = f"{lat},{lon}"
        out[pid] = {"id": pid, "name": name, "region": str(p.get("region") or "")[:120],
                    "latitude": lat, "longitude": lon, "country": str(p.get("country") or "")[:2].upper()}
    return list(out.values())[:MAX_PLACES]


# ---------------------------------------------------------------- Einstellungen

def settings_from_options(options: dict[str, Any], default_lat: float, default_lon: float) -> dict[str, Any]:
    def num(key: str, default: float, low: float, high: float) -> float:
        try:
            v = float(options.get(key, default))
        except (TypeError, ValueError):
            return default
        return min(max(v, low), high)

    return {
        "weather_entity": str(options.get("weather_entity") or ""),
        "latitude": num("latitude", default_lat, -90, 90),
        "longitude": num("longitude", default_lon, -180, 180),
        "radar_layer": str(options.get("radar_layer") or DEFAULT_RADAR_LAYER),
        "nowcast": bool(options.get("nowcast", DEFAULT_NOWCAST)),
        "rain_horizon": int(num("rain_horizon", DEFAULT_RAIN_HORIZON, 10, 120)),
        "rain_threshold": num("rain_threshold", DEFAULT_RAIN_THRESHOLD, 0.01, 5),
        "value_scale": num("value_scale", DEFAULT_VALUE_SCALE, 0.001, 1000),
        "warn_min_level": int(num("warn_min_level", DEFAULT_WARN_MIN_LEVEL, 1, 4)),
        "notify": bool(options.get("notify", DEFAULT_NOTIFY)),
        "notify_warnings": bool(options.get("notify_warnings", DEFAULT_NOTIFY_WARN)),
        "notify_rain": bool(options.get("notify_rain", DEFAULT_NOTIFY_RAIN)),
        "notify_targets": clean_targets(options.get("notify_targets")),
        "follow_phone": bool(options.get("follow_phone", True)),
        "quiet_night": bool(options.get("quiet_night", True)),
        "places": clean_places(options.get("places")),
        "map_zoom": int(num("map_zoom", DEFAULT_MAP_ZOOM, 5, 11)),
    }
