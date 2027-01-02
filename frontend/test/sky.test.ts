import assert from "node:assert/strict";
import { test } from "node:test";

import { decimal, duration, feelsText, pressureTrend, visibilityLabel } from "../src/shared/format.ts";
import { moonAngle, moonLight, moonName, nextMoon } from "../src/shared/moon.ts";

test("Mondphasen treffen die Kalenderwerte", () => {
  const from = Date.UTC(2027, 0, 2, 9);
  const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 45 * 60_000, new Date(a).toISOString());
  close(nextMoon(from, 0), Date.UTC(2027, 0, 7, 20, 24));
  close(nextMoon(from, 180), Date.UTC(2027, 0, 22, 12, 17));
  close(nextMoon(Date.UTC(2026, 11, 20), 180), Date.UTC(2026, 11, 24, 1, 28));
  assert.equal(moonName(moonAngle(from)), "Abnehmende Sichel");
  const light = moonLight(moonAngle(from));
  assert.ok(light > 0.22 && light < 0.33, String(light));
  // kurz nach der Phase gilt schon die nächste
  assert.ok(nextMoon(Date.UTC(2027, 0, 7, 22), 0) > Date.UTC(2027, 1, 5));
  assert.equal(moonName(359), "Neumond");
  assert.equal(moonName(120), "Zunehmender Mond");
});

test("Texte der kleinen Kacheln", () => {
  assert.equal(decimal(13.2), "13");
  assert.equal(decimal(2.04), "2");
  assert.equal(decimal(-1.5), "−1,5");
  assert.equal(decimal(-0.04), "0");
  assert.equal(decimal(9.96), "10");
  assert.equal(duration(8 * 3_600_000 + 21 * 60_000), "8 Std. 21 Min.");
  assert.equal(duration(20_000), "0 Min.");
  assert.equal(duration(3_600_000), "1 Std.");
  assert.equal(pressureTrend(0.4).icon, "mdi:arrow-right");
  assert.equal(pressureTrend(-4).text, "Fällt schnell, 4 hPa in drei Stunden.");
  assert.equal(visibilityLabel(22), "Sehr gute Sicht");
  assert.equal(feelsText(2, 6, 20), "Der Wind macht es kälter.");
  assert.equal(feelsText(5.5, 6, 20), "Etwa wie gemessen.");
});
