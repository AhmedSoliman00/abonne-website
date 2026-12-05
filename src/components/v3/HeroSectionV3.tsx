'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Lottie from 'lottie-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowDownLeft,
  ArrowDownRight,
  CheckCircle2,
  Download,
  ShieldCheck,
} from 'lucide-react';
import heroBusLottie from '@/assets/lottie/abonne-hero-bus.json';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';

interface HeroSectionV3Props {
  locale: 'ar' | 'en';
  copy: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    livePillTitle: string;
    livePillSubtitle: string;
    trustNote: string;
  };
  clarityPills: string[];
}

export function HeroSectionV3({
  locale,
  copy,
  clarityPills,
}: HeroSectionV3Props) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  const stageRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 18 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
    );
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative overflow-hidden bg-[#051D3F] pb-16 pt-10 text-white sm:pb-24 sm:pt-14">
      {/* Electric Orange radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 end-1/4 h-[460px] w-[580px] rounded-full bg-[#FB6602]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 start-1/4 h-[340px] w-[420px] rounded-full bg-[#FB6602]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-6 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FB6602]/40 bg-[#FB6602]/15 px-3.5 py-1.5 text-xs font-bold text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FB6602] opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FB6602]" />
            </span>
            <span>{copy.badge}</span>
          </div>

          <h1 className="text-3xl font-black leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-[3.15rem]">
            {copy.headline}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {copy.subheadline}
          </p>

          {/* 3 Scannable Clarity Pills */}
          <ul className="flex flex-wrap gap-2.5 pt-1">
            {clarityPills.map((pill) => (
              <li
                key={pill}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-bold text-white"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FB6602]" />
                <span>{pill}</span>
              </li>
            ))}
          </ul>

          {/* Direct & Transitional CTAs */}
          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <TrackedCtaLink
              href="/download"
              location="hero_v3_primary"
              label={copy.primaryCta}
              locale={locale}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
            >
              <Download className="h-5 w-5" />
              <span>{copy.primaryCta}</span>
            </TrackedCtaLink>

            <a
              href="#lead-guide"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-4 text-sm font-bold text-white transition hover:border-[#FB6602] hover:bg-[#FB6602]/15"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowIcon className="h-4 w-4 text-[#FB6602]" />
            </a>
          </div>

          <p className="flex items-center gap-2 text-xs font-semibold text-white/70">
            <ShieldCheck className="h-4 w-4 text-[#FB6602]" />
            <span>{copy.trustNote}</span>
          </p>
        </motion.div>

        {/* Interactive 3D-Tilt Lottie Bus Stage (Zero Three.js) */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative lg:col-span-6"
          style={{ perspective: 1100 }}
        >
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative overflow-visible rounded-[2.25rem] border border-[#FB6602]/35 bg-gradient-to-br from-[#082652] to-[#051D3F] p-5 shadow-2xl shadow-black/40 sm:p-7"
          >
            {/* Top Brand Stamp using Uploaded Orange Logo */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="overflow-hidden rounded-xl border border-white/20 shadow-md">
                  <Image
                    src="/brand/ab-logo-orange.jpg"
                    alt="Abonne Mark"
                    width={42}
                    height={42}
                    priority
                    className="h-10 w-10 object-cover"
                  />
                </div>
                <span className="rounded-full bg-[#FB6602]/20 px-3 py-1 text-[11px] font-extrabold text-[#FB6602]">
                  GPS LIVE
                </span>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-[#FB6602] shadow-[0_0_12px_#FB6602]" />
            </div>

            {/* Lottie 3D-feel Isometric Bus Animation */}
            <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#051D3F]">
              <Lottie
                animationData={heroBusLottie}
                loop={!reducedMotion}
                autoplay={!reducedMotion}
                className="h-full w-full"
              />
            </div>

            {/* Floating Depth Chip (3D parallax) */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center gap-3 rounded-2xl border border-[#FB6602]/35 bg-white p-3.5 text-[#051D3F] shadow-xl sm:absolute sm:-bottom-5 sm:start-6 sm:mt-0 sm:max-w-xs"
              style={{ transform: 'translateZ(36px)' }}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FB6602]">
                <Image
                  src="/brand/ab-logo-orange.jpg"
                  alt="Abonne"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#051D3F]">
                  {copy.livePillTitle}
                </p>
                <p className="truncate text-xs font-bold text-[#FB6602]">
                  {copy.livePillSubtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

