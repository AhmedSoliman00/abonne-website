'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { CheckCircle2, Download } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';

export interface AppJourneyStep {
  number: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

interface AppJourneySectionProps {
  locale: 'ar' | 'en';
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  schoolLabel: string;
  arrivalNow: string;
  arrivalTitle: string;
  arrivalSubtitle: string;
  steps: AppJourneyStep[];
}

/**
 * Architectural school gate arch whose double doors spring open when the bus arrives.
 */
function OpeningSchoolGate({
  isOpen,
  prefersReduced,
  schoolLabel,
}: {
  isOpen: boolean;
  prefersReduced: boolean;
  schoolLabel: string;
}) {
  const gateTransition = prefersReduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 180, damping: 22 };

  return (
    <div className="flex flex-col items-center">
      <svg
        width="168"
        height="112"
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
        className="drop-shadow-[0_10px_20px_rgba(5,29,63,0.16)]"
      >
        <defs>
          <linearGradient id="schoolyard-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
        </defs>

        {/* School Flagpole & Pennant */}
        <line
          x1="90"
          y1="4"
          x2="90"
          y2="22"
          stroke="#051D3F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M91 5 L108 10 L91 15 Z" fill="#FB6602" />

        {/* Orange Pediment Roof */}
        <path
          d="M20 44 L90 18 L160 44 Z"
          fill="#FB6602"
          stroke="#051D3F"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="26" y="42" width="128" height="9" rx="3" fill="#051D3F" />

        {/* Warm Lit Schoolyard Interior Visible When Gate Opens */}
        <rect
          x="46"
          y="51"
          width="88"
          height="59"
          fill="url(#schoolyard-glow)"
        />
        <motion.g
          initial={false}
          animate={{ opacity: isOpen ? 1 : 0.15, scale: isOpen ? 1 : 0.8 }}
          transition={gateTransition}
          style={{ transformOrigin: '90px 80px' }}
        >
          <circle cx="90" cy="80" r="16" fill="#10B981" fillOpacity="0.18" />
          <circle cx="90" cy="80" r="11" fill="#10B981" />
          <path
            d="M84.5 80.2 L88.2 84 L95.8 76.2"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Left Animated Gate Door */}
        <motion.g
          initial={false}
          animate={{ scaleX: isOpen ? 0.18 : 1 }}
          transition={gateTransition}
          style={{ transformOrigin: '46px 81px' }}
        >
          <rect
            x="46"
            y="53"
            width="43.5"
            height="57"
            fill="#1E3A5F"
            stroke="#051D3F"
            strokeWidth="1.5"
          />
          <line x1="56" y1="57" x2="56" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="67" y1="57" x2="67" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="78" y1="57" x2="78" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <circle cx="84" cy="82" r="2.2" fill="#FB6602" />
        </motion.g>

        {/* Right Animated Gate Door */}
        <motion.g
          initial={false}
          animate={{ scaleX: isOpen ? 0.18 : 1 }}
          transition={gateTransition}
          style={{ transformOrigin: '134px 81px' }}
        >
          <rect
            x="90.5"
            y="53"
            width="43.5"
            height="57"
            fill="#1E3A5F"
            stroke="#051D3F"
            strokeWidth="1.5"
          />
          <line x1="102" y1="57" x2="102" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="113" y1="57" x2="113" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="124" y1="57" x2="124" y2="106" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" />
          <circle cx="96" cy="82" r="2.2" fill="#FB6602" />
        </motion.g>

        {/* Left & Right Navy Pillars */}
        <rect x="28" y="51" width="18" height="59" rx="2" fill="#051D3F" />
        <rect x="134" y="51" width="18" height="59" rx="2" fill="#051D3F" />

        {/* Ground Threshold */}
        <rect x="18" y="109" width="144" height="7" rx="3.5" fill="#051D3F" />
      </svg>

      <div
        className={`-mt-1 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-black shadow-sm transition-colors duration-300 sm:text-sm ${
          isOpen
            ? 'border-[#10B981]/50 bg-white/95 text-[#051D3F]'
            : 'border-[#051D3F]/15 bg-white/85 text-[#051D3F]'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full transition-colors duration-300 ${
            isOpen ? 'bg-[#10B981]' : 'bg-[#FB6602]'
          }`}
        />
        <span>{schoolLabel}</span>
      </div>
    </div>
  );
}

/**
 * Top-down stylized Abonne mini-bus drawn facing downward (+Y at 0deg)
 * with subtle warm front headlights so it rotates cleanly along any curve tangent.
 */
