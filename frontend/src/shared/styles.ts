import { css } from "lit";

/** Gemeinsame Gestaltung. Farben kommen aus dem Home-Assistant-Thema, damit Hell und Dunkel stimmen. */
export const baseStyles = css`
  :host {
    display: block;
    min-height: 100%;
    box-sizing: border-box;
    background: var(--primary-background-color, #f3f4f1);
    color: var(--primary-text-color, #1d2327);
    font-family: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
    --wc-accent: var(--primary-color, #1f6f8b);
    --wc-card: var(--card-background-color, #fff);
    --wc-line: var(--divider-color, #e0e4dc);
    --wc-muted: var(--secondary-text-color, #5d6770);
    /* Blau zur Hälfte mit der Textfarbe des Themas: lesbar in Hell und Dunkel */
    --wc-rain: color-mix(in srgb, #2f8be0 72%, var(--primary-text-color, #1d2327));
    --wc-urgent: #c2410c;
    --wc-ok: #1f7a4d;
    --wc-wait: #b45f06;
    --wc-bad: #b3261e;
  }
  * {
    box-sizing: border-box;
  }
  /* Kopfleiste und Leiste unten wie bei Familienplaner, Budget und Heizung.
     Den Platz für Statusleiste und Notch hält Home Assistant selbst frei. */
  .topbar {
    position: sticky;
    /* Beim Scrollen unter der Statusleiste halten; der Schatten füllt den Streifen darüber. */
    top: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));
    box-shadow: 0 calc(-1 * var(--safe-area-inset-top, env(safe-area-inset-top, 0px))) 0 0 var(--app-header-background-color, var(--wc-card));
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 12px 24px;
    min-height: 56px;
    padding: 8px 24px;
    background: var(--app-header-background-color, var(--wc-card));
    color: var(--app-header-text-color, var(--primary-text-color, #1d2327));
    border-bottom: 1px solid var(--wc-line);
  }
  .topbar h1 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .icon-btn {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: none;
  }
  .icon-btn.menu {
    margin: 0 -12px;
  }
  .icon-btn:last-child {
    margin-right: -10px;
  }
  .icon-btn[aria-current="page"] {
    background: var(--secondary-background-color, #e9ebef);
    color: var(--wc-accent);
  }
  .page {
    width: 100%;
    max-width: 792px;
    min-height: calc(100vh - 125px);
    margin: 0 auto;
    padding: 16px 16px 48px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .page.wide {
    max-width: 1280px;
  }
  .tabbar {
    position: sticky;
    bottom: 0;
    z-index: 3;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    min-height: 68px;
    padding: 4px 8px env(safe-area-inset-bottom);
    border-top: 1px solid var(--wc-line);
    background: var(--app-header-background-color, var(--wc-card));
  }
  .tabbar button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    border: 0;
    background: none;
    color: var(--wc-muted);
    font-size: 13px;
    font-weight: 500;
  }
  .tabbar .nav-icon {
    display: grid;
    place-items: center;
    width: 56px;
    height: 32px;
    border-radius: 999px;
  }
  .tabbar button[aria-current="page"] {
    color: var(--primary-text-color, #1d2327);
    font-weight: 600;
  }
  .tabbar button[aria-current="page"] .nav-icon {
    background: color-mix(in srgb, var(--wc-accent) 14%, transparent);
    color: var(--wc-accent);
  }
  .tabs .nav-icon {
    display: none;
  }
  h2 {
    margin: 0;
    font-size: 17px;
    font-weight: 650;
  }
  .sub {
    font-size: 14px;
    color: var(--wc-muted);
    line-height: 1.45;
  }
  .small {
    font-size: 13px;
    color: var(--wc-muted);
    line-height: 1.45;
  }
  nav.tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 4px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--wc-muted) 14%, transparent);
  }
  button {
    font: inherit;
    cursor: pointer;
    color: inherit;
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--wc-accent);
    outline-offset: 2px;
  }
  nav.tabs button {
    border: 0;
    border-radius: 9px;
    padding: 9px 16px;
    min-height: 44px;
    font-size: 14px;
    font-weight: 600;
    background: transparent;
    color: var(--wc-muted);
  }
  nav.tabs button[aria-current="page"] {
    background: var(--wc-card);
    color: var(--primary-text-color, #1d2327);
  }
  .card {
    background: var(--wc-card);
    border: 1px solid var(--wc-line);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: flex-start;
  }
  .grow {
    flex: 1 1 320px;
    min-width: 0;
  }
  .wide {
    flex: 3 1 560px;
    min-width: 0;
  }
  .btn {
    border: 1px solid var(--wc-accent);
    background: transparent;
    color: var(--wc-accent);
    border-radius: 10px;
    padding: 9px 16px;
    min-height: 44px;
    font-weight: 600;
  }
  .btn.primary {
    background: var(--wc-accent);
    color: #fff;
  }
  .btn.danger {
    border-color: var(--wc-bad);
    color: var(--wc-bad);
  }
  .btn.quiet {
    border-color: var(--wc-line);
    color: inherit;
  }
  .chip {
    border: 1px solid var(--wc-line);
    background: transparent;
    border-radius: 999px;
    padding: 8px 14px;
    min-height: 44px;
    font-size: 13px;
    font-weight: 600;
  }
  .chip[aria-pressed="true"] {
    background: var(--wc-accent);
    border-color: var(--wc-accent);
    color: #fff;
  }
  .pill {
    font-size: 12px;
    font-weight: 700;
    border-radius: 999px;
    padding: 3px 10px;
    background: color-mix(in srgb, var(--wc-muted) 16%, transparent);
    color: var(--wc-muted);
    white-space: nowrap;
  }
  .pill.ok {
    background: color-mix(in srgb, var(--wc-ok) 16%, transparent);
    color: var(--wc-ok);
  }
  .pill.wait {
    background: color-mix(in srgb, var(--wc-wait) 16%, transparent);
    color: var(--wc-wait);
  }
  .pill.bad {
    background: color-mix(in srgb, var(--wc-bad) 16%, transparent);
    color: var(--wc-bad);
  }
  .switch {
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    border: 0;
    background: none;
    padding: 2px 0;
    min-height: 44px;
    width: 100%;
  }
  .track {
    flex: none;
    width: 44px;
    height: 26px;
    border-radius: 13px;
    background: color-mix(in srgb, var(--wc-muted) 45%, transparent);
    position: relative;
  }
  .track::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #fff;
    transition: left 0.12s;
  }
  .switch[aria-checked="true"] .track {
    background: var(--wc-accent);
  }
  .switch[aria-checked="true"] .track::after {
    left: 21px;
  }
  .switch .txt {
    display: flex;
    flex-direction: column;
  }
  input[type="text"],
  input[type="time"],
  select {
    font: inherit;
    min-height: 44px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--wc-line);
    background: var(--wc-card);
    color: inherit;
    width: 100%;
  }
  label.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 14px;
    font-weight: 600;
  }
  .toast {
    position: fixed;
    left: 50%;
    bottom: calc(env(safe-area-inset-bottom) + 84px);
    transform: translateX(-50%);
    background: #1d2327;
    color: #fff;
    padding: 12px 20px;
    border-radius: 12px;
    font-size: 14px;
    z-index: 10;
  }
  .banner {
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    line-height: 1.45;
    background: color-mix(in srgb, var(--wc-accent) 12%, transparent);
  }
  .banner.wait {
    background: color-mix(in srgb, var(--wc-wait) 16%, transparent);
  }
`;
