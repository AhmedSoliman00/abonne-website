'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navigation, Radio, ShieldCheck, WifiOff } from 'lucide-react';
import {
  trackStoryChapterView,
  type StoryChapterId,
} from '@/lib/analytics';
import { StoryCanvas } from './StoryCanvas';

gsap.registerPlugin(ScrollTrigger);

export interface StoryTelemetryCopy {
  problemBadge: string;
  problemDetail: string;
  liveBadge: string;
  turningEta: string;
  turningDistance: string;
  turningStatus: string;
  guideStatus: string;
  planStatus: string;
  successEta: string;
  successStatus: string;
}

interface StoryExperienceProps {
  locale: string;
  chapterLabels: Record<StoryChapterId, string>;
  fallbackLabel: string;
  variant?: 'v1' | 'v2';
  telemetryCopy?: StoryTelemetryCopy;
  children: ReactNode;
}

const CHAPTER_ORDER: StoryChapterId[] = [
  'problem',
  'turning',
  'guide',
  'plan',
  'success',
];

function getChapterFromProgress(p: number): StoryChapterId {
  if (p < 0.27) return 'problem';
  if (p < 0.42) return 'turning';
  if (p < 0.62) return 'guide';
  if (p < 0.83) return 'plan';
  return 'success';
}

export function StoryExperience({
  locale,
  chapterLabels,
  fallbackLabel,
  variant = 'v1',
  telemetryCopy,
  children,
}: StoryExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const seenChaptersRef = useRef<Set<StoryChapterId>>(new Set());

  const [activeChapter, setActiveChapter] = useState<StoryChapterId>('problem');
  const [hudProgress, setHudProgress] = useState(0);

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
          progressRef.current = self.progress;
          const chapter = getChapterFromProgress(self.progress);

          setActiveChapter((prev) => {
            if (prev !== chapter) {
              setHudProgress(self.progress);
              if (!seenChaptersRef.current.has(chapter)) {
                seenChaptersRef.current.add(chapter);
                trackStoryChapterView(chapter, locale);
              }
              return chapter;
            }
            return prev;
          });

          // Update fallback progress discreetly (~8% steps) so React never re-renders at 60fps
          setHudProgress((prev) =>
            Math.abs(prev - self.progress) >= 0.08 ? self.progress : prev,
          );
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

  const activeIndex = CHAPTER_ORDER.indexOf(activeChapter);
  const isV2 = variant === 'v2';
  const isRtl = locale === 'ar';
  const isLit = activeChapter !== 'problem';

  return (
    <div ref={containerRef} className="relative isolate">
      {/* Sticky full-viewport 3D backdrop spanning Problem -> Guide -> Plan -> Success */}
      <div className="pointer-events-none sticky top-0 z-0 h-[100svh] w-full overflow-hidden">
        <StoryCanvas
          progressRef={progressRef}
          activeChapter={activeChapter}
          chapterProgress={hudProgress}
          fallbackLabel={fallbackLabel}
        />

        {/* Contrast scrim: v1 uniform soft veil, v2 directional reading-edge scrim so bus stage stays clear */}
        {isV2 ? (
          <>
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                isRtl
                  ? 'lg:bg-gradient-to-l lg:from-[#fcfaf8]/70 lg:via-[#fcfaf8]/20 lg:to-transparent'
                  : 'lg:bg-gradient-to-r lg:from-[#fcfaf8]/70 lg:via-[#fcfaf8]/20 lg:to-transparent'
              } ${
                activeChapter === 'problem'
                  ? 'bg-gradient-to-b from-slate-900/20 via-transparent to-slate-900/25'
                  : 'bg-gradient-to-b from-[#fcfaf8]/25 via-transparent to-[#fcfaf8]/35'
              }`}
            />

            {/* Golden light-reveal rim glow when sunlight illuminates the orange bus */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-56 transition-opacity duration-700 ${
                activeChapter === 'turning'
                  ? 'opacity-100'
                  : isLit
                    ? 'opacity-55'
                    : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(ellipse 75% 90% at 50% 0%, rgba(239, 123, 62, 0.28), rgba(253, 229, 203, 0.14) 55%, transparent 80%)',
              }}
            />
          </>
        ) : (
          <div
            className={`pointer-events-none absolute inset-0 transition-colors duration-700 ${
              activeChapter === 'problem'
                ? 'bg-gradient-to-b from-slate-900/12 via-transparent to-slate-900/15'
                : 'bg-gradient-to-b from-[#fcfaf8]/10 via-transparent to-[#fcfaf8]/20'
            }`}
          />
        )}

        {/* Top mist feather matching Hero bottom so transition into 3D Bus is seamless */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#cbd5e1] via-[#cbd5e1]/50 to-transparent transition-opacity duration-700 ${
            activeChapter === 'problem' ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Live Bus Telemetry HUD (snaps alive when light reveals the bus) */}
        {telemetryCopy && (
          <div className="pointer-events-none absolute inset-x-4 top-20 z-20 flex justify-center lg:inset-x-8 lg:top-24 lg:justify-end">
            <div
              className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 shadow-xl backdrop-blur-md transition-all duration-500 ${
                isLit
                  ? activeChapter === 'success'
                    ? 'border-emerald-300/80 bg-white/95 text-[#2c4059]'
                    : 'border-[#ef7b3e]/50 bg-white/95 text-[#2c4059]'
                  : 'border-slate-300/60 bg-slate-900/65 text-slate-100'
              }`}
            >
              {isLit ? (
                <>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
                      activeChapter === 'success'
                        ? 'bg-emerald-500'
                        : 'bg-[#ef7b3e]'
                    }`}
                  >
                    {activeChapter === 'success' ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <Navigation className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span className="text-[11px] font-extrabold text-[#ef7b3e]">
                        {telemetryCopy.liveBadge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-black text-[#2c4059] sm:text-sm">
                      {activeChapter === 'success'
                        ? telemetryCopy.successEta
                        : activeChapter === 'turning'
                          ? `${telemetryCopy.turningEta} • ${telemetryCopy.turningDistance}`
                          : telemetryCopy.turningEta}
                    </p>
                    <p className="text-[11px] font-semibold text-emerald-700">
                      {activeChapter === 'success'
                        ? telemetryCopy.successStatus
                        : activeChapter === 'guide'
                          ? telemetryCopy.guideStatus
                          : activeChapter === 'plan'
                            ? telemetryCopy.planStatus
                            : telemetryCopy.turningStatus}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-700/80 text-slate-300">
                    <WifiOff className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-slate-200">
                      <Radio className="h-3.5 w-3.5 text-slate-400" />
                      <span>{telemetryCopy.problemBadge}</span>
                    </p>
                    <p className="text-[11px] text-slate-300">
                      {telemetryCopy.problemDetail}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Compact Story Chapter HUD Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center px-4">
          <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/90 px-4 py-2 text-xs font-semibold text-[#2c4059] shadow-lg backdrop-blur-md">
            <span
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${
                activeChapter === 'problem'
                  ? 'bg-slate-400'
                  : activeChapter === 'success'
                    ? 'bg-emerald-500'
                    : 'bg-[#ef7b3e]'
              }`}
            />
            <span>{chapterLabels[activeChapter]}</span>
            <div className="flex items-center gap-1 ps-2">
              {CHAPTER_ORDER.map((ch, idx) => (
                <span
                  key={ch}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-5 bg-[#ef7b3e]'
                      : idx < activeIndex
                        ? 'w-2 bg-[#2c4059]/60'
                        : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Foreground narrative chapters scrolling smoothly over the sticky 3D canvas */}
      <div className="relative z-10 -mt-[100svh]">{children}</div>
    </div>
  );
}
