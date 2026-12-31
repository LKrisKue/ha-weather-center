import assert from "node:assert/strict";
import { test } from "node:test";

import { formatMm, rainFill, tempSpan } from "../src/shared/format.ts";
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
