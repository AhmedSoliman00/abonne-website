'use client';

import { useState } from 'react';
import Image from 'next/image';
import Lottie from 'lottie-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  Award,
  BellRing,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  KeyRound,
  Lock,
  MapPin,
  MapPinCheck,
  Navigation,
  Quote,
  Radio,
  Route,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import heroBusLottie from '@/assets/lottie/abonne-hero-bus.json';
import { Link } from '@/i18n/navigation';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';

interface ProductPageV5Props {
  locale: 'ar' | 'en';
  v5: {
    nav: {
      features: string;
      steps: string;
      safety: string;
      faq: string;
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
  testimonials: {
    placeholderNotice: string;
    items: Array<{ quote: string; author: string; role: string; tag: string }>;
  };
  footer: {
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
  leadSlot: React.ReactNode;
}

const FEATURE_ICONS = [MapPin, BellRing, ShieldCheck, Users, Navigation, Lock];
const STEP_ICONS = [Download, KeyRound, MapPinCheck];

export function ProductPageV5({
  locale,
  v5,
  testimonials,
  footer,
  leadSlot,
}: ProductPageV5Props) {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const formattedSchools =
    SOCIAL_PROOF_PLACEHOLDERS.schoolsCount.toLocaleString(numberLocale);
  const formattedTrips =
    SOCIAL_PROOF_PLACEHOLDERS.dailyTripsCount.toLocaleString(numberLocale);

  return (
    <>
      {/* 1. SaaS PRODUCT HERO */}
      <section className="relative overflow-hidden bg-[#051D3F] pb-24 pt-12 text-white sm:pb-28 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 end-1/4 h-[460px] w-[580px] rounded-full bg-[#FB6602]/16 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FB6602]/40 bg-[#FB6602]/15 px-3.5 py-1.5 text-xs font-extrabold text-white">
              <Radio className="h-3.5 w-3.5 text-[#FB6602]" />
              <span>{v5.hero.badge}</span>
            </span>

            <h1 className="text-3xl font-black leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.1rem]">
              {v5.hero.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {v5.hero.subheadline}
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <TrackedCtaLink
                href="/download"
                location="hero_v5_primary"
                label={v5.hero.primaryCta}
                locale={locale}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
              >
                <Download className="h-5 w-5" />
                <span>{v5.hero.primaryCta}</span>
              </TrackedCtaLink>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-4 text-sm font-bold text-white transition hover:border-[#FB6602] hover:bg-[#FB6602]/15"
              >
                <span>{v5.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-[#FB6602]" />
              </a>
            </div>

            <p className="flex items-center gap-2 text-xs font-semibold text-white/70">
              <ShieldCheck className="h-4 w-4 text-[#FB6602]" />
              <span>{v5.hero.trustNote}</span>
            </p>
          </motion.div>

          {/* Animated Product App Preview Card with Lottie Bus */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-[2.25rem] border border-[#FB6602]/35 bg-gradient-to-br from-[#082652] to-[#051D3F] p-5 shadow-2xl shadow-black/40 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="overflow-hidden rounded-xl border border-white/20">
                    <Image
                      src="/brand/ab-logo-orange.jpg"
                      alt="Abonne"
                      width={40}
                      height={40}
                      priority
                      className="h-9 w-9 object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-white">
                      {v5.hero.previewHeader}
                    </p>
                    <p className="text-[11px] font-semibold text-[#FB6602]">
                      {v5.hero.previewStop}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602] px-3 py-1 text-[11px] font-extrabold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  LIVE
                </span>
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#041530]">
                <Lottie
                  animationData={heroBusLottie}
                  loop={!prefersReduced}
                  autoplay={!prefersReduced}
                  className="aspect-[4/3] w-full"
                />
              </div>

              {/* Floating Live ETA Pill */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white p-4 text-[#051D3F] shadow-xl sm:mt-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FB6602] text-white">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-black text-[#051D3F]">
                      {v5.hero.previewEta}
                    </p>
                    <p className="text-xs font-semibold text-[#051D3F]/65">
                      {v5.hero.previewStop}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FB6602]/12 px-3 py-1 text-xs font-extrabold text-[#FB6602]">
                  GPS
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. METRICS BAR */}
      <section className="relative z-10 -mt-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-3xl border border-[#051D3F]/10 bg-white p-6 shadow-xl sm:p-8 lg:grid-cols-4"
        >
          <div className="text-center">
            <Building2 className="mx-auto h-5 w-5 text-[#FB6602]" />
            <p className="mt-2 text-2xl font-black text-[#051D3F] sm:text-3xl">
              +{formattedSchools}
            </p>
            <p className="mt-1 text-xs font-bold text-[#051D3F]/70">
              {v5.metrics.schoolsLabel}
            </p>
          </div>
          <div className="text-center">
            <Route className="mx-auto h-5 w-5 text-[#FB6602]" />
            <p className="mt-2 text-2xl font-black text-[#051D3F] sm:text-3xl">
              +{formattedTrips}
            </p>
            <p className="mt-1 text-xs font-bold text-[#051D3F]/70">
              {v5.metrics.tripsLabel}
            </p>
          </div>
          <div className="text-center">
            <Award className="mx-auto h-5 w-5 text-[#FB6602]" />
            <p className="mt-2 text-2xl font-black text-[#051D3F] sm:text-3xl">
              {SOCIAL_PROOF_PLACEHOLDERS.ratingScore}/5
            </p>
            <p className="mt-1 text-xs font-bold text-[#051D3F]/70">
              {v5.metrics.ratingLabel}
            </p>
          </div>
          <div className="text-center">
            <Radio className="mx-auto h-5 w-5 text-[#FB6602]" />
            <p className="mt-2 text-2xl font-black text-[#051D3F] sm:text-3xl">
              {v5.metrics.uptimeValue}
            </p>
            <p className="mt-1 text-xs font-bold text-[#051D3F]/70">
              {v5.metrics.uptimeLabel}
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. BENTO FEATURES GRID */}
      <section id="features" className="bg-[#F4F7FB] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#FB6602]">
              {v5.features.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
              {v5.features.headline}
            </h2>
            <p className="mt-3 text-base text-[#051D3F]/75">
              {v5.features.subheadline}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {v5.features.items.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="group rounded-3xl border border-[#051D3F]/10 bg-white p-7 shadow-sm transition hover:border-[#FB6602]/50 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#051D3F] text-[#FB6602] transition-colors group-hover:bg-[#FB6602] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-[#051D3F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#051D3F]/75">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HORIZONTAL 3-STEP ONBOARDING */}
      <section id="steps" className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#051D3F]/8 px-3.5 py-1 text-xs font-extrabold text-[#051D3F]">
              {v5.steps.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
              {v5.steps.headline}
            </h2>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            {/* Dashed connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-12 hidden border-t-2 border-dashed border-[#FB6602]/40 md:block"
            />

            {v5.steps.items.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.number}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative rounded-3xl border border-[#051D3F]/12 bg-[#F4F7FB] p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FB6602] text-white shadow-md shadow-[#FB6602]/25">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-3xl font-black text-[#051D3F]/18">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-black text-[#051D3F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#051D3F]/75">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SAFETY & ANIMATED NOTIFICATION FEED */}
      <section id="safety" className="bg-[#051D3F] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-block rounded-full bg-[#FB6602] px-3.5 py-1 text-xs font-extrabold text-white">
              {v5.safety.eyebrow}
            </span>
            <h2 className="text-2xl font-black leading-snug sm:text-4xl">
              {v5.safety.headline}
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              {v5.safety.description}
            </p>

            <ul className="space-y-3 pt-1">
              {v5.safety.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm font-semibold text-white/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FB6602]" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/15">
              <Image
                src="/images/hero-family.png"
                alt={v5.safety.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>

            <div className="rounded-3xl border border-[#FB6602]/35 bg-[#082652] p-5">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-[#FB6602]">
                {v5.safety.feedTitle}
              </p>
              <div className="space-y-2.5">
                {v5.safety.feedItems.map((notif, idx) => (
                  <motion.div
                    key={notif.title}
                    initial={prefersReduced ? false : { opacity: 0, x: locale === 'ar' ? 14 : -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: idx * 0.12 }}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-[#051D3F] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FB6602] text-white">
                        <BellRing className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-extrabold text-white">
                          {notif.title}
                        </p>
                        <p className="text-xs text-white/70">{notif.detail}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] font-bold text-[#FB6602]">
                      {notif.time}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PARENT REVIEWS */}
      <section className="bg-[#F4F7FB] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#051D3F]/8 px-3.5 py-1 text-xs font-extrabold text-[#051D3F]">
              {v5.reviews.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
              {v5.reviews.headline}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.items.map((item, idx) => (
              <motion.figure
                key={item.author}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-[#051D3F]/10 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1 text-[#FB6602]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-[#FB6602]" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-[#051D3F]/20" />
                  </div>
                  <blockquote className="mt-4 text-sm font-medium leading-relaxed text-[#051D3F] sm:text-base">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#051D3F]/10 pt-4">
                  <p className="text-sm font-extrabold text-[#051D3F]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#051D3F]/65">{item.role}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-[#051D3F]/50">
            {testimonials.placeholderNotice}
          </p>
        </div>
      </section>

      {/* 7. INTERACTIVE FAQ ACCORDION */}
      <section id="faq" className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#FB6602]">
              {v5.faq.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
              {v5.faq.headline}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {v5.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#FB6602] bg-[#F4F7FB]'
                      : 'border-[#051D3F]/12 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-extrabold text-[#051D3F]"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FB6602] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-[#051D3F]/80">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WHATSAPP SAFETY GUIDE LEAD MAGNET */}
      {leadSlot}

      {/* 9. CLOSING PRODUCT CTA */}
      <section className="bg-[#F4F7FB] px-4 pb-20 pt-8 sm:px-6 sm:pb-28 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#051D3F] p-8 text-center text-white shadow-2xl sm:p-14 lg:flex-row lg:text-start">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl font-black leading-tight sm:text-4xl">
              {v5.closing.headline}
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              {v5.closing.subheadline}
            </p>
          </div>
          <TrackedCtaLink
            href="/download"
            location="closing_v5_banner"
            label={v5.closing.cta}
            locale={locale}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
          >
            <Download className="h-5 w-5" />
            <span>{v5.closing.cta}</span>
          </TrackedCtaLink>
        </div>
      </section>

      {/* 10. V5 FOOTER */}
      <footer className="border-t border-white/10 bg-[#051D3F] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="space-y-4 md:col-span-1">
              <div className="inline-flex items-center gap-3">
                <div className="overflow-hidden rounded-2xl border border-white/15 shadow-md">
                  <Image
                    src="/brand/ab-logo-orange.jpg"
                    alt="Abonne"
                    width={48}
                    height={48}
                    className="h-11 w-11 object-cover"
                  />
                </div>
                <span className="text-xl font-black text-white">Abonne</span>
              </div>
              <p className="text-base font-bold text-white/90">{footer.tagline}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
                {footer.productHeading}
              </h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a href="#features" className="transition hover:text-[#FB6602]">
                    {v5.nav.features}
                  </a>
                </li>
                <li>
                  <a href="#steps" className="transition hover:text-[#FB6602]">
                    {v5.nav.steps}
                  </a>
                </li>
                <li>
                  <a href="#safety" className="transition hover:text-[#FB6602]">
                    {v5.nav.safety}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-[#FB6602]">
                    {v5.nav.faq}
                  </a>
                </li>
                <li>
                  <Link href="/download" className="transition hover:text-[#FB6602]">
                    {footer.download}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
                {footer.legalHeading}
              </h3>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <Link href="/privacy" className="transition hover:text-[#FB6602]">
                    {footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition hover:text-[#FB6602]">
                    {footer.terms}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FB6602]">
                {footer.schoolsHeading}
              </h3>
              <div className="rounded-2xl border border-[#FB6602]/35 bg-[#FB6602]/12 p-4 text-sm text-white/90">
                {footer.schoolsSoon}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:text-start">
            {footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}

