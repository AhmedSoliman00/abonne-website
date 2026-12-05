'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Award,
  BellRing,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock,
  Clock4,
  Download,
  HeartHandshake,
  KeyRound,
  MapPinCheck,
  PhoneMissed,
  Route,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import type { ProblemTimelineItem } from '@/components/sections/ProblemSection';

interface StorySectionsV2Props {
  locale: 'ar' | 'en';
  problem: {
    eyebrow: string;
    headline: string;
    timeline: ProblemTimelineItem[];
    takeaways: string[];
    stakes: string;
    safetyNote: string;
    turningPoint: {
      appLabel: string;
      time: string;
      title: string;
      body: string;
    };
  };
  lightReveal: {
    eyebrow: string;
    headline: string;
    body: string;
    chips: string[];
  };
  guide: {
    eyebrow: string;
    empathy: string;
    authority: string;
    schoolsLabel: string;
    tripsLabel: string;
    ratingLabel: string;
    reviewsSub: string;
    placeholderBadge: string;
    partnersHeading: string;
  };
  plan: {
    eyebrow: string;
    headline: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
      stopLabel: string;
    }>;
    takeaways: string[];
    ctaLabel: string;
  };
  success: {
    eyebrow: string;
    headline: string;
    cards: Array<{ title: string; description: string }>;
    takeaways: string[];
  };
}

const PLAN_ICONS = [Download, KeyRound, MapPinCheck];
const SUCCESS_ICONS = [Clock4, BellRing, BriefcaseBusiness];

