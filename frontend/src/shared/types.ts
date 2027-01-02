export interface Settings {
  weather_entity: string;
  latitude: number;
  longitude: number;
  radar_layer: string;
  nowcast: boolean;
  rain_horizon: number;
  rain_threshold: number;
  value_scale: number;
  warn_min_level: number;
  notify: boolean;
  notify_warnings: boolean;
  notify_rain: boolean;
  map_zoom: number;
  places: Place[];
  notify_targets: string[];
  quiet_night: boolean;
  follow_phone: boolean;
}

export interface Place {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  country: string;
}

export interface Rain {
  mmh?: number | null;
  label?: string;
  raining?: boolean;
  minutes_to_rain?: number | null;
  minutes_to_dry?: number | null;
  expected?: boolean;
  peak_mmh?: number | null;
  has_forecast?: boolean;
}

export interface SeriesPoint {
  time: string;
  mmh: number;
}

export interface Warning {
  id: string;
  event: string;
  headline: string;
  description: string;
  instruction: string;
  level: number;
  severity: string;
  onset: string | null;
  expires: string | null;
  active: boolean;
}

export interface ForecastItem {
  datetime: string;
  condition?: string;
  temperature?: number | null;
  templow?: number | null;
  precipitation?: number | null;
  precipitation_probability?: number | null;
  wind_speed?: number | null;
  wind_gust_speed?: number | null;
  wind_bearing?: number | string | null;
  humidity?: number | null;
  apparent_temperature?: number | null;
  apparent_templow?: number | null;
  /** cm */
  snowfall?: number | null;
  /** cm */
  snow_depth?: number | null;
  dew_point?: number | null;
  pressure?: number | null;
  cloud_coverage?: number | null;
  fog_probability?: number | null;
  uv_index?: number | null;
  /** Sekunden */
  sun_duration?: number | null;
  /** Sekunden */
  precipitation_duration?: number | null;
}

export interface Layer {
  name: string;
  title: string;
  time: string | null;
}

export interface Air {
  now?: { aqi?: number; aqi_yesterday?: number; pm2_5?: number; pm10?: number; no2?: number; o3?: number };
  days?: { datetime: string; aqi: number | null }[];
  /** Stufen je Tag, 0 = keine bis 4 = sehr stark; null außerhalb der Saison */
  pollen?: { name: string; levels: (number | null)[] }[] | null;
}

export interface Snapshot {
  /** Kennung des gespeicherten Orts; fehlt beim Zuhause. */
  place?: string;
  version: string;
  settings: Settings;
  weather: Record<string, unknown> & { condition?: string; temperature?: number; humidity?: number; name?: string };
  hourly: ForecastItem[];
  daily: ForecastItem[];
  air?: Air;
  /** Üblicher Höchstwert für heute in °C, Mittel der letzten zehn Jahre */
  normal_high?: number | null;
  /** Nur bei „Mein Standort“: wo das Handy ist; null, wenn unbekannt */
  here?: { name: string; home: boolean; country?: string } | null;
  rain: Rain;
  series: SeriesPoint[];
  warnings: Warning[];
  warning_level: number;
  radar: { layer: string; times: string[]; wms: string; lat: number; lon: number; zoom: number };
  layers: Layer[];
  errors: Record<string, string>;
  updated: Record<string, number>;
}

export interface HassState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeEvents(cb: () => void, event: string): Promise<() => void>;
  };
  states: Record<string, HassState>;
  user?: { is_admin?: boolean };
  services?: Record<string, Record<string, unknown>>;
  dockedSidebar?: "docked" | "always_hidden" | "auto";
}
