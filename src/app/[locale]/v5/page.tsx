import type { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { NavbarV5 } from '@/components/v5/NavbarV5';
import { ProductPageV5 } from '@/components/v5/ProductPageV5';
import { LeadMagnetSectionV3 } from '@/components/v3/V3Sections';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  const t = await getTranslations({ locale, namespace: 'v5.hero' });
  return buildPageMetadata({
    locale,
    path: '/v5',
    title: `Abonne — ${t('headline')}`,
    description: t('subheadline'),
  });
}

export default async function HomePageV5({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const [tLead, tTestimonials, tFooter] = await Promise.all([
    getTranslations({ locale, namespace: 'leadMagnet' }),
    getTranslations({ locale, namespace: 'testimonials' }),
    getTranslations({ locale, namespace: 'footer' }),
  ]);

  const messages = await getMessages({ locale });
  const testimonialsMsg = messages.testimonials as {
    items: Array<{ quote: string; author: string; role: string; tag: string }>;
  };

  const v5Msg = messages.v5 as {
    nav: {
      features: string;
      steps: string;
      safety: string;
      faq: string;
      cta: string;
      switchLocale: string;
    };
    hero: {
      badge: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      trustNote: string;
      previewHeader: string;
      previewEta: string;
      previewStop: string;
    };
    metrics: {
      schoolsLabel: string;
      tripsLabel: string;
      ratingLabel: string;
      uptimeValue: string;
      uptimeLabel: string;
    };
    features: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      items: Array<{ title: string; description: string }>;
    };
    steps: {
      eyebrow: string;
      headline: string;
      items: Array<{ number: string; title: string; description: string }>;
    };
    safety: {
      eyebrow: string;
      headline: string;
      description: string;
      bullets: string[];
      feedTitle: string;
      feedItems: Array<{ time: string; title: string; detail: string }>;
      imageAlt: string;
    };
    reviews: {
      eyebrow: string;
      headline: string;
    };
    faq: {
      eyebrow: string;
      headline: string;
      items: Array<{ q: string; a: string }>;
    };
    closing: {
      headline: string;
      subheadline: string;
      cta: string;
    };
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: v5Msg.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB] text-[#051D3F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <NavbarV5 locale={locale} copy={v5Msg.nav} />

      <main className="flex-1">
        <ProductPageV5
          locale={locale}
          v5={v5Msg}
          testimonials={{
            placeholderNotice: tTestimonials('placeholderNotice'),
            items: testimonialsMsg.items,
          }}
          footer={{
            tagline: tFooter('tagline'),
            productHeading: tFooter('productHeading'),
            legalHeading: tFooter('legalHeading'),
            schoolsHeading: tFooter('schoolsHeading'),
            schoolsSoon: tFooter('schoolsSoon'),
            privacy: tFooter('privacy'),
            terms: tFooter('terms'),
            download: tFooter('download'),
            copyright: tFooter('copyright', {
              year: new Date().getFullYear(),
            }),
          }}
          leadSlot={
            <LeadMagnetSectionV3
              locale={locale}
              copy={{
                badge: tLead('badge'),
                title: tLead('title'),
                description: tLead('description'),
                coverTag: tLead('coverTag'),
                coverTitle: tLead('coverTitle'),
                coverSubtitle: tLead('coverSubtitle'),
                phoneLabel: tLead('phoneLabel'),
                phonePlaceholder: tLead('phonePlaceholder'),
                emailLabel: tLead('emailLabel'),
                emailPlaceholder: tLead('emailPlaceholder'),
                schoolLabel: tLead('schoolLabel'),
                schoolPlaceholder: tLead('schoolPlaceholder'),
                submitButton: tLead('submitButton'),
                submitting: tLead('submitting'),
                successTitle: tLead('successTitle'),
                successWhatsApp: tLead('successWhatsApp'),
                successFallback: tLead('successFallback'),
                downloadPdf: tLead('downloadPdf'),
                errorGeneric: tLead('errorGeneric'),
              }}
            />
          }
        />
      </main>
    </div>
  );
}

