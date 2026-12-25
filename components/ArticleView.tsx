'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { Article, articles, articleDates } from '@/lib/articles';
import { articleSchema, jsonLd } from '@/lib/schema';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { architect } from '@/lib/architect';
import { ContactButtons } from '@/components/AdvisoryContact';
import { SECTION_X, CONTAINER } from '@/lib/layout';

interface ArticleViewProps {
  article: Article;
}

export function ArticleView({ article }: ArticleViewProps) {
  const { lang, href } = useLanguage();
  const schemaJson = articleSchema(article, lang);

  const title = lang === 'th' ? article.titleTh : article.titleEn;
  const excerpt = lang === 'th' ? article.excerptTh : article.excerptEn;
  const dates = articleDates(article);
  // UTC so the server-rendered and hydrated dates always match; th-TH gives Buddhist-era years.
  const fmt = (iso: string) =>
    new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  const sections = lang === 'th' ? article.sectionsTh : article.sectionsEn;
  const subCategory = lang === 'th' ? article.subCategory.th : article.subCategory.en;

  // Related articles: a slug can exist in two categories (e.g. enterprise-ai),
  // so take one match per slug, preferring this article's own category.
  // "category/slug" entries are matched exactly.
  const relatedArticles = article.relatedSlugs
    .map((ref) => {
      if (ref.includes('/')) return articles.find((a) => `${a.category}/${a.slug}` === ref);
      const matches = articles.filter((a) => a.slug === ref);
      return matches.find((a) => a.category === article.category) ?? matches[0];
    })
    .filter((a): a is (typeof articles)[number] => Boolean(a));

  const series = articles.filter((a) => a.category === article.category);
  const th = lang === 'th';
  const tight = th ? '' : 'tracking-tight';
  const body = th ? 'leading-[1.75]' : 'leading-relaxed';
  const pathOf = (ref: string) => (ref.includes('/') ? `/${ref}` : `/${article.category}/${ref}`);

  return (
    <main className="min-h-screen bg-white text-onyx pt-28 pb-24 selection:bg-navy selection:text-white relative">
      {/* Insert JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schemaJson) }}
      />

      <div className="absolute inset-0 pointer-events-none opacity-[0.01] blueprint-grid z-0" />

      <div className={`${CONTAINER} ${SECTION_X} relative z-10`}>
        {/* Breadcrumb */}
        <nav aria-label={th ? 'เส้นทาง' : 'Breadcrumb'} className="mb-10 flex flex-wrap items-center gap-2 text-sm text-slate">
          <Link href={href('/')} className="hover:text-onyx transition-colors">{th ? 'หน้าแรก' : 'Home'}</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link href={href('/#knowledge-network')} className="hover:text-onyx transition-colors">{subCategory}</Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-onyx truncate max-w-[16rem] sm:max-w-md" aria-current="page">{title}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* MAIN COLUMN */}
          <article className="lg:col-span-8">
            <header className="space-y-6">
              <h1 className={`text-3xl sm:text-4xl md:text-5xl font-medium text-onyx leading-[1.15] ${tight} [text-wrap:balance]`}>
                {title}
              </h1>
              <p className={`text-lg md:text-xl text-slate font-light ${body}`}>
                {excerpt}
              </p>
              <p className="text-sm text-slate">
                {lang === 'th' ? 'เผยแพร่ ' : 'Published '}
                <time dateTime={dates.published}>{fmt(dates.published)}</time>
                {dates.modified !== dates.published && (
                  <>
                    {lang === 'th' ? ' · ปรับปรุง ' : ' · Updated '}
                    <time dateTime={dates.modified}>{fmt(dates.modified)}</time>
                  </>
                )}
              </p>
            </header>

            <hr className="my-12 border-gray-200" />

            <div className="space-y-12 max-w-[68ch]">
              {sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className={`text-xl sm:text-2xl font-medium text-onyx ${tight}`}>
                    {section.heading}
                  </h2>
                  <p className={`text-base text-slate font-light ${body}`}>
                    {section.body}
                  </p>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-3 pt-2">
                      {section.bullets.map((bullet, bIdx) => {
                        const parts = bullet.split(':');
                        return (
                          <li key={bIdx} className={`flex items-start gap-3 text-base text-slate font-light ${body}`}>
                            <span className="mt-[0.7em] w-1.5 h-1.5 bg-onyx shrink-0" aria-hidden="true" />
                            <div>
                              {parts.length > 1 ? (
                                <>
                                  <strong className="font-medium text-onyx">{parts[0]}:</strong>
                                  {parts.slice(1).join(':')}
                                </>
                              ) : (
                                bullet
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* AUTHOR + NEXT STEP */}
            <aside className="mt-16 border-t border-onyx pt-10">
              <div className="flex items-start gap-5">
                <Link href={href('/architect')} className="shrink-0">
                  <Image
                    src="/Em11.jpg"
                    alt={architect.name[lang]}
                    width={72}
                    height={72}
                    className="w-[72px] h-[72px] object-cover object-top bg-slate-50 border border-gray-200"
                  />
                </Link>
                <div>
                  <p className="text-base font-medium text-onyx">
                    <Link href={href('/architect')} className="hover:text-navy underline-offset-4 hover:underline">
                      {architect.name[lang]}
                    </Link>
                  </p>
                  <p className="mt-1 text-sm text-slate">{architect.role[lang]}</p>
                </div>
              </div>
              <h2 className={`mt-10 text-2xl md:text-3xl font-medium text-onyx leading-tight ${tight} [text-wrap:balance]`}>
                {th ? 'ปรึกษาเรื่องนี้กับ ดร. นวภัทร์' : 'Discuss this with Dr. Nawapat'}
              </h2>
              <p className={`mt-3 text-base text-slate ${body}`}>
                {th
                  ? 'นัดเวลาคุยเพื่อดูว่าแนวคิดนี้ใช้กับสถาปัตยกรรมขององค์กรคุณได้อย่างไร'
                  : 'Book a conversation to see how this applies to your organisation’s architecture.'}
              </p>
              <ContactButtons className="mt-8" />
            </aside>

            {/* PREVIOUS / NEXT */}
            <nav aria-label={th ? 'บทความก่อนหน้าและถัดไป' : 'Previous and next articles'} className="mt-16 pt-8 border-t border-gray-200 grid sm:grid-cols-2 gap-6">
              {article.prevSlug ? (
                <Link
                  href={href(pathOf(article.prevSlug))}
                  className="group flex flex-col p-5 border border-gray-200 hover:border-onyx transition-colors text-left"
                >
                  <span className="text-sm text-slate mb-1 flex items-center gap-1.5">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
                    {th ? 'บทความก่อนหน้า' : 'Previous article'}
                  </span>
                  <span className="text-base font-medium text-onyx group-hover:text-navy transition-colors">
                    {th ? article.prevTitle.th : article.prevTitle.en}
                  </span>
                </Link>
              ) : <div aria-hidden="true" />}

              {article.nextSlug ? (
                <Link
                  href={href(pathOf(article.nextSlug))}
                  className="group flex flex-col p-5 border border-gray-200 hover:border-onyx transition-colors text-right items-end"
                >
                  <span className="text-sm text-slate mb-1 flex items-center gap-1.5">
                    {th ? 'บทความถัดไป' : 'Next article'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                  <span className="text-base font-medium text-onyx group-hover:text-navy transition-colors">
                    {th ? article.nextTitle.th : article.nextTitle.en}
                  </span>
                </Link>
              ) : <div aria-hidden="true" />}
            </nav>
          </article>

          {/* SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-12">
            <section>
              <h2 className="text-base font-medium text-onyx pb-3 border-b border-onyx">
                {th ? `บทความในชุด ${subCategory}` : `In this series: ${subCategory}`}
              </h2>
              <ol className="mt-2">
                {series.map((a, i) => {
                  const current = a.slug === article.slug;
                  const t = th ? a.titleTh : a.titleEn;
                  return (
                    <li key={a.slug} className="border-b border-gray-200">
                      {current ? (
                        <span aria-current="page" className="flex gap-3 py-3 text-sm font-medium text-onyx">
                          <span className="w-5 shrink-0 tabular-nums text-navy">{i + 1}</span>
                          <span>{t}</span>
                        </span>
                      ) : (
                        <Link href={href(`/${a.category}/${a.slug}`)} className="flex gap-3 py-3 text-sm text-slate hover:text-onyx transition-colors">
                          <span className="w-5 shrink-0 tabular-nums">{i + 1}</span>
                          <span>{t}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>

            {relatedArticles.length > 0 && (
              <section>
                <h2 className="text-base font-medium text-onyx pb-3 border-b border-onyx">
                  {th ? 'บทความที่เกี่ยวข้อง' : 'Related articles'}
                </h2>
                <ul className="mt-2">
                  {relatedArticles.map((relArt) => (
                    <li key={`${relArt.category}/${relArt.slug}`} className="border-b border-gray-200">
                      <Link href={href(`/${relArt.category}/${relArt.slug}`)} className="block py-3 group">
                        <span className="block text-xs text-slate">{relArt.subCategory[lang]}</span>
                        <span className="block mt-0.5 text-sm text-onyx group-hover:text-navy transition-colors line-clamp-2">
                          {th ? relArt.titleTh : relArt.titleEn}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
