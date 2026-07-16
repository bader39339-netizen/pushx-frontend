import type { Website } from "./types";

export const STORAGE_KEY = "pushx:websites:v1";

export function loadWebsites(): Website[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed as Website[];
  } catch {
    return null;
  }
}

export function saveWebsites(websites: Website[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(websites));
  } catch {
    // storage unavailable (e.g. private browsing quota) — fail silently
  }
}
