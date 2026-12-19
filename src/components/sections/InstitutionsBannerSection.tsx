import { Link } from '@/i18n/navigation';
import { ArrowLeft, ArrowRight, Building2, Radio } from 'lucide-react';

interface InstitutionsBannerSectionProps {
  locale: 'ar' | 'en';
  eyebrow: string;
  headline: string;
  description: string;
  cta: string;
  pills: string[];
}

export function InstitutionsBannerSection({
  locale,
  eyebrow,
  headline,
  description,
  cta,
  pills,
}: InstitutionsBannerSectionProps) {
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative bg-[#fcfaf8] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] bg-[#051D3F] px-6 py-10 text-white shadow-2xl shadow-[#051D3F]/20 sm:px-10 sm:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FB6602]/35 bg-[#FB6602]/15 px-3.5 py-1 text-xs font-extrabold text-[#ffb07a]">
              <Building2 className="h-3.5 w-3.5" />
              <span>{eyebrow}</span>
            </div>

            <h2 className="text-2xl font-black leading-snug text-white sm:text-3xl">
              {headline}
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {pills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-bold text-white/90"
                >
                  <Radio className="h-3 w-3 text-[#10B981]" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <Link
              href="/institutions"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00] sm:w-auto sm:text-base"
            >
              <span>{cta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