export function StorySectionsV2({
  locale,
  problem,
  lightReveal,
  guide,
  plan,
  success,
}: StorySectionsV2Props) {
  const partners = SOCIAL_PROOF_PLACEHOLDERS.partnerNames[locale];
  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const formattedTrips =
    SOCIAL_PROOF_PLACEHOLDERS.dailyTripsCount.toLocaleString(numberLocale);
  const formattedSchools =
    SOCIAL_PROOF_PLACEHOLDERS.schoolsCount.toLocaleString(numberLocale);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* 2A. PROBLEM: Reading-rail cards keeping the opposite 3D stage open */}
      <section id="problem" className="py-20 sm:py-28">
        <div className="lg:max-w-[33rem]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            <span className="inline-block rounded-full bg-slate-200/85 px-3.5 py-1 text-xs font-bold text-[#2c4059]">
              {problem.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black leading-snug text-[#2c4059] sm:text-3xl">
              {problem.headline}
            </h2>
          </motion.div>

          <div className="mt-6 space-y-5">
            {problem.timeline.map((beat, idx) => {
              const isCallBeat = Boolean(beat.callStatus);
              const beatImage =
                idx === 0
                  ? '/images/problem-waiting.png'
                  : idx === 3
                    ? '/images/problem-dad-office.png'
                    : null;
              const takeaway = problem.takeaways[idx];

              return (
                <motion.article
                  key={beat.time}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-[#2c4059]">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      {beat.time}
                    </span>

                    {takeaway && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isCallBeat
                            ? 'bg-red-50 text-red-700'
                            : 'bg-slate-100 text-[#2c4059]/75'
                        }`}
                      >
                        {takeaway}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-black text-[#2c4059] sm:text-xl">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
                    {beat.detail}
                  </p>

                  {isCallBeat && (
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-red-200/85 bg-red-50/85 px-4 py-3 text-sm font-bold text-red-700">
                      <span className="flex items-center gap-2">
                        <PhoneMissed className="h-4 w-4 animate-pulse" />
                        {beat.callStatus}
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-wide">
                        {beat.callFailed}
                      </span>
                    </div>
                  )}

                  {beatImage && (
                    <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200">
                      <Image
                        src={beatImage}
                        alt={beat.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </motion.article>
              );
            })}

            {/* Stakes Callout */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-[#2c4059]/20 bg-[#2c4059] p-6 text-white shadow-2xl sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#ef7b3e]">
                  <TriangleAlert className="h-5 w-5" />
                </div>
                <p className="text-lg font-black sm:text-xl">{problem.stakes}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {problem.safetyNote}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2B. DEDICATED LIGHT-REVEAL TURNING POINT: Open bus viewport + Spotlight copy */}
      <section className="flex min-h-[88svh] flex-col justify-end py-16 sm:py-24">
        {/* Mobile breathing window so the lit 3D orange bus stays unobstructed above the card */}
        <div className="h-[30svh] lg:hidden" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="space-y-4 lg:max-w-[34rem]"
        >
          <div className="rounded-3xl border-2 border-[#ef7b3e]/45 bg-white/95 p-6 shadow-2xl shadow-[#ef7b3e]/15 backdrop-blur-md sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ef7b3e]/15 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
              <Sparkles className="h-3.5 w-3.5" />
              {lightReveal.eyebrow}
            </span>

            <h2 className="mt-3 text-2xl font-black leading-snug text-[#2c4059] sm:text-3xl">
              {lightReveal.headline}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
              {lightReveal.body}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {lightReveal.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#fff5eb] px-3 py-1 text-xs font-bold text-[#c25319]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ef7b3e]" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Animated Live Push Notification */}
          <div className="rounded-3xl border-2 border-[#ef7b3e] bg-white p-5 shadow-2xl shadow-[#ef7b3e]/25">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ef7b3e] text-white shadow-md">
                <BellRing className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#ef7b3e]">
                  <span>{problem.turningPoint.appLabel}</span>
                  <span className="text-[#2c4059]/50">
                    {problem.turningPoint.time}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-black text-[#2c4059] sm:text-lg">
                  🚌 {problem.turningPoint.title}
                </h3>
                <p className="mt-1 text-xs text-[#2c4059]/75 sm:text-sm">
                  {problem.turningPoint.body}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. GUIDE: Empathy & Authority on Reading Rail */}
      <section className="py-20 sm:py-28">
        <div className="rounded-[2rem] border border-white/80 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:max-w-[34rem]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ef7b3e]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
            <HeartHandshake className="h-4 w-4" />
            {guide.eyebrow}
          </span>

          <h2 className="mt-4 text-2xl font-black leading-snug text-[#2c4059] sm:text-3xl">
            {guide.empathy}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
            {guide.authority}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#2c4059]/10 bg-[#fcfaf8] p-3.5 text-center">
              <Building2 className="mx-auto h-5 w-5 text-[#ef7b3e]" />
              <p className="mt-2 text-xl font-black text-[#2c4059] sm:text-2xl">
                +{formattedSchools}
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#2c4059]/75">
                {guide.schoolsLabel}
              </p>
            </div>

            <div className="rounded-2xl border border-[#2c4059]/10 bg-[#fcfaf8] p-3.5 text-center">
              <Route className="mx-auto h-5 w-5 text-[#ef7b3e]" />
              <p className="mt-2 text-xl font-black text-[#2c4059] sm:text-2xl">
                +{formattedTrips}
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#2c4059]/75">
                {guide.tripsLabel}
              </p>
            </div>

            <div className="rounded-2xl border border-[#2c4059]/10 bg-[#fcfaf8] p-3.5 text-center">
              <Award className="mx-auto h-5 w-5 text-[#ef7b3e]" />
              <p className="mt-2 text-xl font-black text-[#2c4059] sm:text-2xl">
                {SOCIAL_PROOF_PLACEHOLDERS.ratingScore}/5
              </p>
              <p className="mt-0.5 text-[11px] font-bold text-[#2c4059]/75">
                {guide.ratingLabel}
              </p>
            </div>
          </div>

          <p className="mt-2 text-center text-[11px] text-[#2c4059]/55">
            {guide.reviewsSub}
          </p>

          {SOCIAL_PROOF_PLACEHOLDERS.isPlaceholder && (
            <p className="mt-1 text-center text-[11px] font-medium text-[#2c4059]/45">
              {guide.placeholderBadge}
            </p>
          )}

          <div className="mt-6 border-t border-[#2c4059]/10 pt-5">
            <p className="text-xs font-bold text-[#2c4059]/60">
              {guide.partnersHeading}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-[#2c4059]/10 bg-[#fcfaf8] px-3 py-1.5 text-xs font-bold text-[#2c4059]/80"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PLAN: 3 Crisp Steps on Reading Rail */}
      <section id="how-it-works" className="py-20 sm:py-28">
        <div className="space-y-5 lg:max-w-[34rem]">
          <div className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xl backdrop-blur-md sm:p-7">
            <span className="inline-block rounded-full bg-[#ef7b3e]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
              {plan.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-3xl">
              {plan.headline}
            </h2>
          </div>

          {plan.steps.map((step, idx) => {
            const Icon = PLAN_ICONS[idx % PLAN_ICONS.length];
            const takeaway = plan.takeaways[idx];
            return (
              <div
                key={step.number}
                className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xl backdrop-blur-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ef7b3e] text-white shadow-md shadow-[#ef7b3e]/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold text-[#ef7b3e]">
                      {step.stopLabel}
                    </span>
                  </div>
                  <span className="text-2xl font-black text-[#2c4059]/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-black text-[#2c4059]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2c4059]/80">
                  {step.description}
                </p>

                {takeaway && (
                  <p className="mt-3 rounded-xl bg-[#fff7ee] px-3.5 py-2 text-xs font-bold text-[#c25319]">
                    {takeaway}
                  </p>
                )}
              </div>
            );
          })}

          <div className="pt-2">
            <TrackedCtaLink
              href="/download"
              location="plan_v2_section"
              label={plan.ctaLabel}
              locale={locale}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ef7b3e] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#ef7b3e]/30 transition hover:-translate-y-0.5 hover:bg-[#dc682c] sm:w-auto"
            >
              <Download className="h-5 w-5" />
              <span>{plan.ctaLabel}</span>
            </TrackedCtaLink>
          </div>
        </div>
      </section>

      {/* 5. SUCCESS: Benefits with Clear Takeaways */}
      <section id="benefits" className="py-20 sm:py-28">
        <div className="space-y-5 lg:max-w-[34rem]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xl backdrop-blur-md sm:p-7"
          >
            <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
              {success.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-3xl">
              {success.headline}
            </h2>
          </motion.div>

          {success.cards.map((card, idx) => {
            const Icon = SUCCESS_ICONS[idx % SUCCESS_ICONS.length];
            const takeaway = success.takeaways[idx];
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xl backdrop-blur-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-black text-[#2c4059]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2c4059]/80">
                      {card.description}
                    </p>
                    {takeaway && (
                      <p className="mt-3 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
                        {takeaway}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

