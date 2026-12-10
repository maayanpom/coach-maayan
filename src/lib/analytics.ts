/**
 * Analytics-ready event helper. No tracking script is loaded by default.
 * When an analytics tool is added (after a consent mechanism is in place),
 * it can read events from `window.dataLayer`.
 */
type AnalyticsWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  if (!Array.isArray(w.dataLayer)) return;
  w.dataLayer.push({ event: name, ...params });
}
