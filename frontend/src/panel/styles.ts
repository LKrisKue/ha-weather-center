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
  .fc-card hr {
    width: 100%;
    margin: 4px 0;
    border: 0;
    border-top: 1px solid var(--wc-line);
  }
  .fc-days,
  .fc-hours {
    display: flex;
    overflow-x: auto;
    margin: 0 -12px;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
  }
  .fc-days::-webkit-scrollbar,
  .fc-hours::-webkit-scrollbar {
    display: none;
  }
  .fc-day,
  .fc-hour {
    flex: 1 0 20%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    scroll-snap-align: start;
    font-size: 16px;
  }
  .fc-hour {
    flex-basis: 12.5%;
    font-size: 15px;
  }
  @media (min-width: 700px) {
    .fc-day {
      flex-basis: 10%;
    }
    .fc-hour {
      flex-basis: 5.5%;
    }
  }
  .fc-day strong,
  .fc-hour strong {
    font-weight: 700;
  }
  .fc-day .date,
  .fc-day .low {
    color: var(--wc-muted);
  }
  .fc-day .date {
    font-size: 14px;
    margin-top: -4px;
  }
  .fc-day .low {
    font-weight: 600;
  }
  .fc-day .ic {
    width: 40px;
    height: 42px;
  }
  .fc-hour .ic {
    width: 26px;
    height: 28px;
  }
  .range {
    position: relative;
    width: 8px;
    height: 54px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--wc-muted) 18%, transparent);
  }
  .range i {
    position: absolute;
    left: 0;
    right: 0;
    border-radius: 4px;
    background: var(--wc-muted);
  }
  .fc-hour .name {
    min-height: 26px;
    line-height: 26px;
  }
  .fc-hour .pill-day {
    padding: 0 8px;
    border-radius: 999px;
    background: #2f7fd6;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
  }
  .curve {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    margin-bottom: 18px;
  }
  .mm {
    position: relative;
    width: 82%;
    max-width: 56px;
    height: 22px;
    border-radius: 5px;
    overflow: hidden;
    text-align: center;
    font-size: 14px;
    line-height: 22px;
    color: var(--wc-rain);
  }
  .mm i {
    position: absolute;
    inset: auto 0 0;
    background: color-mix(in srgb, #4a9fe0 26%, transparent);
  }
  .mm b {
    position: relative;
    font-weight: 500;
  }
  .mm.none {
    opacity: 0.6;
  }
  .prob {
    font-size: 13px;
    color: var(--wc-rain);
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
