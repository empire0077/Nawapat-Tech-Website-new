import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
import { absoluteUrl } from '@/i18n/locale';

export const dynamic = 'force-static';

// Every page exists in English (/...) and Thai (/th/...); each entry lists both.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: '/', priority: 1.0 },
    { path: '/architect', priority: 0.8 },
    ...articles.map((art) => ({ path: `/${art.category}/${art.slug}`, priority: 0.7 })),
  ];
  const lastModified = new Date();

  return paths.flatMap(({ path, priority }) =>
    (['en', 'th'] as const).map((lang) => ({
      url: absoluteUrl(lang, path),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {
        languages: { en: absoluteUrl('en', path), th: absoluteUrl('th', path) },
      },
    }))
  );
}
