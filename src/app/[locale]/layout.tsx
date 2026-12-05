import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Cairo, Plus_Jakarta_Sans } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import '../globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FB6602',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  return buildPageMetadata({ locale: locale as AppLocale, path: '' });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [messages, tMeta] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: 'metadata' }),
  ]);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Abonne',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/brand/og-whatsapp-square.jpg`,
          width: 600,
          height: 600,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Abonne',
        url: siteUrl,
        description: tMeta('description'),
        inLanguage: locale === 'ar' ? 'ar-EG' : 'en-US',
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Abonne',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS, Android',
        inLanguage: ['ar', 'en'],
        description: tMeta('description'),
        image: `${siteUrl}/brand/og-whatsapp-card.jpg`,
        screenshot: `${siteUrl}/images/hero-family.png`,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EGP',
        },
      },
    ],
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${cairo.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#fcfaf8] text-[#2c4059] selection:bg-[#ef7b3e]/20 selection:text-[#c25319]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
        <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
      </body>
    </html>
  );
}
