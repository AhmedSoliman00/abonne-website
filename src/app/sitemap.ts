import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

const LAST_MODIFIED_BY_ROUTE: Record<string, string> = {
  '': '2026-12-11T00:00:00.000Z',
  '/institutions': '2026-12-11T00:00:00.000Z',
  '/download': '2026-12-11T00:00:00.000Z',
  '/privacy': '2026-12-01T00:00:00.000Z',
  '/terms': '2026-12-01T00:00:00.000Z',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const routes = ['', '/institutions', '/download', '/privacy', '/terms'];
  const locales = ['ar', 'en'] as const;

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${siteUrl}/${locale}${route}`,
      lastModified: new Date(LAST_MODIFIED_BY_ROUTE[route]),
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
          'x-default': `${siteUrl}/ar${route}`,
        },
      },
      ...(route === ''
        ? {
            images: [
              `${siteUrl}/brand/og-whatsapp-card.jpg`,
              `${siteUrl}/images/hero-family.webp`,
            ],
          }
        : route === '/institutions'
          ? {
              images: [`${siteUrl}/brand/og-whatsapp-card.jpg`],
            }
          : {}),
    })),
  );
}
