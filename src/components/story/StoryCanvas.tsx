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
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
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
  const [shouldMount3d, setShouldMount3d] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setTier(detectExperienceTier());
  }, []);

  useEffect(() => {
    if (tier !== '3d' || !hostRef.current) return;

    const el = hostRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldMount3d(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [tier]);

  const fallbackNode = (
    <StoryFallback
      activeChapter={activeChapter}
      progress={chapterProgress}
      label={fallbackLabel}
    />
  );

  return (
    <div ref={hostRef} className="relative h-full w-full">
      {tier === '3d' && shouldMount3d && !contextLost ? (
        <WebGLErrorBoundary fallback={fallbackNode}>
          <LazyBusScene
            progressRef={progressRef}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundary>
      ) : (
        fallbackNode
      )}
    </div>
  );
}

