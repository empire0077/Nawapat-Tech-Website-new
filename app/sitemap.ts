import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
import { absoluteUrl } from '@/i18n/locale';

export const dynamic = 'force-static';

// Every page exists in English (/...) and Thai (/th/...); each entry lists both.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: '/' },
    { path: '/architect' },
    { path: '/privacy' },
    ...articles.map((art) => ({ path: `/${art.category}/${art.slug}` })),
  ];

  // No lastModified: content has no per-page edit dates, and a build timestamp
  // on every URL teaches search engines to ignore the field.
  return paths.flatMap(({ path }) =>
    (['en', 'th'] as const).map((lang) => ({
      url: absoluteUrl(lang, path),
      alternates: {
        languages: { en: absoluteUrl('en', path), th: absoluteUrl('th', path) },
      },
    }))
  );
}
