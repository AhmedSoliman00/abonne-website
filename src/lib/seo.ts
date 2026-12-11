import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://abonne.site').replace(
    /\/$/,
    '',
  );
}

const KEYWORDS: Record<AppLocale, string[]> = {
  ar: [
    'Abonne',
    'أبونيه',
    'تتبع باص المدرسة',
    'توصيل أطفال للمدارس في مصر',
    'سائقين متحقق منهم لتوصيل الأطفال',
    'تطبيق متابعة حافلة المدرسة',
    'تتبع باص النادي',
    'أمان تنقلات الأطفال',
    'تنبيه وصول الباص',
    'إدارة رحلات المدارس والحضانات',
    'تطبيق أولياء الأمور مصر',
  ],
  en: [
    'Abonne',
    'school bus tracking app Egypt',
    'verified school drivers Cairo',
    'child transportation app Egypt',
    'live club bus tracker',
    'student transit safety',
    'bus arrival alerts for parents',
    'school fleet tracking Egypt',
    'child bus check-in app',
  ],
};

export async function buildPageMetadata({
  locale,
  path = '',
  title,
  description,
  noIndex = false,
}: {
  locale: AppLocale;
  path?: '' | '/institutions' | '/download' | '/privacy' | '/terms';
  title?: string;
  description?: string;
  noIndex?: boolean;
}): Promise<Metadata> {
  const tMeta = await getTranslations({ locale, namespace: 'metadata' });
  const siteUrl = getSiteUrl();

  const resolvedTitle = title || tMeta('title');
  const resolvedDescription = description || tMeta('description');
  const siteName = tMeta('siteName');

  const canonicalPath = `/${locale}${path}`;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogCardUrl = `${siteUrl}/brand/og-whatsapp-card.jpg`;
  const ogSquareUrl = `${siteUrl}/brand/og-whatsapp-square.jpg`;

  return {
    metadataBase: new URL(siteUrl),
    title: resolvedTitle,
    description: resolvedDescription,
    applicationName: siteName,
    keywords: KEYWORDS[locale],
    category: 'Transportation & Family Safety',
    authors: [{ name: 'Abonne', url: siteUrl }],
    creator: 'Abonne',
    publisher: 'Abonne',
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    other: {
      'geo.region': 'EG',
      'geo.placename': 'Cairo, Egypt',
    },
    alternates: {
      canonical: canonicalPath,
      languages: {
        ar: `/ar${path}`,
        en: `/en${path}`,
        'x-default': `/ar${path}`,
      },
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName,
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: [locale === 'ar' ? 'en_US' : 'ar_EG'],
      type: 'website',
      images: [
        {
          url: ogCardUrl,
          secureUrl: ogCardUrl,
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: resolvedTitle,
        },
        {
          url: ogSquareUrl,
          secureUrl: ogSquareUrl,
          width: 600,
          height: 600,
          type: 'image/jpeg',
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: ogCardUrl,
          alt: resolvedTitle,
        },
      ],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/brand/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
        { url: '/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
  };
}

