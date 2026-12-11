// Pendo Track Events. The Pendo agent attaches the current visitor and account to each
// event, so properties only describe the event itself.
export type TrackEventProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track: (event: string, properties?: TrackEventProperties) => void;
    };
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(name: string, properties: TrackEventProperties = {}): void {
  try {
    window.pendo?.track(name, properties);
  } catch (e) {
    console.warn("Pendo track event failed", name, e);
  }
}

/** Number of days a trip lasts, counting both the start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000;
  return Number.isFinite(days) ? Math.round(days) + 1 : 0;
}
