'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { articles } from '@/lib/articles';
import { Layers, Cpu, Globe, Sliders, ArrowRight } from 'lucide-react';
import { SECTION_X, SECTION_Y, CONTAINER } from '@/lib/layout';

export function KnowledgeExplorer() {
  const { lang, href } = useLanguage();
  const th = lang === 'th';

  // Filter articles by category
  const getCategoryArticles = (cat: string) => articles.filter(a => a.category === cat);

  const categories = [
    {
      id: 'enterprise-architecture',
      icon: Layers,
      titleEn: 'Enterprise Architecture',
      titleTh: 'โครงสร้างสถาปัตยกรรมองค์กร (Knowledge Tree)',
      descEn: 'The structural core of the enterprise, defining capabilities, data, systems, and security matrices.',
      descTh: 'รากฐานสถาปัตยกรรมระดับองค์กรที่ควบคุม ทิศทางธุรกิจ เทคโนโลยี ข้อมูล และความปลอดภัยแบบบูรณาการ',
    },
    {
      id: 'frameworks',
      icon: Sliders,
      titleEn: 'Strategic Frameworks',
      titleTh: 'กรอบกลยุทธ์การตัดสินใจ (Frameworks)',
      descEn: 'Proprietary models for assessing feasibility, organizational speed, and predictive future states.',
      descTh: 'ตัวแบบสถาปัตยกรรมเพื่อประเมินความพร้อมเทคโนโลยี โครงสร้างพีระมิดปฏิบัติการ และการมองอนาคต',
    },
    {
      id: 'ai',
      icon: Cpu,
      titleEn: 'Artificial Intelligence Layer',
      titleTh: 'โครงข่ายปัญญาประดิษฐ์ประยุกต์ (AI)',
      descEn: 'Scaling machine intelligence securely from isolated prompts to autonomous multi-agent networks.',
      descTh: 'การยกระดับสมรรถนะปัญญาประดิษฐ์ ตั้งแต่ระบบปัญญาประดิษฐ์สร้างสรรค์ ไปจนถึงระบบตัวแทนอิสระ',
    },
    {
      id: 'digital-transformation',
      icon: Globe,
      titleEn: 'Digital Transformation Layer',
      titleTh: 'โครงสร้างเปลี่ยนผ่านสู่ดิจิทัล (Transformation)',
      descEn: 'Translating cognitive technology into high-impact industries: government, utilities, and SCADA systems.',
      descTh: 'การนำเทคโนโลยีดิจิทัลและสมาร์ทกริดไปใช้จริงในภาคอุตสาหกรรม สาธารณูปโภค และงานบริการภาครัฐ',
    }
  ];

  // Specific connected path requested by user:
  // Enterprise Architecture -> AI Architecture -> Enterprise AI -> Agentic AI -> AI Governance -> Digital Transformation -> Enterprise Systems
  const connectedPath = [
    { slug: 'business', cat: 'enterprise-architecture', titleEn: 'Business Architecture', titleTh: 'สถาปัตยกรรมธุรกิจ' },
    { slug: 'ai-architecture', cat: 'enterprise-architecture', titleEn: 'AI Architecture', titleTh: 'สถาปัตยกรรมปัญญาประดิษฐ์' },
    { slug: 'enterprise-ai', cat: 'ai', titleEn: 'Enterprise AI', titleTh: 'ปัญญาประดิษฐ์ระดับองค์กร' },
    { slug: 'agentic-ai', cat: 'ai', titleEn: 'Agentic AI', titleTh: 'ระบบตัวแทนอัจฉริยะ' },
    { slug: 'ai-governance', cat: 'ai', titleEn: 'AI Governance', titleTh: 'การกำกับดูแลปัญญาประดิษฐ์' },
    { slug: 'government', cat: 'digital-transformation', titleEn: 'Digital Transformation', titleTh: 'การเปลี่ยนผ่านสู่ดิจิทัล' },
    { slug: 'scada', cat: 'digital-transformation', titleEn: 'Enterprise Systems', titleTh: 'ระบบเครือข่ายอุตสาหกรรม' }
  ];

  return (
    <section id="knowledge-network" className={`${SECTION_Y} ${SECTION_X} bg-white border-t border-gray-200 relative z-10 scroll-mt-20`}>
      <div className={`${CONTAINER} space-y-16`}>

        <div className="max-w-3xl">
          <h2 className={`text-3xl md:text-[2.5rem] leading-tight font-medium text-onyx ${th ? '' : 'tracking-tight'}`}>
            {th ? 'โครงข่ายความรู้สถาปัตยกรรมอัจฉริยะ' : 'Cognitive Knowledge Network'}
          </h2>
          <p className={`mt-4 max-w-[65ch] text-base md:text-lg text-slate font-light ${th ? 'leading-[1.75]' : 'leading-relaxed'}`}>
            {th
              ? 'ระบบนิเวศความรู้องค์รวมที่มีชีวิต ทุกบทความถูกจัดตำแหน่งตามหลักวิชาชีพและเชื่อมต่อกันเป็นเครือข่ายใยแมงมุมเชิงความหมาย (Semantic Graph) เพื่อปูทางสู่ความชาญฉลาดในระดับเอ็นเตอร์ไพรส์'
              : 'A living, interconnected knowledge ecosystem. Every concept operates as a logical node mapped under professional guidelines, ensuring a semantic web of actionable enterprise architectures.'}
          </p>
        </div>

        {/* Suggested reading path: one row, read left to right */}
        <div>
          <h3 className="text-base font-medium text-onyx pb-3 border-b border-onyx">
            {th ? 'เส้นทางการอ่านที่แนะนำ' : 'Suggested reading path'}
          </h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-7 border-l border-gray-200 lg:border-l-0">
            {connectedPath.map((node, index) => (
              <li key={node.slug} className="lg:border-l border-gray-200 first:lg:border-l-0">
                <Link
                  href={href(`/${node.cat}/${node.slug}`)}
                  className="group flex lg:flex-col gap-3 lg:gap-2 h-full px-4 py-4 lg:py-5 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm text-navy tabular-nums">{index + 1}</span>
                  <span className="text-sm text-onyx group-hover:text-navy transition-colors">
                    {th ? node.titleTh : node.titleEn}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        {/* Layers */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            const catArticles = getCategoryArticles(cat.id);
            const first = catArticles[0];
            return (
              <div key={cat.id} className="border border-gray-200 bg-slate-50/50 p-8 sm:p-10 flex flex-col justify-between">
                <div className="space-y-6">
                  <CatIcon className="w-5 h-5 text-navy" aria-hidden="true" />
                  <div className="space-y-2">
                    <h3 className={`text-lg sm:text-xl font-medium text-onyx ${th ? '' : 'tracking-tight'}`}>
                      {first ? (
                        <Link href={href(`/${cat.id}/${first.slug}`)} className="hover:text-navy transition-colors">
                          {th ? cat.titleTh : cat.titleEn}
                        </Link>
                      ) : (th ? cat.titleTh : cat.titleEn)}
                    </h3>
                    <p className={`text-slate text-sm sm:text-base font-light ${th ? 'leading-[1.75]' : 'leading-relaxed'}`}>
                      {th ? cat.descTh : cat.descEn}
                    </p>
                  </div>
                  <ul className="pt-2 flex flex-wrap gap-2">
                    {catArticles.map((art) => (
                      <li key={art.slug}>
                        <Link
                          href={href(`/${cat.id}/${art.slug}`)}
                          className="inline-block px-3 py-1.5 text-sm bg-white text-onyx border border-gray-200 hover:border-onyx hover:text-navy transition-colors"
                        >
                          {th ? art.titleTh.split(' (')[0] : art.titleEn}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-8 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <span className="text-slate tabular-nums">{th ? `${catArticles.length} บทความ` : `${catArticles.length} articles`}</span>
                  {first && (
                    <Link href={href(`/${cat.id}/${first.slug}`)} className="inline-flex items-center gap-2 font-medium text-onyx hover:text-navy underline underline-offset-4 decoration-gray-300 hover:decoration-navy transition-colors">
                      {th ? 'เริ่มอ่านบทความแรก' : 'Start with the first article'}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
