import type { ForecastItem, Warning } from "./types.ts";

export const CONDITION_LABEL: Record<string, string> = {
  "clear-night": "klar",
  cloudy: "bewölkt",
  exceptional: "außergewöhnlich",
  fog: "Nebel",
  hail: "Hagel",
  lightning: "Gewitter",
  "lightning-rainy": "Gewitter mit Regen",
  partlycloudy: "teils bewölkt",
  pouring: "Starkregen",
  rainy: "Regen",
  snowy: "Schnee",
  "snowy-rainy": "Schneeregen",
  sunny: "sonnig",
  windy: "windig",
  "windy-variant": "windig, bewölkt",
};

export const CONDITION_ICON: Record<string, string> = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

export const conditionLabel = (c?: string): string => (c ? (CONDITION_LABEL[c] ?? c) : "–");
export const conditionIcon = (c?: string): string => (c ? (CONDITION_ICON[c] ?? "mdi:weather-cloudy") : "mdi:weather-cloudy");

const pad = (n: number) => String(n).padStart(2, "0");

export function formatTemp(v: number | null | undefined, unit = "°C"): string {
  return v === null || v === undefined || Number.isNaN(v) ? "–" : `${Math.round(v)}${unit === "°C" ? "°" : ` ${unit}`}`;
}

/** „in 20 Min.“, „in 1 Std. 10 Min.“, „jetzt“. */
export function formatMinutes(m: number | null | undefined): string {
  if (m === null || m === undefined) return "";
  if (m <= 0) return "jetzt";
  if (m < 60) return `in ${m} Min.`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `in ${h} Std. ${r} Min.` : `in ${h} Std.`;
}

/** Die Hauptaussage zum Regen als Satz. */
export function rainHeadline(r: { raining?: boolean; minutes_to_rain?: number | null; minutes_to_dry?: number | null; label?: string; has_forecast?: boolean; mmh?: number | null }, horizon: number): string {
  if (r.mmh === null || r.mmh === undefined) return "Keine Radardaten";
  if (r.raining) {
    return r.minutes_to_dry !== null && r.minutes_to_dry !== undefined
      ? `Es regnet, in ${r.minutes_to_dry} Min. wird es trocken`
      : "Es regnet, vorerst kein Ende in Sicht";
  }
  if (r.minutes_to_rain !== null && r.minutes_to_rain !== undefined) return `Regen ${formatMinutes(r.minutes_to_rain)}`;
  return r.has_forecast ? (horizon >= 120 ? "Kein Regen in den nächsten 2 Stunden" : "Kein Regen in der nächsten Stunde") : "Trocken (keine Vorschau verfügbar)";
}

export const LEVEL_NAME: Record<number, string> = {
  0: "keine Warnung",
  1: "Wetterwarnung",
  2: "Markante Warnung",
  3: "Unwetterwarnung",
  4: "Extreme Unwetterwarnung",
};

export function levelTone(level: number): "muted" | "wait" | "bad" | "ok" {
  if (level >= 3) return "bad";
  if (level === 2) return "wait";
  if (level === 1) return "muted";
  return "ok";
}

export function sortWarnings(ws: Warning[]): Warning[] {
  return [...ws].sort((a, b) => b.level - a.level || Number(b.active) - Number(a.active));
}

export function formatHour(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const DAYS = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

export function formatDay(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(d) - day(now)) / 86_400_000);
  if (diff === 0) return "Heute";
  if (diff === 1) return "Morgen";
  return `${DAYS[d.getDay()]} ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.`;
}

export function formatWhen(iso: string | null, now: Date = new Date()): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const time = formatHour(iso);
  const day = formatDay(iso, now);
  return day === "Heute" ? `heute ${time}` : day === "Morgen" ? `morgen ${time}` : `${day} ${time}`;
}

