// Analytics consent, shared by the cookie banner and start-up. Google Analytics and Snitcher both
// sit under the banner's Analytics category: neither sets cookies or local storage until the
// visitor accepts Analytics.
//   - Google Analytics is not loaded at all until consent (main.tsx and applyAnalyticsConsent).
//   - Snitcher (production only) is loaded from index.html with "waitForConsent": true, so it runs
//     without cookies or local storage until Snitcher.giveCookieConsent() is called.
import { initAnalytics, grantAnalyticsConsent, revokeAnalyticsConsent, trackPageView } from './analytics';

export type CookiePreferences = { necessary: boolean; analytics: boolean; marketing: boolean };

declare global {
  interface Window {
    Snitcher?: { giveCookieConsent?: () => void; denyCookieConsent?: () => void };
  }
}

export function readCookiePreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem('cookiePreferences');
    return raw ? (JSON.parse(raw) as CookiePreferences) : null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return readCookiePreferences()?.analytics === true;
}

// Called when the visitor makes or changes a choice in the banner.
export function applyAnalyticsConsent(granted: boolean) {
  if (typeof window === 'undefined') return;
  if (granted) {
    const firstLoad = !window.gtag;
    initAnalytics();
    grantAnalyticsConsent();
    // The page view for the current page was skipped while analytics was off; record it now.
    if (firstLoad) trackPageView();
    window.Snitcher?.giveCookieConsent?.();
  } else {
    revokeAnalyticsConsent();
    window.Snitcher?.denyCookieConsent?.();
  }
}
