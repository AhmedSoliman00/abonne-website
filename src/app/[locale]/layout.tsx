import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Cairo, Plus_Jakarta_Sans } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { buildRootGraphJsonLd } from '@/lib/schema';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import { MotionProvider } from '@/components/providers/MotionProvider';
import '../globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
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
  const tMeta = await getTranslations({ locale, namespace: 'metadata' });

  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const siteUrl = getSiteUrl();

  const jsonLd = buildRootGraphJsonLd({
    locale: locale as AppLocale,
    siteUrl,
    description: tMeta('description'),
  });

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
        <NextIntlClientProvider locale={locale} messages={{}}>
          <MotionProvider>{children}</MotionProvider>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
        <MetaPixel pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID} />
      </body>
    </html>
  );
}
