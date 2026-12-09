type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/** Envia um evento para GA4 e Meta Pixel, se estiverem carregados (só após consentimento). */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  if (event === "whatsapp_click") window.fbq?.("track", "Contact", params);
}
