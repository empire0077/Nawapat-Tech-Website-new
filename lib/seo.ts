import type { Metadata } from 'next';
import type { Language } from '@/i18n/dictionaries';
import { absoluteUrl, SITE_URL } from '@/i18n/locale';
import { Article, articles } from './articles';

const SITE_NAME = 'Nawapat Tech';
const OG_IMAGE = '/Em11.jpg';

export const siteText = {
  en: {
    title: 'Nawapat Thamchob | AI Strategy | Enterprise Architecture',
    description:
      'Dr. Nawapat Thamchob is an Enterprise Architect specializing in AI Architecture, Enterprise Architecture, Digital Transformation, and Intelligent Enterprise Systems.',
    architectTitle: 'The Architect | Dr. Nawapat Thamchob',
    architectDescription:
      'Background, research and enterprise transformation work of Dr. Nawapat Thamchob, Enterprise Architect and AI Strategist.',
  },
  th: {
    title: 'ดร. นวภัทร์ ธรรมชอบ | กลยุทธ์ AI | สถาปัตยกรรมองค์กร',
    description:
      'ดร. นวภัทร์ ธรรมชอบ สถาปนิกองค์กร (Enterprise Architect) ผู้เชี่ยวชาญด้านสถาปัตยกรรม AI สถาปัตยกรรมระดับองค์กร การเปลี่ยนผ่านสู่ดิจิทัล และระบบองค์กรอัจฉริยะ',
    architectTitle: 'สถาปนิก | ดร. นวภัทร์ ธรรมชอบ',
    architectDescription:
      'ประวัติ งานวิจัย และผลงานการเปลี่ยนผ่านองค์กรของ ดร. นวภัทร์ ธรรมชอบ สถาปนิกองค์กรและนักวางกลยุทธ์ AI',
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
      images: [{ url: OG_IMAGE, alt: lang === 'th' ? 'ดร. นวภัทร์ ธรรมชอบ' : 'Dr. Nawapat Thamchob' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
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

export function articleMetadata(article: Article, lang: Language): Metadata {
  const title = lang === 'th' ? article.titleTh : article.titleEn;
  const description = lang === 'th' ? article.excerptTh : article.excerptEn;
  return buildMetadata({
    lang,
    path: `/${article.category}/${article.slug}`,
    title: `${title} | ${SITE_NAME}`,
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
