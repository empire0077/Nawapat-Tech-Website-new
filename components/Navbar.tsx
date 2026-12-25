'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { stripLocale } from '@/i18n/locale';
import { Logo } from './Logo';
import { SECTION_X, CONTAINER } from '@/lib/layout';

export function Navbar() {
  const { t, lang, setLang, href } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const route = stripLocale(pathname || '/');
  const onHome = route === '/';
  const onArchitect = route === '/architect';
  // Article routes look like /<category>/<slug>; they belong to the knowledge network.
  const onArticle = !onHome && !onArchitect && route.split('/').filter(Boolean).length === 2;
  const [section, setSection] = useState<string | null>(null);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  // On the home page, mark the section currently in view.
  useEffect(() => {
    if (!onHome) { setSection(null); return; }
    const ids = ['paradigm', 'knowledge-network', 'showcase', 'advisory'];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setSection(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome]);

  const links = [
    { path: '/architect', label: t.nav.architect, active: onArchitect },
    { path: '/#paradigm', label: t.nav.philosophy, active: section === 'paradigm' },
    { path: '/#knowledge-network', label: t.nav.frameworks, active: onArticle || section === 'knowledge-network' },
    { path: '/#showcase', label: t.nav.labs, active: section === 'showcase' },
    { path: '/#advisory', label: t.nav.advisory, active: section === 'advisory' },
  ];

  const langButton = (code: 'th' | 'en', label: string, name: string) => (
    <button
      type="button"
      lang={code}
      aria-pressed={lang === code}
      aria-label={name}
      onClick={() => setLang(code)}
      className={`var-font-anim inline-flex items-center justify-center min-w-11 min-h-11 ${lang === code ? 'text-onyx font-semibold' : 'text-slate hover:text-onyx'}`}
    >
      {label}
    </button>
  );
  const langSwitch = (
    <div className="flex items-center text-xs tracking-widest" role="group" aria-label={lang === 'th' ? 'ภาษา' : 'Language'}>
      {langButton('th', 'TH', 'ภาษาไทย')}
      <span className="text-gray-300" aria-hidden="true">|</span>
      {langButton('en', 'EN', 'English')}
    </div>
  );

  return (
    <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-onyx focus:text-white focus:px-4 focus:py-3 focus:text-sm"
    >
      {lang === 'th' ? 'ข้ามไปยังเนื้อหา' : 'Skip to content'}
    </a>
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 transition-all duration-500">
      <div className={`${CONTAINER} py-6 ${SECTION_X} flex items-center justify-between`}>
        <Link href={href('/')} className="flex items-center group" aria-label="Home">
          <Logo className="text-onyx" />
        </Link>

        <div className="hidden md:flex items-center space-x-8 lg:space-x-12 text-sm font-medium tracking-wide">
          {links.map((l) => (
            <Link
              key={l.path}
              href={href(l.path)}
              aria-current={l.active ? (l.path === '/architect' ? 'page' : 'location') : undefined}
              className={`var-font-anim pb-0.5 border-b ${l.active ? 'text-onyx border-onyx' : 'text-slate border-transparent hover:text-onyx'}`}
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
    </>
  );
}
