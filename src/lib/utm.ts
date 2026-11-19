/**
 * Сбор рекламных меток (UTM + fbclid/gclid).
 * При первом заходе сохраняем из URL в localStorage (переживает перезаход
 * в рамках устройства) и дублируем в sessionStorage (атрибуция визита).
 * Отправляем вместе с каждой заявкой на /api/leads.
 */

const STORAGE_KEY = "z_attribution";

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

export type Attribution = Record<string, string>;

export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    for (const key of TRACKED_PARAMS) {
      const value = params.get(key);
      if (value) found[key] = value;
    }
    if (Object.keys(found).length === 0) return;

    const previous = readStorage(localStorage);
    const merged = { ...previous, ...found, capturedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // приватный режим / заблокированные хранилища — тихо игнорируем
  }
}

function readStorage(storage: Storage): Attribution {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

/** Атрибуция текущего визита (sessionStorage приоритетнее, затем localStorage). */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const fromSession = readStorage(sessionStorage);
  if (Object.keys(fromSession).length > 0) return fromSession;
  return readStorage(localStorage);
}
