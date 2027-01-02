import { html, nothing, svg, type TemplateResult } from "lit";

/** Farbskala mit Punkt; `at` in Prozent. */
export function scale(kind: "aqi" | "uv", at: number, label: string): TemplateResult {
  return html`<div class="scale ${kind}" role="img" aria-label=${label}><i style="left:${Math.min(Math.max(at, 1.5), 98.5)}%"></i></div>`;
}

/** Windrose: Der Pfeil zeigt, wohin der Wind weht, der Punkt, woher er kommt. */
export function windRose(from: number | null, value: string, unit: string): TemplateResult {
  return html`<svg class="rose" viewBox="0 0 120 120" role="img" aria-label=${from === null ? "Windrichtung unbekannt" : `Wind aus ${Math.round(from)} Grad`}>
    ${Array.from({ length: 72 }, (_, i) => i)
      .filter((i) => Math.min(i % 18, 18 - (i % 18)) > 1)
      .map((i) => svg`<path class=${i % 9 === 0 ? "tick big" : "tick"} d="M60 6v${i % 9 === 0 ? 8 : 6}" transform="rotate(${i * 5} 60 60)"/>`)}
    ${([["N", 60, 14], ["O", 108, 64], ["S", 60, 113], ["W", 12, 64]] as const).map(([t, x, y]) => svg`<text class="dir" x=${x} y=${y}>${t}</text>`)}
    ${from === null
      ? nothing
      : svg`<g transform="rotate(${from} 60 60)"><circle class="dot" cx="60" cy="23" r="4.500"/><path class="shaft" d="M60 27v9M60 84v10"/><path class="head" d="M60 103l-6.500-12 6.500 3 6.500-3z"/></g>`}
    <text class="num" x="60" y="62">${value}</text><text class="unit" x="60" y="75">${unit}</text>
  </svg>`;
}

/** Tagesbogen: links Aufgang, rechts Untergang; `part` 0 bis 1, null bei Nacht. */
export function sunArc(part: number | null): TemplateResult {
  const at = (t: number) => ({ x: 20 + 200 * t, y: 84 - 4 * 68 * t * (1 - t) });
  const path = (to: number) => Array.from({ length: 41 }, (_, i) => at((i / 40) * to)).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
  const sun = part === null ? null : at(part);
  return html`<svg class="arc" viewBox="0 0 240 96" aria-hidden="true">
    <path class="way" d=${path(1)} /><path class="ground" d="M4 84H236" />
    ${part === null ? nothing : svg`<path class="done" d=${path(part)} />`}
    ${sun ? svg`<circle class="sun" cx=${sun.x} cy=${sun.y} r="9" />` : svg`<circle class="edge" cx="20" cy="84" r="4" /><circle class="edge" cx="220" cy="84" r="4" />`}
  </svg>`;
}

/** Mondscheibe; auf der Südhalbkugel spiegelverkehrt. */
export function moonDisc(angle: number, south: boolean): TemplateResult {
  const cos = Math.cos((angle * Math.PI) / 180);
  const flip = angle > 180 !== south;
  return html`<svg class="moon" viewBox="0 0 100 100" aria-hidden="true">
    <circle class="dark" cx="50" cy="50" r="44" />
    <path class="lit" transform=${flip ? "matrix(-1 0 0 1 100 0)" : "matrix(1 0 0 1 0 0)"} d="M50 6A44 44 0 0 1 50 94A${(44 * Math.abs(cos)).toFixed(2)} 44 0 0 ${cos > 0 ? 0 : 1} 50 6Z" />
  </svg>`;
}
