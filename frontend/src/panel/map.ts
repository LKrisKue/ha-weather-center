import * as L from "leaflet";

import { wmsImageUrl } from "../shared/radar.ts";

export interface MapOptions {
  lat: number;
  lon: number;
  zoom: number;
  wms: string;
  layer: string;
  opacity: number;
  /** Ein Bild wurde geladen oder ist fehlgeschlagen. */
  onChange: () => void;
}

type State = "wait" | "loading" | "ready" | "failed";

interface Entry {
  state: State;
  overlay?: L.ImageOverlay;
}

const PARALLEL = 3;
/** Antwortet der Dienst so lange nicht, gilt das Bild als fehlend. */
const TIMEOUT_MS = 30_000;
/** Das Radar misst im 1-km-Raster: feiner als 500 m je Bildpunkt anzufragen kostet nur Zeit. */
const METERS_PER_PIXEL = 500;

/** Karte mit dem DWD-Radar. Je Zeitschritt ein einziges Bild, alle vorab geladen: So flackert die Animation nicht. */
export class RadarMap {
  private map: L.Map;
  private entries = new Map<string, Entry>();
  private wanted?: string;
  private visible?: L.ImageOverlay;
  private opacity: number;
  private timer?: number;

  constructor(el: HTMLElement, private opts: MapOptions) {
    this.opacity = opts.opacity;
    this.map = L.map(el).setView([opts.lat, opts.lon], opts.zoom);
    // Amtliche Karte: braucht weder Schlüssel (wie CARTO) noch Referer (wie OpenStreetMap, HA sendet keinen).
    L.tileLayer("https://sgx.geodatenzentrum.de/wmts_basemapde/tile/1.0.0/de_basemapde_web_raster_farbe/default/GLOBAL_WEBMERCATOR/{z}/{y}/{x}.png", {
      maxZoom: 14,
      attribution: `© GeoBasis-DE / BKG (${new Date().getFullYear()}) CC BY 4.0`,
      className: "base",
    }).addTo(this.map);
    L.circleMarker([opts.lat, opts.lon], {
      radius: 7,
      color: "#fff",
      weight: 2,
      fillColor: "#1f6f8b",
      fillOpacity: 1,
    }).addTo(this.map);
    this.map.attributionControl.addAttribution("Radar: © Deutscher Wetterdienst");
    this.map.on("moveend resize", () => {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => this.reload(), 300);
    });
  }

  /** Neue Größe übernehmen, wenn der Container erst nach dem Aufbau sichtbar wurde. */
  resize(): void {
    this.map.invalidateSize();
  }

  /** Neue Zeitschritte. Geladen wird erst mit dem folgenden show(), damit dessen Bild zuerst kommt. */
  setFrames(isos: string[]): void {
    this.reset(isos);
  }

  show(iso: string): void {
    this.wanted = iso;
    this.reveal();
    this.pump();
  }

  state(iso: string): State {
    return this.entries.get(iso)?.state ?? "wait";
  }

  count(state: State): number {
    return [...this.entries.values()].filter((e) => e.state === state).length;
  }

  setOpacity(value: number): void {
    this.opacity = value;
    this.visible?.setOpacity(value);
  }

  destroy(): void {
    window.clearTimeout(this.timer);
    this.entries.clear();
    this.map.remove();
  }

  /** Alles für den aktuellen Ausschnitt neu laden. Das sichtbare Bild bleibt, bis Ersatz da ist. */
  private reload(): void {
    this.reset([...this.entries.keys()]);
    this.pump();
  }

  private reset(isos: string[]): void {
    for (const e of this.entries.values()) if (e.overlay && e.overlay !== this.visible) e.overlay.remove();
    this.entries = new Map(isos.map((iso) => [iso, { state: "wait" }]));
  }

  private pump(): void {
    // Zuerst nur das gewünschte Bild, damit schnell etwas zu sehen ist; danach die übrigen.
    const first = this.wanted === undefined ? undefined : this.entries.get(this.wanted)?.state;
    let free = (first === "wait" || first === "loading" ? 1 : PARALLEL) - this.count("loading");
    if (free <= 0) return;
    const queue = [...this.entries].filter(([, e]) => e.state === "wait");
    queue.sort(([a], [b]) => Number(b === this.wanted) - Number(a === this.wanted));
    for (const [iso, entry] of queue) {
      if (free-- <= 0) break;
      this.fetch(iso, entry);
    }
  }

  private fetch(iso: string, entry: Entry): void {
    // Etwas Rand mitladen, damit beim Verschieben nicht sofort eine Lücke entsteht.
    const bounds = this.map.getBounds().pad(0.25);
    const full = this.map.getSize().multiplyBy(1.5);
    const sw = L.CRS.EPSG3857.project(bounds.getSouthWest());
    const ne = L.CRS.EPSG3857.project(bounds.getNorthEast());
    const box = { west: sw.x, south: sw.y, east: ne.x, north: ne.y };
    const ground = (ne.x - sw.x) * Math.cos((this.map.getCenter().lat * Math.PI) / 180);
    const size = full.multiplyBy(Math.min(1, ground / METERS_PER_PIXEL / full.x));
    entry.state = "loading";
    const overlay = L.imageOverlay(wmsImageUrl(this.opts.wms, this.opts.layer, box, size.x, size.y, iso), bounds, { opacity: 0 });
    entry.overlay = overlay;
    const late = window.setTimeout(() => done("failed"), TIMEOUT_MS);
    const done = (state: State) => {
      window.clearTimeout(late);
      if (this.entries.get(iso) !== entry || entry.state !== "loading") return; // inzwischen überholt
      entry.state = state;
      if (state === "failed") overlay.remove();
      this.reveal();
      this.pump();
      this.opts.onChange();
    };
    overlay.on("load", () => done("ready"));
    overlay.on("error", () => done("failed"));
    overlay.addTo(this.map);
  }

  private reveal(): void {
    const entry = this.wanted === undefined ? undefined : this.entries.get(this.wanted);
    if (entry?.state !== "ready" || !entry.overlay || entry.overlay === this.visible) return;
    const old = this.visible;
    this.visible = entry.overlay;
    this.visible.setOpacity(this.opacity);
    if (!old) return;
    if ([...this.entries.values()].some((e) => e.overlay === old)) old.setOpacity(0);
    else old.remove();
  }
}