function TopDownAbonneBus({ compact = false }: { compact?: boolean }) {
  const w = compact ? 34 : 42;
  const h = compact ? 58 : 72;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 48 82"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_6px_12px_rgba(5,29,63,0.35)]"
    >
      <defs>
        <linearGradient id="abonne-headlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle warm front headlight beams pointing forward (+Y) */}
      <polygon points="12,56 5,80 20,80 18,56" fill="url(#abonne-headlight)" />
      <polygon points="30,56 28,80 43,80 36,56" fill="url(#abonne-headlight)" />

      {/* Side mirrors */}
      <rect x="4" y="42" width="5" height="6" rx="1.5" fill="#051D3F" />
      <rect x="39" y="42" width="5" height="6" rx="1.5" fill="#051D3F" />

      {/* Outer chassis */}
      <rect
        x="8"
        y="6"
        width="32"
        height="52"
        rx="9"
        fill="#FB6602"
        stroke="#FFFFFF"
        strokeWidth="2"
      />

      {/* Rear window (-Y) */}
      <rect x="13" y="10" width="22" height="6" rx="2.5" fill="#051D3F" />

      {/* Roof center strip + AC / safety hatch accents */}
      <rect
        x="14"
        y="19"
        width="20"
        height="20"
        rx="4"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <rect
        x="18"
        y="22"
        width="12"
        height="5"
        rx="2"
        fill="#FB6602"
        fillOpacity="0.28"
      />
      <rect
        x="18"
        y="30"
        width="12"
        height="5"
        rx="2"
        fill="#FB6602"
        fillOpacity="0.28"
      />

      {/* Front panoramic windshield (+Y) */}
      <path
        d="M12 42 C12 40.5 13 40 14.5 40 H33.5 C35 40 36 40.5 36 42 L34.5 50 C34.2 51.5 33 52 31.5 52 H16.5 C15 52 13.8 51.5 13.5 50 Z"
        fill="#051D3F"
      />
      {/* Subtle windshield glare */}
      <path
        d="M15 43 L20 43 L17.5 49 L14.5 49 Z"
        fill="#FFFFFF"
        fillOpacity="0.25"
      />

      {/* Warm front headlight lenses */}
      <rect x="11" y="54.5" width="6" height="3" rx="1.2" fill="#FEF08A" />
      <rect x="31" y="54.5" width="6" height="3" rx="1.2" fill="#FEF08A" />
    </svg>
  );
}

