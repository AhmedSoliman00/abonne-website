import type { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import {
  buildBreadcrumbJsonLd,
  buildInstitutionsServiceJsonLd,
  type FaqItem,
} from '@/lib/schema';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FaqSection } from '@/components/sections/FaqSection';
import {
  LiveRadarShowcase,
  type LiveRadarCopy,
} from '@/components/institutions/LiveRadarShowcase';
import {
  InstitutionDemoForm,
  type InstitutionDemoCopy,
} from '@/components/institutions/InstitutionDemoForm';
import {
  ArrowDownLeft,
  ArrowDownRight,
  Building2,
  Bus,
  CheckCircle2,
  HeartHandshake,
  LayoutDashboard,
  Link2,
  Radio,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (routing.locales.includes(rawLocale as AppLocale)
    ? rawLocale
    : 'ar') as AppLocale;
  const tMeta = await getTranslations({
    locale,
    namespace: 'institutions.meta',
  });

  return buildPageMetadata({
    locale,
    path: '/institutions',
    title: tMeta('title'),
    description: tMeta('description'),
  });
}

interface PlanCopy {
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  cta: string;
}

interface UniquenessItem {
  title: string;
  description: string;
}

export default async function InstitutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!routing.locales.includes(rawLocale as AppLocale)) {
    notFound();
  }

  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const messages = await getMessages({ locale });
  const inst = messages.institutions as {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      highlights: string[];
    };
    radar: LiveRadarCopy;
    plans: {
      eyebrow: string;
      headline: string;
      fleet: PlanCopy;
      link: PlanCopy;
    };
    uniqueness: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      items: UniquenessItem[];
    };
    whyMatters: {
      eyebrow: string;
      headline: string;
      forInstitutions: { title: string; points: string[] };
      forFamilies: { title: string; points: string[] };
    };
    demo: InstitutionDemoCopy;
    faq: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      items: FaqItem[];
    };
  };

  const siteUrl = getSiteUrl();
  const serviceJsonLd = buildInstitutionsServiceJsonLd({
    locale,
    siteUrl,
    name: inst.hero.headline,
    description: inst.hero.subheadline,
    fleetName: inst.plans.fleet.title,
    fleetDescription: inst.plans.fleet.subtitle,
    linkName: inst.plans.link.title,
    linkDescription: inst.plans.link.subtitle,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd({
    siteUrl,
    locale,
    items: [
      { name: 'Abonne', path: '' },
      { name: locale === 'ar' ? 'للمؤسسات' : 'For Institutions', path: '/institutions' },
    ],
  });

  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  const uniquenessIcons = [Bus, LayoutDashboard, Radio, UserCheck];

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar locale={locale} currentPath="/institutions" />

      <main className="flex-1">
        {/* 1. Executive Deep Navy Hero */}
        <section className="relative overflow-hidden bg-[#051D3F] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 start-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#FB6602]/18 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 end-10 h-[300px] w-[420px] rounded-full bg-[#10B981]/14 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FB6602]/35 bg-[#FB6602]/15 px-4 py-1.5 text-xs font-extrabold text-[#ffb07a]">
              <Building2 className="h-3.5 w-3.5" />
              <span>{inst.hero.eyebrow}</span>
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-black leading-[1.2] tracking-tight text-white sm:text-5xl">
              {inst.hero.headline}
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
              {inst.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#demo-request"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-7 py-4 text-sm font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00] sm:w-auto sm:text-base"
              >
                <span>{inst.hero.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#live-radar"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:border-[#10B981]/70 hover:bg-white/14 sm:w-auto sm:text-base"
              >
                <Radio className="h-4 w-4 text-[#10B981]" />
                <span>{inst.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {inst.hero.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/6 px-3.5 py-3 text-xs font-bold text-white/90"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Interactive Scoped Live Radar + Fleet/Link Switcher */}
        <LiveRadarShowcase locale={locale} copy={inst.radar} />

        {/* 3. Side-by-Side Comparison: Fleet vs Link */}
        <section className="relative bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#051D3F]/8 px-3.5 py-1 text-xs font-extrabold text-[#051D3F]">
                {inst.plans.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
                {inst.plans.headline}
              </h2>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {/* Fleet Card */}
              <div className="flex flex-col justify-between rounded-[2.25rem] border-2 border-[#FB6602]/30 bg-gradient-to-b from-[#fff7ee] to-white p-7 shadow-xl shadow-[#051D3F]/6 sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FB6602] px-4 py-1.5 text-xs font-extrabold text-white">
                    <Bus className="h-3.5 w-3.5" />
                    <span>{inst.plans.fleet.badge}</span>
                  </span>
                  <h3 className="mt-5 text-2xl font-black text-[#051D3F]">
                    {inst.plans.fleet.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
                    {inst.plans.fleet.subtitle}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[#051D3F]/10 pt-5">
                    {inst.plans.fleet.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-bold text-[#051D3F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB6602]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#demo-request"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-[#051D3F] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#0b2e63]"
                >
                  {inst.plans.fleet.cta}
                </a>
              </div>

              {/* Link Card */}
              <div className="flex flex-col justify-between rounded-[2.25rem] border-2 border-[#10B981]/35 bg-gradient-to-b from-emerald-50/60 to-white p-7 shadow-xl shadow-[#051D3F]/6 sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-4 py-1.5 text-xs font-extrabold text-white">
                    <Link2 className="h-3.5 w-3.5" />
                    <span>{inst.plans.link.badge}</span>
                  </span>
                  <h3 className="mt-5 text-2xl font-black text-[#051D3F]">
                    {inst.plans.link.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
                    {inst.plans.link.subtitle}
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-[#051D3F]/10 pt-5">
                    {inst.plans.link.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-bold text-[#051D3F]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#demo-request"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-[#FB6602] px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-[#FB6602]/25 transition hover:bg-[#e25b00]"
                >
                  {inst.plans.link.cta}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Tech & Operational Uniqueness */}
        <section className="relative bg-[#051D3F] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full border border-[#FB6602]/35 bg-[#FB6602]/15 px-3.5 py-1 text-xs font-extrabold text-[#ffb07a]">
                {inst.uniqueness.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black text-white sm:text-4xl">
                {inst.uniqueness.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {inst.uniqueness.subheadline}
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {inst.uniqueness.items.map((item, idx) => {
                const Icon = uniquenessIcons[idx % uniquenessIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FB6602] text-white shadow-md shadow-[#FB6602]/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Why It Matters: Institutions x Families */}
        <section className="relative bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
                {inst.whyMatters.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
                {inst.whyMatters.headline}
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-[2rem] border border-[#051D3F]/10 bg-[#fcfaf8] p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#051D3F] text-white">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-black text-[#051D3F]">
                    {inst.whyMatters.forInstitutions.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {inst.whyMatters.forInstitutions.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-[#2c4059]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#FB6602]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-emerald-500/20 bg-emerald-50/45 p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10B981] text-white">
                    <HeartHandshake className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-black text-[#051D3F]">
                    {inst.whyMatters.forFamilies.title}
                  </h3>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {inst.whyMatters.forFamilies.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm font-semibold leading-relaxed text-[#2c4059]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Fast 3-Field B2B Demo Request Form */}
        <InstitutionDemoForm locale={locale} copy={inst.demo} />

        {/* 7. Institutional FAQs + FAQPage JSON-LD */}
        <FaqSection
          id="institutions-faq"
          eyebrow={inst.faq.eyebrow}
          headline={inst.faq.headline}
          subheadline={inst.faq.subheadline}
          items={inst.faq.items}
        />
      </main>

      <Footer locale={locale} />
    </div>
  );
}

