/** Google Analytics 4 measurement ID for nawapat.tech (public by design: it ships in every page). */
export const GA_ID = 'G-1NK5J9KQZ7';

/** GA only loads on the production domain, so local builds and Vercel previews never send hits. */
export const GA_HOSTS = ['nawapat.tech', 'www.nawapat.tech'];

/** localStorage key holding the visitor's choice: 'granted' or 'denied'. */
export const CONSENT_KEY = 'nt-analytics-consent';

/** Window event that reopens the consent banner (the footer's "Cookie settings" link fires it). */
export const OPEN_CONSENT_EVENT = 'nt:open-consent';
