'use client';

import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, Copy } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { BOOKING_URL, CONTACT_EMAIL, mailtoLink } from '@/lib/contact';

/**
 * Contact actions for the advisory section.
 * The mailto button only works when the visitor has an email app set up,
 * so the address is also shown with a copy button, and an optional booking link.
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
      <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4">
        <a
          href={mailtoLink(t.advisory.emailSubject, t.advisory.emailBody)}
          className="inline-flex items-center justify-center px-10 py-5 bg-onyx text-white hover:bg-slate text-sm font-medium tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <span>{t.advisory.cta}</span>
          <ArrowRight className="w-4 h-4 ml-3" />
        </a>
        {BOOKING_URL && (
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 border border-onyx text-onyx hover:bg-onyx hover:text-white text-sm font-medium tracking-wider uppercase transition-all duration-300"
          >
            <CalendarDays className="w-4 h-4 mr-3" />
            <span>{t.advisory.book}</span>
          </a>
        )}
      </div>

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
