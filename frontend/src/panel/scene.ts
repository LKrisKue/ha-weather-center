import { css, html, nothing, svg, type SVGTemplateResult, type TemplateResult } from "lit";

/** Eigene Zeichnungen: Wettersymbole und das Kopfbild (See mit Kiefern, Himmel je nach Wetter). */

const WET = new Set(["rainy", "pouring", "lightning-rainy", "snowy-rainy", "hail"]);
const SNOW = new Set(["snowy", "snowy-rainy"]);
const STORM = new Set(["lightning", "lightning-rainy"]);
const CLEAR = new Set(["sunny", "clear-night"]);

const CLOUD = "M9 24a6 6 0 0 1-.6-12A8.5 8.5 0 0 1 24.600 10.500 6.800 6.800 0 0 1 24 24z";
const drop = (x: number, y: number) => svg`<path d="M${x} ${y}l-1.300 3.800" stroke="#4a9fe0" stroke-width="1.900" stroke-linecap="round"/>`;
const flake = (x: number, y: number) => svg`<circle cx=${x} cy=${y} r="1.300" fill="#8fc3e8"/>`;

export function weatherIcon(condition = "cloudy", night = false): TemplateResult {
  const c = condition;
  const dark = night || c === "clear-night";
  const orb = (x: number, y: number, r: number) =>
    dark
      ? svg`<path d="M${x + r * 0.35} ${y - r}a${r} ${r} 0 1 0 ${r * 0.75} ${r * 1.35}a${r * 0.85} ${r * 0.85} 0 0 1 ${-r * 0.75} ${-r * 1.35}z" fill="#8fa3c8"/>`
      : svg`<circle cx=${x} cy=${y} r=${r} fill="#f7b733"/>`;
  let body: SVGTemplateResult;
  if (CLEAR.has(c)) {
    body = svg`${orb(16, 16, 8)}${
      dark
        ? nothing
        : [0, 45, 90, 135, 180, 225, 270, 315].map(
            (a) => svg`<path d="M16 2.500v3" transform="rotate(${a} 16 16)" stroke="#f7b733" stroke-width="2.200" stroke-linecap="round"/>`,
          )
    }`;
  } else if (c === "fog") {
    body = svg`${[10, 16, 22].map((y, i) => svg`<path d="M${5 + i * 2} ${y}h${20 - i * 2}" stroke="#a9b3bb" stroke-width="2.600" stroke-linecap="round"/>`)}`;
  } else if (c === "windy" || c === "windy-variant") {
    body = svg`<path d="M4 12h15a3.500 3.500 0 1 0-3.500-3.500M4 17h21a3.500 3.500 0 1 1-3.500 3.500M4 22h10a3 3 0 1 1-3 3" fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round"/>`;
  } else {
    body = svg`
      ${c === "partlycloudy" ? orb(22, 10, 6.5) : svg`<path d=${CLOUD} fill="#bcc5cc" transform="translate(7 -2) scale(.82)"/>`}
      <path d=${CLOUD} fill="#dfe5e9" stroke="#c9d1d7" stroke-width=".6" transform="translate(-1 1) scale(.95)"/>
      ${STORM.has(c) ? svg`<path d="M16 21l-4 6h3.500l-1.500 5 5.500-7H16l2-4z" fill="#f5a623"/>` : nothing}
      ${WET.has(c) ? svg`${drop(9, 26.500)}${STORM.has(c) ? nothing : drop(15.500, 26.500)}${drop(22, 26.500)}` : nothing}
      ${SNOW.has(c) ? svg`${flake(12, 30)}${flake(18.500, 30)}${c === "snowy" ? flake(15, 26.800) : nothing}` : nothing}`;
  }
  return html`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">${body}</svg>`;
}

