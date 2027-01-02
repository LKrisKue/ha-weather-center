import { LitElement, html, nothing, unsafeCSS, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import leafletCss from "leaflet/dist/leaflet.css";

import {
  LEVEL_NAME,
  POLLEN_LABEL,
  aqiBand,
  aqiTrend,
  beaufort,
  buildFrames,
  dayName,
  dayParts,
  decimal,
  duration,
  feelsText,
  pressureTrend,
  visibilityLabel,
  formatMm,
  formatSnow,
  formatSpan,
  rainFill,
  tempColor,
  tempSpan,
  conditionLabel,
  deviceLabel,
  formatHour,
  formatTemp,
  formatWhen,
  levelTone,
  nowIndex,
  numberOr,
  rainBar,
  rainHeadline,
  sortWarnings,
  uvAdvice,
  uvLabel,
  windArrow,
  windDirection,
  windFrom,
  type Frame,
} from "../shared/format.ts";
import { windyUrl } from "../shared/radar.ts";
import { baseStyles } from "../shared/styles.ts";
import { moonAngle, moonLight, moonName, nextMoon } from "../shared/moon.ts";
import { isNight, sunTimes } from "../shared/sun.ts";
import type { ForecastItem, Hass, Place, Settings, Snapshot } from "../shared/types.ts";
import { RadarMap } from "./map.ts";
import { moonDisc, scale, sunArc, windRose } from "./gauges.ts";
import { sceneStyles, sunIcon, weatherIcon, weatherScene } from "./scene.ts";
import { panelStyles } from "./styles.ts";

type Tab = "overview" | "radar" | "settings";
type HourMode = "weather" | "rain" | "wind";
type Source = "dwd" | "windy";
type Speed = "slow" | "normal" | "fast";

const SPEEDS: Record<Speed, { label: string; ms: number }> = {
  slow: { label: "Langsam", ms: 1400 },
  normal: { label: "Normal", ms: 700 },
  fast: { label: "Schnell", ms: 350 },
};
const HOLD_MS = 1000;
const SPEED_KEY = "weather_center_radar_speed";

const SOURCE_KEY = "weather_center_radar_source";
const MY_PLACE = "me";

const bare = (layer: string) => layer.split(":").pop()!;
const LAYER_LABEL: Record<string, string> = {
  Niederschlagsradar: "Niederschlagsradar (empfohlen)",
  Radar_rv_product_1x1km_ger: "RV: Messung und Vorhersage",
  "RADOLAN-RY": "RY: nur Messung, alle 5 Minuten",
  "RADOLAN-RW": "RW: nur Messung, Stundensumme",
};

function recall(key: string): string {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function remember(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // dann gilt die Wahl nur bis zum Neuladen
  }
}

@customElement("weather-center-panel")
export class WeatherCenterPanel extends LitElement {
  static styles = [unsafeCSS(leafletCss), baseStyles, panelStyles, sceneStyles];

  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;

  @state() private data?: Snapshot;
  @state() private tab: Tab = "overview";
  @state() private toast = "";
  @state() private error = "";
  @state() private frameIndex = 0;
  @state() private playing = false;
  @state() private opacity = 70;
  @state() private busy = false;
  @state() private hourMode: HourMode = "weather";
  @state() private source: Source = recall(SOURCE_KEY) === "windy" ? "windy" : "dwd";
  @state() private speed: Speed = recall(SPEED_KEY) in SPEEDS ? (recall(SPEED_KEY) as Speed) : "normal";
  /** Gewählter Ort, leer = Zuhause. Beim Öffnen immer der eigene Standort. */
  @state() private place = MY_PLACE;
  /** Ohne bekannten Standort des Nutzers entfällt „Mein Standort“. */
  @state() private canLocate = true;
  @state() private loadingPlace = false;
  @state() private found: Omit<Place, "id">[] | null = null;
  @state() private placeQuery = "";

  private unsub?: () => void;
  private toastTimer?: number;
  private started = false;
  private map?: RadarMap;
  private mapKey = "";
  private timer?: number;
  private frames: Frame[] = [];

  protected updated(): void {
    if (this.hass && !this.started) {
      this.started = true;
      void this.load();
      void this.hass.connection
        .subscribeEvents(() => void this.load(), "weather_center_updated")
        .then((u) => (this.unsub = u));
    }
    this.syncMap();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsub?.();
    this.started = false;
    this.stop();
    this.destroyMap();
  }

  // ------------------------------------------------------------------ Daten

  private async call<T = Snapshot>(msg: Record<string, unknown>): Promise<T | undefined> {
    try {
      this.error = "";
      return await this.hass!.callWS<T>(msg);
    } catch (err) {
      this.error = (err as { message?: string }).message ?? "Unbekannter Fehler";
      return undefined;
    }
  }

  private async load(): Promise<void> {
    const wanted = this.place;
    const snap = await this.call(wanted ? { type: "weather_center/place", place: wanted } : { type: "weather_center/get" });
    if (wanted !== this.place) return; // inzwischen anderer Ort gewählt
    this.loadingPlace = false;
    if (snap) {
      this.data = snap;
      if (wanted === MY_PLACE && !snap.here) {
        this.canLocate = false;
        this.place = "";
      }
    } else if (wanted && wanted !== MY_PLACE && !this.data?.settings.places.some((p) => p.id === wanted)) this.pickPlace(""); // Ort gelöscht
  }

  private pickPlace(id: string): void {
    if (id === this.place && this.data) return;
    this.place = id;
    this.loadingPlace = true;
    void this.load();
  }

  /** Antworten auf Speichern und Aktualisieren gelten immer fürs Zuhause. */
  private async apply(snap: Snapshot): Promise<void> {
    if (this.place === MY_PLACE || (this.place && snap.settings.places.some((p) => p.id === this.place))) {
      if (this.data) this.data = { ...this.data, settings: snap.settings };
      return this.load();
    }
    this.place = "";
    this.data = snap;
  }

  private say(text: string): void {
    this.toast = text;
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => (this.toast = ""), 2600);
  }

  private async save(patch: Partial<Settings>, ok = "Gespeichert"): Promise<void> {
    const snap = await this.call({ type: "weather_center/save_settings", settings: patch });
    if (snap) {
      await this.apply(snap);
      this.say(ok);
    }
  }

  private async refresh(): Promise<void> {
    this.busy = true;
    const snap = await this.call({ type: "weather_center/refresh" });
    this.busy = false;
    if (snap) {
      await this.apply(snap);
      this.say("Aktualisiert");
    }
  }

  // ------------------------------------------------------------------ Karte

  private syncMap(): void {
    const el = this.renderRoot.querySelector<HTMLElement>(".map");
    const d = this.data;
    if (this.tab !== "radar" || !el || !d) {
      this.destroyMap();
      return;
    }
    const r = d.radar;
    const key = `${r.layer}|${r.lat}|${r.lon}|${r.zoom}|${r.wms}`;
    const fresh = !this.map || this.mapKey !== key;
    if (!this.map || fresh) {
      this.destroyMap();
      this.map = new RadarMap(el, { lat: r.lat, lon: r.lon, zoom: r.zoom, wms: r.wms, layer: r.layer, opacity: this.opacity / 100, onChange: () => this.requestUpdate() });
      this.frames = [];
      this.mapKey = key;
      window.setTimeout(() => this.map?.resize(), 50);
    }
    const next = buildFrames(r.times, Date.now());
    const changed = next.map((f) => f.iso).join() !== this.frames.map((f) => f.iso).join();
    this.frames = next;
    // Ohne Zeitangaben ein einzelnes Bild ohne Zeit: der neueste Stand.
    if (changed || fresh) this.map.setFrames(next.length ? next.map((f) => f.iso) : [""]);
    if (changed) {
      this.frameIndex = Math.min(Math.max(nowIndex(next), 0), Math.max(next.length - 1, 0));
      this.requestUpdate();
    }
    this.map.show(this.frames[this.frameIndex]?.iso ?? "");
  }

  private destroyMap(): void {
    if (!this.map) return;
    this.map?.destroy();
    this.map = undefined;
    this.mapKey = "";
    this.stop();
  }

  private togglePlay(): void {
    if (this.playing) return this.stop();
    this.playing = true;
    this.schedule();
  }

  /** Nächstes Bild nach der gewählten Zeit; am aktuellen und am letzten Bild kurz verweilen. */
  private schedule(): void {
    const hold = this.frameIndex === this.frames.length - 1 || this.frameIndex === nowIndex(this.frames);
    this.timer = window.setTimeout(() => {
      this.advance();
      if (this.playing) this.schedule();
    }, SPEEDS[this.speed].ms + (hold ? HOLD_MS : 0));
  }

  private advance(): void {
    // Nur fertige Bilder zeigen: auf ladende warten, fehlende überspringen.
    const n = this.frames.length;
    for (let step = 1; step < n; step++) {
      const i = (this.frameIndex + step) % n;
      const state = this.map?.state(this.frames[i]!.iso);
      if (state === "failed") continue;
      if (state === "ready") this.frameIndex = i;
      return;
    }
  }

  private pickSpeed(speed: Speed): void {
    this.speed = speed;
    remember(SPEED_KEY, speed);
    if (!this.playing) return;
    window.clearTimeout(this.timer);
    this.schedule();
  }

  private stop(): void {
    window.clearTimeout(this.timer);
    this.timer = undefined;
    this.playing = false;
  }

  // ------------------------------------------------------------------ Rahmen

  protected render(): TemplateResult {
    const d = this.data;
    return html`
      <div class="topbar">
        ${this.narrow || this.hass?.dockedSidebar === "always_hidden"
          ? html`<button class="icon-btn menu" aria-label="Menü öffnen" @click=${() => this.toggleMenu()}><ha-icon icon="mdi:menu"></ha-icon></button>`
          : nothing}
        <h1>Wetter</h1>
        ${this.narrow ? nothing : html`<nav class="tabs" aria-label="Bereiche">${this.navButtons()}</nav>`}
        <button
          class="icon-btn"
          aria-label="Einstellungen"
          aria-current=${this.tab === "settings" ? "page" : "false"}
          @click=${() => this.go("settings")}
        >
          <ha-icon icon="mdi:cog"></ha-icon>
        </button>
      </div>
      <main class="page ${this.tab === "radar" ? "wide" : ""}">
        ${this.error ? html`<div class="banner wait" role="alert">${this.error}</div>` : nothing}
        ${d ? this.body(d) : html`<div class="sub">Lädt …</div>`}
      </main>
      ${this.narrow ? html`<nav class="tabbar" aria-label="Bereiche">${this.navButtons()}</nav>` : nothing}
      ${this.toast ? html`<div class="toast" role="status">${this.toast}</div>` : nothing}
    `;
  }

  private toggleMenu(): void {
    this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  private pickSource(source: Source): void {
    this.source = source;
    remember(SOURCE_KEY, source);
  }

  private sourceTabs(): TemplateResult {
    const b = (id: Source, label: string) =>
      html`<button aria-current=${this.source === id ? "page" : "false"} @click=${() => this.pickSource(id)}>${label}</button>`;
    return html`<nav class="tabs" aria-label="Radarquelle">${b("dwd", "DWD")}${b("windy", "Windy")}</nav>`;
  }

  private navButtons(): TemplateResult[] {
    const items: [Tab, string, string][] = [
      ["overview", "Wetter", "mdi:weather-partly-cloudy"],
      ["radar", "Radar", "mdi:radar"],
    ];
    return items.map(
      ([id, label, icon]) => html`<button aria-current=${this.tab === id ? "page" : "false"} @click=${() => this.go(id)}>
        <span class="nav-icon"><ha-icon icon=${icon}></ha-icon></span><span>${label}</span>
      </button>`,
    );
  }

  private go(tab: Tab): void {
    this.tab = tab;
    window.scrollTo(0, 0);
  }

  private body(d: Snapshot): TemplateResult {
    if (this.tab === "radar") return html`${this.placeBar(d)}${this.radarView(d)}`;
    if (this.tab === "settings") return this.settingsView(d);
    return html`${this.placeBar(d)}${this.overviewView(d)}`;
  }

  // ------------------------------------------------------------------ Übersicht

  private placeBar(d: Snapshot): TemplateResult | typeof nothing {
    const places = d.settings.places;
    const admin = this.hass?.user?.is_admin !== false;
    if (!places.length && !admin && !this.canLocate) return nothing;
    const chip = (id: string, label: string, icon?: string) => html`<button
      class="place"
      aria-current=${this.place === id ? "true" : "false"}
      @click=${() => this.pickPlace(id)}
    >
      ${icon ? html`<ha-icon icon=${icon}></ha-icon>` : nothing}${label}
    </button>`;
    return html`<nav class="places" aria-label="Orte" aria-busy=${this.loadingPlace}>
      ${this.canLocate ? chip(MY_PLACE, "Mein Standort", "mdi:crosshairs-gps") : nothing}${chip("", "Zuhause", "mdi:home")}${places.map((p) => chip(p.id, p.name))}
      ${admin
        ? html`<button class="place add" aria-label="Ort hinzufügen" @click=${() => this.go("settings")}><ha-icon icon="mdi:plus"></ha-icon>${places.length ? nothing : "Ort"}</button>`
        : nothing}
    </nav>`;
  }

  private overviewView(d: Snapshot): TemplateResult {
    return html`<div class="stack ${this.loadingPlace ? "loading" : ""}">
      ${this.currentCard(d)} ${d.warnings.length ? this.warningsCard(d) : nothing} ${this.hoursCard(d)} ${this.daysCard(d)}
      <div class="tiles">${this.windCard(d)} ${this.uvCard(d)} ${this.sunCard(d)} ${this.moonCard(d)}</div>
      ${this.smallTiles(d)}
      ${this.airCard(d)}
      ${d.series.some((p) => p.mmh > 0) || d.errors["radar"] ? this.rainCard(d) : nothing}
      ${d.warnings.length || !this.inGermany(d) || d.errors["warnings"] ? nothing : this.warningsCard(d)} ${this.errorsCard(d)}
      ${d.place || d.settings.weather_entity === "open_meteo"
        ? html`<span class="small"
            >Vorhersage: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (CC BY 4.0).
            ${this.inGermany(d) ? "Radar und Warnungen: Deutscher Wetterdienst." : "Radarwert und amtliche Warnungen gibt es nur für Orte in Deutschland."}</span
          >`
        : nothing}
    </div>`;
  }

  private inGermany(d: Snapshot): boolean {
    if (d.place === MY_PLACE) return d.here?.country === "DE";
    return !d.place || d.settings.places.find((p) => p.id === d.place)?.country === "DE";
  }

  private currentCard(d: Snapshot): TemplateResult {
    const w = d.weather;
    if (!w.condition) {
      return html`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${d.errors["weather"] ?? "Keine Wetterentität gewählt."}</div>
        ${d.place ? nothing : html`<div><button class="btn primary" @click=${() => this.go("settings")}>Wetterentität wählen</button></div>`}
      </section>`;
    }
    const unit = (w["temperature_unit"] as string | undefined) ?? "°C";
    const windUnit = (w["wind_speed_unit"] as string | undefined) ?? "km/h";
    const dir = windDirection(w["wind_bearing"] as number | string | undefined);
    return html`<section class="card">
      ${this.scene(d)}
      <div class="hero">
        <div>
          <div class="facts">
            ${w.humidity !== undefined ? html`<span>Luftfeuchte ${Math.round(w.humidity)} %</span>` : nothing}
            ${w["wind_speed"] !== undefined
              ? html`<span>Wind ${Math.round(w["wind_speed"] as number)} ${windUnit}${dir ? ` ${dir}` : ""}</span>`
              : nothing}
            ${w["pressure"] !== undefined ? html`<span>${Math.round(w["pressure"] as number)} ${(w["pressure_unit"] as string) ?? "hPa"}</span>` : nothing}
            ${w["apparent_temperature"] !== undefined ? html`<span>gefühlt ${formatTemp(w["apparent_temperature"] as number, unit)}</span>` : nothing}
            ${typeof w["snow_depth"] === "number" && w["snow_depth"] >= 1 ? html`<span>Schneehöhe ${Math.round(w["snow_depth"])} cm</span>` : nothing}
          </div>
          <span class="small">${w.name ?? ""}</span>
        </div>
      </div>
    </section>`;
  }

  private rainCard(d: Snapshot): TemplateResult {
    const s = d.settings;
    const pts = d.series;
    return html`<section class="card">
      <h2>Regen am Standort</h2>
      <div class="headline">${rainHeadline(d.rain, s.rain_horizon)}</div>
      ${d.rain.mmh !== null && d.rain.mmh !== undefined
        ? html`<span class="small"
            >Jetzt: ${d.rain.label}${d.rain.mmh ? ` (${d.rain.mmh.toFixed(1)} mm/h)` : ""}${d.rain.peak_mmh && d.rain.peak_mmh > (d.rain.mmh ?? 0)
              ? `, Spitze bis ${d.rain.peak_mmh.toFixed(1)} mm/h`
              : ""}</span
          >`
        : nothing}
      ${pts.length > 1 && pts.some((p) => p.mmh > 0)
        ? html`<div class="bars" role="img" aria-label="Regenstärke im Zeitverlauf">
              ${pts.map(
                (p) => html`<div class="col ${p.mmh >= s.rain_threshold ? "" : "dry"} ${Date.parse(p.time) > Date.now() ? "fc" : ""}">
                  <span class="b" style="height:${rainBar(p.mmh) || 3}%" title="${formatHour(p.time)}: ${p.mmh} mm/h"></span>
                </div>`,
              )}
            </div>
            <div class="axis">${pts.map((p, i) => html`<span>${i % 2 === 0 ? formatHour(p.time) : ""}</span>`)}</div>`
        : d.errors["radar"]
          ? html`<div class="empty">Radar nicht erreichbar: ${d.errors["radar"]}</div>`
          : nothing}
    </section>`;
  }

  private warningsCard(d: Snapshot): TemplateResult {
    const ws = sortWarnings(d.warnings);
    return html`<section class="card">
      <h2>Warnungen</h2>
      ${ws.length
          ? ws.map(
              (w) => html`<div class="warn ${levelTone(w.level)}">
                <span class="head">${w.headline || w.event}</span>
                <div class="pills">
                  <span class="pill ${levelTone(w.level)}">${LEVEL_NAME[w.level] ?? ""}</span>
                  <span class="pill">${w.active ? "gilt jetzt" : `ab ${formatWhen(w.onset)}`}</span>
                  ${w.expires ? html`<span class="pill">bis ${formatWhen(w.expires)}</span>` : nothing}
                </div>
                ${w.description || w.instruction
                  ? html`<details>
                      <summary>Details</summary>
                      ${w.description ? html`<p>${w.description}</p>` : nothing}
                      ${w.instruction ? html`<p>${w.instruction}</p>` : nothing}
                    </details>`
                  : nothing}
              </div>`,
            )
          : html`<div class="empty">${d.place ? "Keine Warnung für diesen Ort." : "Keine Warnung für deinen Ort."}</div>`}
    </section>`;
  }

  private errorsCard(d: Snapshot): TemplateResult | typeof nothing {
    const keys = Object.keys(d.errors).filter((k) => !(k === "weather" && !d.weather.condition));
    if (!keys.length) return nothing;
    return html`<div class="errors" role="status">
      ${keys.map((k) => html`<span>Hinweis (${k}): ${d.errors[k]}</span>`)}
    </div>`;
  }

  // ------------------------------------------------------------------ Radar

  private radarView(d: Snapshot): TemplateResult {
    if (this.source === "windy") {
      return html`<section class="card">
        ${this.sourceTabs()}
        <iframe class="windy" title="Regenradar von Windy" src=${windyUrl(d.radar.lat, d.radar.lon, d.radar.zoom)}></iframe>
        <span class="small">Quelle: Windy.com. Der Kartenausschnitt wird dafür an Windy übertragen.</span>
      </section>`;
    }
    const total = this.frames.length || 1;
    const failed = this.map?.count("failed") ?? 0;
    const open = (this.map?.count("wait") ?? 0) + (this.map?.count("loading") ?? 0);
    const f = this.frames[this.frameIndex];
    const hasFrames = this.frames.length > 0;
    return html`<section class="card">
      ${this.sourceTabs()}
      ${failed === total
        ? html`<div class="banner wait" role="alert">Der DWD liefert gerade keine Radarbilder. Oben kannst du auf Windy umschalten.</div>`
        : nothing}
      <div class="mapwrap"><div class="map" role="application" aria-label="Regenradar"></div></div>
      <div class="controls">
        <button class="btn primary" @click=${() => this.togglePlay()} ?disabled=${!hasFrames}>${this.playing ? "Pause" : "Abspielen"}</button>
        <span class="stamp"
          >${f ? html`${formatHour(f.iso)} Uhr<span class="tag">${f.forecast ? "Vorhersage" : "gemessen"}</span>` : "neuester Stand"}</span
        >
        <input
          type="range"
          min="0"
          max=${Math.max(this.frames.length - 1, 0)}
          .value=${String(this.frameIndex)}
          ?disabled=${!hasFrames}
          aria-label="Zeitpunkt"
          @input=${(e: Event) => {
            this.stop();
            this.frameIndex = Number((e.target as HTMLInputElement).value);
          }}
        />
        <div class="speed" role="group" aria-label="Tempo">
          ${(Object.keys(SPEEDS) as Speed[]).map((k) => html`<button aria-pressed=${this.speed === k} @click=${() => this.pickSpeed(k)}>${SPEEDS[k].label}</button>`)}
        </div>
        <label class="opacity"
          ><span>Deckkraft</span>
          <input
            type="range"
            min="20"
            max="100"
            .value=${String(this.opacity)}
            @input=${(e: Event) => {
              this.opacity = Number((e.target as HTMLInputElement).value);
              this.map?.setOpacity(this.opacity / 100);
            }}
          /><output>${this.opacity} %</output></label
        >
      </div>
      <span class="small"
        >Ebene: ${d.radar.layer}. ${open ? `Lädt noch ${open} von ${total} Bildern.` : failed && failed < total ? `${failed} von ${total} Bildern fehlen.` : ""}
        ${hasFrames ? "" : "Der Dienst meldet keine Zeitangaben, die Karte zeigt nur den neuesten Stand."}
        Quelle: Deutscher Wetterdienst.</span
      >
    </section>`;
  }

  // ------------------------------------------------------------------ Vorhersage

  private scene(d: Snapshot): TemplateResult | typeof nothing {
    const w = d.weather;
    if (!w.condition) return nothing;
    const t = w.temperature;
    return html`<div class="banner-scene">
      ${weatherScene(w.condition, isNight(Date.now(), d.radar.lat, d.radar.lon))}
      <div class="over">
        ${t === undefined || t === null
          ? nothing
          : html`<span class="big">${t.toFixed(1).replace(".", ",")} ${(w["temperature_unit"] as string | undefined) ?? "°C"}</span>`}
        <span class="cond">${conditionLabel(w.condition)}</span>
      </div>
    </div>`;
  }

  private hoursCard(d: Snapshot): TemplateResult {
    const { lat, lon } = d.radar;
    const now = Date.now();
    const hours = d.hourly.map((h) => ({ h, ms: Date.parse(h.datetime) })).filter(({ ms }) => ms > now - 3_600_000).slice(0, 36);
    const sub: Record<HourMode, string> = {
      weather: hours.some(({ h }) => typeof h.apparent_temperature === "number") ? "Temperatur, darunter gefühlt" : "Temperatur",
      rain: hours.some(({ h }) => formatSnow(h.snowfall)) ? "Niederschlag in mm, Neuschnee in cm" : "Niederschlag in mm und Wahrscheinlichkeit",
      wind: "Wind und Böen in km/h" };
    const cells: TemplateResult[] = [];
    hours.forEach(({ h, ms }, i) => {
      const at = new Date(ms);
      if (i > 0 && at.getHours() === 0) cells.push(html`<div class="h-day" role="listitem"><span>${dayParts(h.datetime).name}</span></div>`);
      cells.push(this.hourCell(h, i === 0 ? "Jetzt" : `${at.getHours()} Uhr`, isNight(ms + 1_800_000, lat, lon)));
      const sun = this.hourMode === "weather" ? sunTimes(at, lat, lon) : null;
      for (const [key, label] of [["rise", "Aufgang"], ["set", "Untergang"]] as const) {
        const t = sun?.[key];
        if (t === undefined || t < Math.max(ms, now) || t >= ms + 3_600_000) continue;
        cells.push(html`<div class="h" role="listitem">
          <span class="when">${formatHour(new Date(t).toISOString())}</span><span class="ic">${sunIcon(key === "rise")}</span><span class="prob"></span>
          <span class="sunlabel">${label}</span>
        </div>`);
      }
    });
    const mode = (id: HourMode, label: string, icon: string) =>
      html`<button aria-label=${label} aria-pressed=${this.hourMode === id} @click=${() => (this.hourMode = id)}><ha-icon icon=${icon}></ha-icon></button>`;
    return html`<section class="card">
      <div class="card-head">
        <div>
          <h2>Stündlich</h2>
          <span class="small">${sub[this.hourMode]}</span>
        </div>
        <div class="modes" role="group" aria-label="Anzeige">
          ${mode("weather", "Wetter", "mdi:weather-partly-cloudy")}${mode("rain", "Regen", "mdi:water")}${mode("wind", "Wind", "mdi:weather-windy")}
        </div>
      </div>
      ${cells.length
        ? html`<div class="hours" role="list" tabindex="0">${cells}</div>`
        : html`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      ${d.rain.mmh === null || d.rain.mmh === undefined
        ? nothing
        : html`<div class="radar-line"><ha-icon icon="mdi:radar"></ha-icon><span>${rainHeadline(d.rain, d.settings.rain_horizon)}</span></div>`}
    </section>`;
  }

  private hourCell(h: ForecastItem, when: string, night: boolean): TemplateResult {
    const prob = h.precipitation_probability;
    let body: TemplateResult;
    if (this.hourMode === "rain") {
      body = html`<span class="tube"><i style="height:${rainFill(h.precipitation, 2)}%"></i></span>
        <strong>${formatMm(h.precipitation) || "–"}</strong>${formatSnow(h.snowfall) ? html`<span class="snow">${formatSnow(h.snowfall)} cm</span>` : nothing}<span class="prob">${typeof prob === "number" ? `${Math.round(prob)} %` : ""}</span>`;
    } else if (this.hourMode === "wind") {
      const turn = windArrow(h.wind_bearing);
      body = html`<span class="ic arrow">${turn === null ? nothing : html`<ha-icon icon="mdi:navigation" style="transform:rotate(${turn}deg)"></ha-icon>`}</span>
        <strong>${typeof h.wind_speed === "number" ? Math.round(h.wind_speed) : "–"}</strong>
        <span class="muted">${typeof h.wind_gust_speed === "number" ? Math.round(h.wind_gust_speed) : ""}</span>
        <span class="muted">${windDirection(h.wind_bearing)}</span>`;
    } else {
      body = html`<span class="ic" role="img" aria-label=${conditionLabel(h.condition)}>${weatherIcon(h.condition, night)}</span>
        <span class="prob">${typeof prob === "number" && prob >= 10 ? `${Math.round(prob)} %` : ""}</span>
        <strong>${formatTemp(h.temperature)}</strong>
        ${typeof h.apparent_temperature === "number" ? html`<span class="muted">${formatTemp(h.apparent_temperature)}</span>` : nothing}`;
    }
    return html`<div class="h" role="listitem"><span class="when">${when}</span>${body}</div>`;
  }

  private daysCard(d: Snapshot): TemplateResult {
    return html`<section class="card">
      <h2>${d.daily.length > 1 ? `Nächste ${d.daily.length} Tage` : "Nächste Tage"}</h2>
      ${d.daily.length
        ? html`<div class="day-list">${d.daily.map((x) => this.dayRow(d, x))}</div>`
        : html`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
    </section>`;
  }

  private windCard(d: Snapshot): TemplateResult | typeof nothing {
    const w = d.weather as Record<string, unknown>;
    const speed = w["wind_speed"];
    if (typeof speed !== "number") return nothing;
    const unit = (w["wind_speed_unit"] as string | undefined) ?? "km/h";
    const gust = typeof w["wind_gust_speed"] === "number" ? (w["wind_gust_speed"] as number) : d.hourly[0]?.wind_gust_speed;
    const from = windFrom(w["wind_bearing"] as number | string | undefined);
    const bft = unit === "km/h" ? beaufort(speed) : null;
    const rows = [
      ["Wind", `${Math.round(speed)} ${unit}`],
      ["Böen", typeof gust === "number" ? `${Math.round(gust)} ${unit}` : ""],
      ["Richtung", from?.text ?? ""],
      ["Stärke", bft ? `${bft.force} Bft` : ""],
    ].filter(([, v]) => v);
    return html`<section class="card">
      <h2><ha-icon icon="mdi:weather-windy"></ha-icon>Wind</h2>
      <div class="wind">
        <dl class="rows">${rows.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
        ${windRose(from?.deg ?? null, String(Math.round(speed)), unit)}
      </div>
      ${bft ? html`<span class="small">${bft.label.charAt(0).toUpperCase() + bft.label.slice(1)}</span>` : nothing}
    </section>`;
  }

  private uvCard(d: Snapshot): TemplateResult | typeof nothing {
    const raw = d.weather["uv_index"];
    const today = d.daily.find((x) => dayName(x.datetime) === "Heute")?.uv_index;
    const uv = typeof raw === "number" ? raw : today;
    if (typeof uv !== "number") return nothing;
    const hourly = d.hourly.some((h) => typeof h.uv_index === "number");
    const label = uvLabel(uv);
    return html`<section class="card">
      <h2><ha-icon icon="mdi:white-balance-sunny"></ha-icon>UV-Index</h2>
      <div>
        <div class="value">${Math.round(uv)} <span>${label.charAt(0).toUpperCase() + label.slice(1)}</span></div>
        ${scale("uv", (Math.min(uv, 11) / 11) * 100, `UV-Index ${Math.round(uv)}, ${label}`)}
        <span class="small">${typeof today === "number" && uvLabel(Math.max(today, uv)) === "niedrig" ? "Heute ganztägig niedrig." : html`${typeof today === "number" ? `Höchstwert heute ${Math.round(today)}. ` : ""}${hourly ? uvAdvice(d.hourly, new Date()) : ""}`}</span>
      </div>
    </section>`;
  }

  private sunCard(d: Snapshot): TemplateResult | typeof nothing {
    const { lat, lon } = d.radar;
    const now = Date.now();
    const DAY = 86_400_000;
    const on = (shift: number) => sunTimes(new Date(now + shift * DAY), lat, lon);
    const [before, today, after] = [on(-1), on(0), on(1)];
    if (!today || !before || !after) return nothing;
    const time = (ms: number) => formatHour(new Date(ms).toISOString());
    const day = now >= today.rise && now < today.set;
    const length = today.set - today.rise;
    const diff = Math.round((length - (before.set - before.rise)) / 60_000);
    const next = day ? today.set : now < today.rise ? today.rise : after.rise;
    return html`<section class="card">
      <h2><ha-icon icon="mdi:weather-sunset"></ha-icon>Sonne</h2>
      <div>
        <div class="value">${day ? "Untergang" : "Aufgang"} ${time(next)}</div>
        <span class="small">in ${duration(next - now)}</span>
      </div>
      <div>
        ${sunArc(day ? (now - today.rise) / length : null)}
        <div class="ends"><span>Aufgang <b>${time(today.rise)}</b></span><span>Untergang <b>${time(today.set)}</b></span></div>
      </div>
      <span class="small">Tageslänge ${duration(length)}${diff ? `, ${Math.abs(diff)} Min. ${diff > 0 ? "länger" : "kürzer"} als gestern` : ", so lang wie gestern"}.</span>
    </section>`;
  }

  private moonCard(d: Snapshot): TemplateResult {
    const now = Date.now();
    const angle = moonAngle(now);
    const date = (ms: number) => new Date(ms).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short" });
    return html`<section class="card">
      <h2><ha-icon icon="mdi:moon-waning-crescent"></ha-icon>Mond</h2>
      <div class="value">${moonName(angle)}</div>
      <div class="wind moonrow">
        <dl class="rows">
          <div><dt>Beleuchtet</dt><dd>${Math.round(moonLight(angle) * 100)} %</dd></div>
          <div><dt>Neumond</dt><dd>${date(nextMoon(now, 0))}</dd></div>
          <div><dt>Vollmond</dt><dd>${date(nextMoon(now, 180))}</dd></div>
        </dl>
        ${moonDisc(angle, d.radar.lat < 0)}
      </div>
    </section>`;
  }

  /** Kleine Kacheln; was die Quelle nicht liefert, bleibt weg. */
  private smallTiles(d: Snapshot): TemplateResult | typeof nothing {
    const num = (key: string) => (typeof d.weather[key] === "number" ? (d.weather[key] as number) : undefined);
    const unit = (d.weather["temperature_unit"] as string | undefined) ?? "°C";
    const tiles: TemplateResult[] = [];
    const add = (icon: string, title: string, value: string, text: string, mark = "") =>
      tiles.push(html`<section class="card">
        <h2><ha-icon icon=${icon}></ha-icon>${title}</h2>
        <div class="value">${value}${mark ? html`<ha-icon class="mark" icon=${mark}></ha-icon>` : nothing}</div>
        <span class="small">${text}</span>
      </section>`);

    const felt = num("apparent_temperature");
    if (felt !== undefined) add("mdi:thermometer", "Gefühlt", formatTemp(felt), feelsText(felt, num("temperature"), num("wind_speed")));
    const high = d.daily[0]?.temperature;
    if (typeof d.normal_high === "number" && typeof high === "number" && unit === "°C") {
      const diff = Math.round(high - d.normal_high);
      add("mdi:chart-line", "Durchschnitt", `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${Math.abs(diff)}°`, `Heute bis ${formatTemp(high)}, üblich sind ${formatTemp(d.normal_high)}.`);
    }
    const last = num("rain_last_24h");
    const coming = num("rain_next_24h");
    if (last !== undefined) add("mdi:water", "Niederschlag", `${decimal(last)} mm`, `In den letzten 24 Stunden.${coming === undefined ? "" : coming < 0.05 ? " Danach bleibt es trocken." : ` Nächste 24 Stunden: ${decimal(coming)} mm.`}`);
    const humidity = num("humidity");
    const dew = num("dew_point");
    if (humidity !== undefined) add("mdi:water-percent", "Feuchte", `${Math.round(humidity)} %`, dew === undefined ? "" : `Der Taupunkt liegt bei ${formatTemp(dew)}.`);
    const pressure = num("pressure");
    const trend = num("pressure_trend");
    const tend = trend === undefined ? null : pressureTrend(trend);
    if (pressure !== undefined) add("mdi:gauge", "Luftdruck", `${Math.round(pressure)} ${(d.weather["pressure_unit"] as string | undefined) ?? "hPa"}`, tend?.text ?? "", tend?.icon);
    const seen = num("visibility");
    if (seen !== undefined && (d.weather["visibility_unit"] ?? "km") === "km") add("mdi:eye", "Sichtweite", `${decimal(seen)} km`, `${visibilityLabel(seen)}.`);
    return tiles.length ? html`<div class="tiles mini">${tiles}</div>` : nothing;
  }

  private airCard(d: Snapshot): TemplateResult | typeof nothing {
    const air = d.air;
    if (!air?.now) return nothing;
    const { aqi, pm2_5, pm10, no2, o3 } = air.now;
    const band = typeof aqi === "number" ? aqiBand(aqi) : null;
    const parts = ([["Feinstaub PM2,5", pm2_5], ["Feinstaub PM10", pm10], ["Stickstoffdioxid", no2], ["Ozon", o3]] as [string, number | undefined][]).filter(([, v]) => typeof v === "number");
    const days = air.days ?? [];
    const pollen = (air.pollen ?? []).filter((p) => p.levels.some((l) => l));
    if (!band && !air.pollen) return nothing;
    return html`<section class="card">
      <h2>Luft und Pollen</h2>
      ${band
        ? html`<div>
              <div class="value">${band.label.charAt(0).toUpperCase() + band.label.slice(1)}</div>
              ${scale("aqi", (Math.min(aqi!, 120) / 120) * 100, `Luftindex ${Math.round(aqi!)}, ${band.label}`)}
              <span class="small">Index ${Math.round(aqi!)}. ${aqiTrend(aqi!, air.now.aqi_yesterday)}</span>
            </div>
            <dl class="air-parts">${parts.map(([k, v]) => html`<div><dt>${k}</dt><dd>${Math.round(v!)} <small>µg/m³</small></dd></div>`)}</dl>`
        : nothing}
      <div class="air-table" role="table" aria-label="Luft und Pollen je Tag">
        <div role="row" class="air-row small"><span role="columnheader"></span>${days.map((x) => html`<span role="columnheader">${dayName(x.datetime)}</span>`)}</div>
        ${days.some((x) => x.aqi !== null)
          ? html`<div role="row" class="air-row"><span role="rowheader">Luft</span>${days.map((x) =>
              x.aqi === null ? html`<span role="cell">–</span>` : html`<span role="cell"><i style="background:${aqiBand(x.aqi).color}"></i>${aqiBand(x.aqi).label}</span>`,
            )}</div>`
          : nothing}
        ${pollen.map(
          (p) => html`<div role="row" class="air-row"><span role="rowheader">${p.name}</span>${p.levels.map((l) =>
            l === null ? html`<span role="cell">–</span>` : html`<span role="cell"><span class="lv" aria-hidden="true">${[1, 2, 3, 4].map((n) => html`<b class=${n <= l ? "on" : ""}></b>`)}</span>${POLLEN_LABEL[l]}</span>`,
          )}</div>`,
        )}
      </div>
      ${pollen.length
        ? nothing
        : html`<span class="small">${air.pollen ? "Kein nennenswerter Pollenflug in den nächsten Tagen." : "Zurzeit gibt es keine Pollenvorhersage, sie läuft nur in der Saison."}</span>`}
      <span class="small">Quelle: Copernicus Atmosphere Monitoring Service (CAMS) über Open-Meteo${pollen.length ? ", Stufen nach MeteoSchweiz" : ""}.</span>
    </section>`;
  }

  private dayRow(d: Snapshot, x: ForecastItem): TemplateResult {
    const span = tempSpan(d.daily, x);
    const name = dayName(x.datetime);
    const now = d.weather.temperature;
    const dot = name === "Heute" && typeof now === "number" ? tempSpan(d.daily, { datetime: "", temperature: now, templow: now }) : null;
    const prob = x.precipitation_probability;
    const wind = typeof x.wind_speed === "number" ? `${Math.round(x.wind_speed)} km/h ${windDirection(x.wind_bearing)}`.trim() : "";
    const sun = sunTimes(new Date(x.datetime), d.radar.lat, d.radar.lon);
    const clock = (ms: number) => formatHour(new Date(ms).toISOString());
    const pct = (v: number | null | undefined) => (typeof v === "number" ? `${Math.round(v)} %` : "");
    const more: [string, string][] = [
      ["Wetter", conditionLabel(x.condition)],
      ["Gefühlt", typeof x.apparent_temperature === "number" ? (typeof x.apparent_templow === "number" ? `${formatTemp(x.apparent_templow)} bis ${formatTemp(x.apparent_temperature)}` : formatTemp(x.apparent_temperature)) : ""],
      ["Neuschnee", formatSnow(x.snowfall) ? `${formatSnow(x.snowfall)} cm` : ""],
      ["Böen", typeof x.wind_gust_speed === "number" ? `bis ${Math.round(x.wind_gust_speed)} km/h` : ""],
      ["Regendauer", formatSpan(x.precipitation_duration)],
      ["Luftfeuchte", pct(x.humidity)],
      ["Sonne", typeof x.sun_duration === "number" ? formatSpan(x.sun_duration) : ""],
      ["Taupunkt", typeof x.dew_point === "number" ? formatTemp(x.dew_point) : ""],
      ["Luftdruck", typeof x.pressure === "number" ? `${Math.round(x.pressure)} hPa` : ""],
      ["Bewölkung", pct(x.cloud_coverage)],
      ["Nebel", pct(x.fog_probability)],
      ["UV-Index", typeof x.uv_index === "number" ? String(Math.round(x.uv_index)) : ""],
      ["Sonnenaufgang", sun ? clock(sun.rise) : ""],
      ["Sonnenuntergang", sun ? clock(sun.set) : ""],
    ];
    return html`<details class="day">
      <summary>
        <span class="name">${name}</span>
        <span class="sky"
          ><span class="ic" role="img" aria-label=${conditionLabel(x.condition)}>${weatherIcon(x.condition)}</span
          ><span class="prob">${typeof prob === "number" && prob >= 10 ? `${Math.round(prob)} %` : ""}</span></span
        >
        <span class="low">${formatTemp(x.templow)}</span>
        <span class="span-bar"
          >${span
            ? html`<i
                style="left:${100 - span.top - span.height}%;width:${span.height}%;background:linear-gradient(90deg,${tempColor(x.templow!)},${tempColor(x.temperature!)})"
              ></i>`
            : nothing}${dot ? html`<b style="left:${Math.min(Math.max(100 - dot.top - dot.height / 2, 3), 97)}%"></b>` : nothing}</span
        >
        <span class="high">${formatTemp(x.temperature)}</span>
        <span class="extra">
          ${typeof x.precipitation === "number" ? html`<span><ha-icon icon="mdi:water"></ha-icon>${formatMm(x.precipitation)} mm</span>` : nothing}
          ${formatSnow(x.snowfall) ? html`<span class="snow"><ha-icon icon="mdi:snowflake"></ha-icon>${formatSnow(x.snowfall)} cm</span>` : nothing}
          ${wind ? html`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${wind}</span>` : nothing}
          ${typeof x.sun_duration === "number" && !formatSnow(x.snowfall) ? html`<span><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${formatSpan(x.sun_duration)}</span>` : nothing}
          <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
        </span>
      </summary>
      <dl>
        ${more.filter(([, v]) => v).map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}
      </dl>
    </details>`;
  }

  // ------------------------------------------------------------------ Einstellungen

  private settingsView(d: Snapshot): TemplateResult {
    const s = d.settings;
    const entities = Object.keys(this.hass?.states ?? {}).filter((k) => k.startsWith("weather.") && k !== "weather.weather_center_home").sort();
    const layerKnown = d.layers.some((l) => bare(l.name) === bare(s.radar_layer));
    return html`<div class="stack">
      ${this.placesCard(s)}
      <section class="card">
        <h2>Zuhause</h2>
        <div class="grid2">
          <label class="field"
            >Quelle für Wetter und Vorhersage
            <select @change=${(e: Event) => void this.save({ weather_entity: (e.target as HTMLSelectElement).value })}>
              <option value="" ?selected=${!s.weather_entity}>– keine –</option>
              <option value="open_meteo" ?selected=${s.weather_entity === "open_meteo"}>Open-Meteo (genau für deinen Standort)</option>
              ${entities.map((id) => html`<option value=${id} ?selected=${id === s.weather_entity}>${(this.hass?.states[id]?.attributes["friendly_name"] as string) ?? id} (${id})</option>`)}
            </select></label
          >
          ${this.numField("Breitengrad", s.latitude, -90, 90, (v) => void this.save({ latitude: v }))}
          ${this.numField("Längengrad", s.longitude, -180, 180, (v) => void this.save({ longitude: v }))}
          ${this.numField("Kartenzoom (5–11)", s.map_zoom, 5, 11, (v) => void this.save({ map_zoom: Math.round(v) }))}
        </div>
        <span class="small">Standard ist der Standort aus den Home-Assistant-Einstellungen.</span>
      </section>
      <section class="card">
        <h2>Regenradar</h2>
        <div class="grid2">
          ${this.numField("Regen ab (mm/h)", s.rain_threshold, 0.01, 5, (v) => void this.save({ rain_threshold: v }))}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)", s.rain_horizon, 10, 120, (v) => void this.save({ rain_horizon: Math.round(v) }))}
        </div>
        ${this.toggle("Vorschau mitrechnen", "Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)", s.nowcast, (v) => void this.save({ nowcast: v }))}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${() => void this.refresh()}>Jetzt aktualisieren</button></div>
        <details class="adv">
          <summary>Erweitert</summary>
          <span class="small">Hier musst du normalerweise nichts ändern.</span>
          <div class="grid2">
            <label class="field"
              >Radar-Ebene des DWD
              <select @change=${(e: Event) => void this.save({ radar_layer: (e.target as HTMLSelectElement).value })}>
                ${layerKnown ? nothing : html`<option value=${s.radar_layer} selected>${bare(s.radar_layer)}</option>`}
                ${d.layers.map((l) => html`<option value=${l.name} ?selected=${bare(l.name) === bare(s.radar_layer)}>${LAYER_LABEL[bare(l.name)] ?? l.title}</option>`)}
              </select></label
            >
            ${this.numField("Korrekturfaktor für Radarwerte", s.value_scale, 0.001, 1000, (v) => void this.save({ value_scale: v }))}
          </div>
        </details>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Amtliche Warnungen des Deutschen Wetterdienstes, automatisch für die Koordinaten deines Zuhauses und deiner weiteren Orte.</span>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${(e: Event) => void this.save({ warn_min_level: Number((e.target as HTMLSelectElement).value) })}>
            ${[1, 2, 3, 4].map((n) => html`<option value=${n} ?selected=${n === s.warn_min_level}>${n} – ${LEVEL_NAME[n]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden", "Wetterwarnungen und Regen, immer mit Ort", s.notify, (v) => void this.save({ notify: v }))}
        ${this.targetsField(s)}
        ${this.toggle("Bei neuen Warnungen", "Ab der oben gewählten Stufe", s.notify_warnings, (v) => void this.save({ notify_warnings: v }))}
        ${this.toggle("Wenn Regen kommt", "Einmal, sobald Regen innerhalb des Zeitraums erwartet wird", s.notify_rain, (v) => void this.save({ notify_rain: v }))}
      </section>
    </div>`;
  }

  private targetsField(s: Settings): TemplateResult {
    const known = Object.keys(this.hass?.services?.["notify"] ?? {}).filter((n) => n.startsWith("mobile_app_"));
    const all = [...new Set([...known, ...s.notify_targets])].sort();
    const set = (name: string, on: boolean) =>
      void this.save({ notify_targets: on ? [...s.notify_targets, name] : s.notify_targets.filter((n) => n !== name) });
    return html`<div class="targets">
      <span class="label">An diese Handys</span>
      ${all.length
        ? all.map((n) => this.toggle(deviceLabel(n), known.includes(n) ? "" : "Nicht mehr gefunden. Wurde das Handy umbenannt?", s.notify_targets.includes(n), (v) => set(n, v)))
        : html`<span class="small">Kein Handy gefunden. Dafür muss die Home-Assistant-App auf dem Handy angemeldet sein.</span>`}
      ${s.notify_targets.length
        ? html`${this.toggle("Nur für den aktuellen Standort", "Jedes Handy bekommt Hinweise für den Ort, an dem es gerade ist. Ausgeschaltet gelten sie immer für dein Zuhause.", s.follow_phone, (v) => void this.save({ follow_phone: v }))}
            ${this.toggle("Nachtruhe von 22 bis 7 Uhr", "Warnungen ab Stufe 3 kommen trotzdem sofort", s.quiet_night, (v) => void this.save({ quiet_night: v }))}
            <div><button class="btn" @click=${() => void this.testPush()}>Test senden</button></div>`
        : html`<span class="small">Ohne Auswahl laufen Hinweise über die Benachrichtigungs-Zentrale, falls installiert, sonst als Meldung in Home Assistant.</span>`}
    </div>`;
  }

  private async testPush(): Promise<void> {
    const res = await this.call<{ sent: number }>({ type: "weather_center/test_push" });
    if (!res) return;
    const n = this.data?.settings.notify_targets.length ?? 0;
    this.say(res.sent === n ? "Test gesendet" : `Test nur an ${res.sent} von ${n} Handys gesendet`);
  }

  private placesCard(s: Settings): TemplateResult {
    return html`<section class="card">
      <h2>Weitere Orte</h2>
      <span class="small">Oben in Wetter und Radar umschaltbar. Sensoren gelten weiter nur für dein Zuhause.</span>
      ${s.places.map(
        (p) => html`<div class="place-row">
          <span class="txt"><span class="label">${p.name}</span><span class="small">${p.region}</span></span>
          <button class="icon-btn" aria-label="${p.name} entfernen" @click=${() => void this.save({ places: s.places.filter((o) => o.id !== p.id) }, `${p.name} entfernt`)}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>`,
      )}
      ${s.places.length >= 12
        ? html`<div class="empty">Mehr als 12 Orte gehen nicht. Entferne zuerst einen.</div>`
        : html`<div class="row2">
            <input
              type="text"
              placeholder="Ort suchen, z. B. Stuttgart"
              aria-label="Ort suchen"
              .value=${this.placeQuery}
              @input=${(e: Event) => (this.placeQuery = (e.target as HTMLInputElement).value)}
              @keydown=${(e: KeyboardEvent) => e.key === "Enter" && void this.searchPlaces()}
            />
            <button class="btn" @click=${() => void this.searchPlaces()}>Suchen</button>
          </div>`}
      ${this.found === null
        ? nothing
        : this.found.length
          ? html`<div class="cells">
              ${this.found.map((p) => html`<button class="cell" @click=${() => void this.addPlace(p)}><span>${p.name}</span><span class="small">${p.region}</span></button>`)}
            </div>`
          : html`<div class="empty">Nichts gefunden.</div>`}
    </section>`;
  }

  private async searchPlaces(): Promise<void> {
    const res = await this.call<{ places: Omit<Place, "id">[] }>({ type: "weather_center/find_place", query: this.placeQuery });
    if (res) this.found = res.places;
  }

  private async addPlace(p: Omit<Place, "id">): Promise<void> {
    this.found = null;
    this.placeQuery = "";
    await this.save({ places: [...(this.data?.settings.places ?? []), { ...p, id: "" }] }, `${p.name} gespeichert`);
  }

  private numField(label: string, value: number, low: number, high: number, onSave: (v: number) => void): TemplateResult {
    return html`<label class="field"
      >${label}
      <input
        type="text"
        inputmode="decimal"
        .value=${String(value)}
        @change=${(e: Event) => {
          const input = e.target as HTMLInputElement;
          const v = numberOr(input.value, low, high, value);
          input.value = String(v);
          if (v !== value) onSave(v);
        }}
    /></label>`;
  }

  private toggle(label: string, sub: string, on: boolean, onToggle: (v: boolean) => void): TemplateResult {
    return html`<button class="switch" role="switch" aria-checked=${on} @click=${() => onToggle(!on)}>
      <span class="track"></span>
      <span class="txt"><span class="label">${label}</span><span class="small">${sub}</span></span>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "weather-center-panel": WeatherCenterPanel;
  }
}
