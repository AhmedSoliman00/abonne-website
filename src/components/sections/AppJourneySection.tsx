'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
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
  steps: AppJourneyStep[];
}

export function AppJourneySection({
  locale,
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  steps,
}: AppJourneySectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const textDir = locale === 'ar' ? 'rtl' : 'ltr';
  const roadStyle = prefersReduced ? undefined : { pathLength: smoothProgress };

  // Winding S-curve path connecting alternating right -> left -> right -> left mockups
  const roadPath =
    'M 640 70 C 640 240, 260 220, 260 400 C 260 580, 640 560, 640 740 C 640 920, 260 900, 260 1080 C 260 1180, 450 1205, 450 1250';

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

          {/* Mobile Vertical Orange Dashed Road Connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 start-1/2 top-10 -translate-x-1/2 border-s-4 border-dashed border-[#FB6602]/70 md:hidden"
          />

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
                        <span className="text-3xl font-black text-[#051D3F]/15">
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

        {/* Bottom CTA Anchored at End of Road */}
        <div className="relative z-10 mt-14 text-center sm:mt-16">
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
