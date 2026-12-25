import type { Language } from '@/i18n/dictionaries';
import { absoluteUrl, SITE_URL } from '@/i18n/locale';
import { architect } from './architect';
import { articleDates, type Article } from './articles';
import { LINKEDIN_URL } from './contact';
import { ogImagePath } from './seo';

/*
 * Schema.org JSON-LD for every page type. All pages share one Person (#person)
 * and one WebSite (#website) node, referenced by @id.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const knowsAbout = [
  'Enterprise Architecture',
  'AI Strategy',
  'AI Architecture',
  'Digital Transformation',
  'Robotic Process Automation',
  'Generative AI',
];

function personRef(lang: Language) {
  return { '@type': 'Person', '@id': PERSON_ID, name: architect.name[lang], url: absoluteUrl(lang, '/architect') };
}

function person(lang: Language) {
  const other: Language = lang === 'th' ? 'en' : 'th';
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: architect.name[lang],
    alternateName: architect.name[other],
    jobTitle: architect.role[lang],
    description: architect.thesis[lang],
    url: absoluteUrl(lang, '/architect'),
    image: `${SITE_URL}/Em11.jpg`,
    sameAs: [LINKEDIN_URL],
    knowsAbout,
    hasCredential: architect.credentials.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: c.degree[lang],
      ...(c.institution ? { recognizedBy: { '@type': 'CollegeOrUniversity', name: c.institution[lang] } } : {}),
    })),
    alumniOf: [...new Set(architect.credentials.flatMap((c) => (c.institution ? [c.institution[lang]] : [])))].map(
      (name) => ({ '@type': 'CollegeOrUniversity', name }),
    ),
  };
}

function website(lang: Language) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Nawapat Tech',
    url: absoluteUrl(lang, '/'),
    inLanguage: lang,
    publisher: { '@id': PERSON_ID },
  };
}

/** JSON for a <script type="application/ld+json">, with '<' escaped so the text can't close the tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function homeSchema(lang: Language) {
  return { '@context': 'https://schema.org', '@graph': [website(lang), person(lang)] };
}

export function architectSchema(lang: Language) {
  const url = absoluteUrl(lang, '/architect');
  const works = architect.publications.map((p) => ({
    '@type': p.kind === 'book' ? 'Book' : 'ScholarlyArticle',
    name: p.title.replace(/\u2011/g, '-'),
    inLanguage: p.titleLang,
    author: { '@id': PERSON_ID },
    ...(p.venue ? { publisher: { '@type': 'Organization', name: p.venue } } : {}),
    ...(p.year ? { datePublished: p.year } : {}),
  }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', '@id': `${url}#page`, url, inLanguage: lang, mainEntity: { '@id': PERSON_ID }, isPartOf: { '@id': WEBSITE_ID } },
      person(lang),
      website(lang),
      ...works,
    ],
  };
}

export function articleSchema(article: Article, lang: Language) {
  const path = `/${article.category}/${article.slug}`;
  const url = absoluteUrl(lang, path);
  const home = absoluteUrl(lang, '/');
  const title = lang === 'th' ? article.titleTh : article.titleEn;
  const dates = articleDates(article);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        url,
        headline: title,
        description: lang === 'th' ? article.excerptTh : article.excerptEn,
        inLanguage: lang,
        datePublished: dates.published,
        dateModified: dates.modified,
        image: `${SITE_URL}${ogImagePath(lang, path)}`,
        about: { '@type': 'Thing', name: article.subCategory[lang] },
        author: personRef(lang),
        publisher: { '@id': PERSON_ID },
        mainEntityOfPage: url,
        isPartOf: { '@id': WEBSITE_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'th' ? 'หน้าแรก' : 'Home', item: home },
          { '@type': 'ListItem', position: 2, name: article.subCategory[lang], item: `${home}#knowledge-network` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
      website(lang),
    ],
  };
}
