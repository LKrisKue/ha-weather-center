/** Mondphase selbst gerechnet, auf etwa eine Viertelstunde genau. */

const RAD = Math.PI / 180;
const DAY = 86_400_000;
const J2000 = Date.UTC(2000, 0, 1, 12);
const MEAN_RATE = 12.190749; // Grad je Tag

const sin = (deg: number) => Math.sin(deg * RAD);

/** Winkel zwischen Mond und Sonne: 0 = Neumond, 180 = Vollmond. */
export function moonAngle(ms: number): number {
  const d = (ms - J2000) / DAY;
  const sun = 357.529 + 0.98560028 * d;
  const moon = 134.963 + 13.064993 * d;
  const node = 93.272 + 13.22935 * d;
  const far = 297.85 + MEAN_RATE * d;
  const sunLon = 280.459 + 0.98564736 * d + 1.915 * sin(sun) + 0.02 * sin(2 * sun);
  const moonLon =
    218.316 + 13.176396 * d + 6.289 * sin(moon) + 1.274 * sin(2 * far - moon) + 0.658 * sin(2 * far) + 0.214 * sin(2 * moon) -
    0.186 * sin(sun) - 0.114 * sin(2 * node) + 0.059 * sin(2 * far - 2 * moon) + 0.057 * sin(2 * far - sun - moon) +
    0.053 * sin(2 * far + moon) + 0.046 * sin(2 * far - sun) - 0.041 * sin(sun - moon) - 0.035 * sin(far) - 0.031 * sin(sun + moon);
  return (((moonLon - sunLon) % 360) + 360) % 360;
}

/** Beleuchteter Anteil, 0 bis 1. */
export function moonLight(angle: number): number {
  return (1 - Math.cos(angle * RAD)) / 2;
}

/** Nächster Zeitpunkt (ms), zu dem der Winkel erreicht ist. */
export function nextMoon(ms: number, target: number): number {
  let t = ms + ((((target - moonAngle(ms)) % 360) + 360) % 360) / MEAN_RATE * DAY;
  for (let i = 0; i < 6; i++) {
    const off = ((target - moonAngle(t) + 540) % 360) - 180;
    t += (off / MEAN_RATE) * DAY;
  }
  return t > ms ? t : nextMoon(ms + 2 * DAY, target);
}

export function moonName(angle: number): string {
  const near = (x: number) => Math.abs(((angle - x + 540) % 360) - 180) < 6.1; // etwa der Tag der Phase
  if (near(0)) return "Neumond";
  if (near(90)) return "Erstes Viertel";
  if (near(180)) return "Vollmond";
  if (near(270)) return "Letztes Viertel";
  return angle < 90 ? "Zunehmende Sichel" : angle < 180 ? "Zunehmender Mond" : angle < 270 ? "Abnehmender Mond" : "Abnehmende Sichel";
}
