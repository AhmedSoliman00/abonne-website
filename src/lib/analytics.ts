'use client';

import { track } from '@vercel/analytics';

export type StoryChapterId =
  | 'problem'
  | 'turning'
  | 'guide'
  | 'plan'
  | 'success';

declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export function trackStoryChapterView(
  chapter: StoryChapterId,
  locale: string,
) {
  try {
    track('story_chapter_view', { chapter, locale });
    window.fbq?.('trackCustom', 'StoryChapterView', { chapter, locale });
  } catch {
    // Analytics must never interrupt UX
  }
}

export function trackCtaClick(
  location: string,
  label: string,
  locale: string,
) {
  try {
    track('cta_click', { location, label, locale });
    window.fbq?.('trackCustom', 'CtaClick', { location, label, locale });
  } catch {
    // ignore
  }
}

export function trackDownloadRedirect(
  platform: 'ios' | 'android' | 'desktop',
  locale: string,
) {
  try {
    track('download_redirect', { platform, locale });
    window.fbq?.('trackCustom', 'DownloadRedirect', { platform, locale });
  } catch {
    // ignore
  }
}

export function trackLeadSubmit(params: {
  hasEmail: boolean;
  hasSchool: boolean;
  deliveryChannel: 'whatsapp' | 'download';
  locale: string;
}) {
  try {
    track('lead_submit', params);
    window.fbq?.('track', 'Lead', {
      content_name: 'Abonne Child Bus Safety Guide',
      has_school: params.hasSchool,
      locale: params.locale,
    });
  } catch {
    // ignore
  }
}

