import { css } from "lit";

export const panelStyles = css`
  .stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .label {
    font-size: 14px;
    font-weight: 600;
  }
  .hero {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 28px;
  }
  .facts {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 22px;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .headline {
    font-size: 22px;
    font-weight: 650;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    height: 90px;
    padding-top: 6px;
  }
  .bars .col {
    flex: 1;
    min-width: 12px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: stretch;
    height: 100%;
  }
  .bars .col span.b {
    border-radius: 4px 4px 0 0;
    background: var(--wc-accent);
    min-height: 3px;
  }
  .bars .col.dry span.b {
    background: color-mix(in srgb, var(--wc-muted) 35%, transparent);
  }
  .bars .col.fc span.b {
    opacity: 0.6;
  }
  .axis {
    display: flex;
    gap: 6px;
    font-size: 11px;
    color: var(--wc-muted);
  }
  .axis span {
    flex: 1;
    min-width: 12px;
    text-align: center;
    white-space: nowrap;
    overflow: visible;
  }
  .warn {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--wc-line);
    border-left-width: 6px;
  }
  .warn.bad {
    border-left-color: var(--wc-bad);
  }
  .warn.wait {
    border-left-color: var(--wc-wait);
  }
  .warn.muted {
    border-left-color: var(--wc-muted);
  }
  .warn .head {
    font-weight: 650;
    font-size: 15px;
  }
  .warn details summary {
    cursor: pointer;
    color: var(--wc-accent);
    font-size: 13px;
    min-height: 32px;
  }
  .warn p {
    margin: 6px 0 0;
    font-size: 14px;
    line-height: 1.5;
  }
  .mapwrap {
    position: relative;
  }
  .map {
    height: min(62vh, 560px);
    min-height: 340px;
    border-radius: 12px;
    overflow: hidden;
    background: color-mix(in srgb, var(--wc-muted) 12%, transparent);
    z-index: 0;
  }
  .windy {
    width: 100%;
    height: min(70vh, 640px);
    min-height: 400px;
    border: 0;
    border-radius: 12px;
  }
  .card > nav.tabs {
    align-self: flex-start;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
  }
  .speed {
    display: flex;
    flex: 1 1 100%;
    max-width: 420px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .speed button {
    flex: 1;
    min-height: 38px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--wc-muted);
    font-size: 14px;
    font-weight: 600;
  }
  .speed button[aria-pressed="true"] {
    background: var(--wc-card);
    color: var(--primary-text-color, #1d2327);
  }
  .opacity {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1 1 100%;
    max-width: 420px;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .opacity output {
    min-width: 44px;
    text-align: right;
  }
  .controls input[type="range"] {
    flex: 1 1 200px;
    min-width: 0;
    min-height: 44px;
    accent-color: var(--wc-accent);
  }
  .stamp {
    min-width: 150px;
    font-weight: 650;
    font-size: 15px;
  }
  .stamp .tag {
    font-weight: 600;
    font-size: 12px;
    margin-left: 6px;
    color: var(--wc-accent);
  }
  .leaflet-tile-pane .base {
    filter: grayscale(0.65) brightness(1.05);
  }
  .snow {
    font-size: 13px;
    font-weight: 600;
    color: var(--wc-rain);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
  }
  .tiles h2 {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tiles h2 ha-icon {
    --mdc-icon-size: 20px;
    color: var(--wc-accent);
  }
  .value {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.2;
  }
  .value span {
    font-size: 18px;
    font-weight: 600;
  }
  .scale {
    position: relative;
    height: 8px;
    margin: 14px 0 12px;
    border-radius: 4px;
  }
  .scale.aqi {
    background: linear-gradient(90deg, #2e9e6b 0 8%, #7fb13c 25%, #d9a514 42%, #dd6b32 58%, #c4373f 75%, #7d3c98 92%);
  }
  .scale.uv {
    background: linear-gradient(90deg, #2e9e6b 0 12%, #d9c014 36%, #e58a1f 59%, #cf3b3b 82%, #8a3fa8 100%);
  }
  .scale i {
    position: absolute;
    top: 50%;
    width: 12px;
    height: 12px;
    border: 3px solid var(--wc-card);
    border-radius: 50%;
    background: var(--primary-text-color, #1d2327);
    transform: translate(-50%, -50%);
  }
  .wind {
    display: grid;
    grid-template-columns: 1fr 136px;
    align-items: center;
    gap: 18px;
  }
  .rows {
    margin: 0;
  }
  .rows > div {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 0;
    border-top: 1px solid var(--wc-line);
    white-space: nowrap;
  }
  .rows > div:first-child {
    border-top: 0;
  }
  .rows dd {
    margin: 0;
    font-weight: 600;
  }
  .rows dt {
    color: var(--wc-muted);
  }
  .tiles.mini {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (min-width: 700px) {
    .tiles.mini {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .mini .value {
    display: flex;
    align-items: center;
    font-size: 23px;
    white-space: nowrap;
  }
  .mini .card {
    align-content: start;
    gap: 8px;
    padding: 16px;
  }
  .mini h2 {
    font-size: 15px;
    gap: 6px;
  }
  .mini .mark {
    --mdc-icon-size: 20px;
    margin-left: 4px;
    color: var(--wc-muted);
  }
  .arc {
    width: 100%;
    max-height: 130px;
    display: block;
  }
  .arc path {
    fill: none;
    stroke-linecap: round;
  }
  .arc .way {
    stroke: color-mix(in srgb, var(--wc-muted) 35%, transparent);
    stroke-width: 3;
  }
  .arc .done {
    stroke: #e0a21b;
    stroke-width: 3;
  }
  .arc .ground {
    stroke: var(--wc-line);
  }
  .arc .sun {
    fill: #f2b32c;
    stroke: var(--wc-card);
    stroke-width: 3;
  }
  .arc .edge {
    fill: var(--wc-muted);
  }
  .ends {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    color: var(--wc-muted);
  }
  .ends b {
    color: var(--primary-text-color, #1d2327);
  }
  .moonrow {
    grid-template-columns: 1fr 104px;
  }
  .moon {
    width: 100%;
    display: block;
  }
  .moon .dark {
    fill: #39424f;
  }
  .moon .lit {
    fill: #f1ead6;
  }
  .rose {
    width: 100%;
    display: block;
  }
  .rose text {
    text-anchor: middle;
    fill: currentColor;
    font-weight: 700;
  }
  .rose .dir {
    font-size: 11px;
  }
  .rose .num {
    font-size: 21px;
  }
  .rose .unit {
    font-size: 10px;
    font-weight: 500;
    fill: var(--wc-muted);
  }
  .rose .tick {
    stroke: color-mix(in srgb, var(--wc-muted) 45%, transparent);
  }
  .rose .tick.big {
    stroke: var(--wc-muted);
    stroke-width: 1.5;
  }
  .rose .dot,
  .rose .head {
    fill: var(--wc-accent);
  }
  .rose .shaft {
    stroke: var(--wc-accent);
    stroke-width: 2.5;
  }
  .air-parts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px 16px;
    margin: 0;
  }
  .air-parts dt {
    font-size: 12px;
    color: var(--wc-muted);
  }
  .air-parts dd {
    margin: 0;
    font-weight: 600;
  }
  .air-parts small {
    font-weight: 400;
    color: var(--wc-muted);
  }
  .air-row {
    display: grid;
    grid-template-columns: 76px repeat(4, minmax(0, 1fr));
    gap: 6px;
    align-items: center;
    padding: 8px 0;
    border-top: 1px solid var(--wc-line);
    font-size: 12px;
  }
  .air-row:first-child {
    border-top: 0;
  }
  .air-row > span:first-child {
    font-size: 14px;
    font-weight: 600;
  }
  .air-row > span:not(:first-child) {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    text-align: center;
  }
  .air-row i {
    width: 34px;
    height: 7px;
    border-radius: 4px;
  }
  .lv {
    display: flex;
    gap: 2px;
  }
  .lv b {
    width: 8px;
    height: 7px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--wc-muted) 22%, transparent);
  }
  .lv b.on {
    background: #d98a14;
  }
  .places {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin: 0 -16px;
    padding: 0 16px;
    scrollbar-width: none;
  }
  .places::-webkit-scrollbar {
    display: none;
  }
  .place {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex: none;
    min-height: 40px;
    padding: 0 16px;
    border: 1px solid var(--wc-line);
    border-radius: 999px;
    background: var(--wc-card);
    font-size: 15px;
    font-weight: 600;
  }
  .place ha-icon {
    --mdc-icon-size: 18px;
  }
  .place.add {
    padding: 0 12px;
    color: var(--wc-muted);
  }
  .place[aria-current="true"] {
    border-color: transparent;
    background: var(--primary-text-color, #1d2327);
    color: var(--wc-card);
  }
  .stack.loading {
    opacity: 0.45;
    transition: opacity 0.2s 0.15s;
  }
  .adv summary {
    cursor: pointer;
    min-height: 44px;
    line-height: 44px;
    font-size: 14px;
    font-weight: 600;
    color: var(--wc-muted);
  }
  .adv .grid2 {
    margin-top: 12px;
  }
  .targets {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px 0;
    border-top: 1px solid var(--wc-line);
    border-bottom: 1px solid var(--wc-line);
  }
  .place-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--wc-line);
  }
  .place-row .txt {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .place-row .icon-btn {
    color: var(--wc-muted);
  }
  a {
    color: var(--wc-accent);
  }
  .card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .modes {
    display: flex;
    flex: none;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .modes button {
    display: grid;
    place-items: center;
    width: 46px;
    height: 38px;
    border: 0;
    border-radius: 999px;
    background: none;
    color: var(--wc-muted);
  }
  .modes button[aria-pressed="true"] {
    background: var(--wc-card);
    color: var(--wc-accent);
  }
  .hours {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    margin: 0 -20px;
    padding: 0 14px;
    scrollbar-width: none;
  }
  .hours::-webkit-scrollbar {
    display: none;
  }
  .h {
    flex: none;
    width: 62px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    font-size: 17px;
    white-space: nowrap;
  }
  .h .when {
    font-size: 14px;
    font-weight: 600;
  }
  .h .ic {
    width: 32px;
    height: 34px;
  }
  .h .arrow {
    display: grid;
    place-items: center;
    color: var(--wc-accent);
  }
  .h .muted {
    font-size: 13px;
    color: var(--wc-muted);
  }
  .h .sunlabel {
    font-size: 13px;
    line-height: 20px;
    color: var(--wc-muted);
  }
  .h-day {
    flex: none;
    display: grid;
    place-items: center;
    padding: 0 10px;
    margin: 0 4px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 12%, transparent);
    font-weight: 700;
  }
  .tube {
    position: relative;
    width: 14px;
    height: 58px;
    border-radius: 7px;
    overflow: hidden;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  .tube i {
    position: absolute;
    inset: auto 0 0;
    background: #4a9fe0;
  }
  .prob {
    min-height: 18px;
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    color: var(--wc-rain);
  }
  .radar-line {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-top: 12px;
    border-top: 1px solid var(--wc-line);
    font-size: 14px;
  }
  .radar-line ha-icon {
    --mdc-icon-size: 20px;
    color: var(--wc-accent);
  }
  .day-list {
    margin: -6px 0 -10px;
  }
  .day {
    border-top: 1px solid var(--wc-line);
  }
  .day:first-child {
    border-top: 0;
  }
  .day summary {
    display: grid;
    grid-template-columns: 54px 44px 34px 1fr 34px;
    align-items: center;
    gap: 2px 10px;
    padding: 10px 0;
    font-size: 17px;
    cursor: pointer;
    list-style: none;
  }
  .day summary::-webkit-details-marker {
    display: none;
  }
  .day .name {
    font-weight: 600;
  }
  .day .sky {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .day .ic {
    width: 32px;
    height: 34px;
  }
  .day .low {
    text-align: right;
    color: var(--wc-muted);
  }
  .day .high {
    text-align: right;
    font-weight: 600;
  }
  .day .span-bar {
    position: relative;
    height: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--wc-muted) 18%, transparent);
  }
  .day .span-bar i {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 3px;
  }
  .day .span-bar b {
    position: absolute;
    top: 50%;
    width: 8px;
    height: 8px;
    border: 3px solid var(--wc-card);
    border-radius: 50%;
    box-sizing: content-box;
    background: var(--primary-text-color, #1d2327);
    transform: translate(-50%, -50%);
  }
  .day .extra {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    color: var(--wc-muted);
    white-space: nowrap;
  }
  .day .extra span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .day .extra ha-icon {
    --mdc-icon-size: 16px;
  }
  .day .chev {
    margin-left: auto;
    transition: transform 0.2s;
  }
  .day[open] .chev {
    transform: rotate(180deg);
  }
  .day dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px 16px;
    margin: 0 0 14px;
    padding: 12px 14px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 8%, transparent);
  }
  .day dt {
    font-size: 12px;
    color: var(--wc-muted);
  }
  .day dd {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }
  .grid2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px 20px;
  }
  .cells {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 220px;
    overflow: auto;
  }
  .cell {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--wc-line);
    background: none;
    min-height: 44px;
    text-align: left;
    font-size: 14px;
  }
  .row2 {
    display: flex;
    gap: 8px;
  }
  .empty {
    color: var(--wc-muted);
    font-size: 14px;
    padding: 6px 0;
  }
  .errors {
    font-size: 13px;
    color: var(--wc-muted);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;
