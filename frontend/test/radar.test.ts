import assert from "node:assert/strict";
import { test } from "node:test";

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