const COMPASS = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
/** Grad oder schon eine Himmelsrichtung (die DWD-Integration liefert „SW“). */
export function windDirection(dir: number | string | null | undefined): string {
  if (dir === null || dir === undefined || dir === "") return "";
  const deg = Number(dir);
  if (Number.isNaN(deg)) return String(dir).toUpperCase().replaceAll("E", "O");
  return COMPASS[Math.round((((deg % 360) + 360) % 360) / 45) % 8]!;
}

/** Drehung für einen Pfeil, der zeigt, wohin der Wind weht. */
export function windArrow(dir: number | string | null | undefined): number | null {
  const name = windDirection(dir);
  if (!name) return null;
  const deg = Number(dir);
  const from = Number.isNaN(deg) ? COMPASS.indexOf(name.length > 2 ? name.slice(-2) : name) * 45 : deg;
  return from < 0 ? null : (from + 180) % 360;
}

/** Radar-Bilder für die Animation: Zeiten ausdünnen, letzte Messung finden. */
export interface Frame {
  iso: string;
  ms: number;
  forecast: boolean;
}

export function buildFrames(times: string[], nowMs: number, stepMin = 10, maxFrames = 20): Frame[] {
  const all = times.map((iso) => ({ iso, ms: Date.parse(iso) })).filter((f) => !Number.isNaN(f.ms)).sort((a, b) => a.ms - b.ms);
  if (!all.length) return [];
  const out: Frame[] = [];
  let last = -Infinity;
  for (const f of all) {
    if (f.ms - last >= stepMin * 60_000 - 1000) {
      out.push({ ...f, forecast: f.ms > nowMs });
      last = f.ms;
    }
  }
  return out.slice(-maxFrames);
}

/** Index des Bildes, das „jetzt“ am nächsten liegt (letzte Messung). */
export function nowIndex(frames: Frame[]): number {
  let idx = -1;
  frames.forEach((f, i) => {
    if (!f.forecast) idx = i;
  });
  return idx < 0 ? 0 : idx;
}

/** Säulenhöhe für Regen in mm/h (Wurzel-Skala, damit leichter Regen sichtbar bleibt). */
export function rainBar(mmh: number, maxMmh = 10): number {
  if (mmh <= 0) return 0;
  return Math.max(8, Math.round(Math.sqrt(Math.min(mmh, maxMmh) / maxMmh) * 100));
}

export function precipText(item: ForecastItem): string {
  const parts: string[] = [];
  if (item.precipitation_probability !== null && item.precipitation_probability !== undefined)
    parts.push(`${Math.round(item.precipitation_probability)} %`);
  if (item.precipitation !== null && item.precipitation !== undefined && item.precipitation > 0)
    parts.push(`${item.precipitation.toFixed(1)} mm`);
  return parts.join(" · ");
}

export function numberOr(raw: string, low: number, high: number, fallback: number): number {
  const n = Number(raw.replace(",", "."));
  if (!Number.isFinite(n) || raw.trim() === "") return fallback;
  return Math.min(high, Math.max(low, n));
}

/** Kurzform für die Spalten der Vorhersage: „Do“ und „31“. */
export function dayParts(iso: string): { name: string; date: string } {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? { name: "", date: "" } : { name: DAYS[d.getDay()]!, date: pad(d.getDate()) };
}

/** Lage des Temperaturbalkens in Prozent (0 = wärmster Wert aller Tage, 100 = kältester). */
export function tempSpan(items: ForecastItem[], item: ForecastItem): { top: number; height: number } | null {
  const num = (v: number | null | undefined): v is number => typeof v === "number" && Number.isFinite(v);
  if (!num(item.temperature) || !num(item.templow)) return null;
  const all = items.flatMap((i) => [i.temperature, i.templow]).filter(num);
  const max = Math.max(...all);
  const range = Math.max(max - Math.min(...all), 1);
  const height = Math.max((Math.abs(item.temperature - item.templow) / range) * 100, 10);
  const top = ((max - Math.max(item.temperature, item.templow)) / range) * 100;
  return { top: Math.min(top, 100 - height), height };
}

