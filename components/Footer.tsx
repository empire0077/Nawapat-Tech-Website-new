'use client';

import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { Logo } from './Logo';
import { SECTION_X, CONTAINER } from '@/lib/layout';
import { BOOKING_URL, CONTACT_EMAIL, LINKEDIN_URL, mailtoLink } from '@/lib/contact';
import { CookieSettingsButton } from './ConsentAnalytics';

export function Footer() {
  const { t, lang, href } = useLanguage();
  const th = lang === 'th';
  const currentYear = new Date().getFullYear();

  const site = [
    { path: '/architect', label: t.nav.architect },
    { path: '/#paradigm', label: t.nav.philosophy },
    { path: '/#knowledge-network', label: t.nav.frameworks },
    { path: '/#showcase', label: t.nav.labs },
  ];

  const linkClass = 'text-slate hover:text-onyx transition-colors';

  return (
    <footer id="footer" className={`bg-white border-t border-gray-200 pt-16 pb-10 ${SECTION_X} relative z-10`}>
      <div className={CONTAINER}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={href('/')} className="inline-flex items-center gap-3" aria-label={th ? 'หน้าแรก' : 'Home'}>
              <Logo className="text-onyx" />
              <span className="text-sm font-medium text-onyx">Nawapat Tech</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-slate">
              {th ? 'ดร. นวภัทร์ ธรรมชอบ · สถาปนิกองค์กรอาวุโส และนักวางกลยุทธ์ AI' : 'Dr. Nawapat Thamchob · Senior Enterprise Architect & AI Strategist'}
            </p>
          </div>

          <nav aria-label={th ? 'ลิงก์ในเว็บ' : 'Site'} className="md:col-span-3">
            <h2 className="text-sm font-medium text-onyx">{th ? 'ในเว็บนี้' : 'On this site'}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {site.map((l) => (
                <li key={l.path}><Link href={href(l.path)} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-sm font-medium text-onyx">{th ? 'ติดต่อ' : 'Contact'}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {BOOKING_URL && (
                <li>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>{t.advisory.book}</a>
                </li>
              )}
              <li>
                <a href={mailtoLink(t.advisory.emailSubject, t.advisory.emailBody)} className={linkClass}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" className={linkClass}>LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-slate">
          <p>© {currentYear} Nawapat Tech. {t.advisory.rights}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={href('/privacy')} className="text-slate hover:text-onyx underline underline-offset-4 decoration-gray-300 transition-colors">
              {th ? 'นโยบายความเป็นส่วนตัว' : 'Privacy policy'}
            </Link>
            <CookieSettingsButton
              label={th ? 'ตั้งค่าคุกกี้' : 'Cookie settings'}
              className="text-slate hover:text-onyx underline underline-offset-4 decoration-gray-300 transition-colors"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
