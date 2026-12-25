'use client';

import { useEffect, useState } from 'react';
import { trackDownloadRedirect } from '@/lib/analytics';
import { ArrowRight, ExternalLink, Smartphone } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { AppleStoreIcon, GooglePlayIcon } from '@/components/ui/StoreBadges';

interface DownloadClientProps {
  locale: 'ar' | 'en';
  qrDataUrl: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  copy: {
    detectedIos: string;
    detectedAndroid: string;
    detectedDesktop: string;
    qrCaption: string;
    appStore: string;
    googlePlay: string;
    storeSoon: string;
    requestGuide: string;
  };
}

export function DownloadClient({
  locale,
  qrDataUrl,
  appStoreUrl,
  playStoreUrl,
  copy,
}: DownloadClientProps) {
  const [platform, setPlatform] = useState<'ios' | 'android' | 'desktop'>(
    'desktop',
  );

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    let detected: 'ios' | 'android' | 'desktop' = 'desktop';
    if (/iphone|ipad|ipod/.test(ua)) {
      detected = 'ios';
    } else if (/android/.test(ua)) {
      detected = 'android';
    }
    setPlatform(detected);
    trackDownloadRedirect(detected, locale);
  }, [locale]);

  const statusText =
    platform === 'ios'
      ? copy.detectedIos
      : platform === 'android'
        ? copy.detectedAndroid
        : copy.detectedDesktop;

  const hasStores = Boolean(appStoreUrl || playStoreUrl);

  return (
    <div className="space-y-8">
      <div className="inline-flex items-center gap-2 rounded-full bg-[#ef7b3e]/12 px-4 py-2 text-xs font-bold text-[#c25319]">
        <Smartphone className="h-4 w-4" />
        <span>{statusText}</span>
      </div>

      {/* QR Code card for desktop */}
      <div className="mx-auto flex max-w-xs flex-col items-center rounded-3xl border border-[#2c4059]/10 bg-[#fcfaf8] p-6 shadow-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={qrDataUrl}
          alt="Abonne Download QR Code"
          width={200}
          height={200}
          className="h-48 w-48 rounded-2xl border border-[#2c4059]/10 bg-white p-2 shadow-sm"
        />
        <p className="mt-3 text-xs font-bold text-[#2c4059]/70">
          {copy.qrCaption}
        </p>
      </div>

      {/* Store Buttons */}
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        {appStoreUrl ? (
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackDownloadRedirect('ios', locale)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2c4059] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#1e2d40]"
          >
            <AppleStoreIcon className="h-5 w-5" />
            <span>{copy.appStore}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-full border border-[#2c4059]/20 bg-white px-7 py-4 text-sm font-bold text-[#2c4059]/55">
            {copy.appStore}
          </span>
        )}

        {playStoreUrl ? (
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackDownloadRedirect('android', locale)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ef7b3e] px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#ef7b3e]/25 transition hover:bg-[#dc682c]"
          >
            <GooglePlayIcon className="h-5 w-5" />
            <span>{copy.googlePlay}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <span className="inline-flex items-center justify-center rounded-full border border-[#ef7b3e]/30 bg-[#ef7b3e]/10 px-7 py-4 text-sm font-bold text-[#c25319]/75">
            {copy.googlePlay}
          </span>
        )}
      </div>

      {!hasStores && (
        <div className="space-y-4 rounded-2xl border border-[#ef7b3e]/25 bg-[#fff7ee] p-5">
          <p className="text-sm font-medium text-[#2c4059]/80">
            {copy.storeSoon}
          </p>
          <Link
            href="/#lead-guide"
            className="inline-flex items-center gap-2 rounded-full bg-[#ef7b3e] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#dc682c]"
          >
            <span>{copy.requestGuide}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