/** Füllhöhe des Regenfelds in Prozent. */
export function rainFill(mm: number | null | undefined, full: number): number {
  return !mm || mm <= 0 ? 0 : Math.max(12, Math.min(100, Math.round((mm / full) * 100)));
}

export function formatMm(mm: number | null | undefined): string {
  return mm === null || mm === undefined ? "" : mm.toFixed(1).replace(".", ",");
}

const COLORS: [number, [number, number, number]][] = [
  [-10, [96, 125, 214]],
  [0, [86, 166, 232]],
  [8, [72, 188, 190]],
  [16, [124, 193, 96]],
  [24, [240, 180, 50]],
  [32, [226, 92, 56]],
];

export function tempColor(t: number): string {
  const hi = COLORS.findIndex(([v]) => t <= v);
  if (hi === 0) return `rgb(${COLORS[0]![1].join(" ")})`;
  if (hi < 0) return `rgb(${COLORS[COLORS.length - 1]![1].join(" ")})`;
  const [v0, c0] = COLORS[hi - 1]!;
  const [v1, c1] = COLORS[hi]!;
  const k = (t - v0) / (v1 - v0);
  return `rgb(${c0.map((c, i) => Math.round(c + (c1[i]! - c) * k)).join(" ")})`;
}

/** Dauer in Sekunden als „4,1 Std.“ oder „20 Min.“. */
export function formatSpan(sec: number | null | undefined): string {
  if (sec === null || sec === undefined) return "";
  const min = Math.round(sec / 60);
  return min < 60 ? `${min} Min.` : `${(min / 60).toFixed(1).replace(".", ",")} Std.`;
}

/** Tagesname für die Liste: „Heute“, sonst „Fr“. */
export function dayName(iso: string, now: Date = new Date()): string {
  return formatDay(iso, now) === "Heute" ? "Heute" : dayParts(iso).name;
}

export const AQI_BANDS: [number, string, string][] = [
  [20, "gut", "#2e9e6b"],
  [40, "ordentlich", "#7fb13c"],
  [60, "mäßig", "#d9a514"],
  [80, "schlecht", "#dd6b32"],
  [100, "sehr schlecht", "#c4373f"],
  [Infinity, "extrem schlecht", "#7d3c98"],
];

/** Europäischer Luftqualitätsindex: Bezeichnung und Farbe. */
export function aqiBand(aqi: number): { label: string; color: string } {
  const [, label, color] = AQI_BANDS.find(([limit]) => aqi <= limit)!;
  return { label, color };
}

export const POLLEN_LABEL = ["keine", "schwach", "mäßig", "stark", "sehr stark"];

/** Neuschnee in cm, ab einem halben Zentimeter gerundet; darunter „<0,5“. Leer ohne Schnee. */
export function formatSnow(cm: number | null | undefined): string {
  if (!cm || cm < 0.1) return "";
  return cm < 0.5 ? "<0,5" : cm < 10 ? cm.toFixed(1).replace(".", ",") : String(Math.round(cm));
}

/** „mobile_app_iphone_kris“ → „iPhone Kris“ */
export function deviceLabel(service: string): string {
  const words = service.replace(/^mobile_app_/, "").split("_").filter(Boolean);
  return words.map((w) => (w === "iphone" ? "iPhone" : w === "ipad" ? "iPad" : w.charAt(0).toUpperCase() + w.slice(1))).join(" ");
}

/** Luftindex heute gegen gestern zur selben Zeit. */
export function aqiTrend(now: number, before: number | undefined): string {
  if (before === undefined) return "";
  const diff = now - before;
  if (Math.abs(diff) < 5) return "Ähnlich wie gestern um diese Zeit.";
  return diff > 0 ? "Schlechter als gestern um diese Zeit." : "Besser als gestern um diese Zeit.";
}

/** Stufen des UV-Index nach WHO. */
export function uvLabel(uv: number): string {
  const n = Math.round(uv);
  return n <= 2 ? "niedrig" : n <= 5 ? "mäßig" : n <= 7 ? "hoch" : n <= 10 ? "sehr hoch" : "extrem";
}

