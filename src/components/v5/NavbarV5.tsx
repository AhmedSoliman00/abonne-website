'use client';

import Image from 'next/image';
import { Globe } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';

interface NavbarV5Props {
  locale: 'ar' | 'en';
  copy: {
    features: string;
    steps: string;
    safety: string;
    faq: string;
    cta: string;
    switchLocale: string;
  };
}

export function NavbarV5({ locale, copy }: NavbarV5Props) {
  const targetLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#051D3F]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/v5"
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#FB6602]"
        >
          <div className="overflow-hidden rounded-xl border border-white/15 shadow-sm">
            <Image
              src="/brand/ab-logo-orange.jpg"
              alt="Abonne"
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-cover"
            />
          </div>
          <span className="text-lg font-black tracking-tight text-white">
            Abonne
          </span>
        </Link>

        {/* V5 Product Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-semibold text-white/80 md:flex"
        >
          <a href="#features" className="transition hover:text-[#FB6602]">
            {copy.features}
          </a>
          <a href="#steps" className="transition hover:text-[#FB6602]">
            {copy.steps}
          </a>
          <a href="#safety" className="transition hover:text-[#FB6602]">
            {copy.safety}
          </a>
          <a href="#faq" className="transition hover:text-[#FB6602]">
            {copy.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* V1..V5 Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-white/8 p-0.5 text-[11px] font-extrabold"
            aria-label="Design version"
          >
            <Link
              href="/"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V1
            </Link>
            <Link
              href="/v2"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V2
            </Link>
            <Link
              href="/v3"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V3
            </Link>
            <Link
              href="/v4"
              className="rounded-full px-2 py-1 text-white/75 transition hover:text-white"
            >
              V4
            </Link>
            <Link
              href="/v5"
              className="rounded-full bg-[#FB6602] px-2 py-1 text-white"
            >
              V5
            </Link>
          </div>

          <Link
            href="/v5"
            locale={targetLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#FB6602] hover:text-[#FB6602]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{copy.switchLocale}</span>
          </Link>

          <TrackedCtaLink
            href="/download"
            location="navbar_v5"
            label={copy.cta}
            locale={locale}
            className="inline-flex items-center justify-center rounded-full bg-[#FB6602] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#FB6602]/30 transition hover:bg-[#e25b00] sm:px-5 sm:text-sm"
          >
            {copy.cta}
          </TrackedCtaLink>
        </div>
      </div>
    </header>
  );
}

