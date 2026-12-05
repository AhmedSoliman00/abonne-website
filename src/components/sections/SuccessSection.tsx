'use client';

import { motion } from 'motion/react';
import { BellRing, BriefcaseBusiness, Clock4 } from 'lucide-react';
import { glassCardClass } from '@/components/ui/GlassCard';

interface SuccessCard {
  title: string;
  description: string;
}

interface SuccessSectionProps {
  eyebrow: string;
  headline: string;
  cards: SuccessCard[];
}

const CARD_ICONS = [Clock4, BellRing, BriefcaseBusiness];

export function SuccessSection({
  eyebrow,
  headline,
  cards,
}: SuccessSectionProps) {
  return (
    <section
      id="benefits"
      className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className={glassCardClass(
            'light',
            'mx-auto max-w-2xl rounded-3xl p-6 text-center sm:p-8',
          )}
        >
          <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-4xl">
            {headline}
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((card, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={glassCardClass('light', 'rounded-3xl p-7')}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#2c4059]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2c4059]/75">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
