import { TrackedCtaLink } from '@/components/analytics/TrackedCtaLink';
import { GlassCard } from '@/components/ui/GlassCard';
import { Download, KeyRound, MapPinCheck } from 'lucide-react';

interface PlanStep {
  number: string;
  title: string;
  description: string;
  stopLabel: string;
}

interface PlanSectionProps {
  locale: 'ar' | 'en';
  eyebrow: string;
  headline: string;
  steps: PlanStep[];
  ctaLabel: string;
}

const STEP_ICONS = [Download, KeyRound, MapPinCheck];

export function PlanSection({
  locale,
  eyebrow,
  headline,
  steps,
  ctaLabel,
}: PlanSectionProps) {
  return (
    <section
      id="how-it-works"
      className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <GlassCard variant="light" className="mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-8">
          <span className="inline-block rounded-full bg-[#ef7b3e]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-4xl">
            {headline}
          </h2>
        </GlassCard>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <GlassCard
                key={step.number}
                variant="light"
                className="group relative flex flex-col rounded-3xl p-7 transition hover:-translate-y-1 hover:border-[#ef7b3e]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ef7b3e] text-white shadow-md shadow-[#ef7b3e]/25">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-black text-[#2c4059]/15">
                    {step.number}
                  </span>
                </div>

                <span className="mt-5 text-xs font-bold text-[#ef7b3e]">
                  {step.stopLabel}
                </span>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#2c4059]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2c4059]/80">
                  {step.description}
                </p>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <TrackedCtaLink
            href="/download"
            location="plan_section"
            label={ctaLabel}
            locale={locale}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FB6602] px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-[#FB6602]/30 transition hover:-translate-y-0.5 hover:bg-[#e25b00]"
          >
            <Download className="h-5 w-5" />
            <span>{ctaLabel}</span>
          </TrackedCtaLink>
        </div>
      </div>
    </section>
  );
}

