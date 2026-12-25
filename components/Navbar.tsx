'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { stripLocale } from '@/i18n/locale';
import { Logo } from './Logo';

export function Navbar() {
  const { t, lang, setLang, href } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onArchitect = stripLocale(pathname || '/') === '/architect';

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { path: '/architect', label: t.nav.architect, active: onArchitect },
    { path: '/#paradigm', label: t.nav.philosophy },
    { path: '/#knowledge-network', label: t.nav.frameworks },
    { path: '/#showcase', label: t.nav.labs },
    { path: '/#advisory', label: t.nav.advisory },
  ];

  const langSwitch = (
    <div className="flex items-center space-x-4 text-xs tracking-widest">
      <button onClick={() => setLang('th')} className={`var-font-anim ${lang === 'th' ? 'text-onyx font-semibold' : 'text-slate hover:text-onyx'}`}>TH</button>
      <span className="text-gray-300">|</span>
      <button onClick={() => setLang('en')} className={`var-font-anim ${lang === 'en' ? 'text-onyx font-semibold' : 'text-slate hover:text-onyx'}`}>EN</button>
    </div>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-500">
      <div className="max-w-screen-2xl mx-auto py-6 px-6 md:px-16 lg:px-24 flex items-center justify-between">
        <Link href={href('/')} className="flex items-center group" aria-label="Home">
          <Logo className="text-onyx" />
        </Link>

        <div className="hidden md:flex items-center space-x-8 lg:space-x-12 text-sm font-medium tracking-wide">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(l.path)}
              aria-current={l.active ? 'page' : undefined}
              className={`var-font-anim ${l.active ? 'text-onyx border-b border-onyx pb-0.5' : 'text-slate hover:text-onyx'}`}
            >
              {l.label}
            </Link>
          ))}
          <div className="border-l border-gray-300/60 pl-8">{langSwitch}</div>
        </div>

        <div className="flex md:hidden items-center gap-6">
          {langSwitch}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="p-2 -mr-2 text-onyx"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-100 bg-white">
          <ul className="px-6 py-4">
            {links.map((l) => (
              <li key={l.path}>
                <Link
                  href={href(l.path)}
                  onClick={() => setOpen(false)}
                  aria-current={l.active ? 'page' : undefined}
                  className={`block py-3 text-base ${l.active ? 'text-onyx font-medium' : 'text-slate'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
