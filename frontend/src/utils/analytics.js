import { LINKS } from '../data/links';

const ENV_GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const REGISTRY_GA_ID = (LINKS.analytics?.gaMeasurementId || '').trim();

export const GA_MEASUREMENT_ID =
  ENV_GA_ID && ENV_GA_ID !== 'REPLACE_ME'
    ? ENV_GA_ID
    : REGISTRY_GA_ID && REGISTRY_GA_ID !== 'REPLACE_ME'
      ? REGISTRY_GA_ID
      : '';

export const isAnalyticsEnabled = () => /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID);

let initialized = false;

/**
 * Loads Google Analytics 4 (gtag.js) asynchronously once a valid
 * Measurement ID (G-XXXXXXXXXX) is provided via .env or data/links.js.
 */
export function initAnalytics() {
  if (initialized || typeof window === 'undefined' || !isAnalyticsEnabled()) {
    return;
  }

  initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

/**
 * Safely dispatches custom GA4 events without throwing when analytics is unconfigured or blocked.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !isAnalyticsEnabled()) {
    return;
  }
  window.gtag('event', eventName, params);
}
