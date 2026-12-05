'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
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
  Navigation,
  PhoneMissed,
  Radio,
  Route,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  WifiOff,
} from 'lucide-react';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import {
  trackStoryChapterView,
  type StoryChapterId,
} from '@/lib/analytics';
import type { ProblemTimelineItem } from '@/components/sections/ProblemSection';
import type { StoryTelemetryCopy } from '@/components/story/StoryExperience';
import { BusStageV4 } from './BusStageV4';

gsap.registerPlugin(ScrollTrigger);

interface StorySectionsV4Props {
  locale: 'ar' | 'en';
  chapterLabels: Record<StoryChapterId, string>;
  sceneCaptions: Record<StoryChapterId, string>;
  telemetry: StoryTelemetryCopy;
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

const CHAPTER_ORDER: StoryChapterId[] = [
  'problem',
  'turning',
  'guide',
  'plan',
  'success',
];

const PLAN_ICONS = [Download, KeyRound, MapPinCheck];
const SUCCESS_ICONS = [Clock4, BellRing, BriefcaseBusiness];

function getChapterFromProgress(p: number): StoryChapterId {
  if (p < 0.27) return 'problem';
  if (p < 0.43) return 'turning';
  if (p < 0.63) return 'guide';
  if (p < 0.84) return 'plan';
  return 'success';
}

export function StorySectionsV4({
  locale,
  chapterLabels,
  sceneCaptions,
  telemetry,
  problem,
  lightReveal,
  guide,
  plan,
  success,
}: StorySectionsV4Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const seenChaptersRef = useRef<Set<StoryChapterId>>(new Set());

  const [activeChapter, setActiveChapter] = useState<StoryChapterId>('problem');
  const [scrollRatio, setScrollRatio] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  const partners = SOCIAL_PROOF_PLACEHOLDERS.partnerNames[locale];
  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const formattedTrips =
    SOCIAL_PROOF_PLACEHOLDERS.dailyTripsCount.toLocaleString(numberLocale);
  const formattedSchools =
    SOCIAL_PROOF_PLACEHOLDERS.schoolsCount.toLocaleString(numberLocale);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let lenis: Lenis | null = null;
    let tickHandler: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      lenis.on('scroll', ScrollTrigger.update);
      tickHandler = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          progressRef.current = p;

          const chapter = getChapterFromProgress(p);
          setActiveChapter((prev) => {
            if (prev !== chapter) {
              if (!seenChaptersRef.current.has(chapter)) {
                seenChaptersRef.current.add(chapter);
                trackStoryChapterView(chapter, locale);
              }
              return chapter;
            }
            return prev;
          });

          setScrollRatio((prev) => (Math.abs(prev - p) >= 0.02 ? p : prev));
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      if (tickHandler) {
        gsap.ticker.remove(tickHandler);
      }
      lenis?.destroy();
    };
  }, [locale]);

  const isLit = activeChapter !== 'problem';
  const activeIndex = CHAPTER_ORDER.indexOf(activeChapter);

  const liveDistance = !isLit
    ? '—'
    : activeChapter === 'success'
      ? locale === 'ar'
        ? '٠.٠ كم'
        : '0.0 km'
      : locale === 'ar'
        ? `${Math.max(0.1, (1 - scrollRatio) * 1.8).toFixed(1)} كم`
        : `${Math.max(0.1, (1 - scrollRatio) * 1.8).toFixed(1)} km`;

  const liveEta = !isLit
    ? '—'
    : activeChapter === 'success'
      ? telemetry.successEta
      : activeChapter === 'plan'
        ? locale === 'ar'
          ? 'دقيقة واحدة'
          : '1 min'
        : activeChapter === 'guide'
          ? locale === 'ar'
            ? '٣ دقايق'
            : '3 mins'
          : telemetry.turningEta;

  const checkpoints =
    locale === 'ar'
      ? ['٠١ تحرّك', '٠٢ في الطريق', '٠٣ وصل البيت']
      : ['01 Departed', '02 En Route', '03 Arrived'];

  const renderFullBleedRoad = (compact: boolean) => (
    <div className="relative h-full w-full overflow-hidden bg-[#041530] text-white">
      {/* Edge-to-Edge 3D Three.js Road */}
      <div className="absolute inset-0 h-full w-full">
        <BusStageV4 progressRef={progressRef} scrollRatio={scrollRatio} />
      </div>

      {/* Subtle top & bottom readability vignettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#041530]/85 via-[#041530]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#041530]/95 via-[#041530]/65 to-transparent"
      />

      {/* Floating Top Signal HUD */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 ${
          compact ? 'p-3' : 'p-5'
        }`}
      >
        <div
          className={`flex min-w-0 items-center gap-2.5 rounded-2xl border px-3.5 py-2 backdrop-blur-md transition-all duration-500 ${
            isLit
              ? 'border-[#FB6602]/70 bg-[#051D3F]/80 shadow-lg shadow-[#FB6602]/20'
              : 'border-white/15 bg-[#051D3F]/75'
          }`}
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
              isLit ? 'bg-[#FB6602] text-white' : 'bg-white/10 text-white/75'
            }`}
          >
            {!isLit ? (
              <WifiOff className="h-4 w-4" />
            ) : activeChapter === 'success' ? (
              <ShieldCheck className="h-4 w-4" />
            ) : (
              <Navigation className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {isLit ? (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FB6602] opacity-85" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FB6602]" />
                </span>
              ) : (
                <Radio className="h-3 w-3 text-white/60" />
              )}
              <span
                className={`text-[10px] font-extrabold ${
                  isLit ? 'text-[#FB6602]' : 'text-white/75'
                }`}
              >
                {isLit ? telemetry.liveBadge : telemetry.problemBadge}
              </span>
            </div>
            <p className="truncate text-xs font-black text-white">
              {!isLit
                ? telemetry.problemDetail
                : activeChapter === 'success'
                  ? telemetry.successStatus
                  : `${liveEta} • ${liveDistance}`}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-white/15 bg-[#051D3F]/80 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
          {chapterLabels[activeChapter]}
        </span>
      </div>

      {/* Floating Bottom Story-Sync Caption & Checkpoints */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 space-y-2.5 ${
          compact ? 'p-3' : 'p-5 sm:p-6'
        }`}
      >
        <p className="text-xs font-bold leading-relaxed text-white drop-shadow sm:text-sm">
          {sceneCaptions[activeChapter]}
        </p>

        {!compact && (
          <div className="grid grid-cols-3 gap-2">
            {checkpoints.map((label, idx) => {
              const threshold = idx === 0 ? 0.25 : idx === 1 ? 0.52 : 0.84;
              const reached = scrollRatio >= threshold;
              return (
                <div
                  key={label}
                  className={`rounded-xl border px-2 py-1.5 text-center text-[11px] font-extrabold backdrop-blur-md transition-colors duration-300 ${
                    reached
                      ? 'border-[#FB6602] bg-[#FB6602]/90 text-white'
                      : 'border-white/15 bg-[#051D3F]/65 text-white/65'
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-1.5">
            {CHAPTER_ORDER.map((ch, idx) => (
              <span
                key={ch}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  idx <= activeIndex ? 'bg-[#FB6602]' : 'bg-white/25'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-bold text-white/80">
            {Math.round(scrollRatio * 100)}%
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="relative bg-[#F4F7FB]">
      {/* Mobile Full-Bleed Sticky 3D Road Top Banner (when viewport < lg) */}
      {isDesktop === false && (
        <div className="sticky top-16 z-30 h-48 w-full border-b border-white/10 bg-[#041530] lg:hidden">
          {renderFullBleedRoad(true)}
        </div>
      )}

      {/* Full-Width Split Screen: Left = Full-Height 3D Road, Right = Story Copy */}
      <div className="lg:grid lg:grid-cols-12">
        {/* Visual Left Column: Edge-to-Edge Full-Height Sticky 3D Road */}
        <aside
          className={`hidden lg:sticky lg:top-16 lg:col-span-5 lg:block lg:h-[calc(100svh-4rem)] xl:col-span-6 ${
            locale === 'en' ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {isDesktop !== false && renderFullBleedRoad(false)}
        </aside>

        {/* Visual Right Column: Scrolling Story Copy & Cards */}
        <div
          className={`lg:col-span-7 xl:col-span-6 ${
            locale === 'en' ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="mx-auto max-w-2xl space-y-24 px-4 py-16 sm:px-8 lg:px-10 lg:py-24">
          {/* 2A. PROBLEM */}
          <section id="problem" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm sm:p-8"
            >
              <span className="inline-block rounded-full bg-[#051D3F]/10 px-3.5 py-1 text-xs font-extrabold text-[#051D3F]">
                {problem.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black leading-snug text-[#051D3F] sm:text-3xl">
                {problem.headline}
              </h2>
            </motion.div>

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
                  className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#051D3F]/8 px-3 py-1 text-xs font-extrabold text-[#051D3F]">
                      <Clock className="h-3.5 w-3.5 text-[#FB6602]" />
                      {beat.time}
                    </span>

                    {takeaway && (
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isCallBeat
                            ? 'bg-[#FB6602] text-white'
                            : 'bg-[#051D3F]/8 text-[#051D3F]'
                        }`}
                      >
                        {takeaway}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-black text-[#051D3F] sm:text-xl">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#051D3F]/80 sm:text-base">
                    {beat.detail}
                  </p>

                  {isCallBeat && (
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#FB6602]/40 bg-[#FB6602]/10 px-4 py-3 text-sm font-bold text-[#051D3F]">
                      <span className="flex items-center gap-2">
                        <PhoneMissed className="h-4 w-4 animate-pulse text-[#FB6602]" />
                        {beat.callStatus}
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-wide text-[#FB6602]">
                        {beat.callFailed}
                      </span>
                    </div>
                  )}

                  {beatImage && (
                    <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl border border-[#051D3F]/10 bg-[#051D3F]/5">
                      <Image
                        src={beatImage}
                        alt={beat.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </motion.article>
              );
            })}

            {/* Stakes Callout */}
            <div className="rounded-3xl bg-[#051D3F] p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FB6602] text-white">
                  <TriangleAlert className="h-5 w-5" />
                </div>
                <p className="text-lg font-black sm:text-xl">{problem.stakes}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {problem.safetyNote}
              </p>
            </div>
          </section>

          {/* 2B. TURNING POINT */}
          <section className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border-2 border-[#FB6602] bg-white p-6 shadow-xl shadow-[#FB6602]/15 sm:p-8"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602] px-3.5 py-1 text-xs font-extrabold text-white">
                <Sparkles className="h-3.5 w-3.5" />
                {lightReveal.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black leading-snug text-[#051D3F] sm:text-3xl">
                {lightReveal.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#051D3F]/80 sm:text-base">
                {lightReveal.body}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {lightReveal.chips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#FB6602]/30 bg-[#FB6602]/8 px-3 py-1 text-xs font-bold text-[#051D3F]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FB6602]" />
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Abonne Turning Point Push Card */}
            <div className="rounded-3xl bg-[#FB6602] p-6 text-white shadow-xl shadow-[#FB6602]/30">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#FB6602] shadow-md">
                  <BellRing className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-white/90">
                    <span>{problem.turningPoint.appLabel}</span>
                    <span>{problem.turningPoint.time}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-black sm:text-xl">
                    🚌 {problem.turningPoint.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/95">
                    {problem.turningPoint.body}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. GUIDE */}
          <section className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#FB6602]">
              <HeartHandshake className="h-4 w-4" />
              {guide.eyebrow}
            </span>

            <h2 className="mt-4 text-2xl font-black leading-snug text-[#051D3F] sm:text-3xl">
              {guide.empathy}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#051D3F]/80 sm:text-base">
              {guide.authority}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#051D3F]/10 bg-[#F4F7FB] p-4 text-center">
                <Building2 className="mx-auto h-5 w-5 text-[#FB6602]" />
                <p className="mt-2 text-xl font-black text-[#051D3F] sm:text-2xl">
                  +{formattedSchools}
                </p>
                <p className="mt-0.5 text-[11px] font-bold text-[#051D3F]/75">
                  {guide.schoolsLabel}
                </p>
              </div>
              <div className="rounded-2xl border border-[#051D3F]/10 bg-[#F4F7FB] p-4 text-center">
                <Route className="mx-auto h-5 w-5 text-[#FB6602]" />
                <p className="mt-2 text-xl font-black text-[#051D3F] sm:text-2xl">
                  +{formattedTrips}
                </p>
                <p className="mt-0.5 text-[11px] font-bold text-[#051D3F]/75">
                  {guide.tripsLabel}
                </p>
              </div>
              <div className="rounded-2xl border border-[#051D3F]/10 bg-[#F4F7FB] p-4 text-center">
                <Award className="mx-auto h-5 w-5 text-[#FB6602]" />
                <p className="mt-2 text-xl font-black text-[#051D3F] sm:text-2xl">
                  {SOCIAL_PROOF_PLACEHOLDERS.ratingScore}/5
                </p>
                <p className="mt-0.5 text-[11px] font-bold text-[#051D3F]/75">
                  {guide.ratingLabel}
                </p>
              </div>
            </div>

            <p className="mt-2 text-center text-[11px] text-[#051D3F]/60">
              {guide.reviewsSub}
            </p>
            {SOCIAL_PROOF_PLACEHOLDERS.isPlaceholder && (
              <p className="mt-1 text-center text-[11px] text-[#051D3F]/45">
                {guide.placeholderBadge}
              </p>
            )}

            <div className="mt-6 border-t border-[#051D3F]/10 pt-5">
              <p className="text-xs font-bold text-[#051D3F]/65">
                {guide.partnersHeading}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {partners.map((partner) => (
                  <span
                    key={partner}
                    className="rounded-full border border-[#051D3F]/12 bg-[#F4F7FB] px-3 py-1.5 text-xs font-bold text-[#051D3F]"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 4. PLAN */}
          <section id="how-it-works" className="space-y-5">
            <div className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm sm:p-7">
              <span className="inline-block rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#FB6602]">
                {plan.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-3xl">
                {plan.headline}
              </h2>
            </div>

            {plan.steps.map((step, idx) => {
              const Icon = PLAN_ICONS[idx % PLAN_ICONS.length];
              const takeaway = plan.takeaways[idx];
              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FB6602] text-white shadow-md shadow-[#FB6602]/25">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-extrabold text-[#FB6602]">
                        {step.stopLabel}
                      </span>
                    </div>
                    <span className="text-2xl font-black text-[#051D3F]/15">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-black text-[#051D3F]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#051D3F]/80">
                    {step.description}
                  </p>
                  {takeaway && (
                    <p className="mt-3 rounded-xl bg-[#051D3F] px-3.5 py-2 text-xs font-bold text-white">
                      {takeaway}
                    </p>
                  )}
                </div>
              );
            })}

            <TrackedCtaLink
              href="/download"
              location="plan_v4_section"
              label={plan.ctaLabel}
              locale={locale}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/25 transition hover:-translate-y-0.5 hover:bg-[#e25b00] sm:w-auto"
            >
              <Download className="h-5 w-5" />
              <span>{plan.ctaLabel}</span>
            </TrackedCtaLink>
          </section>

          {/* 5. SUCCESS */}
          <section id="benefits" className="space-y-5">
            <div className="rounded-3xl border border-[#051D3F]/12 bg-[#051D3F] p-6 text-white shadow-xl sm:p-7">
              <span className="inline-block rounded-full bg-[#FB6602] px-3.5 py-1 text-xs font-extrabold text-white">
                {success.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                {success.headline}
              </h2>
            </div>

            {success.cards.map((card, idx) => {
              const Icon = SUCCESS_ICONS[idx % SUCCESS_ICONS.length];
              const takeaway = success.takeaways[idx];
              return (
                <div
                  key={card.title}
                  className="rounded-3xl border border-[#051D3F]/12 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FB6602]/12 text-[#FB6602]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-black text-[#051D3F]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#051D3F]/80">
                        {card.description}
                      </p>
                      {takeaway && (
                        <p className="mt-3 rounded-xl bg-[#FB6602]/10 px-3.5 py-2 text-xs font-bold text-[#051D3F]">
                          {takeaway}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
          </div>
        </div>
      </div>
    </div>
  );
}

