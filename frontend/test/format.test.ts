import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildFrames,
  conditionIcon,
  conditionLabel,
  formatDay,
  formatMinutes,
  formatTemp,
  formatWhen,
  levelTone,
  nowIndex,
  numberOr,
  precipText,
  rainBar,
  rainHeadline,
  sortWarnings,
  windDirection,
} from "../src/shared/format.ts";
import type { Warning } from "../src/shared/types.ts";

test("Wetterlagen auf Deutsch, Unbekanntes bleibt lesbar", () => {
  assert.equal(conditionLabel("rainy"), "Regen");
  assert.equal(conditionLabel("neu-im-ha"), "neu-im-ha");
  assert.equal(conditionLabel(undefined), "–");
  assert.equal(conditionIcon("sunny"), "mdi:weather-sunny");
  assert.equal(conditionIcon("neu-im-ha"), "mdi:weather-cloudy");
});

test("Temperatur und Minuten", () => {
  assert.equal(formatTemp(3.4), "3°");
  assert.equal(formatTemp(null), "–");
  assert.equal(formatTemp(70, "°F"), "70 °F");
  assert.equal(formatMinutes(0), "jetzt");
  assert.equal(formatMinutes(20), "in 20 Min.");
  assert.equal(formatMinutes(60), "in 1 Std.");
  assert.equal(formatMinutes(70), "in 1 Std. 10 Min.");
  assert.equal(formatMinutes(null), "");
});

test("Regen-Satz", () => {
  assert.equal(rainHeadline({ mmh: null }, 60), "Keine Radardaten");
  assert.equal(rainHeadline({ mmh: 1, raining: true, minutes_to_dry: 20 }, 60), "Es regnet, in 20 Min. wird es trocken");
  assert.equal(rainHeadline({ mmh: 1, raining: true }, 60), "Es regnet, vorerst kein Ende in Sicht");
  assert.equal(rainHeadline({ mmh: 0, minutes_to_rain: 30 }, 60), "Regen in 30 Min.");
  assert.equal(rainHeadline({ mmh: 0, has_forecast: true }, 60), "Kein Regen in der nächsten Stunde");
  assert.equal(rainHeadline({ mmh: 0, has_forecast: true }, 120), "Kein Regen in den nächsten 2 Stunden");
  assert.equal(rainHeadline({ mmh: 0 }, 60), "Trocken (keine Vorschau verfügbar)");
});

test("Warnungen sortieren und einfärben", () => {
  const w = (id: string, level: number, active: boolean) => ({ id, level, active }) as Warning;
  assert.deepEqual(sortWarnings([w("a", 2, true), w("b", 3, false), w("c", 3, true)]).map((x) => x.id), ["c", "b", "a"]);
  assert.equal(levelTone(0), "ok");
  assert.equal(levelTone(2), "wait");
  assert.equal(levelTone(4), "bad");
});

test("Tage und Zeiten", () => {
  const now = new Date(2026, 11, 31, 12, 0);
  assert.equal(formatDay(new Date(2026, 11, 31, 20).toISOString(), now), "Heute");
  assert.equal(formatDay(new Date(2027, 0, 1, 8).toISOString(), now), "Morgen");
  assert.equal(formatDay(new Date(2027, 0, 3, 8).toISOString(), now), "So 03.01.");
  assert.equal(formatWhen(new Date(2026, 11, 31, 18, 5).toISOString(), now), "heute 18:05");
  assert.equal(formatWhen(null, now), "");
});

test("Windrichtung", () => {
  assert.equal(windDirection(0), "N");
  assert.equal(windDirection(92), "O");
  assert.equal(windDirection(359), "N");
  assert.equal(windDirection(-45), "NW");
  assert.equal(windDirection(undefined), "");
});

test("Radar-Bilder: ausdünnen, Zukunft markieren, jetzt finden", () => {
  const base = Date.UTC(2026, 11, 31, 12, 0);
  const times = Array.from({ length: 25 }, (_, i) => new Date(base + (i - 6) * 5 * 60_000).toISOString());
  const frames = buildFrames(times, base, 10, 20);
  assert.ok(frames.length <= 20 && frames.length >= 10);
  assert.ok(frames.every((f, i) => i === 0 || f.ms - frames[i - 1]!.ms >= 590_000));
  assert.equal(frames[nowIndex(frames)]!.forecast, false);
  assert.ok(frames[nowIndex(frames) + 1]!.forecast);
  assert.deepEqual(buildFrames([], base), []);
  assert.deepEqual(buildFrames(["kaputt"], base), []);
  assert.equal(nowIndex(buildFrames([new Date(base + 600_000).toISOString()], base)), 0);
});

test("Regensäule und Niederschlagstext", () => {
  assert.equal(rainBar(0), 0);
  assert.equal(rainBar(0.05), 8);
  assert.equal(rainBar(10), 100);
  assert.equal(rainBar(99), 100);
  assert.ok(rainBar(2.5) > rainBar(0.5));
  assert.equal(precipText({ datetime: "x", precipitation_probability: 60, precipitation: 1.25 }), "60 % · 1.3 mm");
  assert.equal(precipText({ datetime: "x", precipitation: 0 }), "");
});

test("Zahlen mit Komma lesen und begrenzen", () => {
  assert.equal(numberOr("52,4", -90, 90, 0), 52.4);
  assert.equal(numberOr("999", -90, 90, 0), 90);
  assert.equal(numberOr("", -90, 90, 7), 7);
  assert.equal(numberOr("x", -90, 90, 7), 7);
});
