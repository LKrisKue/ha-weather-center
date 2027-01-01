import assert from "node:assert/strict";
import { test } from "node:test";

import { aqiBand, deviceLabel, formatMm, formatSnow, formatSpan, rainFill, tempColor, tempSpan, windArrow, windDirection } from "../src/shared/format.ts";
import { isNight, sunTimes } from "../src/shared/sun.ts";
import { windyUrl, wmsImageUrl } from "../src/shared/radar.ts";

const box = { west: 1, south: 2, east: 3, north: 4 };

test("Radarbild mit und ohne Zeit", () => {
  const u = new URL(wmsImageUrl("https://x/wms", "dwd:A", box, 300.4, 200, "2026-12-31T12:00:00.000Z"));
  assert.equal(u.searchParams.get("bbox"), "1.00,2.00,3.00,4.00");
  assert.equal(u.searchParams.get("width"), "300");
  assert.equal(u.searchParams.get("time"), "2026-12-31T12:00:00.000Z");
  assert.equal(new URL(wmsImageUrl("https://x/wms", "dwd:A", box, 1, 1, "")).searchParams.has("time"), false);
});

test("Windy zeigt das Radar am Ort", () => {
  const u = new URL(windyUrl(52.44, 13.58, 8));
  assert.equal(u.searchParams.get("overlay"), "radar");
  assert.equal(u.searchParams.get("lat"), "52.440");
});

test("Vorhersage: Temperaturbalken und Regenfeld", () => {
  const days = [
    { datetime: "a", temperature: 8, templow: 4 },
    { datetime: "b", temperature: 2, templow: 0 },
  ];
  assert.deepEqual(tempSpan(days, days[0]!), { top: 0, height: 50 });
  assert.deepEqual(tempSpan(days, days[1]!), { top: 75, height: 25 });
  assert.equal(tempSpan(days, { datetime: "c", temperature: 3 }), null);
  assert.equal(rainFill(0, 5), 0);
  assert.equal(rainFill(2.5, 5), 50);
  assert.equal(rainFill(20, 5), 100);
  assert.equal(formatMm(2.5), "2,5");
  assert.equal(formatMm(null), "");
});

test("Sonnenzeiten passen auf wenige Minuten", () => {
  const near = (ms: number, iso: string) => assert.ok(Math.abs(ms - Date.parse(iso)) < 3 * 60_000, new Date(ms).toISOString());
  const berlin = sunTimes(new Date(2026, 11, 31, 12), 52.52, 13.4)!;
  near(berlin.rise, "2026-12-31T07:17:00Z");
  near(berlin.set, "2026-12-31T15:02:00Z");
  near(sunTimes(new Date(2026, 11, 31, 12), 48.78, 9.18)!.set, "2026-12-31T15:36:00Z");
  assert.equal(sunTimes(new Date(2026, 11, 21, 12), 78, 15), null);
  assert.equal(isNight(Date.parse("2026-12-31T20:00:00Z"), 52.52, 13.4), true);
  assert.equal(isNight(Date.parse("2026-12-31T12:00:00Z"), 52.52, 13.4), false);
});

test("Windrichtung als Grad oder Text", () => {
  assert.equal(windDirection("SW"), "SW");
  assert.equal(windDirection("SE"), "SO");
  assert.equal(windDirection(225), "SW");
  assert.equal(windDirection(null), "");
  assert.equal(windArrow("SW"), 45);
  assert.equal(windArrow("SSW"), 45);
  assert.equal(windArrow(0), 180);
  assert.equal(windArrow(undefined), null);
});

test("Dauer und Temperaturfarbe", () => {
  assert.equal(formatSpan(1200), "20 Min.");
  assert.equal(formatSpan(14760), "4,1 Std.");
  assert.equal(formatSpan(null), "");
  assert.equal(tempColor(-20), "rgb(96 125 214)");
  assert.equal(tempColor(0), "rgb(86 166 232)");
  assert.equal(tempColor(50), "rgb(226 92 56)");
});

test("Schnee und Luftindex", () => {
  assert.equal(formatSnow(0), "");
  assert.equal(formatSnow(0.3), "<0,5");
  assert.equal(formatSnow(2.35), "2,4");
  assert.equal(formatSnow(14.2), "14");
  assert.equal(aqiBand(20).label, "gut");
  assert.equal(aqiBand(21).label, "ordentlich");
  assert.equal(aqiBand(140).label, "extrem schlecht");
});

test("Name des Handys", () => {
  assert.equal(deviceLabel("mobile_app_iphone_kris"), "iPhone Kris");
});