export function AppJourneySection({
  locale,
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  schoolLabel,
  arrivalNow,
  arrivalTitle,
  arrivalSubtitle,
  steps,
}: AppJourneySectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const roadPathRef = useRef<SVGPathElement>(null);
  const busRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hasArrived, setHasArrived] = useState(Boolean(prefersReduced));

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const mobileBusTop = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? ['100%', '100%'] : ['0%', '100%'],
  );

  const textDir = locale === 'ar' ? 'rtl' : 'ltr';
  const roadStyle = prefersReduced ? undefined : { pathLength: smoothProgress };

  // Winding S-curve path connecting alternating right -> left -> right -> left mockups
  const roadPath =
    'M 640 70 C 640 240, 260 220, 260 400 C 260 580, 640 560, 640 740 C 640 920, 260 900, 260 1080 C 260 1180, 450 1205, 450 1250';

  const updateBus = useCallback(
    (progress: number) => {
      const p = prefersReduced ? 1 : Math.max(0, Math.min(1, progress));
      const reached = Boolean(prefersReduced) || p >= 0.92;
      setHasArrived((prev) => (prev === reached ? prev : reached));

      const trackEl = trackRef.current;
      const pathEl = roadPathRef.current;
      const busEl = busRef.current;
      if (!trackEl || !pathEl || !busEl) return;

      const W = trackEl.clientWidth;
      const H = trackEl.clientHeight;
      if (W <= 0 || H <= 0) return;

      const totalLen = pathEl.getTotalLength();
      if (totalLen <= 0) return;

      const dist = p * totalLen;
      const eps = Math.min(8, totalLen * 0.01);
      const pt = pathEl.getPointAtLength(dist);
      const ptBefore = pathEl.getPointAtLength(Math.max(0, dist - eps));
      const ptAfter = pathEl.getPointAtLength(Math.min(totalLen, dist + eps));

      const px = (pt.x / 900) * W;
      const py = (pt.y / 1280) * H;

      // Account for non-uniform preserveAspectRatio="none" scaling when calculating angle
      const dx = ((ptAfter.x - ptBefore.x) / 900) * W;
      const dy = ((ptAfter.y - ptBefore.y) / 1280) * H;
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI - 90;

      busEl.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${deg}deg)`;
    },
    [prefersReduced],
  );

  useMotionValueEvent(smoothProgress, 'change', updateBus);

  useEffect(() => {
    updateBus(smoothProgress.get());
    const trackEl = trackRef.current;
    if (!trackEl || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      updateBus(smoothProgress.get());
    });
    observer.observe(trackEl);
    return () => observer.disconnect();
  }, [smoothProgress, updateBus]);

  return (
    <section
      id="how-it-works"
      className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <GlassCard
          variant="light"
          className="mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-8"
        >
          <span className="inline-block rounded-full bg-[#FB6602]/15 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-4xl">
            {headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
            {subheadline}
          </p>
        </GlassCard>

        {/* Alternating Mockups + Animated Orange S-Curve Road */}
        <div ref={trackRef} className="relative mt-14 sm:mt-20">
          {/* Desktop Animated S-Curve Orange Road (echoes the ab logo dashed curve) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 1280"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            {/* Soft dark road outline */}
            <path
              ref={roadPathRef}
              d={roadPath}
              fill="none"
              stroke="#051D3F"
              strokeOpacity="0.14"
              strokeWidth="22"
              strokeLinecap="round"
            />
            {/* Animated Brand Orange Road */}
            <motion.path
              d={roadPath}
              fill="none"
              stroke="#FB6602"
              strokeWidth="16"
              strokeLinecap="round"
              style={roadStyle}
            />
            {/* White Dashed Center Stripes */}
            <motion.path
              d={roadPath}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="11 16"
              style={roadStyle}
            />
          </svg>

          {/* Desktop Top-Down Mini-Bus Gliding Along the S-Curve Road */}
          <div
            ref={busRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden will-change-transform md:block"
          >
            <TopDownAbonneBus />
          </div>

          {/* Mobile Vertical Orange Dashed Road Connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 top-10 -translate-x-1/2 border-s-4 border-dashed border-[#FB6602]/70 md:hidden"
          />

          {/* Mobile Compact Top-Down Mini-Bus Gliding Along Vertical Road */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 top-10 z-20 -translate-x-1/2 md:hidden"
          >
            <motion.div
              style={{ top: mobileBusTop }}
              className="relative -translate-y-1/2"
            >
              <TopDownAbonneBus compact />
            </motion.div>
          </div>

          <div className="relative z-10 space-y-16 md:space-y-24">
            {steps.map((step, idx) => {
              // Step 0 & 2 -> Phone on visual RIGHT, Copy on visual LEFT
              // Step 1 & 3 -> Phone on visual LEFT, Copy on visual RIGHT
              const phoneOnRight = idx % 2 === 0;

              return (
                <div
                  key={step.number}
                  dir="ltr"
                  className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
                >
                  {/* Phone Mockup Column */}
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 28, scale: 0.96 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className={`flex justify-center md:col-span-6 ${
                      phoneOnRight ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <div className="relative">
                      {/* Soft Orange Glow Halo */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-[#FB6602]/20 blur-2xl"
                      />

                      {/* Sleek Smartphone Frame */}
                      <div className="relative w-[248px] rounded-[2.6rem] bg-[#051D3F] p-2.5 shadow-2xl shadow-[#051D3F]/35 ring-1 ring-white/25 sm:w-[276px]">
                        {/* Subtle Dynamic Island Speaker Pill */}
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-4 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-[#051D3F]"
                        />

                        {/* Inner Screen */}
                        <div className="relative aspect-[460/924] w-full overflow-hidden rounded-[2rem] bg-white">
                          <Image
                            src={step.image}
                            alt={step.imageAlt}
                            fill
                            sizes="(max-width: 640px) 248px, 276px"
                            className="object-cover object-top"
                          />
                        </div>

                        {/* Floating Step Number Badge on Phone Edge */}
                        <div
                          className={`absolute -top-3 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-white bg-[#FB6602] text-sm font-black text-white shadow-lg shadow-[#FB6602]/40 ${
                            phoneOnRight ? '-left-3' : '-right-3'
                          }`}
                        >
                          {step.number}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Description Card Column */}
                  <motion.div
                    dir={textDir}
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.08 }}
                    className={`md:col-span-6 ${
                      phoneOnRight ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <GlassCard
                      variant="light"
                      className="rounded-3xl p-6 sm:p-8"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602]/15 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
                          {step.tag}
                        </span>
                        <span className="text-3xl font-black text-[#FB6602]">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-black text-[#051D3F] sm:text-2xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/85 sm:text-base">
                        {step.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-[#2c4059]/10 pt-4">
                        {step.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs font-bold text-[#051D3F] sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB6602]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* School Gate Destination & Push Notification Arrival */}
        <div
          dir={textDir}
          className="relative z-20 -mt-1 flex flex-col items-center text-center"
        >
          <OpeningSchoolGate
            isOpen={hasArrived}
            prefersReduced={Boolean(prefersReduced)}
            schoolLabel={schoolLabel}
          />

          {/* Realistic Abonne Mobile Push Notification Card */}
          <motion.div
            initial={false}
            animate={
              hasArrived
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -12, scale: 0.94 }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : { type: 'spring', stiffness: 280, damping: 24 }
            }
            aria-hidden={!hasArrived}
            className="mt-4 w-full max-w-sm rounded-2xl border border-white/70 bg-white/95 p-3.5 text-start shadow-xl shadow-[#051D3F]/15 backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <Image
                src="/brand/ab-logo-orange.jpg"
                alt="Abonne"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-[#051D3F]">
                      Abonne
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#2c4059]/60">
                    {arrivalNow}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-black text-[#051D3F]">
                  {arrivalTitle}
                </p>
                <p className="mt-0.5 text-xs font-medium text-emerald-700">
                  {arrivalSubtitle}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA Anchored at End of Road */}
        <div className="relative z-10 mt-8 text-center sm:mt-10">
          <TrackedCtaLink
            href="/download"
            location="app_journey_section"
            label={ctaLabel}
            locale={locale}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
          >
            <Download className="h-5 w-5" />
            <span>{ctaLabel}</span>
          </TrackedCtaLink>
        </div>
      </div>
    </section>
  );
}
