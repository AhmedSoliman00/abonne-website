import { GlassCard } from '@/components/ui/GlassCard';
import { HeartHandshake } from 'lucide-react';

interface GuideSectionProps {
  eyebrow: string;
  empathy: string;
  authority: string;
}

export function GuideSection({
  eyebrow,
  empathy,
  authority,
}: GuideSectionProps) {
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
      </GlassCard>
    </section>
  );
}
