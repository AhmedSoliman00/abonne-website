'use client';

import type { StoryChapterId } from '@/lib/analytics';
import { Bus, MapPin, ShieldCheck } from 'lucide-react';

interface StoryFallbackProps {
  activeChapter: StoryChapterId;
  progress: number;
  label: string;
}

export function StoryFallback({
  activeChapter,
  progress,
  label,
}: StoryFallbackProps) {
  const isWarm =
    activeChapter === 'turning' ||
    activeChapter === 'guide' ||
    activeChapter === 'plan' ||
    activeChapter === 'success';
  const isSunset = activeChapter === 'success';

  const clamped = Math.max(0, Math.min(1, progress));
  const busPercent = 10 + clamped * 78;

  return (
    <div
      className="relative h-full w-full overflow-hidden transition-colors duration-700"
      style={{
        background: isSunset
          ? 'linear-gradient(180deg, #fde5cb 0%, #fff4e6 55%, #f4ede2 100%)'
          : isWarm
            ? 'linear-gradient(180deg, #fff1e3 0%, #fcfaf8 60%, #e7ece7 100%)'
            : 'linear-gradient(180deg, #cbd5e1 0%, #dce3ec 55%, #cbd5e1 100%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: isWarm ? 0.75 : 0.15,
          background:
            'radial-gradient(circle at 50% 35%, rgba(239, 123, 62, 0.22), transparent 60%)',
        }}
      />

      {/* Stylized vector skyline */}
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        className="absolute bottom-24 left-0 h-56 w-full opacity-55 transition-colors duration-700"
      >
        <path
          d="M0,320 L0,180 L90,180 L90,130 L190,130 L190,200 L290,200 L290,110 L420,110 L420,190 L530,190 L530,145 L660,145 L660,210 L760,210 L760,120 L890,120 L890,185 L1010,185 L1010,140 L1120,140 L1120,195 L1200,195 L1200,320 Z"
          fill={isWarm ? '#e2d7c7' : '#94a3b8'}
        />
      </svg>

      {/* Road & live route track */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[#2c4059]/90">
        <div className="mx-auto flex h-full max-w-5xl items-center px-8">
          <div className="relative h-2 w-full rounded-full bg-white/15">
            {/* Active orange progress path */}
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${busPercent}%`,
                backgroundColor: isWarm ? '#ef7b3e' : '#94a3b8',
              }}
            />

            {/* Moving bus marker */}
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
              style={{ left: `${busPercent}%` }}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-colors duration-500 ${
                  isWarm
                    ? 'bg-[#ef7b3e] text-white'
                    : 'bg-slate-500 text-slate-100'
                }`}
              >
                <Bus className="h-6 w-6" />
              </div>
              {isWarm && (
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[#ef7b3e]">
                  <MapPin className="h-5 w-5 animate-bounce fill-[#ef7b3e]/25" />
                </span>
              )}
            </div>

            {/* Destination home shield */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                  isSunset
                    ? 'border-emerald-400 bg-emerald-500 text-white'
                    : 'border-white/30 bg-[#2c4059] text-white/60'
                }`}
              >
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode label */}
      <div className="pointer-events-none absolute bottom-32 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-[#2c4059] shadow-sm backdrop-blur">
        {label}
      </div>
    </div>
  );
}

