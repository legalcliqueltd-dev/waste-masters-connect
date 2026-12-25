/**
 * Seasonal theming.
 *
 * The site dresses itself for the holidays on a fixed calendar, in Nigeria
 * time (West Africa Time, UTC+1, no daylight saving), so every visitor sees
 * the switch at the same moment wherever their device clock is set:
 *
 *   1 Dec 00:00 → 31 Dec 23:59   Christmas, counting down to the new year
 *   1 Jan 00:00 → 15 Jan 23:59   New Year
 *   any other day                 the normal site
 *
 * It repeats every year with no code change.
 *
 * Previews (they last for the browser tab, across page changes):
 *   ?season=christmas | newyear | off   force a look
 *   ?now=2026-12-31T23:59:45            pretend it is this Lagos time, and let
 *                                       the clock run on from there
 *   ?season=auto                        clear both and go back to the real date
 */

export type Season = "christmas" | "newyear" | null;

/** Last day of January that the New Year look stays up. */
export const NEW_YEAR_LAST_DAY = 15;

const LAGOS_OFFSET_MS = 60 * 60 * 1000;
const STORAGE_KEY = "wm-season-preview";

type Preview = { season?: Exclude<Season, null> | "off"; offsetMs?: number };

let preview: Preview = {};

function readPreview(): Preview {
  if (typeof window === "undefined") return {};
  let stored: Preview = {};
  try {
    stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const season = params.get("season");
  const nowParam = params.get("now");

  if (season === "auto") stored = {};
  else if (season === "christmas" || season === "newyear" || season === "off") {
    stored = { ...stored, season };
  }

  if (nowParam) {
    // Read a bare date-time as Lagos time.
    const hasZone = /([zZ]|[+-]\d\d:?\d\d)$/.test(nowParam);
    const iso = nowParam.length <= 10 ? `${nowParam}T00:00:00` : nowParam;
    const t = Date.parse(hasZone ? iso : `${iso}+01:00`);
    if (!Number.isNaN(t)) stored = { ...stored, offsetMs: t - Date.now() };
  }

  try {
    if (Object.keys(stored).length) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* storage blocked: the preview still works for this page view */
  }
  return stored;
}

preview = readPreview();

/** The current time, shifted when a ?now= preview is active. */
export const now = () => Date.now() + (preview.offsetMs ?? 0);

/** Calendar parts of an instant, as read on a wall clock in Lagos. */
export function lagosParts(t: number) {
  const d = new Date(t + LAGOS_OFFSET_MS);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), day: d.getUTCDate() };
}

export function seasonAt(t: number): Season {
  if (preview.season === "off") return null;
  if (preview.season) return preview.season;
  const { month, day } = lagosParts(t);
  if (month === 11) return "christmas";
  if (month === 0 && day <= NEW_YEAR_LAST_DAY) return "newyear";
  return null;
}

/** Midnight in Lagos on the coming 1 January. */
export function nextNewYear(t: number) {
  const { year } = lagosParts(t);
  return Date.UTC(year + 1, 0, 1) - LAGOS_OFFSET_MS;
}

/** The year being welcomed: next year during Christmas, this year in January. */
export function greetingYear(t: number) {
  const { year, month } = lagosParts(t);
  return month === 11 ? year + 1 : year;
}

export function splitDuration(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/* ── A single shared clock, so every seasonal piece flips on the same tick. ── */

let current: Season = seasonAt(now());
const listeners = new Set<() => void>();
let timer: number | undefined;

function tick() {
  const next = seasonAt(now());
  if (next !== current) {
    current = next;
    listeners.forEach((l) => l());
  }
}

export function subscribeSeason(listener: () => void) {
  listeners.add(listener);
  if (timer === undefined) timer = window.setInterval(tick, 1000);
  return () => {
    listeners.delete(listener);
    if (!listeners.size && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

export const getSeason = () => current;
