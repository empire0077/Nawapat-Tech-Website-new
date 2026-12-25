'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { langFromPath, localizePath } from '@/i18n/locale';
import { BUTTON_PRIMARY } from '@/components/AdvisoryContact';
import { SECTION_X } from '@/lib/layout';

const copy = {
  en: {
    title: 'Page not found',
    body: 'This page doesn’t exist or has moved.',
    home: 'Back to home',
    other: 'Or go to',
    links: [
      { path: '/architect', label: 'The Architect' },
      { path: '/#knowledge-network', label: 'Knowledge network' },
      { path: '/#advisory', label: 'Book a call' },
    ],
  },
  th: {
    title: 'ไม่พบหน้านี้',
    body: 'หน้านี้ไม่มีอยู่หรือถูกย้ายไปแล้ว',
    home: 'กลับหน้าแรก',
    other: 'หรือไปที่',
    links: [
      { path: '/architect', label: 'สถาปนิก' },
      { path: '/#knowledge-network', label: 'โครงข่ายองค์ความรู้' },
      { path: '/#advisory', label: 'นัดเวลาคุย' },
    ],
  },
};

/** 404 page: Thai-first on /th URLs, English otherwise; shows the address that failed. */
export function NotFoundView() {
  const pathname = usePathname() || '/';
  const lang = langFromPath(pathname);
  const c = copy[lang];
  const th = lang === 'th';

  return (
    <main id="main" tabIndex={-1} className={`min-h-screen bg-white text-onyx pt-40 pb-24 ${SECTION_X} relative`}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] blueprint-grid" />
      <div className="relative max-w-2xl">
        <p className="text-sm text-slate tabular-nums">404</p>
        <h1 className={`mt-3 text-4xl md:text-5xl font-medium leading-tight ${th ? '' : 'tracking-tight'}`}>{c.title}</h1>
        <p className={`mt-4 text-lg text-slate ${th ? 'leading-[1.75]' : 'leading-relaxed'}`}>{c.body}</p>
        <p className="mt-2 font-mono text-sm text-slate break-all">{pathname}</p>

        <Link href={localizePath(lang, '/')} className={`${BUTTON_PRIMARY} mt-10`}>
          {c.home}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>

        <p className="mt-12 text-sm text-slate">{c.other}</p>
        <ul className="mt-2 border-t border-gray-200 max-w-sm">
          {c.links.map((l) => (
            <li key={l.path} className="border-b border-gray-200">
              <Link href={localizePath(lang, l.path)} className="flex items-center justify-between py-3 text-base text-onyx hover:text-navy transition-colors">
                {l.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
