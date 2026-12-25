import type { AppLocale } from '@/i18n/routing';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/config/app-stores';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface HowToStepInput {
  name: string;
  text: string;
  image?: string;
}

export function buildRootGraphJsonLd({
  locale,
  siteUrl,
  description,
}: {
  locale: AppLocale;
  siteUrl: string;
  description: string;
}) {
  const isAr = locale === 'ar';
  const sameAs = [
    APP_STORE_URL,
    PLAY_STORE_URL,
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
  ].filter((url): url is string => Boolean(url && url.trim()));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Abonne',
        alternateName: 'أبونيه',
        url: siteUrl,
        description,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/brand/og-whatsapp-square.jpg`,
          width: 600,
          height: 600,
        },
        areaServed: [
          { '@type': 'Country', name: 'Egypt' },
          { '@type': 'City', name: 'Cairo' },
          { '@type': 'City', name: 'Giza' },
          { '@type': 'City', name: 'Alexandria' },
        ],
        knowsAbout: [
          'School Bus Live Tracking',
          'Verified Child Transportation',
          'Student Transit Safety',
          'School & Nursery Fleet Management',
          'External Student Ride Monitoring',
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          availableLanguage: ['Arabic', 'English'],
          areaServed: 'EG',
          url: `${siteUrl}/${locale}/institutions#demo-request`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Abonne',
        alternateName: 'أبونيه',
        url: siteUrl,
        description,
        inLanguage: isAr ? 'ar-EG' : 'en-US',
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#app`,
        name: 'Abonne',
        alternateName: 'أبونيه',
        applicationCategory: 'TravelApplication',
        operatingSystem: 'iOS, Android',
        inLanguage: ['ar', 'en'],
        description,
        url: `${siteUrl}/${locale}/download`,
        downloadUrl: `${siteUrl}/api/download`,
        installUrl: [APP_STORE_URL, PLAY_STORE_URL],
        sameAs: [APP_STORE_URL, PLAY_STORE_URL],
        image: `${siteUrl}/brand/og-whatsapp-card.jpg`,
        screenshot: `${siteUrl}/images/hero-family.webp`,
        featureList: isAr
          ? [
              'تحديد مشوار ومواعيد الطفل بمرونة كاملة',
              'استقبال ومقارنة عروض سائقين متحقق منهم',
              'تتبع مباشر للرحلة عبر GPS لحظة بلحظة',
              'إشعارات قبل الوصول وتأكيد الصعود والوصول الآمن',
              'فريق دعم مخصص لمتابعة أولياء الأمور',
            ]
          : [
              'Custom child pickup routes and daily schedule requests',
              'Transparent offers from identity-verified drivers',
              'Live real-time GPS trip tracking',
              'Pre-arrival ETA alerts and safe boarding confirmations',
              'Dedicated parent support team',
            ],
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
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildHowToJsonLd({
  name,
  description,
  siteUrl,
  steps,
}: {
  name: string;
  description: string;
  siteUrl: string;
  steps: HowToStepInput[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.image ? { image: `${siteUrl}${step.image}` } : {}),
    })),
  };
}

export function buildBreadcrumbJsonLd({
  siteUrl,
  locale,
  items,
}: {
  siteUrl: string;
  locale: AppLocale;
  items: BreadcrumbItem[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}/${locale}${item.path}`,
    })),
  };
}

export function buildInstitutionsServiceJsonLd({
  locale,
  siteUrl,
  name,
  description,
  fleetName,
  fleetDescription,
  linkName,
  linkDescription,
}: {
  locale: AppLocale;
  siteUrl: string;
  name: string;
  description: string;
  fleetName: string;
  fleetDescription: string;
  linkName: string;
  linkDescription: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${siteUrl}/${locale}/institutions`,
    provider: {
      '@id': `${siteUrl}/#organization`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Egypt',
    },
    serviceType: 'School & Nursery Student Transportation Operations Platform',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Abonne Institutional Models',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: fleetName,
            description: fleetDescription,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: linkName,
            description: linkDescription,
          },
        },
      ],
    },
  };
}
