# Wetter (ha-weather-center)

Home-Assistant-Integration mit eigenem Menüpunkt **Wetter**: Wetter und Vorhersage aus einer Wetterentität, dazu **animiertes Regenradar**, **„Regen in x Minuten“** und **Unwetterwarnungen** vom Deutschen Wetterdienst (DWD). Einrichtung und Einstellungen komplett im Panel, nichts in YAML.

## Woher kommen die Daten?

| Was | Quelle |
| --- | --- |
| Aktuelles Wetter, stündliche und tägliche Vorhersage | wählbar: Open-Meteo oder eine Wetterentität in Home Assistant (z. B. `weather.berlin_brandenburg` aus der DWD-Integration); im Panel frei wählbar |
| Weitere Orte (Vorhersage und Ortssuche) | [Open-Meteo](https://open-meteo.com/), ohne Schlüssel, nur für nicht kommerzielle Nutzung, CC BY 4.0 |
| Üblicher Höchstwert („Durchschnitt“) | Mittel der letzten zehn Jahre aus dem Archiv von Open-Meteo |
| „Mein Standort“ | Standort der Person in Home Assistant, die zum angemeldeten Nutzer gehört (Home-Assistant-App auf dem Handy), auf etwa einen Kilometer gerundet |
| Sonne und Mond | im Panel selbst berechnet |
| Luftqualität und Pollen | Copernicus Atmosphere Monitoring Service (CAMS) über Open-Meteo; Pollenstufen nach MeteoSchweiz |
| Radarkarte | DWD-GeoServer (WMS) auf der amtlichen Karte basemap.de (ohne Schlüssel), im Panel umschaltbar auf Windy |
| „Regen in x Minuten“ | Radarwert am eigenen Standort (WMS GetFeatureInfo) für jetzt und die nächsten zwei Stunden |
| Warnungen | DWD-GeoServer (WFS, Ebene `dwd:Warnungen_Gemeinden`) für die Koordinaten des Orts |

Quelle der DWD-Daten: Deutscher Wetterdienst, Nutzungsbedingungen siehe <https://www.dwd.de/copyright>. Kartenhintergrund: © GeoBasis-DE / BKG, CC BY 4.0.

## Installation

1. Über HACS als benutzerdefiniertes Repository (Kategorie *Integration*) oder den Ordner `custom_components/weather_center` nach `config/custom_components/` kopieren.
2. Home Assistant neu starten, dann *Einstellungen → Geräte & Dienste → Integration hinzufügen → Wetter*. Ein Klick; die erste Wetterentität wird vorgewählt.
3. Im Menüpunkt **Wetter** über das Plus weitere Orte anlegen (optional).

## Wichtig beim ersten Start

- Voreingestellt ist die Radar-Ebene `dwd:Niederschlagsradar` (RV-Produkt). Ihre Punktwerte sind mm je fünf Minuten und werden auf mm/h umgerechnet. Andere Ebenen stehen in den Einstellungen unter „Erweitert“.
- Entitäten und Panel sind erst gegen ein echtes Home Assistant zu prüfen; die Tests laufen mit nachgebautem Home Assistant und Test-Antworten.

## Entitäten

| Entität | Bedeutung |
| --- | --- |
| `weather.weather_center_home` | Wetter fürs Zuhause mit stündlicher und täglicher Vorhersage, für Dashboards und Automationen |
| `sensor.weather_center_rain_now` | Regen am Standort in mm/h (Attribut `forecast` mit der Vorschau) |
| `sensor.weather_center_minutes_to_rain` | Minuten bis zum Regen; leer, wenn keiner kommt oder es schon regnet |
| `sensor.weather_center_warning_level` | höchste aktive Warnstufe 0–4 |
| `sensor.weather_center_warning_count` | Anzahl aktiver Warnungen |
| `binary_sensor.weather_center_rain_expected` | an, wenn es trocken ist und innerhalb des eingestellten Zeitraums Regen kommt |
| `binary_sensor.weather_center_warning_active` | an ab der gewählten Warnstufe |

Dienst `weather_center.refresh` holt alles sofort neu. Ereignis `weather_center_updated` bei jeder Änderung.

## Hinweise

Neue Warnungen (ab einer wählbaren Stufe) und optional „Regen kommt“ gehen direkt an die in den Einstellungen gewählten Handys (Home-Assistant-App, jeweils für den aktuellen Ort des Handys und mit Ortsangabe, mit Nachtruhe 22–7 Uhr; ab Stufe 3 immer sofort). Ohne Auswahl laufen sie über `notification_center.send` (Kategorie `weather`), sonst als Meldung in Home Assistant. Jede Warnung wird nur einmal gemeldet.

## Entwicklung

```bash
python -m pytest -q tests                 # Logik und Koordinator mit Attrappen
cd frontend && npm ci && npm run check    # Typen, Tests, Build (Lit + TypeScript + Leaflet)
```

Gebaute Dateien liegen in `custom_components/weather_center/frontend/` und gehören ins Repository. Die GitHub-Action „Tests und Release“ prüft das und legt bei neuer Version in `manifest.json` automatisch ein Release an.
