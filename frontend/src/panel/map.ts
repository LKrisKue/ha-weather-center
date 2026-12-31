import * as L from "leaflet";

export interface MapOptions {
  lat: number;
  lon: number;
  zoom: number;
  wms: string;
  layer: string;
  opacity: number;
}

/** Karte mit dem DWD-Radar als Folie. Pro Zeitschritt entsteht erst beim ersten Zeigen eine eigene Ebene. */
export class RadarMap {
  private map: L.Map;
  private layers = new Map<string, L.TileLayer.WMS>();
  private current?: string;
  private opacity: number;

  constructor(el: HTMLElement, private opts: MapOptions) {
    this.opacity = opts.opacity;
    this.map = L.map(el, { zoomControl: true, attributionControl: true, zoomSnap: 0.5 }).setView(
      [opts.lat, opts.lon],
      opts.zoom,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 12,
      attribution: "© OpenStreetMap",
    }).addTo(this.map);
    L.circleMarker([opts.lat, opts.lon], {
      radius: 7,
      color: "#fff",
      weight: 2,
      fillColor: "#1f6f8b",
      fillOpacity: 1,
    }).addTo(this.map);
    this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst");
  }

  /** Neue Größe übernehmen, wenn der Container erst nach dem Aufbau sichtbar wurde. */
  resize(): void {
    this.map.invalidateSize();
  }

  show(iso: string): void {
    if (iso === this.current) return;
    let layer = this.layers.get(iso);
    if (!layer) {
      layer = L.tileLayer.wms(this.opts.wms, {
        layers: this.opts.layer,
        format: "image/png",
        transparent: true,
        version: "1.3.0",
        opacity: 0,
        // Der Zeitparameter ist keine Standardoption von Leaflet, wird aber 1:1 an den Dienst gereicht.
        ...({ time: iso } as Record<string, string>),
      });
      layer.addTo(this.map);
      this.layers.set(iso, layer);
    }
    if (this.current) this.layers.get(this.current)?.setOpacity(0);
    layer.setOpacity(this.opacity);
    this.current = iso;
  }

  setOpacity(value: number): void {
    this.opacity = value;
    if (this.current) this.layers.get(this.current)?.setOpacity(value);
  }

  destroy(): void {
    this.map.remove();
    this.layers.clear();
  }
}