/** Halbe Sonne am Horizont mit Pfeil nach oben oder unten. */
export function sunIcon(rise: boolean): TemplateResult {
  return html`<svg class="wi" viewBox="0 0 32 34" aria-hidden="true">
    <path d="M8 25a8 8 0 0 1 16 0z" fill="#f7b733" />
    <path d="M4 20l2 1.200M28 20l-2 1.200M8.500 13.500l1.500 2M23.500 13.500l-1.500 2" stroke="#f7b733" stroke-width="2" stroke-linecap="round" />
    <path d="M3 28.500h26" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" />
    <path d=${rise ? "M16 12V4m-3.500 3.500L16 4l3.500 3.500" : "M16 4v8m-3.500-3.500L16 12l3.500-3.500"} fill="none" stroke="#8b9aa6" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`;
}

function sky(c: string, night: boolean): [string, string] {
  if (night) return CLEAR.has(c) || c === "partlycloudy" ? ["#14234a", "#4a6291"] : ["#222f45", "#56657c"];
  if (CLEAR.has(c)) return ["#4aa3df", "#d3ecf7"];
  if (c === "partlycloudy" || c.startsWith("windy")) return ["#6bb0dc", "#dcebf2"];
  if (STORM.has(c)) return ["#4b5a6b", "#a0a9b3"];
  if (WET.has(c)) return ["#6f92a5", "#c3d3da"];
  return ["#93abba", "#dde5e9"];
}

/** Feste, gestreute Startpunkte – kein Zufall, damit das Bild beim Neuzeichnen nicht springt. */
const SPOTS = Array.from({ length: 34 }, (_, i) => ({ x: Math.round(((i * 0.618) % 1) * 400), delay: ((i * i * 29 + i * 13) % 101) / 101 }));

const pine = (x: number, y: number, s: number, color: string) => svg`<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-1.500" y="-6" width="3" height="8" fill="#5b4636"/>
  <path d="M0-46L10-28H5L13-16H7L16-4H-16L-7-16H-13L-5-28H-10Z" fill=${color}/></g>`;

const puff = (x: number, y: number, s: number, fill: string) => svg`<path
  d="M14 30a14 14 0 0 1 0-28 20 20 0 0 1 37-4 16 16 0 0 1 24 13 10 10 0 0 1 0 19z"
  transform="translate(${x} ${y}) scale(${s})" fill=${fill}/>`;

