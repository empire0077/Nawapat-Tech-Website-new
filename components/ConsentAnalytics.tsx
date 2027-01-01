'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { BOOKING_URL } from '@/lib/contact';
import { GA_ID, GA_HOSTS, CONSENT_KEY, OPEN_CONSENT_EVENT } from '@/lib/analytics';

type Consent = 'granted' | 'denied' | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const copy = {
  en: {
    text: 'This site uses Google Analytics cookies to understand how visitors use it. Nothing is collected unless you accept.',
    accept: 'Accept',
    decline: 'Decline',
    label: 'Cookie consent',
    policy: 'Privacy policy',
  },
  th: {
    text: 'เว็บไซต์นี้ใช้คุกกี้ของ Google Analytics เพื่อดูว่าผู้เข้าชมใช้งานเว็บอย่างไร จะไม่มีการเก็บข้อมูลจนกว่าคุณจะกดยอมรับ',
    accept: 'ยอมรับ',
    decline: 'ไม่ยอมรับ',
    label: 'การยินยอมใช้คุกกี้',
    policy: 'นโยบายความเป็นส่วนตัว',
  },
};

/** Remove GA's first-party cookies after a visitor withdraws consent. */
function clearGaCookies() {
  const host = window.location.hostname;
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim();
    if (!name.startsWith('_ga')) continue;
    for (const domain of ['', host, `.${host.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

/** Opt this page out of GA until it is reloaded, and remove GA's cookies. */
function stopGa() {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
  clearGaCookies();
}

/**
 * Consent banner plus Google Analytics 4. GA's script is only added after the visitor
 * accepts, and only on the production domain. Clicks on "Book a call" and email links
 * are sent as the GA events book_call and email_click.
 */
export function ConsentAnalytics() {
  const { lang, href } = useLanguage();
  const t = copy[lang];
  const [consent, setConsent] = useState<Consent>(null);
  const [open, setOpen] = useState(false);
  const [onProd, setOnProd] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY) as Consent;
    setConsent(saved);
    setOpen(saved === null);
    if (saved === 'denied') clearGaCookies();
    setOnProd(GA_HOSTS.includes(window.location.hostname));
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // While GA is active, send contact clicks as events, and stop GA here too if consent is
  // withdrawn in another tab ('storage') or while this page sat in the back/forward cache ('pageshow').
  useEffect(() => {
    if (consent !== 'granted') return;
    const stillGranted = () => {
      const saved = localStorage.getItem(CONSENT_KEY) as Consent;
      if (saved === 'granted') return true;
      stopGa();
      setConsent(saved);
      return false;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest('a');
      const href = a?.getAttribute('href') ?? '';
      if (!window.gtag || !stillGranted()) return;
      if (BOOKING_URL && href.startsWith(BOOKING_URL)) window.gtag('event', 'book_call', { link_url: href });
      else if (href.startsWith('mailto:')) window.gtag('event', 'email_click');
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('storage', stillGranted);
    window.addEventListener('pageshow', stillGranted);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('storage', stillGranted);
      window.removeEventListener('pageshow', stillGranted);
    };
  }, [consent]);

  const choose = (value: 'granted' | 'denied') => {
    localStorage.setItem(CONSENT_KEY, value);
    if (value === 'denied') {
      // Opt out only where GA ran: the flag would also block a later Accept on this page.
      if (consent === 'granted') stopGa();
      else clearGaCookies();
    }
    setConsent(value);
    setOpen(false);
  };

  return (
    <>
      {consent === 'granted' && onProd && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}

      {open && (
        <div
          role="region"
          aria-label={t.label}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur px-6 md:px-16 lg:px-24 py-4"
        >
          <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <p className={`flex-1 text-sm text-onyx/90 ${lang === 'th' ? 'leading-[1.7]' : 'leading-relaxed'}`}>
              {t.text}{' '}
              <Link href={href('/privacy')} className="underline underline-offset-4 decoration-gray-300 hover:decoration-onyx">
                {t.policy}
              </Link>
            </p>
            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={() => choose('denied')}
                className="px-5 py-2.5 text-sm font-medium border border-onyx/25 text-onyx hover:border-onyx transition-colors"
              >
                {t.decline}
              </button>
              <button
                type="button"
                onClick={() => choose('granted')}
                className="px-5 py-2.5 text-sm font-medium bg-onyx text-white hover:bg-navy transition-colors"
              >
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Button that reopens the consent banner (footer and privacy page). */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={className}>
      {label}
    </button>
  );
}
