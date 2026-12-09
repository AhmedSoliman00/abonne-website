import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = ['', '/institutions', '/download', '/privacy', '/terms'];
  const locales = ['ar', 'en'] as const;

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${siteUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency:
        route === '' || route === '/institutions'
          ? ('weekly' as const)
          : ('monthly' as const),
      priority:
        route === ''
          ? 1
          : route === '/institutions' || route === '/download'
            ? 0.9
            : 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar${route}`,
          en: `${siteUrl}/en${route}`,
        },
      },
    })),
  );
}