export function weatherScene(condition = "cloudy", night = false): TemplateResult {
  const c = condition;
  const dark = night || c === "clear-night";
  const [top, low] = sky(c, dark);
  const white = SNOW.has(c);
  const land = white ? ["#dfe8ee", "#f3f7fa"] : dark ? ["#24443f", "#1c3631"] : ["#8dbb86", "#6fa66c"];
  const trees = white ? "#5d8078" : dark ? "#16302c" : "#2f6b57";
  const cloud = dark ? "#6c7a90" : STORM.has(c) ? "#7f8a96" : "#f2f6f8";
  const orb = CLEAR.has(c) || c === "partlycloudy";
  const clouds = !CLEAR.has(c) && c !== "fog";
  const pour = c === "pouring" || c === "hail";
  const spots = SPOTS.slice(0, pour ? 34 : 22);
  return html`<svg class="scene" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${top} /><stop offset="1" stop-color=${low} /></linearGradient>
    </defs>
    <rect width="400" height="150" fill="url(#wc-sky)" />
    ${dark && orb ? SPOTS.slice(0, 18).map((p, i) => svg`<circle cx=${p.x} cy=${6 + ((i * i * 17 + i * 5) % 61)} r=${i % 3 ? 0.8 : 1.3} fill="#fff" opacity=".8"/>`) : nothing}
    ${orb
      ? dark
        ? svg`<path d="M100 18a20 20 0 1 0 17 28 16 16 0 0 1-17-28z" fill="#f4ecd0"/>`
        : svg`<circle cx="100" cy="40" r="30" fill="#ffe08a" opacity=".45"/><circle cx="100" cy="40" r="19" fill="#ffd255"/>`
      : nothing}
    ${clouds ? svg`<g class="drift" opacity=".92">${puff(20, 22, 0.95, cloud)}${puff(150, 14, 0.7, cloud)}${puff(275, 26, 1.05, cloud)}</g>` : nothing}
    <path d="M0 96Q70 74 150 90T300 84T400 92V150H0Z" fill=${land[0]} />
    ${[18, 34, 47, 66, 82, 128, 142, 251, 268, 289, 306, 352, 371, 388].map((x, i) => pine(x, 95 - ((i * 5) % 7), 0.42 + (i % 3) * 0.07, trees))}
    <path d="M0 106Q100 97 210 103T400 101V150H0Z" fill=${dark ? "#2f466b" : low} />
    <path d="M60 113h52M150 109h34M250 116h60M190 122h40" stroke="#fff" stroke-width="1.200" stroke-linecap="round" opacity=".45" />
    <path d="M0 130Q90 112 200 128T400 122V150H0Z" fill=${land[1]} />
    <g transform="translate(92 121)">
      <rect x="-15" y="-15" width="30" height="17" fill="#b4533f" /><path d="M-19-14L0-28L19-14Z" fill=${white ? "#fff" : "#5a3a34"} />
      <rect x="-9" y="-10" width="7" height="7" fill=${dark || WET.has(c) || STORM.has(c) ? "#ffd978" : "#e9f2f6"} /><rect x="3" y="-10" width="6" height="12" fill="#4b2f2a" />
    </g>
    <path d="M132 122h44M138 122v7M154 122v7M170 122v7" stroke="#7b5b45" stroke-width="2.600" stroke-linecap="round" />
    ${pine(18, 134, 0.95, trees)}${pine(334, 136, 0.9, trees)}${pine(366, 138, 1.15, trees)}
    ${WET.has(c)
      ? spots.map((p) => svg`<path class="fall" style="animation-delay:-${p.delay}s" d="M${p.x} -14l-2.500 9" stroke="#e6f3fb" stroke-width="1.600" stroke-linecap="round" opacity=".85"/>`)
      : nothing}
    ${white
      ? spots.map((p, i) => svg`<circle class="fall slow" style="animation-delay:-${p.delay * 6}s" cx=${p.x} cy="-6" r=${1.4 + (i % 3) * 0.5} fill="#fff"/>`)
      : nothing}
    ${STORM.has(c) ? svg`<path class="flash" d="M196 30l-13 24h10l-6 22 20-29h-11l8-17z" fill="#ffe27a"/>` : nothing}
    ${c === "fog" ? [60, 84, 108].map((y, i) => svg`<rect class="drift soft" x="-40" y=${y} width="480" height="14" rx="7" fill="#fff" opacity=${0.55 - i * 0.1}/>`) : nothing}
  </svg>`;
}

export const sceneStyles = css`
  .wi {
    width: 100%;
    height: 100%;
    display: block;
    overflow: visible;
  }
  .banner-scene {
    position: relative;
    height: 170px;
    margin: -20px -20px 0;
    border-radius: 15px 15px 0 0;
    overflow: hidden;
  }
  @media (min-width: 700px) {
    .banner-scene {
      height: 260px;
    }
  }
  .scene {
    width: 100%;
    height: 100%;
    display: block;
  }
  .banner-scene .over {
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
  }
  .banner-scene .over span {
    border-radius: 999px;
    background: rgb(30 42 52 / 58%);
    color: #fff;
    padding: 5px 16px;
    font-size: 17px;
  }
  .banner-scene .over .big {
    padding: 6px 18px;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.15;
  }
  .fall {
    animation: wc-fall 1s linear infinite;
  }
  .fall.slow {
    animation-duration: 6s;
  }
  .drift {
    animation: wc-drift 24s ease-in-out infinite alternate;
  }
  .soft {
    filter: blur(5px);
  }
  .flash {
    animation: wc-flash 5s linear infinite;
  }
  @keyframes wc-fall {
    to {
      transform: translate(-10px, 175px);
    }
  }
  @keyframes wc-drift {
    to {
      transform: translateX(22px);
    }
  }
  @keyframes wc-flash {
    0%,
    88%,
    94% {
      opacity: 0;
    }
    90%,
    97% {
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .fall,
    .drift,
    .flash {
      animation-play-state: paused;
    }
    .flash {
      animation: none;
    }
  }
`;