/** Was heute beim UV-Index noch ansteht. Sonnenschutz empfiehlt die WHO ab 3. */
export function uvAdvice(hours: ForecastItem[], now: Date): string {
  const today = hours.filter((h) => new Date(h.datetime).toDateString() === now.toDateString());
  const need = today.filter((h) => Math.round(h.uv_index ?? 0) >= 3).map((h) => new Date(h.datetime).getHours());
  // Die Werte gelten für die Stunde davor.
  if (need.length) return `Sonnenschutz nötig bis ${Math.max(...need)} Uhr.`;
  return "Heute kein Sonnenschutz mehr nötig.";
}

const COMPASS16 = ["N", "NNO", "NO", "ONO", "O", "OSO", "SO", "SSO", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

/** Woher der Wind kommt: Gradzahl und Name auf 16 Richtungen; Text wird übernommen. */
export function windFrom(dir: number | string | null | undefined): { deg: number; text: string } | null {
  const name = windDirection(dir);
  if (!name) return null;
  const num = Number(dir);
  if (Number.isNaN(num)) {
    const i = COMPASS16.indexOf(name);
    return i < 0 ? null : { deg: i * 22.5, text: name };
  }
  const deg = ((Math.round(num) % 360) + 360) % 360;
  return { deg, text: `${deg}° ${COMPASS16[Math.round(deg / 22.5) % 16]}` };
}

/** Windstärke nach Beaufort, aus km/h. */
export function beaufort(kmh: number): { force: number; label: string } {
  const limits = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
  const names = ["Windstille", "leiser Zug", "leichte Brise", "schwache Brise", "mäßige Brise", "frische Brise", "starker Wind", "steifer Wind", "stürmischer Wind", "Sturm", "schwerer Sturm", "orkanartiger Sturm", "Orkan"];
  const force = limits.filter((l) => Math.round(kmh) >= l).length;
  return { force, label: names[force]! };
}

/** Zahl auf Deutsch: unter 10 mit einer Nachkommastelle, sonst ganz. */
export function decimal(n: number): string {
  const text = Math.abs(n) < 9.95 ? n.toFixed(1).replace(/\.0$/, "") : String(Math.round(n));
  return (text === "-0" ? "0" : text).replace(".", ",").replace("-", "−");
}

/** Dauer in Worten: „8 Std. 21 Min.“ */
export function duration(ms: number): string {
  const min = Math.round(ms / 60_000);
  const h = Math.floor(min / 60);
  return [h ? `${h} Std.` : "", min % 60 || !h ? `${min % 60} Min.` : ""].filter(Boolean).join(" ");
}

/** Änderung des Luftdrucks in drei Stunden. */
export function pressureTrend(diff: number): { icon: string; text: string } {
  const by = `${decimal(Math.abs(diff))} hPa in drei Stunden`;
  if (Math.abs(diff) < 1) return { icon: "mdi:arrow-right", text: "Kaum verändert in den letzten drei Stunden." };
  const fast = Math.abs(diff) >= 3.5 ? " schnell" : "";
  return diff > 0 ? { icon: "mdi:arrow-up", text: `Steigt${fast}, ${by}.` } : { icon: "mdi:arrow-down", text: `Fällt${fast}, ${by}.` };
}

export function visibilityLabel(km: number): string {
  return km < 1 ? "Nebel" : km < 4 ? "Schlechte Sicht" : km < 10 ? "Mäßige Sicht" : km < 20 ? "Gute Sicht" : "Sehr gute Sicht";
}

/** Warum sich die Temperatur anders anfühlt. */
export function feelsText(felt: number, real: number | undefined, windKmh: number | undefined): string {
  if (real === undefined) return "";
  const diff = felt - real;
  if (Math.abs(diff) < 1.5) return "Etwa wie gemessen.";
  if (diff > 0) return "Wärmer als gemessen.";
  return windKmh !== undefined && windKmh >= 10 ? "Der Wind macht es kälter." : "Kälter als gemessen.";
}
