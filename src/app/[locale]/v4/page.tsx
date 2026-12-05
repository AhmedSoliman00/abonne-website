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
  return buildPageMetadata({ locale, path: '/v4' });
}
import { HeroSectionV3 } from '@/components/v3/HeroSectionV3';
import { StorySectionsV4 } from '@/components/v4/StorySectionsV4';
import {
  ClosingSectionV3,
  FooterV3,
  LeadMagnetSectionV3,
  NavbarV3,
  TestimonialsSectionV3,
} from '@/components/v3/V3Sections';
import type { ProblemTimelineItem } from '@/components/sections/ProblemSection';
import type { StoryTelemetryCopy } from '@/components/story/StoryExperience';
import type { StoryChapterId } from '@/lib/analytics';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';

export default async function HomePageV4({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const [
    tNav,
    tHero,
    tProblem,
    tGuide,
    tPlan,
    tSuccess,
    tLead,
    tTestimonials,
    tClosing,
    tFooter,
    tHud,
  ] = await Promise.all([
    getTranslations({ locale, namespace: 'nav' }),
    getTranslations({ locale, namespace: 'hero' }),
    getTranslations({ locale, namespace: 'problem' }),
    getTranslations({ locale, namespace: 'guide' }),
    getTranslations({ locale, namespace: 'plan' }),
    getTranslations({ locale, namespace: 'success' }),
    getTranslations({ locale, namespace: 'leadMagnet' }),
    getTranslations({ locale, namespace: 'testimonials' }),
    getTranslations({ locale, namespace: 'closing' }),
    getTranslations({ locale, namespace: 'footer' }),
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
  const v4Msg = messages.v4 as {
    sceneCaptions: Record<StoryChapterId, string>;
  };

  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const reviewsFormatted =
    SOCIAL_PROOF_PLACEHOLDERS.reviewsCount.toLocaleString(numberLocale);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB] text-[#051D3F]">
      <NavbarV3
        locale={locale}
        currentPath="/v4"
        copy={{
          problem: tNav('problem'),
          howItWorks: tNav('howItWorks'),
          benefits: tNav('benefits'),
          guide: tNav('guide'),
          cta: tNav('cta'),
          switchLocale: tNav('switchLocale'),
        }}
      />

      <main className="flex-1">
        <HeroSectionV3
          locale={locale}
          clarityPills={v2Msg.heroPills}
          copy={{
            badge: tHero('badge'),
            headline: tHero('headline'),
            subheadline: tHero('subheadline'),
            primaryCta: tHero('primaryCta'),
            secondaryCta: tHero('secondaryCta'),
            livePillTitle: tHero('livePillTitle'),
            livePillSubtitle: tHero('livePillSubtitle'),
            trustNote: tHero('trustNote'),
          }}
        />

        <StorySectionsV4
          locale={locale}
          chapterLabels={{
            problem: tHud('chapters.problem'),
            turning: tHud('chapters.turning'),
            guide: tHud('chapters.guide'),
            plan: tHud('chapters.plan'),
            success: tHud('chapters.success'),
          }}
          sceneCaptions={v4Msg.sceneCaptions}
          telemetry={v2Msg.telemetry}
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

        <LeadMagnetSectionV3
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

        <TestimonialsSectionV3
          eyebrow={tTestimonials('eyebrow')}
          headline={tTestimonials('headline')}
          placeholderNotice={tTestimonials('placeholderNotice')}
          items={testimonialsMsg.items}
        />

        <ClosingSectionV3
          locale={locale}
          headline={tClosing('headline')}
          subheadline={tClosing('subheadline')}
          ctaLabel={tClosing('cta')}
          imageAlt={tClosing('imageAlt')}
        />
      </main>

      <FooterV3
        copy={{
          tagline: tFooter('tagline'),
          productHeading: tFooter('productHeading'),
          legalHeading: tFooter('legalHeading'),
          schoolsHeading: tFooter('schoolsHeading'),
          schoolsSoon: tFooter('schoolsSoon'),
          privacy: tFooter('privacy'),
          terms: tFooter('terms'),
          download: tFooter('download'),
          copyright: tFooter('copyright', { year: new Date().getFullYear() }),
        }}
        navCopy={{
          problem: tNav('problem'),
          howItWorks: tNav('howItWorks'),
          benefits: tNav('benefits'),
        }}
      />
    </div>
  );
}

