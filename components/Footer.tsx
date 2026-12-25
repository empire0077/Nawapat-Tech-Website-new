'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import { Logo } from './Logo';
import { SECTION_X, CONTAINER } from '@/lib/layout';

export function Footer() {
  const { t, lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className={`bg-white border-t border-gray-200 py-16 ${SECTION_X} relative z-10`}>
      <div className={`${CONTAINER} flex flex-col md:flex-row items-center justify-between gap-8`}>
        <div className="flex items-center space-x-3">
          <Logo className="text-onyx" />
          <span className="text-sm font-medium tracking-wider text-onyx font-sans">Nawapat Tech</span>
        </div>
        <div className="text-center md:text-right">
          <p className={`text-slate text-sm ${lang === 'th' ? '' : 'tracking-wide'}`}>
            © {currentYear} Nawapat Tech. {t.advisory.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
