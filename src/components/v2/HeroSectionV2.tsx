import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import {
  ArrowDownLeft,
  ArrowDownRight,
  CheckCircle2,
  Download,
  ShieldCheck,
} from 'lucide-react';

interface HeroSectionV2Props {
  locale: 'ar' | 'en';
  clarityPills: string[];
}

export async function HeroSectionV2({
  locale,
  clarityPills,
}: HeroSectionV2Props) {
  const t = await getTranslations({ locale, namespace: 'hero' });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fcfaf8] via-[#fff7ee] to-[#fcfaf8] pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-[#ef7b3e]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ef7b3e]/25 bg-[#ef7b3e]/10 px-3.5 py-1.5 text-xs font-bold text-[#c25319]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef7b3e] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ef7b3e]" />
            </span>
            <span>{t('badge')}</span>
          </div>

          <h1 className="text-3xl font-black leading-[1.2] tracking-tight text-[#2c4059] sm:text-5xl lg:text-[3.15rem]">
            {t('headline')}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#2c4059]/80 sm:text-lg">
            {t('subheadline')}
          </p>

          {/* 3 Scannable Clarity Pills */}
          <ul className="flex flex-wrap gap-2.5 pt-1">
            {clarityPills.map((pill) => (
              <li
                key={pill}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2c4059]/12 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#2c4059] shadow-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#ef7b3e]" />
                <span>{pill}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <TrackedCtaLink
              href="/download"
              location="hero_v2_primary"
              label={t('primaryCta')}
              locale={locale}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ef7b3e] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-[#ef7b3e]/30 transition hover:-translate-y-0.5 hover:bg-[#dc682c] active:translate-y-0"
            >
              <Download className="h-5 w-5" />
              <span>{t('primaryCta')}</span>
            </TrackedCtaLink>

            <a
              href="#lead-guide"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2c4059]/20 bg-white/95 px-6 py-4 text-sm font-bold text-[#2c4059] shadow-sm transition hover:border-[#ef7b3e]/50 hover:text-[#ef7b3e]"
            >
              <span>{t('secondaryCta')}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="flex items-center gap-2 text-xs font-semibold text-[#2c4059]/65">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>{t('trustNote')}</span>
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#2c4059]/10 bg-[#fff2e2] shadow-2xl shadow-[#2c4059]/10">
            <Image
              src="/images/hero-family.png"
              alt={t('imageAlt')}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c4059]/25 via-transparent to-transparent" />

            <div className="absolute bottom-4 start-4 end-4 sm:start-5 sm:end-auto sm:max-w-xs">
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ef7b3e] text-white shadow-sm">
                  <Image
                    src="/brand/abonne-app-icon.webp"
                    alt="Abonne App"
                    width={36}
                    height={36}
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#2c4059]">
                    {t('livePillTitle')}
                  </p>
                  <p className="truncate text-xs font-medium text-emerald-700">
                    {t('livePillSubtitle')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

