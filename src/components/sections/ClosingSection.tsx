import Image from 'next/image';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { Download } from 'lucide-react';

interface ClosingSectionProps {
  locale: 'ar' | 'en';
  headline: string;
  subheadline: string;
  ctaLabel: string;
  imageAlt: string;
}

export function ClosingSection({
  locale,
  headline,
  subheadline,
  ctaLabel,
  imageAlt,
}: ClosingSectionProps) {
  return (
    <section className="bg-[#fcfaf8] px-4 pb-20 pt-8 sm:px-6 sm:pb-28 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#2c4059] via-[#24364d] to-[#1a283b] p-7 text-white shadow-2xl sm:p-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            {headline}
          </h2>
          <p className="text-base leading-relaxed text-white/80 sm:text-lg">
            {subheadline}
          </p>
          <div className="space-y-4 pt-2">
            <TrackedCtaLink
              href="/download"
              location="closing_banner"
              label={ctaLabel}
              locale={locale}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
            >
              <Download className="h-5 w-5" />
              <span>{ctaLabel}</span>
            </TrackedCtaLink>
            <StoreBadges location="closing" locale={locale} variant="dark" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 bg-[#1e2d40] shadow-2xl">
            <Image
              src="/images/closing-family.webp"
              alt={imageAlt}
              fill
              quality={80}
              sizes="(max-width: 1024px) 94vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

