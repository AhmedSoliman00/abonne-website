import { Quote } from 'lucide-react';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  tag: string;
}

interface TestimonialsSectionProps {
  eyebrow: string;
  headline: string;
  placeholderNotice: string;
  items: TestimonialItem[];
}

export function TestimonialsSection({
  eyebrow,
  headline,
  placeholderNotice,
  items,
}: TestimonialsSectionProps) {
  return (
    <section className="bg-[#fcfaf8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#2c4059]/8 px-3.5 py-1 text-xs font-bold text-[#2c4059]">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-4xl">
            {headline}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <figure
              key={item.author}
              className={`flex flex-col justify-between rounded-3xl border p-7 shadow-lg ${
                idx === 0
                  ? 'border-[#ef7b3e]/35 bg-gradient-to-b from-[#fff7ee] to-white'
                  : 'border-[#2c4059]/10 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-7 w-7 text-[#ef7b3e]" />
                  <span className="rounded-full bg-[#ef7b3e]/12 px-3 py-1 text-[11px] font-bold text-[#c25319]">
                    {item.tag}
                  </span>
                </div>
                <blockquote className="mt-4 text-base font-medium leading-relaxed text-[#2c4059]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#2c4059]/10 pt-4">
                <p className="text-sm font-extrabold text-[#2c4059]">
                  {item.author}
                </p>
                <p className="text-xs text-[#2c4059]/75">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {SOCIAL_PROOF_PLACEHOLDERS.isPlaceholder && (
          <p className="mt-6 text-center text-xs text-[#2c4059]/45">
            {placeholderNotice}
          </p>
        )}
      </div>
    </section>
  );
}

