'use client';

import { useLanguage } from '@/i18n/LanguageContext';
import { absoluteUrl } from "@/i18n/locale";
import { FadeIn } from '@/components/FadeIn';
import { Parallax } from '@/components/Parallax';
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
import { architect, type Transformation } from '@/lib/architect';
import { Bot, ClipboardCheck, Gauge, Library, type LucideIcon } from 'lucide-react';

/** Home-page showcase: the projects named in architect.showcase, in that order. */
const showcaseProjects: Transformation[] = architect.showcase
  .map((title) => architect.transformations.find((p) => p.title === title))
  .filter((p): p is Transformation => Boolean(p));

const showcaseIcons: Record<string, LucideIcon> = {
  'AI Readiness Assessment Platform': Gauge,
  'Competency 360 System': ClipboardCheck,
  'RPA Center of Excellence': Bot,
  'AI Prompt Management': Library,
};
import { articles, generatePersonSchema } from '@/lib/articles';

export function HomePage() {
  const { t, lang, href } = useLanguage();

  const absoluteArticles = articles.map(art => ({
    title: lang === 'th' ? art.titleTh : art.titleEn,
    url: absoluteUrl(lang, `/${art.category}/${art.slug}`)
  }));
  const personSchema = generatePersonSchema(absoluteArticles);

  return (
    <main className="min-h-screen bg-white text-onyx pt-24 overflow-hidden selection:bg-navy selection:text-white">
      {/* Insert JSON-LD Person-centric Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Background blueprint grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] blueprint-grid z-0" />

      {/* SECTION 1: HERO */}
      <section className="relative z-10 pt-24 pb-32 px-8 md:px-16 lg:px-24 max-w-screen-2xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <FadeIn delay={0.1}>
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.15] text-onyx ${lang === 'en' ? 'tracking-tight' : ''}`}>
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
                  <span className="block mt-2 text-onyx underline decoration-1 underline-offset-8">
                    {t.hero.headlineHighlight}
                  </span>
                )}
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base sm:text-lg md:text-xl text-slate leading-relaxed max-w-2xl font-light">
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
            <FadeIn delay={0.4} direction="left" className="w-full max-w-md">
              <div className="relative w-full aspect-[4/5] bg-slate-50 rounded-lg border border-gray-100 shadow-sm overflow-hidden">
                {/* Portrait Image of the architect */}
                <Image 
                  src="/Em11.jpg" 
                  alt="Dr. Nawapat Thamchob" 
                  fill
                  priority
                  className="object-cover rounded-lg z-20" 
                  referrerPolicy="no-referrer"
                />

              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE PARADIGM SHIFT */}
      <section id="paradigm" className="py-32 px-8 md:px-16 lg:px-24 bg-slate-50 border-y border-gray-100 relative z-10">
        <div className="max-w-screen-2xl mx-auto">
          <Parallax offset={15}>
            <FadeIn className="max-w-3xl">
              <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium text-onyx mb-16 ${lang === 'en' ? 'tracking-tight' : ''} [text-wrap:balance]`}>
                {t.paradigm.title} {t.paradigm.titleSub}
              </h2>
            </FadeIn>
          </Parallax>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* The Old World */}
            <FadeIn delay={0.1} className="space-y-8 bg-white p-10 md:p-12 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center space-x-3 text-red-500 font-mono text-xs tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span>{t.paradigm.oldWorld}</span>
              </div>
              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-onyx flex items-center gap-2">
                    <Layers className="w-4 h-4 text-slate" />
                    {t.paradigm.staticIntel}
                  </h3>
                  <p className="text-slate text-sm leading-relaxed font-light">
                    {t.paradigm.staticIntelDesc}
                  </p>
                </div>
                <hr className="border-gray-100" />
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-onyx flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-slate rotate-90" />
                    {t.paradigm.complexTax}
                  </h3>
                  <p className="text-slate text-sm leading-relaxed font-light">
                    {t.paradigm.complexTaxDesc}
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* The New World */}
            <FadeIn delay={0.2} className="space-y-8 bg-white p-10 md:p-12 border border-onyx/20 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-500/5 to-transparent pointer-events-none" />
              <div className="flex items-center space-x-3 text-emerald-600 font-mono text-xs tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span>{t.paradigm.newWorld}</span>
              </div>
              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-onyx flex items-center gap-2">
                    <Network className="w-4 h-4 text-emerald-600" />
                    {t.paradigm.livingAssets}
                  </h3>
                  <p className="text-slate text-sm leading-relaxed font-light">
                    {t.paradigm.livingAssetsDesc}
                  </p>
                </div>
                <hr className="border-gray-100" />
                <div className="space-y-3">
                  <h3 className="text-lg font-medium text-onyx flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-emerald-600" />
                    {t.paradigm.scalableJudge}
                  </h3>
                  <p className="text-slate text-sm leading-relaxed font-light">
                    {t.paradigm.scalableJudgeDesc}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SECTION 3: KNOWLEDGE EXPLORER (INTEGRATING ALL 27 KNOWLEDGE TREE NODES) */}
      <KnowledgeExplorer />


      {/* SECTION 4: SHOWCASE */}
      <section id="showcase" className="py-32 px-8 md:px-16 lg:px-24 bg-slate-50 border-t border-gray-100 relative z-10">
        <div className="max-w-screen-2xl mx-auto">
          <Parallax offset={15}>
            <FadeIn className="max-w-3xl mb-16">
              <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium text-onyx ${lang === 'en' ? 'tracking-tight' : ''}`}>
                {t.showcase.title}
              </h2>
            </FadeIn>
          </Parallax>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {showcaseProjects.map((item, i) => {
              const Icon = showcaseIcons[item.title] ?? Layers;
              const live = item.status !== 'development';
              return (
                <FadeIn key={item.title} delay={0.1 + i * 0.05} className="h-full">
                  <div className="h-full bg-white p-10 md:p-12 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="w-10 h-10 flex items-center justify-center border border-gray-100 bg-slate-50">
                        <Icon className="w-4 h-4 text-slate" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-medium text-onyx tracking-tight">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate">{item.plain[lang]}</p>
                      </div>
                      <p className="text-slate text-sm leading-relaxed font-light">{item.scope[lang]}</p>
                    </div>
                    <div className="pt-8 mt-8 border-t border-gray-100 flex items-end justify-between gap-6">
                      <div>
                        <p className="text-2xl font-medium text-navy tabular-nums">{item.result[lang]}</p>
                        {item.resultNote && (
                          <p className="mt-1 text-xs text-slate">{item.resultNote[lang].split(' · ')[0]}</p>
                        )}
                      </div>
                      <span className={`shrink-0 text-xs font-mono uppercase tracking-wider ${live ? 'text-emerald-600 font-semibold' : 'text-slate'}`}>
                        {live ? t.showcase.deployed : t.showcase.inDevelopment}
                      </span>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.3} className="mt-12 text-center">
            <Link
              href="#advisory"
              className="inline-flex items-center text-sm font-medium text-onyx hover:text-navy underline underline-offset-4 decoration-gray-300 hover:decoration-navy transition-colors"
            >
              <span>{t.showcase.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 inline" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 5: ADVISORY */}
      <section id="advisory" className="py-32 px-8 md:px-16 lg:px-24 bg-white relative z-10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.01] blueprint-grid z-0" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <FadeIn>
            <h2 className={`text-3xl md:text-[2.5rem] font-medium text-onyx max-w-2xl mx-auto leading-tight ${lang === 'en' ? 'tracking-tight' : ''} [text-wrap:balance]`}>
              {t.advisory.title}
            </h2>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <p className="text-slate text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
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
