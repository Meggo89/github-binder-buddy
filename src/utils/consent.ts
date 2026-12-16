// Analytics consent, shared by the cookie banner and start-up. Google Analytics sits under the
// banner's Analytics category and is not loaded at all until the visitor accepts Analytics
// (main.tsx and applyAnalyticsConsent).
import { initAnalytics, grantAnalyticsConsent, revokeAnalyticsConsent, trackPageView } from './analytics';

export type CookiePreferences = { necessary: boolean; analytics: boolean; marketing: boolean };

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
  } else {
    revokeAnalyticsConsent();
  }
}
