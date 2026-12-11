import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';
import { GlassCard } from '@/components/ui/GlassCard';
import { Award, Building2, HeartHandshake, Route } from 'lucide-react';

interface GuideSectionProps {
  locale: 'ar' | 'en';
  eyebrow: string;
  empathy: string;
  authority: string;
  schoolsLabel: string;
  tripsLabel: string;
  ratingLabel: string;
  reviewsSub: string;
  placeholderBadge: string;
  partnersHeading: string;
}

export function GuideSection({
  locale,
  eyebrow,
  empathy,
  authority,
  schoolsLabel,
  tripsLabel,
  ratingLabel,
  reviewsSub,
  placeholderBadge,
  partnersHeading,
}: GuideSectionProps) {
  const partners = SOCIAL_PROOF_PLACEHOLDERS.partnerNames[locale];
  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const formattedTrips = SOCIAL_PROOF_PLACEHOLDERS.dailyTripsCount.toLocaleString(numberLocale);
  const formattedSchools = SOCIAL_PROOF_PLACEHOLDERS.schoolsCount.toLocaleString(numberLocale);

  return (
    <section className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <GlassCard variant="light" className="mx-auto max-w-5xl rounded-[2.25rem] p-7 sm:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ef7b3e]/12 px-4 py-1.5 text-xs font-bold text-[#c25319]">
            <HeartHandshake className="h-4 w-4" />
            {eyebrow}
          </span>

          <h2 className="mt-5 text-2xl font-black leading-snug text-[#2c4059] sm:text-4xl">
            {empathy}
          </h2>
          <p className="mt-4 text-base font-medium leading-relaxed text-[#2c4059]/75 sm:text-lg">
            {authority}
          </p>
        </div>

        {/* Social Proof Metrics */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/60 bg-white/55 p-6 text-center backdrop-blur-sm">
            <Building2 className="mx-auto h-6 w-6 text-[#ef7b3e]" />
            <p className="mt-3 text-3xl font-black text-[#2c4059] sm:text-4xl">
              +{formattedSchools}
            </p>
            <p className="mt-1 text-sm font-bold text-[#2c4059]/75">
              {schoolsLabel}
            </p>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/55 p-6 text-center backdrop-blur-sm">
            <Route className="mx-auto h-6 w-6 text-[#ef7b3e]" />
            <p className="mt-3 text-3xl font-black text-[#2c4059] sm:text-4xl">
              +{formattedTrips}
            </p>
            <p className="mt-1 text-sm font-bold text-[#2c4059]/75">
              {tripsLabel}
            </p>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/55 p-6 text-center backdrop-blur-sm">
            <Award className="mx-auto h-6 w-6 text-[#ef7b3e]" />
            <p className="mt-3 text-3xl font-black text-[#2c4059] sm:text-4xl">
              {SOCIAL_PROOF_PLACEHOLDERS.ratingScore}/5
            </p>
            <p className="mt-1 text-sm font-bold text-[#2c4059]/75">
              {ratingLabel}
            </p>
            <p className="mt-0.5 text-xs text-[#2c4059]/75">{reviewsSub}</p>
          </div>
        </div>

        {SOCIAL_PROOF_PLACEHOLDERS.isPlaceholder && (
          <p className="mt-4 text-center text-[11px] font-medium text-[#2c4059]/45">
            {placeholderBadge}
          </p>
        )}

        {/* Partner Schools & Clubs Strip */}
        <div className="mt-10 border-t border-[#2c4059]/10 pt-8">
          <p className="text-center text-xs font-bold uppercase tracking-wide text-[#2c4059]/55">
            {partnersHeading}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {partners.map((partner) => (
              <span
                key={partner}
                className="rounded-full border border-white/65 bg-white/60 px-4 py-2 text-xs font-bold text-[#2c4059]/80 sm:text-sm"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  );
}

