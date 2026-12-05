'use client';

import dynamic from 'next/dynamic';
import Lottie, { type LottieRefCurrentProps } from 'lottie-react';
import {
  Component,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import routeStoryLottie from '@/assets/lottie/abonne-route-story.json';
import {
  detectExperienceTier,
  type ExperienceTier,
} from '@/lib/device-capability';

const LazyBusSceneV4 = dynamic(() => import('./BusSceneV4'), {
  ssr: false,
  loading: () => null,
});

class WebGLErrorBoundaryV4 extends Component<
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

interface BusStageV4Props {
  progressRef: MutableRefObject<number>;
  scrollRatio: number;
  className?: string;
}

function LottieFallbackV4({
  scrollRatio,
  className,
}: {
  scrollRatio: number;
  className?: string;
}) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    const totalFrames = (routeStoryLottie.op ?? 180) - 1;
    const frame = Math.round(Math.max(0, Math.min(1, scrollRatio)) * totalFrames);
    lottieRef.current?.goToAndStop(frame, true);
  }, [scrollRatio]);

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-[#041631] ${className ?? ''}`}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={routeStoryLottie}
        autoplay={false}
        loop={false}
        className="h-full w-full"
      />
    </div>
  );
}

export function BusStageV4({
  progressRef,
  scrollRatio,
  className,
}: BusStageV4Props) {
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
      { rootMargin: '400px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [tier]);

  const fallback = (
    <LottieFallbackV4 scrollRatio={scrollRatio} className={className} />
  );

  return (
    <div ref={hostRef} className={`relative h-full w-full ${className ?? ''}`}>
      {tier === '3d' && shouldMount3d && !contextLost ? (
        <WebGLErrorBoundaryV4 fallback={fallback}>
          <LazyBusSceneV4
            progressRef={progressRef}
            onContextLost={() => setContextLost(true)}
          />
        </WebGLErrorBoundaryV4>
      ) : (
        fallback
      )}
    </div>
  );
}

