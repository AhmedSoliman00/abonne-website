import type { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  const t = await getTranslations({ locale, namespace: 'legal' });
  return buildPageMetadata({
    locale,
    path: '/privacy',
    title: t('privacyTitle'),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'legal' });
  const messages = await getMessages({ locale });
  const sections = (
    messages.legal as {
      privacySections: Array<{ heading: string; body: string }>;
    }
  ).privacySections;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} />
      <main className="flex-1 bg-[#fcfaf8] px-4 py-16 sm:px-6">
        <article className="mx-auto max-w-3xl rounded-3xl border border-[#2c4059]/10 bg-white p-8 shadow-lg sm:p-12">
          <h1 className="text-3xl font-black text-[#2c4059]">
            {t('privacyTitle')}
          </h1>
          <p className="mt-2 text-xs font-semibold text-[#ef7b3e]">
            {t('privacyUpdated')}
          </p>

          <div className="mt-8 space-y-6">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg font-extrabold text-[#2c4059]">
                  {section.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </div>
  );
}

