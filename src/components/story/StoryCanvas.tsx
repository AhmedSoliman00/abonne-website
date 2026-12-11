'use client';

import dynamic from 'next/dynamic';
import {
  Component,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { detectExperienceTier, type ExperienceTier } from '@/lib/device-capability';
import type { StoryChapterId } from '@/lib/analytics';
import { StoryFallback } from './StoryFallback';

const LazyBusScene = dynamic(() => import('./BusScene'), {
  ssr: false,
  loading: () => null,
});

class WebGLErrorBoundary extends Component<
  { onError?: () => void; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError?: () => void; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

interface StoryCanvasProps {
  progressRef: MutableRefObject<number>;
  activeChapter: StoryChapterId;
  chapterProgress: number;
  fallbackLabel: string;
}

export function StoryCanvas({
  progressRef,
  activeChapter,
  chapterProgress,
  fallbackLabel,
}: StoryCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<ExperienceTier>('fallback');
  const [isReady3d, setIsReady3d] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setTier(detectExperienceTier());
  }, []);

  useEffect(() => {
    if (tier !== '3d' || !hostRef.current) return;

    const el = hostRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: '300px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [tier]);

  const show3d = tier === '3d' && !contextLost;

  return (
    <div ref={hostRef} className="relative h-full w-full">
      {show3d && (
        <WebGLErrorBoundary onError={() => setContextLost(true)}>
          <LazyBusScene
            progressRef={progressRef}
            isActive={isInView}
            onReady={() => setIsReady3d(true)}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundary>
      )}

      {(!show3d || !isReady3d) && (
        <div className="absolute inset-0">
          <StoryFallback
            activeChapter={activeChapter}
            progress={chapterProgress}
            label={fallbackLabel}
          />
        </div>
      )}
    </div>
  );
}

