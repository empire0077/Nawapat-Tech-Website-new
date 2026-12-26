'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SECTION_X, SECTION_Y } from '@/lib/layout';
import { ArrowRight, CalendarDays, Mail } from 'lucide-react';
import { DemoLink } from '@/components/DemoLink';
import { FadeIn } from '@/components/FadeIn';
import { AdvisoryContact } from '@/components/AdvisoryContact';
import { useLanguage } from '@/i18n/LanguageContext';
import { architect, architectText, projectId } from '@/lib/architect';
import { BOOKING_URL, mailtoLink } from '@/lib/contact';
import { architectSchema, jsonLd } from '@/lib/schema';


export function ArchitectPage() {
  const { lang, t, href } = useLanguage();
  const copy = architectText[lang];
  // Tight tracking suits Latin display type; Thai needs its natural spacing.
  const tight = lang === 'en' ? 'tracking-tight' : '';
  const body = lang === 'th' ? 'leading-[1.75]' : 'leading-relaxed';

  return (
    <main id="main" tabIndex={-1} className="relative bg-white text-onyx pt-24 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(architectSchema(lang)) }} />
      {/* HERO: the portrait sketch drawn straight onto the blueprint grid */}
      <section className={`relative ${SECTION_X} pt-12 md:pt-20 pb-20 md:pb-28`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 blueprint-grid opacity-[0.05] pointer-events-none [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        />
        <div className="relative max-w-screen-2xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <h1 className={`text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.05] font-medium ${tight} text-onyx`}>
              {/* Keep each name part whole: Thai has no spaces inside words, so a browser may split a surname. */}
              {architect.name[lang].split(' ').map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && ' '}
                  <span className="whitespace-nowrap">{part}</span>
                </Fragment>
              ))}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate">{architect.role[lang]}</p>

            <p className={`mt-10 max-w-[34ch] text-2xl md:text-[1.75rem] font-light text-onyx ${body} [text-wrap:balance]`}>
              “{architect.thesis[lang]}”
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              {BOOKING_URL && (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-onyx text-white text-sm font-medium hover:bg-navy transition-colors"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  {copy.book}
                </a>
              )}
              <a
                href={mailtoLink(t.advisory.emailSubject, t.advisory.emailBody)}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-onyx/25 text-onyx text-sm font-medium hover:border-onyx transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {copy.email}
              </a>
            </div>

            <ul className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-sm text-slate tabular-nums">
              {architect.proof[lang].map((item) => (
                <li key={item} className="sm:before:content-['·'] sm:before:mr-6 sm:before:text-gray-300 sm:first:before:content-none">
                  {item}
                </li>
              ))}
            </ul>

            <dl className="mt-10 pt-8 border-t border-gray-200 grid gap-3 max-w-xl">
              <dt className="text-sm text-slate">{copy.credentials}</dt>
              {architect.credentials.map((c) => (
                <dd key={c.degree.en} className="text-base text-onyx">
                  {c.degree[lang]}
                  {/* Each part stays whole: Thai institution names must not break mid-word. */}
                  {[c.institution?.[lang], c.year?.[lang]].filter(Boolean).map((part) => (
                    <span key={part} className="text-slate">
                      {' · '}
                      <span className="whitespace-nowrap">{part}</span>
                    </span>
                  ))}
                </dd>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            {/* multiply lets the grid show through the sketch's white ground; the gradient fades its base */}
            <div className="relative w-[260px] sm:w-[300px] lg:w-full lg:max-w-[420px]">
              <Image
                src="/Em11.jpg"
                alt={architect.name[lang]}
                width={900}
                height={1350}
                priority
                sizes="(min-width: 1024px) 420px, 300px"
                className="w-full h-auto mix-blend-multiply"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-white" />
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS: a schedule of programmes and outcomes */}
      <section id="transformations" className={`scroll-mt-20 ${SECTION_Y} ${SECTION_X} bg-slate-50 border-y border-gray-200`}>
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn className="max-w-2xl">
            <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium ${tight}`}>{copy.transformations}</h2>
            <p className={`mt-4 text-base md:text-lg text-slate ${body}`}>{copy.transformationsIntro}</p>
          </FadeIn>

          <div className="mt-14">
            <div className="hidden md:grid grid-cols-12 gap-8 pb-4 text-sm text-slate">
              <span className="col-span-4">{copy.colInitiative}</span>
              <span className="col-span-5">{copy.colScope}</span>
              <span className="col-span-3 text-right">{copy.colResult}</span>
            </div>
            <ol>
              {architect.transformations.map((item) => (
                <li key={item.title} id={projectId(item.title)} className="grid md:grid-cols-12 gap-3 md:gap-8 py-8 border-t border-gray-300 scroll-mt-28">
                  <div className="md:col-span-4">
                    <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate">{item.plain[lang]}</p>
                    {item.demo && <DemoLink url={item.demo} className="mt-3" />}
                    {(item.org || item.year) && (
                      <p className="mt-1 text-sm text-slate">
                        {[item.org?.[lang], item.year].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                  <p className={`md:col-span-5 text-base text-onyx/90 ${body}`}>{item.scope[lang]}</p>
                  <div className="md:col-span-3 md:text-right">
                    <p className="text-3xl md:text-4xl font-medium tabular-nums tracking-tight text-navy">
                      {item.result[lang]}
                    </p>
                    {item.resultNote && <p className="mt-1 text-sm text-slate">{item.resultNote[lang]}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS: sticky heading, one continuous timeline */}
      <section className={`${SECTION_Y} ${SECTION_X}`}>
        <div className="max-w-screen-2xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium ${tight}`}>{copy.publications}</h2>
              <p className={`mt-4 text-base md:text-lg text-slate ${body}`}>{copy.publicationsIntro}</p>
            </div>
          </div>

          <ol className="md:col-span-8 border-l border-gray-300">
            {architect.publications.map((pub, i) => (
              <li key={pub.title} className="pl-8 md:pl-12 py-10 first:pt-0 last:pb-0 border-t border-gray-200 first:border-t-0">
                <FadeIn delay={i * 0.06} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 md:-left-12 top-1.5 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-navy ring-4 ring-white"
                  />
                  <p className="text-sm text-slate">
                    {[copy.kind[pub.kind], pub.venue, pub.year].filter(Boolean).join(' · ')}
                  </p>
                  <h3
                    lang={pub.titleLang}
                    className={`mt-2 font-medium text-onyx [text-wrap:balance] ${
                      pub.kind === 'book' ? 'text-2xl md:text-3xl leading-snug' : 'text-xl leading-snug'
                    }`}
                  >
                    {pub.title}
                  </h3>
                  {pub.summary && <p className={`mt-2 text-base text-slate ${body}`}>{pub.summary[lang]}</p>}
                  {pub.href && (
                    <Link
                      href={href(pub.href)}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
                    >
                      {copy.read}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COURSES: the strongest proof, given room */}
      <section className={`${SECTION_Y} ${SECTION_X} bg-slate-50 border-y border-gray-200`}>
        <div className="max-w-screen-2xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16 items-end">
          <FadeIn className="md:col-span-5">
            <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium ${tight}`}>{copy.courses}</h2>
            <p className={`mt-4 max-w-prose text-base md:text-lg text-slate ${body}`}>{copy.coursesBody}</p>
          </FadeIn>
          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            {[
              { value: architect.courses.ai, label: copy.aiCohorts },
              { value: architect.courses.automation, label: copy.automationCohorts },
            ].map((s) => (
              <div key={s.label} className="border-t border-onyx pt-6">
                <p className="text-6xl md:text-7xl font-light tabular-nums tracking-tight text-onyx">{s.value}</p>
                <p className="mt-2 text-base text-slate">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING: the next step */}
      <section className={`${SECTION_Y} ${SECTION_X}`}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium ${tight} [text-wrap:balance]`}>
            {copy.ctaTitle}
          </h2>
          <p className={`mt-4 mb-12 text-base md:text-lg text-slate ${body} [text-wrap:balance]`}>{copy.ctaBody}</p>
          <AdvisoryContact />
          <Link
            href={href('/#knowledge-network')}
            className="mt-10 inline-flex items-center gap-2 text-sm text-slate hover:text-onyx underline underline-offset-4 decoration-gray-300"
          >
            {lang === 'th' ? 'สำรวจโครงข่ายองค์ความรู้' : 'Explore the knowledge network'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
