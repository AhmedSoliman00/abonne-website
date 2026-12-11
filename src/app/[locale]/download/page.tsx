import type { Metadata } from 'next';
import QRCode from 'qrcode';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DownloadClient } from '@/components/download/DownloadClient';
import { Link } from '@/i18n/navigation';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { buildBreadcrumbJsonLd } from '@/lib/schema';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  const t = await getTranslations({ locale, namespace: 'downloadPage' });
  return buildPageMetadata({
    locale,
    path: '/download',
    title: `${t('title')} | Abonne`,
    description: t('subtitle'),
  });
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'downloadPage' });
  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    siteUrl,
    locale,
    items: [
      { name: 'Abonne', path: '' },
      { name: t('title'), path: '/download' },
    ],
  });

  const qrTarget = `${siteUrl}/api/download`;
  const qrDataUrl = await QRCode.toDataURL(qrTarget, {
    width: 240,
    margin: 1,
    color: {
      dark: '#2c4059',
      light: '#ffffff',
    },
  });

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar locale={locale} />

      <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#fcfaf8] to-[#fff4e6] px-4 py-16 sm:px-6">
        <div className="w-full max-w-2xl rounded-[2.5rem] border border-[#2c4059]/10 bg-white p-8 text-center shadow-2xl sm:p-12">
          <h1 className="text-3xl font-black text-[#2c4059] sm:text-4xl">
            {t('title')}
          </h1>
          <p className="mt-3 text-base text-[#2c4059]/75">{t('subtitle')}</p>

          <div className="mt-8">
            <DownloadClient
              locale={locale}
              qrDataUrl={qrDataUrl}
              appStoreUrl={process.env.NEXT_PUBLIC_APP_STORE_URL || undefined}
              playStoreUrl={process.env.NEXT_PUBLIC_PLAY_STORE_URL || undefined}
              copy={{
                detectedIos: t('detectedIos'),
                detectedAndroid: t('detectedAndroid'),
                detectedDesktop: t('detectedDesktop'),
                qrCaption: t('qrCaption'),
                appStore: t('appStore'),
                googlePlay: t('googlePlay'),
                storeSoon: t('storeSoon'),
                requestGuide: t('requestGuide'),
              }}
            />
          </div>

          <div className="mt-8 border-t border-[#2c4059]/10 pt-6">
            <Link
              href="/"
              className="text-sm font-bold text-[#2c4059]/70 transition hover:text-[#ef7b3e]"
            >
              {t('backHome')}
            </Link>
          </div>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}

