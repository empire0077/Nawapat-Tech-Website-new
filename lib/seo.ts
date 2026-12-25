import type { Metadata } from 'next';
import type { Language } from '@/i18n/dictionaries';
import { absoluteUrl, SITE_URL } from '@/i18n/locale';
import { Article, articles } from './articles';

const SITE_NAME = 'Nawapat Tech';
const TITLE_MAX = 60;

/** Share image for a page, generated at build time by app/og/[...path]/route.tsx.
 *  '/' → '/og/en/home.png', '/ai/x' → '/og/th/ai/x.png' */
export function ogImagePath(lang: Language, pagePath: string): string {
  const key = pagePath === '/' ? 'home' : pagePath.replace(/^\//, '');
  return `/og/${lang}/${key}.png`;
}

export const siteText = {
  en: {
    title: 'Nawapat Thamchob | AI Strategy | Enterprise Architecture',
    description:
      'Dr. Nawapat Thamchob, Enterprise Architect and AI Strategist: AI architecture, enterprise architecture, digital transformation and intelligent systems.',
    architectTitle: 'The Architect | Dr. Nawapat Thamchob',
    architectDescription:
      'Background, research and enterprise transformation work of Dr. Nawapat Thamchob, Enterprise Architect and AI Strategist.',
    privacyTitle: 'Privacy Policy | Nawapat Tech',
    privacyDescription:
      'What nawapat.tech collects, why, which service providers are involved, and your rights under Thailand’s Personal Data Protection Act (PDPA).',
  },
  th: {
    title: 'ดร. นวภัทร์ ธรรมชอบ | กลยุทธ์ AI | สถาปัตยกรรมองค์กร',
    description:
      'ดร. นวภัทร์ ธรรมชอบ สถาปนิกองค์กร (Enterprise Architect) ผู้เชี่ยวชาญด้านสถาปัตยกรรม AI สถาปัตยกรรมระดับองค์กร การเปลี่ยนผ่านสู่ดิจิทัล และระบบองค์กรอัจฉริยะ',
    architectTitle: 'สถาปนิก | ดร. นวภัทร์ ธรรมชอบ',
    architectDescription:
      'ประวัติ งานวิจัย และผลงานการเปลี่ยนผ่านองค์กรของ ดร. นวภัทร์ ธรรมชอบ สถาปนิกองค์กรและนักวางกลยุทธ์ AI',
    privacyTitle: 'นโยบายความเป็นส่วนตัว | Nawapat Tech',
    privacyDescription:
      'ข้อมูลที่ nawapat.tech เก็บ เหตุผลที่เก็บ ผู้ให้บริการที่เกี่ยวข้อง และสิทธิของคุณตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
  },
} as const;

type PageSeo = {
  lang: Language;
  /** Language-neutral path, e.g. '/', '/architect', '/ai/agentic-ai'. */
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
};

export function buildMetadata({ lang, path, title, description, type = 'website' }: PageSeo): Metadata {
  const url = absoluteUrl(lang, path);
  const image = ogImagePath(lang, path);
  const imageAlt = title.split(' | ')[0];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl('en', path),
        th: absoluteUrl('th', path),
        'x-default': absoluteUrl('en', path),
      },
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: lang === 'th' ? 'th_TH' : 'en_US',
      alternateLocale: lang === 'th' ? 'en_US' : 'th_TH',
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

export function homeMetadata(lang: Language): Metadata {
  const t = siteText[lang];
  return buildMetadata({ lang, path: '/', title: t.title, description: t.description });
}

export function architectMetadata(lang: Language): Metadata {
  const t = siteText[lang];
  return buildMetadata({ lang, path: '/architect', title: t.architectTitle, description: t.architectDescription });
}

export function privacyMetadata(lang: Language): Metadata {
  const t = siteText[lang];
  return buildMetadata({ lang, path: '/privacy', title: t.privacyTitle, description: t.privacyDescription });
}

export function articleMetadata(article: Article, lang: Language): Metadata {
  const title = article.metaTitle?.[lang] ?? (lang === 'th' ? article.titleTh : article.titleEn);
  const description = lang === 'th' ? article.excerptTh : article.excerptEn;
  const withSite = `${title} | ${SITE_NAME}`;
  return buildMetadata({
    lang,
    path: `/${article.category}/${article.slug}`,
    // Keep titles inside what search results show; drop the site name when it would overflow.
    title: withSite.length > TITLE_MAX ? title : withSite,
    description,
    type: 'article',
  });
}

/** Everything a category's [slug] page needs, for either language. */
export function articleRoute(category: Article['category'], lang: Language) {
  const inCategory = articles.filter((art) => art.category === category);
  const find = (slug: string) => inCategory.find((art) => art.slug === slug);

  return {
    find,
    generateStaticParams: async () => inCategory.map((art) => ({ slug: art.slug })),
    generateMetadata: async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
      const article = find((await params).slug);
      return article ? articleMetadata(article, lang) : {};
    },
  };
}
