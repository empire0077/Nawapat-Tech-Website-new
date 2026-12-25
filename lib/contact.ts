/** Where the advisory section sends visitors. */
export const CONTACT_EMAIL = 'nawapat@gmail.com';

/**
 * Booking page: Google Calendar appointment schedule.
 * Leave empty to hide the "Book a call" button.
 */
export const BOOKING_URL = 'https://calendar.app.google/7gyHHBAhD5mDEjr27';

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Public profile, linked from the footer and listed as sameAs in the Person schema. */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/nawapat-thamchob/';
