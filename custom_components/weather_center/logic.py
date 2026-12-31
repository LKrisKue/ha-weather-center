"""Reine Logik des Wetter-Moduls (ohne Home Assistant, gut testbar).

Alles, was Antworten des DWD-GeoServers liest oder daraus Aussagen macht.
"""

from __future__ import annotations

import re
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from typing import Any
from urllib.parse import urlencode

from .const import (
    DEFAULT_MAP_ZOOM,
    DEFAULT_NOTIFY,
    DEFAULT_NOTIFY_RAIN,
    DEFAULT_NOTIFY_WARN,
    DEFAULT_NOWCAST,
    DEFAULT_RADAR_LAYER,
    DEFAULT_RAIN_HORIZON,
    DEFAULT_RAIN_THRESHOLD,
    DEFAULT_VALUE_SCALE,
    DEFAULT_WARN_MIN_LEVEL,
    OWS_URL,
    SEVERITY_LEVEL,
    WARN_TYPE,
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
    """Ebenen, die nach Niederschlagsradar aussehen – für die Auswahl in den Einstellungen."""
    pat = re.compile(r"radar|radolan|niederschlag|\brv\b|\bwn\b|\bsf\b|\brw\b", re.I)
    return [l for l in layers if pat.search(l["name"]) or pat.search(l["title"])]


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

def warnings_url(warncell_id: str) -> str:
    cell = re.sub(r"[^0-9]", "", warncell_id or "")
    q = {
        "service": "WFS",
        "version": "2.0.0",
        "request": "GetFeature",
        "typeName": WARN_TYPE,
        "outputFormat": "application/json",
        "CQL_FILTER": f"WARNCELLID LIKE '{cell}'",
    }
    return f"{OWS_URL}?{urlencode(q)}"


def warncell_search_url(query: str) -> str:
    safe = re.sub(r"[^0-9A-Za-zÄÖÜäöüß .-]", "", query or "").strip()
    q = {
        "service": "WFS",
        "version": "2.0.0",
        "request": "GetFeature",
        "typeName": WARN_TYPE,
        "outputFormat": "application/json",
        "count": 20,
        "propertyName": "WARNCELLID,NAME",
        "CQL_FILTER": f"strToLowerCase(NAME) LIKE '%{safe.lower()}%'",
    }
    return f"{OWS_URL}?{urlencode(q)}"


def parse_warncells(payload: Any) -> list[dict[str, str]]:
    out: dict[str, str] = {}
    try:
        feats = payload.get("features") or []
    except AttributeError:
        return []
    for f in feats:
        p = f.get("properties") or {}
        cid, name = p.get("WARNCELLID"), p.get("NAME")
        if cid and name:
            out[str(cid)] = str(name)
    return [{"id": k, "name": v} for k, v in sorted(out.items(), key=lambda kv: kv[1])]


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
        "warncell_id": re.sub(r"[^0-9]", "", str(options.get("warncell_id") or "")),
        "warn_min_level": int(num("warn_min_level", DEFAULT_WARN_MIN_LEVEL, 1, 4)),
        "notify": bool(options.get("notify", DEFAULT_NOTIFY)),
        "notify_warnings": bool(options.get("notify_warnings", DEFAULT_NOTIFY_WARN)),
        "notify_rain": bool(options.get("notify_rain", DEFAULT_NOTIFY_RAIN)),
        "map_zoom": int(num("map_zoom", DEFAULT_MAP_ZOOM, 5, 11)),
    }
