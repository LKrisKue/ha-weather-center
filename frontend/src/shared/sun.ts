/** Sonnenauf- und -untergang selbst gerechnet: Nicht jede Installation hat die Entität sun.sun. */

const RAD = Math.PI / 180;
const DAY = 86_400_000;
const J2000 = Date.UTC(2000, 0, 1, 12);

export interface SunTimes {
  rise: number;
  set: number;
}

/** Zeiten (ms) für den Kalendertag von `when`; null bei Polartag oder Polarnacht. Auf etwa zwei Minuten genau. */
export function sunTimes(when: Date, lat: number, lon: number): SunTimes | null {
  const noon = Date.UTC(when.getFullYear(), when.getMonth(), when.getDate(), 12);
  const n = Math.round((noon - J2000) / DAY);
  const mean = n - lon / 360;
  const m = (357.5291 + 0.98560028 * mean) % 360;
  const center = 1.9148 * Math.sin(m * RAD) + 0.02 * Math.sin(2 * m * RAD) + 0.0003 * Math.sin(3 * m * RAD);
  const lambda = (m + center + 180 + 102.9372) % 360;
  const transit = mean + 0.0053 * Math.sin(m * RAD) - 0.0069 * Math.sin(2 * lambda * RAD);
  const sinDecl = Math.sin(lambda * RAD) * Math.sin(23.4397 * RAD);
  const cosHour = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * sinDecl) / (Math.cos(lat * RAD) * Math.cos(Math.asin(sinDecl)));
  if (Math.abs(cosHour) > 1) return null;
  const half = Math.acos(cosHour) / RAD / 360;
  return { rise: J2000 + (transit - half) * DAY, set: J2000 + (transit + half) * DAY };
}

export function isNight(ms: number, lat: number, lon: number): boolean {
  const s = sunTimes(new Date(ms), lat, lon);
  return s !== null && (ms < s.rise || ms >= s.set);
}
