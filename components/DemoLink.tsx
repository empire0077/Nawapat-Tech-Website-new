'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { architectText } from '@/lib/architect';

/** Link to a project's live demo, opened in a new tab: label, then the bare domain. */
export function DemoLink({ url, className = '' }: { url: string; className?: string }) {
  const { lang } = useLanguage();
  const copy = architectText[lang];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/demo inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}
    >
      <span className="inline-flex items-center gap-1 font-medium text-navy underline underline-offset-4 decoration-navy/30 group-hover/demo:decoration-navy transition-colors">
        {copy.demo}
        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap text-slate">{url.replace(/^https:\/\//, '')}</span>
      <span className="sr-only">{copy.newTab}</span>
    </a>
  );
}
