"""Konstanten des Wetter-Moduls."""

from __future__ import annotations

DOMAIN = "weather_center"
VERSION = "0.8.0"

STORAGE_VERSION = 1
ENTITY_PREFIX = "weather_center"

# DWD-GeoServer (frei nutzbar, Quellenangabe: „Deutscher Wetterdienst“)
WMS_URL = "https://maps.dwd.de/geoserver/dwd/wms"
OWS_URL = "https://maps.dwd.de/geoserver/dwd/ows"
WARN_TYPE = "dwd:Warnungen_Gemeinden"
LAYER_WMS_URL = "https://maps.dwd.de/geoserver/dwd/{layer}/wms"  # Angaben zu nur einer Ebene

# Weitere Orte (nicht kommerziell frei, ohne Schlüssel, CC BY 4.0: open-meteo.com)
OPEN_METEO = "open_meteo"  # Wert von weather_entity: Zuhause ebenfalls über Open-Meteo
METEO_URL = "https://api.open-meteo.com/v1/forecast"
AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"
GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search"
ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive"
CLIMATE_YEARS = 10  # „üblich“ meint das Mittel so vieler ganzer Jahre
CLIMATE_KEEP_DAYS = 180
CLIMATE_NEAR_KM = 20  # so nah gelten schon geladene Durchschnittswerte mit
PLACE_EVERY = 600
MY_PLACE = "me"  # Kennung für „Mein Standort“
MAX_PLACES = 12
DEFAULT_RADAR_LAYER = "dwd:Niederschlagsradar"

# Einstellungen (Optionen)
CONF_WEATHER = "weather_entity"
CONF_LAT = "latitude"
CONF_LON = "longitude"
CONF_RADAR_LAYER = "radar_layer"
CONF_NOWCAST = "nowcast"  # Zeitschritte in der Zukunft abfragen
CONF_RAIN_HORIZON = "rain_horizon"  # Minuten, für „Regen erwartet“
CONF_RAIN_THRESHOLD = "rain_threshold"  # mm/h, ab hier gilt es als Regen
CONF_VALUE_SCALE = "value_scale"  # Faktor, falls die Ebene nicht in mm/h liefert
CONF_WARN_MIN_LEVEL = "warn_min_level"
CONF_NOTIFY = "notify"
CONF_NOTIFY_WARN = "notify_warnings"
CONF_NOTIFY_RAIN = "notify_rain"
CONF_MAP_ZOOM = "map_zoom"

DEFAULT_NOWCAST = True
DEFAULT_RAIN_HORIZON = 60
DEFAULT_RAIN_THRESHOLD = 0.1
DEFAULT_VALUE_SCALE = 1.0
DEFAULT_WARN_MIN_LEVEL = 2
DEFAULT_NOTIFY = True
DEFAULT_NOTIFY_WARN = True
DEFAULT_NOTIFY_RAIN = False
NEAR_HOME_KM = 3  # so nah gilt ein Handy als zu Hause
MOVED_KM = 15  # ab hier ist es ein neuer Ort: „Regen kommt“ darf erneut kommen
QUIET_FROM = 22  # Nachtruhe beim direkten Versand an Handys
QUIET_TO = 7
DEFAULT_MAP_ZOOM = 8

# Aktualisierung
TICK_SECONDS = 60
RADAR_EVERY = 300
WARN_EVERY = 600
AIR_EVERY = 3600  # die Vorhersage kommt nur einmal am Tag neu
WEATHER_EVERY = 900
CAPS_EVERY = 6 * 3600
NOWCAST_STEP_MIN = 10
NOWCAST_MAX_MIN = 120
HTTP_TIMEOUT = 20
CAPS_TIMEOUT = 60  # die Gesamtliste des Dienstes ist groß

EVENT_UPDATED = "weather_center_updated"
STATIC_URL = "/weather_center_static"
PANEL_URL = f"{STATIC_URL}/weather-center-panel.js"
PANEL_PATH = "wetter"

SEVERITY_LEVEL = {"minor": 1, "moderate": 2, "severe": 3, "extreme": 4}
LEVEL_LABEL = {0: "keine", 1: "Wetterwarnung", 2: "Markante Warnung", 3: "Unwetterwarnung", 4: "Extreme Unwetterwarnung"}
