'use client';

import { useLocale } from 'next-intl';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/config/app-stores';
import { trackCtaClick } from '@/lib/analytics';

export function AppleStoreIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

export function GooglePlayIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.815 1.815 0 0 1-.61-1.357V3.171c0-.517.22-1.01.609-1.357zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
    </svg>
  );
}

interface StoreBadgesProps {
  location: string;
  locale?: 'ar' | 'en';
  variant?: 'light' | 'dark';
  size?: 'md' | 'sm';
  className?: string;
}

export function StoreBadges({
  location,
  locale: localeProp,
  variant = 'light',
  size = 'md',
  className = '',
}: StoreBadgesProps) {
  const detectedLocale = useLocale();
  const locale: 'ar' | 'en' =
    localeProp ?? (detectedLocale === 'en' ? 'en' : 'ar');
  const isAr = locale === 'ar';

  const padClass =
    size === 'sm' ? 'px-3.5 py-2 text-xs' : 'px-5 py-2.5 text-xs sm:text-sm';
  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-4 w-4 sm:h-5 sm:w-5';

  const appleClasses =
    variant === 'dark'
      ? 'border border-white/25 bg-white/10 text-white hover:border-white/45 hover:bg-white/20'
      : 'border border-[#2c4059]/20 bg-[#2c4059] text-white hover:bg-[#1e2d40]';

  const playClasses =
    variant === 'dark'
      ? 'border border-[#FB6602]/50 bg-[#FB6602]/20 text-white hover:bg-[#FB6602]/35'
      : 'border border-[#2c4059]/20 bg-white text-[#2c4059] hover:border-[#FB6602]/60 hover:text-[#c25319]';

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick(`${location}_app_store`, 'App Store', locale)}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-bold shadow-xs transition hover:-translate-y-0.5 ${padClass} ${appleClasses}`}
      >
        <AppleStoreIcon className={iconClass} />
        <span>{isAr ? 'تنزيل من App Store' : 'Download on App Store'}</span>
      </a>

      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackCtaClick(`${location}_google_play`, 'Google Play', locale)
        }
        className={`inline-flex items-center justify-center gap-2 rounded-full font-bold shadow-xs transition hover:-translate-y-0.5 ${padClass} ${playClasses}`}
      >
        <GooglePlayIcon className={iconClass} />
        <span>{isAr ? 'احصل عليه من Google Play' : 'Get it on Google Play'}</span>
      </a>
    </div>
  );
}
