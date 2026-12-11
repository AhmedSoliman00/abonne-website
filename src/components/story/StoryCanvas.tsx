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
  const [hasScrolled, setHasScrolled] = useState(false);
  const [shouldMount3d, setShouldMount3d] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setTier(detectExperienceTier());
  }, []);

  useEffect(() => {
    if (tier !== '3d') return;
    if (window.scrollY > 30) {
      setHasScrolled(true);
      return;
    }

    const onScroll = () => {
      if (window.scrollY > 30) {
        setHasScrolled(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [tier]);

  useEffect(() => {
    if (tier !== '3d' || !hasScrolled || !hostRef.current) return;

    const el = hostRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((e) => e.isIntersecting);
        setIsInView(intersecting);
        if (intersecting) {
          setShouldMount3d(true);
        }
      },
      { rootMargin: '250px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [tier, hasScrolled]);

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
            isActive={isInView}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundary>
      ) : (
        fallbackNode
      )}
    </div>
  );
}

