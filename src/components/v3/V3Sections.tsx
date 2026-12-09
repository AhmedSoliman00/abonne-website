'use client';

import { useActionState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Download,
  FileDown,
  Globe,
  Loader2,
  MessageCircle,
  Quote,
  Send,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { submitLead, type SubmitLeadResult } from '@/actions/submit-lead';
import { trackLeadSubmit } from '@/lib/analytics';

export function NavbarV3({
  locale,
  currentPath = '/v3',
  copy,
}: {
  locale: 'ar' | 'en';
  currentPath?: '/v3' | '/v4';
  copy: {
    problem: string;
    howItWorks: string;
    benefits: string;
    guide: string;
    cta: string;
    switchLocale: string;
  };
}) {
  const targetLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#051D3F]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={currentPath}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#FB6602]"
        >
          <div className="overflow-hidden rounded-xl border border-white/15 shadow-sm">
            <Image
              src="/brand/ab-logo-orange.jpg"
              alt="Abonne"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-cover"
            />
          </div>
          <span className="text-lg font-black tracking-tight text-white">
            Abonne
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-semibold text-white/80 md:flex"
        >
          <a href="#problem" className="transition hover:text-[#FB6602]">
            {copy.problem}
          </a>
          <a href="#how-it-works" className="transition hover:text-[#FB6602]">
            {copy.howItWorks}
          </a>
          <a href="#benefits" className="transition hover:text-[#FB6602]">
            {copy.benefits}
          </a>
          <a href="#lead-guide" className="transition hover:text-[#FB6602]">
            {copy.guide}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* V1 / V2 / V3 / V4 Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-white/8 p-0.5 text-[11px] font-extrabold"
            aria-label="Design version"
          >
            <Link
              href="/"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V1
            </Link>
            <Link
              href="/v2"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V2
            </Link>
            <Link
              href="/v3"
              className={`rounded-full px-2 py-1 transition ${
                currentPath === '/v3'
                  ? 'bg-[#FB6602] text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              V3
            </Link>
            <Link
              href="/v4"
              className={`rounded-full px-2 py-1 transition ${
                currentPath === '/v4'
                  ? 'bg-[#FB6602] text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              V4
            </Link>
            <Link
              href="/v5"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V5
            </Link>
          </div>

          <Link
            href={currentPath}
            locale={targetLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#FB6602] hover:text-[#FB6602]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{copy.switchLocale}</span>
          </Link>

          <TrackedCtaLink
            href="/download"
            location="navbar_v3"
            label={copy.cta}
            locale={locale}
            className="inline-flex items-center justify-center rounded-full bg-[#FB6602] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#FB6602]/30 transition hover:bg-[#e25b00] sm:px-5 sm:text-sm"
          >
            {copy.cta}
          </TrackedCtaLink>
        </div>
      </div>
    </header>
  );
}

export function LeadMagnetSectionV3({
  locale,
  copy,
}: {
  locale: 'ar' | 'en';
  copy: {
    badge: string;
    title: string;
    description: string;
    coverTag: string;
    coverTitle: string;
    coverSubtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    schoolLabel: string;
    schoolPlaceholder: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successWhatsApp: string;
    successFallback: string;
    downloadPdf: string;
    errorGeneric: string;
  };
}) {
  const [state, formAction, isPending] = useActionState<
    SubmitLeadResult | null,
    FormData
  >(submitLead, null);
  const metaRef = useRef({ hasEmail: false, hasSchool: false });

  useEffect(() => {
    if (state?.ok) {
      trackLeadSubmit({
        hasEmail: metaRef.current.hasEmail,
        hasSchool: metaRef.current.hasSchool,
        deliveryChannel: state.deliveryChannel,
        locale,
      });
    }
  }, [state, locale]);

  return (
    <section
      id="lead-guide"
      className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2.5rem] border border-[#051D3F]/12 bg-[#F4F7FB] p-7 shadow-xl sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-3xl border border-[#051D3F]/15 bg-[#051D3F] shadow-xl">
            <Image
              src="/images/guide-cover.png"
              alt={copy.coverTitle}
              fill
              sizes="(max-width: 1024px) 320px, 360px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#051D3F]/95 via-[#051D3F]/75 to-transparent p-6 text-white">
              <span className="inline-block rounded-full bg-[#FB6602] px-3 py-1 text-[11px] font-bold">
                {copy.coverTag}
              </span>
              <h3 className="mt-3 text-lg font-black leading-snug">
                {copy.coverTitle}
              </h3>
              <p className="mt-1 text-xs text-white/80">{copy.coverSubtitle}</p>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602]/15 px-3.5 py-1 text-xs font-bold text-[#FB6602]">
              <MessageCircle className="h-3.5 w-3.5" />
              {copy.badge}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#051D3F]/80">
              {copy.description}
            </p>
          </div>

          {state?.ok ? (
            <div className="space-y-4 rounded-3xl border border-[#FB6602]/40 bg-white p-6">
              <div className="flex items-center gap-3 text-[#051D3F]">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#FB6602]" />
                <h3 className="text-lg font-extrabold">{copy.successTitle}</h3>
              </div>
              <p className="text-sm leading-relaxed text-[#051D3F]/80">
                {state.deliveryChannel === 'whatsapp'
                  ? copy.successWhatsApp
                  : copy.successFallback}
              </p>
              <a
                href={state.downloadUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#051D3F] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#082652]"
              >
                <FileDown className="h-4 w-4" />
                <span>{copy.downloadPdf}</span>
              </a>
            </div>
          ) : (
            <form
              action={formAction}
              onSubmit={(e) => {
                const fd = new FormData(e.currentTarget);
                metaRef.current = {
                  hasEmail: Boolean(String(fd.get('email') ?? '').trim()),
                  hasSchool: Boolean(String(fd.get('schoolName') ?? '').trim()),
                };
              }}
              className="space-y-4"
            >
              <input type="hidden" name="locale" value={locale} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="lead-phone-v3"
                    className="mb-1.5 block text-sm font-bold text-[#051D3F]"
                  >
                    {copy.phoneLabel} <span className="text-[#FB6602]">*</span>
                  </label>
                  <input
                    id="lead-phone-v3"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
                    placeholder={copy.phonePlaceholder}
                    className="w-full rounded-2xl border border-[#051D3F]/20 bg-white px-4 py-3.5 text-sm font-medium text-[#051D3F] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lead-email-v3"
                    className="mb-1.5 block text-sm font-bold text-[#051D3F]"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="lead-email-v3"
                    name="email"
                    type="email"
                    dir="ltr"
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-2xl border border-[#051D3F]/20 bg-white px-4 py-3.5 text-sm font-medium text-[#051D3F] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lead-school-v3"
                    className="mb-1.5 block text-sm font-bold text-[#051D3F]"
                  >
                    {copy.schoolLabel}
                  </label>
                  <input
                    id="lead-school-v3"
                    name="schoolName"
                    type="text"
                    placeholder={copy.schoolPlaceholder}
                    className="w-full rounded-2xl border border-[#051D3F]/20 bg-white px-4 py-3.5 text-sm font-medium text-[#051D3F] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/25"
                  />
                </div>
              </div>

              {state?.errorCode && (
                <p className="text-sm font-semibold text-[#FB6602]">
                  {copy.errorGeneric}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-[#FB6602]/25 transition hover:bg-[#e25b00] disabled:opacity-65 sm:w-auto"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{copy.submitting}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{copy.submitButton}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSectionV3({
  eyebrow,
  headline,
  placeholderNotice,
  items,
}: {
  eyebrow: string;
  headline: string;
  placeholderNotice: string;
  items: Array<{ quote: string; author: string; role: string; tag: string }>;
}) {
  return (
    <section className="bg-[#F4F7FB] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#051D3F]/10 px-3.5 py-1 text-xs font-bold text-[#051D3F]">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
            {headline}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <figure
              key={item.author}
              className={`flex flex-col justify-between rounded-3xl border p-7 shadow-sm ${
                idx === 0
                  ? 'border-[#FB6602] bg-[#051D3F] text-white'
                  : 'border-[#051D3F]/12 bg-white text-[#051D3F]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-7 w-7 text-[#FB6602]" />
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                      idx === 0
                        ? 'bg-[#FB6602] text-white'
                        : 'bg-[#FB6602]/12 text-[#FB6602]'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <blockquote className="mt-4 text-base font-medium leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption
                className={`mt-6 border-t pt-4 ${
                  idx === 0 ? 'border-white/15' : 'border-[#051D3F]/10'
                }`}
              >
                <p className="text-sm font-extrabold">{item.author}</p>
                <p
                  className={`text-xs ${
                    idx === 0 ? 'text-white/75' : 'text-[#051D3F]/65'
                  }`}
                >
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#051D3F]/50">
          {placeholderNotice}
        </p>
      </div>
    </section>
  );
}

export function ClosingSectionV3({
  locale,
  headline,
  subheadline,
  ctaLabel,
  imageAlt,
}: {
  locale: 'ar' | 'en';
  headline: string;
  subheadline: string;
  ctaLabel: string;
  imageAlt: string;
}) {
  return (
    <section className="bg-[#F4F7FB] px-4 pb-20 pt-8 sm:px-6 sm:pb-28 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-[#051D3F] p-7 text-white shadow-2xl sm:p-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            {headline}
          </h2>
          <p className="text-base leading-relaxed text-white/80 sm:text-lg">
            {subheadline}
          </p>
          <div className="pt-2">
            <TrackedCtaLink
              href="/download"
              location="closing_v3_banner"
              label={ctaLabel}
              locale={locale}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
            >
              <Download className="h-5 w-5" />
              <span>{ctaLabel}</span>
            </TrackedCtaLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#FB6602]/35 bg-[#041631] shadow-2xl">
            <Image
              src="/images/closing-family.png"
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterV3({
  copy,
  navCopy,
}: {
  copy: {
    tagline: string;
    productHeading: string;
    legalHeading: string;
    schoolsHeading: string;
    schoolsSoon: string;
    privacy: string;
    terms: string;
    download: string;
    copyright: string;
  };
  navCopy: {
    problem: string;
    howItWorks: string;
    benefits: string;
  };
}) {
  return (
    <footer className="border-t border-white/10 bg-[#051D3F] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <div className="inline-flex items-center gap-3">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-md">
                <Image
                  src="/brand/ab-logo-orange.jpg"
                  alt="Abonne"
                  width={52}
                  height={52}
                  className="h-12 w-12 object-cover"
                />
              </div>
              <span className="text-xl font-black text-white">Abonne</span>
            </div>
            <p className="text-base font-bold text-white/90">{copy.tagline}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
              {copy.productHeading}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#problem" className="transition hover:text-[#FB6602]">
                  {navCopy.problem}
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="transition hover:text-[#FB6602]"
                >
                  {navCopy.howItWorks}
                </a>
              </li>
              <li>
                <a href="#benefits" className="transition hover:text-[#FB6602]">
                  {navCopy.benefits}
                </a>
              </li>
              <li>
                <Link
                  href="/download"
                  className="transition hover:text-[#FB6602]"
                >
                  {copy.download}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
              {copy.legalHeading}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/privacy"
                  className="transition hover:text-[#FB6602]"
                >
                  {copy.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-[#FB6602]">
                  {copy.terms}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
              {copy.schoolsHeading}
            </h3>
            <div className="rounded-2xl border border-[#FB6602]/35 bg-[#FB6602]/12 p-4 text-sm text-white/90">
              {copy.schoolsSoon}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:text-start">
          {copy.copyright}
        </div>
      </div>
    </footer>
  );
}

