import { ChevronDown, HelpCircle } from 'lucide-react';
import { buildFaqJsonLd, type FaqItem } from '@/lib/schema';

interface FaqSectionProps {
  id?: string;
  eyebrow?: string;
  headline: string;
  subheadline: string;
  items: FaqItem[];
}

export function FaqSection({
  id = 'faq',
  eyebrow,
  headline,
  subheadline,
  items,
}: FaqSectionProps) {
  const faqJsonLd = buildFaqJsonLd(items);

  return (
    <section
      id={id}
      className="bg-[#fcfaf8] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
              <HelpCircle className="h-3.5 w-3.5" />
              {eyebrow}
            </span>
          )}
          <h2
            className={`${eyebrow ? 'mt-3 ' : ''}text-2xl font-black text-[#2c4059] sm:text-4xl`}
          >
            {headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/75 sm:text-base">
            {subheadline}
          </p>
        </div>

        <div className="mt-10 space-y-3.5">
          {items.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-2xl border border-[#2c4059]/12 bg-white p-5 shadow-sm transition open:border-[#FB6602]/40 open:shadow-md sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-base font-extrabold text-[#2c4059] sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-[#FB6602] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 border-t border-[#2c4059]/8 pt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
