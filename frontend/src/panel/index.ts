import { LitElement, html, nothing, unsafeCSS, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import leafletCss from "leaflet/dist/leaflet.css";

import {
  LEVEL_NAME,
  buildFrames,
  dayParts,
  formatMm,
  rainFill,
  tempSpan,
  conditionLabel,
  formatHour,
  formatTemp,
  formatWhen,
  levelTone,
  nowIndex,
  numberOr,
  rainBar,
  rainHeadline,
  sortWarnings,
  windDirection,
  type Frame,
} from "../shared/format.ts";
import { windyUrl } from "../shared/radar.ts";
import { baseStyles } from "../shared/styles.ts";
import type { Hass, Settings, Snapshot } from "../shared/types.ts";
import { RadarMap } from "./map.ts";
import { sceneStyles, weatherIcon, weatherScene } from "./scene.ts";
import { panelStyles } from "./styles.ts";

type Tab = "overview" | "radar" | "forecast" | "settings";
type Source = "dwd" | "windy";

const SOURCE_KEY = "weather_center_radar_source";

function storedSource(): Source {
  try {
    return localStorage.getItem(SOURCE_KEY) === "windy" ? "windy" : "dwd";
  } catch {
    return "dwd";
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
  @state() private cells: { id: string; name: string }[] | null = null;
  @state() private cellQuery = "";
  @state() private busy = false;
  @state() private source: Source = storedSource();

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
    const snap = await this.call({ type: "weather_center/get" });
    if (snap) this.data = snap;
  }

  private say(text: string): void {
    this.toast = text;
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => (this.toast = ""), 2600);
  }

  private async save(patch: Partial<Settings>, ok = "Gespeichert"): Promise<void> {
    const snap = await this.call({ type: "weather_center/save_settings", settings: patch });
    if (snap) {
      this.data = snap;
      this.say(ok);
    }
  }

  private async refresh(): Promise<void> {
    this.busy = true;
    const snap = await this.call({ type: "weather_center/refresh" });
    this.busy = false;
    if (snap) {
      this.data = snap;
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
    this.timer = window.setInterval(() => {
      // Nur fertige Bilder zeigen: auf ladende warten, fehlende überspringen.
      const n = this.frames.length;
      for (let step = 1; step < n; step++) {
        const i = (this.frameIndex + step) % n;
        const state = this.map?.state(this.frames[i]!.iso);
        if (state === "failed") continue;
        if (state === "ready") this.frameIndex = i;
        return;
      }
    }, 700);
  }

  private stop(): void {
    window.clearInterval(this.timer);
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
    try {
      localStorage.setItem(SOURCE_KEY, source);
    } catch {
      // dann gilt die Wahl nur bis zum Neuladen
    }
  }

  private sourceTabs(): TemplateResult {
    const b = (id: Source, label: string) =>
      html`<button aria-current=${this.source === id ? "page" : "false"} @click=${() => this.pickSource(id)}>${label}</button>`;
    return html`<nav class="tabs" aria-label="Radarquelle">${b("dwd", "DWD")}${b("windy", "Windy")}</nav>`;
  }

  private navButtons(): TemplateResult[] {
    const items: [Tab, string, string][] = [
      ["overview", "Übersicht", "mdi:weather-partly-cloudy"],
      ["radar", "Radar", "mdi:radar"],
      ["forecast", "Vorhersage", "mdi:calendar-week"],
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
    if (this.tab === "radar") return this.radarView(d);
    if (this.tab === "forecast") return this.forecastView(d);
    if (this.tab === "settings") return this.settingsView(d);
    return this.overviewView(d);
  }

  // ------------------------------------------------------------------ Übersicht

  private overviewView(d: Snapshot): TemplateResult {
    return html`<div class="stack">
      ${this.currentCard(d)} ${this.rainCard(d)} ${this.warningsCard(d)} ${this.errorsCard(d)}
    </div>`;
  }

  private currentCard(d: Snapshot): TemplateResult {
    const w = d.weather;
    if (!w.condition) {
      return html`<section class="card">
        <h2>Aktuell</h2>
        <div class="empty">${d.errors["weather"] ?? "Keine Wetterentität gewählt."}</div>
        <div><button class="btn primary" @click=${() => this.go("settings")}>Wetterentität wählen</button></div>
      </section>`;
    }
    const unit = (w["temperature_unit"] as string | undefined) ?? "°C";
    const windUnit = (w["wind_speed_unit"] as string | undefined) ?? "km/h";
    const dir = windDirection(w["wind_bearing"] as number | undefined);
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
      ${!d.settings.warncell_id
        ? html`<div class="empty">Noch keine Warnzelle gewählt.</div>
            <div><button class="btn primary" @click=${() => this.go("settings")}>Ort für Warnungen wählen</button></div>`
        : ws.length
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
          : html`<div class="empty">Keine Warnung für deinen Ort.</div>`}
    </section>`;
  }

  private errorsCard(d: Snapshot): TemplateResult | typeof nothing {
    const keys = Object.keys(d.errors).filter((k) => !(k === "warnings" && !d.settings.warncell_id) && !(k === "weather" && !d.weather.condition));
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

  private get night(): boolean {
    return this.hass?.states["sun.sun"]?.state === "below_horizon";
  }

  private scene(d: Snapshot): TemplateResult | typeof nothing {
    const w = d.weather;
    if (!w.condition) return nothing;
    const t = w.temperature;
    return html`<div class="banner-scene">
      ${weatherScene(w.condition, this.night)}
      <div class="over">
        ${t === undefined || t === null
          ? nothing
          : html`<span class="big">${t.toFixed(1).replace(".", ",")} ${(w["temperature_unit"] as string | undefined) ?? "°C"}</span>`}
        <span class="cond">${conditionLabel(w.condition)}</span>
      </div>
    </div>`;
  }

  private rainCell(mm: number | null | undefined, full: number): TemplateResult {
    return html`<span class="mm ${mm ? "" : "none"}" title="Niederschlag in mm"
      ><i style="height:${rainFill(mm, full)}%"></i><b>${formatMm(mm)}</b></span
    >`;
  }

  private forecastView(d: Snapshot): TemplateResult {
    const unit = (d.weather["temperature_unit"] as string | undefined) ?? "°C";
    const hours = d.hourly.slice(0, 48);
    const temps = hours.map((h) => h.temperature).filter((t): t is number => typeof t === "number");
    const warm = Math.max(...temps);
    const range = Math.max(warm - Math.min(...temps), 1);
    let lastDay = "";
    return html`<section class="card fc-card">
      ${this.scene(d)}
      ${d.daily.length
        ? html`<div class="fc-days" role="list" aria-label="Nächste Tage" tabindex="0">
            ${d.daily.map((x) => {
              const day = dayParts(x.datetime);
              const span = tempSpan(d.daily, x);
              return html`<div class="fc-day" role="listitem">
                <span class="name">${day.name}</span><span class="date">${day.date}</span>
                <span class="ic" role="img" aria-label=${conditionLabel(x.condition)}>${weatherIcon(x.condition)}</span>
                <strong>${formatTemp(x.temperature, unit)}</strong>
                <span class="range">${span ? html`<i style="top:${span.top}%;height:${span.height}%"></i>` : nothing}</span>
                <span class="low">${formatTemp(x.templow, unit)}</span>
                ${this.rainCell(x.precipitation, 5)}
              </div>`;
            })}
          </div>`
        : html`<div class="empty">Die Wetterentität liefert keine Tagesvorhersage.</div>`}
      <hr />
      ${hours.length
        ? html`<div class="fc-hours" role="list" aria-label="Stündlich" tabindex="0">
            ${hours.map((h) => {
              const day = dayParts(h.datetime).name;
              const first = day !== lastDay;
              lastDay = day;
              const shift = typeof h.temperature === "number" ? ((warm - h.temperature) / range) * 16 : 0;
              return html`<div class="fc-hour" role="listitem">
                <span class="name ${first ? "pill-day" : ""}" title=${formatHour(h.datetime)}>${first ? day : formatHour(h.datetime).slice(0, 2)}</span>
                <span class="curve" style="transform:translateY(${shift}px)">
                  <span class="ic" role="img" aria-label=${conditionLabel(h.condition)}>${weatherIcon(h.condition, this.isNight(h.datetime))}</span>
                  <strong>${formatTemp(h.temperature, unit)}</strong>
                </span>
                ${this.rainCell(h.precipitation, 1)}
                <span class="prob">${typeof h.precipitation_probability === "number" ? `${Math.round(h.precipitation_probability)}%` : ""}</span>
              </div>`;
            })}
          </div>`
        : html`<div class="empty">Die Wetterentität liefert keine stündliche Vorhersage.</div>`}
      <span class="small">Blau: Niederschlag in mm, bei den Stunden darunter die Regenwahrscheinlichkeit. Zum Weiterblättern wischen.</span>
    </section>`;
  }

  /** Nachtsymbol je Stunde, geschätzt aus den nächsten Sonnenzeiten von Home Assistant. */
  private isNight(iso: string): boolean {
    const a = this.hass?.states["sun.sun"]?.attributes;
    const mins = (v: unknown) => {
      const t = new Date(String(v ?? ""));
      return Number.isNaN(t.getTime()) ? null : t.getHours() * 60 + t.getMinutes();
    };
    const [t, rise, set] = [mins(iso), mins(a?.["next_rising"]), mins(a?.["next_setting"])];
    return t !== null && rise !== null && set !== null && (t < rise || t >= set);
  }

  // ------------------------------------------------------------------ Einstellungen

  private settingsView(d: Snapshot): TemplateResult {
    const s = d.settings;
    const entities = Object.keys(this.hass?.states ?? {}).filter((k) => k.startsWith("weather.")).sort();
    const layerKnown = d.layers.some((l) => l.name === s.radar_layer);
    return html`<div class="stack">
      <section class="card">
        <h2>Wetter und Ort</h2>
        <div class="grid2">
          <label class="field"
            >Wetterentität
            <select @change=${(e: Event) => void this.save({ weather_entity: (e.target as HTMLSelectElement).value })}>
              <option value="" ?selected=${!s.weather_entity}>– keine –</option>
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
          <label class="field"
            >Radar-Ebene
            <select @change=${(e: Event) => void this.save({ radar_layer: (e.target as HTMLSelectElement).value })}>
              ${layerKnown ? nothing : html`<option value=${s.radar_layer} selected>${s.radar_layer}</option>`}
              ${d.layers.map((l) => html`<option value=${l.name} ?selected=${l.name === s.radar_layer}>${l.title} (${l.name})</option>`)}
            </select></label
          >
          ${this.numField("Regen ab (mm/h)", s.rain_threshold, 0.01, 5, (v) => void this.save({ rain_threshold: v }))}
          ${this.numField("„Regen erwartet“ innerhalb (Min.)", s.rain_horizon, 10, 120, (v) => void this.save({ rain_horizon: Math.round(v) }))}
          ${this.numField("Faktor auf die Werte (nur falls nicht mm/h)", s.value_scale, 0.001, 1000, (v) => void this.save({ value_scale: v }))}
        </div>
        ${d.layers.length ? nothing : html`<span class="small">Die Ebenenliste konnte noch nicht geladen werden${d.errors["caps"] ? `: ${d.errors["caps"]}` : ""}.</span>`}
        ${this.toggle("Vorschau mitrechnen", "Fragt auch die kommenden zwei Stunden ab (für „Regen in x Minuten“)", s.nowcast, (v) => void this.save({ nowcast: v }))}
        <div><button class="btn quiet" ?disabled=${this.busy} @click=${() => void this.refresh()}>Jetzt aktualisieren</button></div>
      </section>
      <section class="card">
        <h2>Warnungen</h2>
        <span class="small">Aktuelle Warnzelle: <strong>${s.warncell_id || "keine"}</strong></span>
        <div class="row2">
          <input
            type="text"
            placeholder="Ort suchen, z. B. Köpenick"
            aria-label="Ort für Warnungen suchen"
            .value=${this.cellQuery}
            @input=${(e: Event) => (this.cellQuery = (e.target as HTMLInputElement).value)}
            @keydown=${(e: KeyboardEvent) => e.key === "Enter" && void this.searchCells()}
          />
          <button class="btn" @click=${() => void this.searchCells()}>Suchen</button>
        </div>
        ${this.cells !== null
          ? this.cells.length
            ? html`<div class="cells">
                ${this.cells.map(
                  (c) => html`<button class="cell" @click=${() => void this.pickCell(c.id)}><span>${c.name}</span><span class="small">${c.id}</span></button>`,
                )}
              </div>`
            : html`<div class="empty">Nichts gefunden. Alternativ die Warnzellen-ID direkt eintragen.</div>`
          : nothing}
        <label class="field" style="max-width:320px"
          >Warnzellen-ID direkt eintragen
          <input type="text" inputmode="numeric" .value=${s.warncell_id} @change=${(e: Event) => void this.save({ warncell_id: (e.target as HTMLInputElement).value.replace(/\D/g, "") })} />
        </label>
        <label class="field" style="max-width:320px"
          >Hinweis ab Stufe
          <select @change=${(e: Event) => void this.save({ warn_min_level: Number((e.target as HTMLSelectElement).value) })}>
            ${[1, 2, 3, 4].map((n) => html`<option value=${n} ?selected=${n === s.warn_min_level}>${n} – ${LEVEL_NAME[n]}</option>`)}
          </select>
        </label>
      </section>
      <section class="card">
        <h2>Hinweise</h2>
        ${this.toggle("Hinweise senden", "Über die Benachrichtigungs-Zentrale, sonst als Meldung in Home Assistant", s.notify, (v) => void this.save({ notify: v }))}
        ${this.toggle("Bei neuen Warnungen", "Ab der gewählten Stufe, ab Stufe 3 als „Sofort“", s.notify_warnings, (v) => void this.save({ notify_warnings: v }))}
        ${this.toggle("Wenn Regen kommt", "Einmal, sobald Regen innerhalb des Zeitraums erwartet wird", s.notify_rain, (v) => void this.save({ notify_rain: v }))}
      </section>
    </div>`;
  }

  private async searchCells(): Promise<void> {
    const res = await this.call<{ cells: { id: string; name: string }[] }>({ type: "weather_center/find_warncell", query: this.cellQuery });
    if (res) this.cells = res.cells;
  }

  private async pickCell(id: string): Promise<void> {
    this.cells = null;
    await this.save({ warncell_id: id }, "Warnzelle gespeichert");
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
