'use client';

import { useState } from 'react';
import { CalendarDays, Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { BOOKING_URL, CONTACT_EMAIL, mailtoLink } from '@/lib/contact';

/** Shared button styles: the site's one primary and one secondary button. */
export const BUTTON_PRIMARY =
  'inline-flex items-center justify-center gap-3 px-7 py-4 bg-onyx text-white text-sm font-medium hover:bg-navy transition-colors';
export const BUTTON_SECONDARY =
  'inline-flex items-center justify-center gap-3 px-7 py-4 border border-onyx/25 text-onyx text-sm font-medium hover:border-onyx transition-colors';

/** The two contact actions: book a call (primary) and email (secondary). */
export function ContactButtons({ className = '' }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      {BOOKING_URL && (
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={BUTTON_PRIMARY}>
          <CalendarDays className="w-4 h-4" aria-hidden="true" />
          {t.advisory.book}
        </a>
      )}
      <a href={mailtoLink(t.advisory.emailSubject, t.advisory.emailBody)} className={BUTTON_SECONDARY}>
        <Mail className="w-4 h-4" aria-hidden="true" />
        {t.advisory.cta}
      </a>
    </div>
  );
}

/**
 * Contact block for the end of a page.
 * The mailto button only works when the visitor has an email app set up,
 * so the address is also shown with a copy button.
 */
export function AdvisoryContact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the address is still visible to copy by hand.
    }
  };

  return (
    <div className="flex flex-col items-center gap-8">
      <ContactButtons className="justify-center" />

      <div className="flex flex-col items-center gap-2 text-sm">
        <span className="text-slate text-xs">{t.advisory.orEmail}</span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-onyx select-all">{CONTACT_EMAIL}</span>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-xs text-slate hover:text-onyx hover:border-onyx transition-colors"
            aria-live="polite"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.advisory.copied : t.advisory.copy}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
