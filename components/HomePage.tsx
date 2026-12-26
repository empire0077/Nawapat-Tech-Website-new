'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import { FadeIn } from '@/components/FadeIn';
import { SECTION_X, SECTION_Y, CONTAINER } from '@/lib/layout';
import { 
  ArrowRight, 
  Cpu, 
  Layers, 
  Network, 
  TrendingUp 
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { KnowledgeExplorer } from '@/components/KnowledgeExplorer';
import { AdvisoryContact, BUTTON_PRIMARY, BUTTON_SECONDARY } from "@/components/AdvisoryContact";
import { BOOKING_URL } from "@/lib/contact";
import { architect, projectId, type Transformation } from '@/lib/architect';
import { DemoLink } from '@/components/DemoLink';

/** Home-page showcase: the projects named in architect.showcase, in that order. */
const showcaseProjects: Transformation[] = architect.showcase
  .map((title) => architect.transformations.find((p) => p.title === title))
  .filter((p): p is Transformation => Boolean(p));

import { homeSchema, jsonLd } from '@/lib/schema';

export function HomePage() {
  const { t, lang, href } = useLanguage();
  const th = lang === 'th';
  const tight = th ? '' : 'tracking-tight';
  const body = th ? 'leading-[1.75]' : 'leading-relaxed';

  const personSchema = homeSchema(lang);

  return (
    <main id="main" tabIndex={-1} className="min-h-screen bg-white text-onyx pt-24 overflow-hidden selection:bg-navy selection:text-white">
      {/* Insert JSON-LD Person-centric Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(personSchema) }}
      />

      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] blueprint-grid z-0" />

      {/* SECTION 1: HERO */}
      <section className={`relative pt-16 md:pt-24 pb-20 md:pb-32 ${SECTION_X} ${CONTAINER}`}>
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <FadeIn delay={0.1}>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.15] text-onyx ${tight}`}>
                {/* Keep each phrase whole so Thai never breaks mid-word; '|' allows a break with no space. */}
                {t.hero.headlineP1.split(/( |\|)/).map((part, i) =>
                  part === ' ' ? ' ' : part === '|' ? <wbr key={i} /> : (
                    <span key={i} className="whitespace-nowrap">{part}</span>
                  )
                )}
                <span className="block mt-2 text-slate font-light font-sans">
                  {t.hero.headlineP2}
                </span>
                {t.hero.headlineHighlight && (
                  <span className="block mt-2 text-navy">
                    {t.hero.headlineHighlight}
                  </span>
                )}
              </h1>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="text-base md:text-lg">
                <Link href={href('/architect')} className="font-medium text-onyx underline decoration-gray-300 underline-offset-4 hover:decoration-navy">
                  <span className="whitespace-nowrap">{architect.name[lang]}</span>
                </Link>
                <span className="text-slate"> · {architect.role[lang]}</span>
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className={`text-base sm:text-lg md:text-xl text-onyx/80 max-w-2xl ${lang === 'th' ? 'leading-[1.75]' : 'leading-relaxed'}`}>
                {t.hero.subHeadline}
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-3">
                {BOOKING_URL && (
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={BUTTON_PRIMARY}>
                    <span>{t.advisory.book}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                <Link href={href("/architect")} className={BUTTON_SECONDARY}>
                  {lang === 'th' ? 'รู้จักสถาปนิก' : 'Meet the Architect'}
                </Link>
              </div>
            </FadeIn>
          </div>
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              {/* Same treatment as the architect page: the sketch blends into the grid, its base fades out.
                  No animated wrapper here: a transform would isolate the blend and show a white box. */}
              <div className="relative w-[260px] sm:w-[320px] lg:w-full mx-auto lg:mr-0">
                <Image
                  src="/Em11.jpg"
                  alt={architect.name[lang]}
                  width={900}
                  height={1350}
                  priority
                  sizes="(min-width: 1024px) 448px, 320px"
                  className="w-full h-auto mix-blend-multiply"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PARADIGM SHIFT */}
      <section id="paradigm" className={`${SECTION_Y} ${SECTION_X} bg-slate-50 border-y border-gray-200 relative z-10 scroll-mt-20`}>
        <div className={CONTAINER}>
          <FadeIn className="max-w-3xl">
            <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium text-onyx mb-16 ${tight} [text-wrap:balance]`}>
              {t.paradigm.title} {t.paradigm.titleSub}
            </h2>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {[
              {
                key: 'old',
                label: t.paradigm.oldWorld,
                items: [
                  { icon: Layers, title: t.paradigm.staticIntel, desc: t.paradigm.staticIntelDesc },
                  { icon: TrendingUp, title: t.paradigm.complexTax, desc: t.paradigm.complexTaxDesc },
                ],
              },
              {
                key: 'new',
                label: t.paradigm.newWorld,
                items: [
                  { icon: Network, title: t.paradigm.livingAssets, desc: t.paradigm.livingAssetsDesc },
                  { icon: Cpu, title: t.paradigm.scalableJudge, desc: t.paradigm.scalableJudgeDesc },
                ],
              },
            ].map((world, w) => {
              const isNew = world.key === 'new';
              return (
                <FadeIn key={world.key} delay={0.1 + w * 0.1} className="h-full">
                  <div className={`h-full bg-white p-8 md:p-12 border ${isNew ? 'border-navy' : 'border-gray-200'}`}>
                    <p className={`text-sm font-medium ${isNew ? 'text-navy' : 'text-slate'}`}>{world.label}</p>
                    <div className="mt-8 space-y-8">
                      {world.items.map((item, i) => {
                        const Icon = item.icon;
                        return (
                          <div key={item.title} className={i > 0 ? 'pt-8 border-t border-gray-200' : ''}>
                            <h3 className="text-lg font-medium text-onyx flex items-center gap-2">
                              <Icon className={`w-4 h-4 shrink-0 ${isNew ? 'text-navy' : 'text-slate'}`} aria-hidden="true" />
                              {item.title}
                            </h3>
                            <p className={`mt-3 text-onyx/90 text-base ${body}`}>{item.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: KNOWLEDGE EXPLORER (INTEGRATING ALL 27 KNOWLEDGE TREE NODES) */}
      <KnowledgeExplorer />


      {/* SECTION 4: SHOWCASE */}
      <section id="showcase" className={`${SECTION_Y} ${SECTION_X} bg-slate-50 border-t border-gray-200 relative z-10 scroll-mt-20`}>
        <div className={CONTAINER}>
          <FadeIn className="max-w-3xl mb-16">
            <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium text-onyx ${tight}`}>
              {t.showcase.title}
            </h2>
          </FadeIn>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {showcaseProjects.map((item, i) => {
              const live = item.status !== 'development';
              return (
                <FadeIn key={item.title} delay={0.1 + i * 0.05} className="h-full">
                  {/* The title link covers the whole card; the demo link sits above it. */}
                  <article className="group relative h-full bg-white p-8 md:p-12 border border-gray-200 hover:border-onyx transition-colors flex flex-col justify-between">
                    <div>
                      <p className={`text-sm ${live ? 'text-navy font-medium' : 'text-slate'}`}>
                        {live ? t.showcase.deployed : t.showcase.inDevelopment}
                      </p>
                      <h3 className="mt-3 text-xl md:text-2xl font-medium text-onyx tracking-tight group-hover:text-navy transition-colors">
                        <Link href={href(`/architect#${projectId(item.title)}`)} className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:outline-2 after:focus-visible:outline-navy after:focus-visible:outline-offset-2">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-slate">{item.plain[lang]}</p>
                      <p className={`mt-6 text-onyx/90 text-base ${body}`}>{item.scope[lang]}</p>
                    </div>
                    <div className="pt-8 mt-8 border-t border-gray-200">
                      <p className="text-3xl font-light text-navy tabular-nums tracking-tight">{item.result[lang]}</p>
                      {item.resultNote && (
                        <p className="mt-1 text-sm text-slate">{item.resultNote[lang].split(' · ')[0]}</p>
                      )}
                      {item.demo && <DemoLink url={item.demo} className="relative z-10 mt-6" />}
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.3} className="mt-12 flex flex-col sm:flex-row gap-x-10 gap-y-4 justify-center items-center">
            <Link
              href={href('/architect')}
              className="inline-flex items-center gap-2 text-sm font-medium text-onyx hover:text-navy underline underline-offset-4 decoration-gray-300 hover:decoration-navy transition-colors"
            >
              {th ? 'ดูผลงานทั้งหมด' : 'See all programmes'}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="#advisory"
              className="inline-flex items-center gap-2 text-sm font-medium text-onyx hover:text-navy underline underline-offset-4 decoration-gray-300 hover:decoration-navy transition-colors"
            >
              {t.showcase.cta}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 5: ADVISORY */}
      <section id="advisory" className={`${SECTION_Y} ${SECTION_X} bg-white relative z-10 overflow-hidden scroll-mt-20`}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.01] blueprint-grid z-0" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <FadeIn>
            <h2 className={`text-3xl md:text-[2.5rem] font-medium text-onyx max-w-2xl mx-auto leading-tight ${tight} [text-wrap:balance]`}>
              {t.advisory.title}
            </h2>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <p className="text-onyx/80 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              {lang === 'th' 
                ? 'ร่วมสนทนากลยุทธ์เพื่อปรับสถาปัตยกรรมระดับองค์กรของคุณให้ตอบรับกับอนาคต AI แบบไร้รอยต่อ' 
                : 'Initiate a direct dialogue with Dr. Nawapat Thamchob to design an intelligent, high-resiliency digital footprint for your enterprise.'}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <AdvisoryContact />
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
