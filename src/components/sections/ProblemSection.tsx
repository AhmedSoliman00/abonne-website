'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BellRing, Clock, PhoneMissed, TriangleAlert } from 'lucide-react';
import { glassCardClass } from '@/components/ui/GlassCard';

export interface ProblemTimelineItem {
  time: string;
  title: string;
  detail: string;
  callStatus?: string;
  callFailed?: string;
}

interface ProblemSectionProps {
  eyebrow: string;
  headline: string;
  timeline: ProblemTimelineItem[];
  stakes: string;
  safetyNote: string;
  turningPoint: {
    appLabel: string;
    time: string;
    title: string;
    body: string;
  };
}

export function ProblemSection({
  eyebrow,
  headline,
  timeline,
  stakes,
  safetyNote,
  turningPoint,
}: ProblemSectionProps) {
  return (
    <section id="problem" className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-14">
        {/* Section header card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className={glassCardClass(
            'light',
            'mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-10',
          )}
        >
          <span className="inline-block rounded-full bg-slate-200/80 px-3.5 py-1 text-xs font-bold text-[#2c4059]">
            {eyebrow}
          </span>
          <h2 className="mt-4 text-2xl font-black leading-snug text-[#2c4059] sm:text-4xl">
            {headline}
          </h2>
        </motion.div>

        {/* Morning Timeline Beats */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Timeline Cards */}
          <div className="space-y-6 lg:col-span-7">
            {timeline.map((beat, idx) => {
              const isCallBeat = Boolean(beat.callStatus);
              const mobileImage =
                idx === 0
                  ? '/images/problem-waiting.png'
                  : idx === 3
                    ? '/images/problem-dad-office.png'
                    : null;

              return (
                <motion.div
                  key={beat.time}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={glassCardClass('light', 'rounded-3xl p-6 sm:p-7')}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-[#2c4059]">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      {beat.time}
                    </span>
                    {isCallBeat && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                        <PhoneMissed className="h-3.5 w-3.5" />
                        {beat.callFailed}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold text-[#2c4059] sm:text-xl">
                    {beat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c4059]/75 sm:text-base">
                    {beat.detail}
                  </p>

                  {isCallBeat && (
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-red-200/80 bg-red-50/75 px-4 py-3 text-sm font-bold text-red-700">
                      <span className="flex items-center gap-2">
                        <PhoneMissed className="h-4 w-4 animate-pulse" />
                        {beat.callStatus}
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-wide">
                        {beat.callFailed}
                      </span>
                    </div>
                  )}

                  {mobileImage && (
                    <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200 lg:hidden">
                      <Image
                        src={mobileImage}
                        alt={beat.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Accompanying Pixar Character Beats (Sticky on Desktop) */}
          <div className="hidden space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className={glassCardClass('light', 'overflow-hidden rounded-3xl p-3')}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <Image
                  src="/images/problem-waiting.png"
                  alt={timeline[0]?.title || ''}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className={glassCardClass('light', 'overflow-hidden rounded-3xl p-3')}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <Image
                  src="/images/problem-dad-office.png"
                  alt={timeline[3]?.title || ''}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stakes Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className={glassCardClass(
            'dark',
            'mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-9',
          )}
        >
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#ef7b3e]">
            <TriangleAlert className="h-5 w-5" />
          </div>
          <p className="text-xl font-black sm:text-2xl">{stakes}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            {safetyNote}
          </p>
        </motion.div>

        {/* Turning Point Push Notification (illuminates the 3D scene) */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          className="mx-auto max-w-xl pt-6"
        >
          <div
            className={glassCardClass(
              'highlight',
              'relative overflow-hidden rounded-3xl p-5 sm:p-6',
            )}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#ef7b3e] text-white shadow-md">
                <BellRing className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#ef7b3e]">
                  <span>{turningPoint.appLabel}</span>
                  <span className="text-[#2c4059]/50">{turningPoint.time}</span>
                </div>
                <h3 className="mt-1 text-lg font-black text-[#2c4059] sm:text-xl">
                  🚌 {turningPoint.title}
                </h3>
                <p className="mt-1 text-sm text-[#2c4059]/75">
                  {turningPoint.body}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

