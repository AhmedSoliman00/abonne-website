import type { Metadata } from 'next';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  return buildPageMetadata({ locale, path: '/v2' });
}
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSectionV2 } from '@/components/v2/HeroSectionV2';
import {
  StoryExperience,
  type StoryTelemetryCopy,
} from '@/components/story/StoryExperience';
import { StorySectionsV2 } from '@/components/v2/StorySectionsV2';
import type { ProblemTimelineItem } from '@/components/sections/ProblemSection';
import { LeadMagnetSection } from '@/components/sections/LeadMagnetSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ClosingSection } from '@/components/sections/ClosingSection';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';

export default async function HomePageV2({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const [
    tProblem,
    tGuide,
    tPlan,
    tSuccess,
    tLead,
    tTestimonials,
    tClosing,
    tHud,
  ] = await Promise.all([
    getTranslations({ locale, namespace: 'problem' }),
    getTranslations({ locale, namespace: 'guide' }),
    getTranslations({ locale, namespace: 'plan' }),
    getTranslations({ locale, namespace: 'success' }),
    getTranslations({ locale, namespace: 'leadMagnet' }),
    getTranslations({ locale, namespace: 'testimonials' }),
    getTranslations({ locale, namespace: 'closing' }),
    getTranslations({ locale, namespace: 'storyHud' }),
  ]);

  const messages = await getMessages({ locale });
  const problemMsg = messages.problem as {
    timeline: ProblemTimelineItem[];
    turningPoint: {
      appLabel: string;
      time: string;
      title: string;
      body: string;
    };
  };
  const planMsg = messages.plan as {
    steps: Array<{
      number: string;
      title: string;
      description: string;
      stopLabel: string;
    }>;
  };
  const successMsg = messages.success as {
    cards: Array<{ title: string; description: string }>;
  };
  const testimonialsMsg = messages.testimonials as {
    items: Array<{ quote: string; author: string; role: string; tag: string }>;
  };
  const v2Msg = messages.v2 as {
    heroPills: string[];
    problemTakeaways: string[];
    lightReveal: {
      eyebrow: string;
      headline: string;
      body: string;
      chips: string[];
    };
    telemetry: StoryTelemetryCopy;
    planTakeaways: string[];
    successTakeaways: string[];
  };

  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const reviewsFormatted =
    SOCIAL_PROOF_PLACEHOLDERS.reviewsCount.toLocaleString(numberLocale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} currentPath="/v2" />

      <main className="flex-1">
        <HeroSectionV2 locale={locale} clarityPills={v2Msg.heroPills} />

        <StoryExperience
          locale={locale}
          variant="v2"
          telemetryCopy={v2Msg.telemetry}
          chapterLabels={{
            problem: tHud('chapters.problem'),
            turning: tHud('chapters.turning'),
            guide: tHud('chapters.guide'),
            plan: tHud('chapters.plan'),
            success: tHud('chapters.success'),
          }}
          fallbackLabel={tHud('fallbackLabel')}
        >
          <StorySectionsV2
            locale={locale}
            problem={{
              eyebrow: tProblem('eyebrow'),
              headline: tProblem('headline'),
              timeline: problemMsg.timeline,
              takeaways: v2Msg.problemTakeaways,
              stakes: tProblem('stakes'),
              safetyNote: tProblem('safetyNote'),
              turningPoint: problemMsg.turningPoint,
            }}
            lightReveal={v2Msg.lightReveal}
            guide={{
              eyebrow: tGuide('eyebrow'),
              empathy: tGuide('empathy'),
              authority: tGuide('authority'),
              schoolsLabel: tGuide('stats.schoolsLabel'),
              tripsLabel: tGuide('stats.tripsLabel'),
              ratingLabel: tGuide('stats.ratingLabel'),
              reviewsSub: tGuide('stats.reviewsSub', {
                count: reviewsFormatted,
              }),
              placeholderBadge: tGuide('stats.placeholderBadge'),
              partnersHeading: tGuide('partnersHeading'),
            }}
            plan={{
              eyebrow: tPlan('eyebrow'),
              headline: tPlan('headline'),
              steps: planMsg.steps,
              takeaways: v2Msg.planTakeaways,
              ctaLabel: tPlan('cta'),
            }}
            success={{
              eyebrow: tSuccess('eyebrow'),
              headline: tSuccess('headline'),
              cards: successMsg.cards,
              takeaways: v2Msg.successTakeaways,
            }}
          />
        </StoryExperience>

        <LeadMagnetSection
          locale={locale}
          copy={{
            badge: tLead('badge'),
            title: tLead('title'),
            description: tLead('description'),
            coverTag: tLead('coverTag'),
            coverTitle: tLead('coverTitle'),
            coverSubtitle: tLead('coverSubtitle'),
            phoneLabel: tLead('phoneLabel'),
            phonePlaceholder: tLead('phonePlaceholder'),
            emailLabel: tLead('emailLabel'),
            emailPlaceholder: tLead('emailPlaceholder'),
            schoolLabel: tLead('schoolLabel'),
            schoolPlaceholder: tLead('schoolPlaceholder'),
            submitButton: tLead('submitButton'),
            submitting: tLead('submitting'),
            successTitle: tLead('successTitle'),
            successWhatsApp: tLead('successWhatsApp'),
            successFallback: tLead('successFallback'),
            downloadPdf: tLead('downloadPdf'),
            errorGeneric: tLead('errorGeneric'),
          }}
        />

        <TestimonialsSection
          eyebrow={tTestimonials('eyebrow')}
          headline={tTestimonials('headline')}
          placeholderNotice={tTestimonials('placeholderNotice')}
          items={testimonialsMsg.items}
        />

        <ClosingSection
          locale={locale}
          headline={tClosing('headline')}
          subheadline={tClosing('subheadline')}
          ctaLabel={tClosing('cta')}
          imageAlt={tClosing('imageAlt')}
        />
      </main>

      <Footer locale={locale} />
    </div>
  );
}

