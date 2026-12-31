/** Adressen für die Radarkarten. */

export interface Box {
  west: number;
  south: number;
  east: number;
  north: number;
}

/** Ein ganzes Radarbild für den Ausschnitt (EPSG:3857, Meter). Ohne Zeit liefert der Dienst den neuesten Stand. */
export function wmsImageUrl(wms: string, layer: string, box: Box, width: number, height: number, iso: string): string {
  const q = new URLSearchParams({
    service: "WMS",
    version: "1.3.0",
    request: "GetMap",
    layers: layer,
    styles: "",
    format: "image/png",
    transparent: "true",
    crs: "EPSG:3857",
    bbox: [box.west, box.south, box.east, box.north].map((v) => v.toFixed(2)).join(","),
    width: String(Math.round(width)),
    height: String(Math.round(height)),
  });
  if (iso) q.set("time", iso);
  return `${wms}?${q.toString()}`;
}

export function windyUrl(lat: number, lon: number, zoom: number): string {
  const q = new URLSearchParams({
    type: "map",
    location: "coordinates",
    metricRain: "mm",
    metricTemp: "°C",
    metricWind: "km/h",
    zoom: String(zoom),
    overlay: "radar",
    product: "radar",
    level: "surface",
    lat: lat.toFixed(3),
    lon: lon.toFixed(3),
    message: "true",
  });
  return `https://embed.windy.com/embed.html?${q.toString()}`;
}
