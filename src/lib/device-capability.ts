export type ExperienceTier = '3d' | 'fallback';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface NavigatorWithCapabilities extends Navigator {
  deviceMemory?: number;
  connection?: NetworkInformationLike;
}

export function detectExperienceTier(): ExperienceTier {
  if (typeof window === 'undefined') {
    return 'fallback';
  }

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return 'fallback';
  }

  const nav = navigator as NavigatorWithCapabilities;

  if (nav.connection?.saveData) {
    return 'fallback';
  }

  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) {
    return 'fallback';
  }

  if (
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency < 4
  ) {
    return 'fallback';
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) {
      return 'fallback';
    }
  } catch {
    return 'fallback';
  }

  return '3d';
}

