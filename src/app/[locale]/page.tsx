import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import {
  StoryExperience,
  type StoryTelemetryCopy,
} from '@/components/story/StoryExperience';
import {
  ProblemSection,
  type ProblemTimelineItem,
} from '@/components/sections/ProblemSection';
import { GuideSection } from '@/components/sections/GuideSection';
import {
  AppJourneySection,
  type AppJourneyStep,
} from '@/components/sections/AppJourneySection';
import { SuccessSection } from '@/components/sections/SuccessSection';
import { LeadMagnetSection } from '@/components/sections/LeadMagnetSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { InstitutionsBannerSection } from '@/components/sections/InstitutionsBannerSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ClosingSection } from '@/components/sections/ClosingSection';
import { SOCIAL_PROOF_PLACEHOLDERS } from '@/config/social-proof';
import { getSiteUrl } from '@/lib/seo';
import { buildHowToJsonLd, type FaqItem } from '@/lib/schema';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: 'ar' | 'en' = rawLocale === 'en' ? 'en' : 'ar';
  setRequestLocale(locale);

  const [tProblem, tGuide, tAppJourney, tSuccess, tLead, tTestimonials, tClosing, tHud] =
    await Promise.all([
      getTranslations({ locale, namespace: 'problem' }),
      getTranslations({ locale, namespace: 'guide' }),
      getTranslations({ locale, namespace: 'appJourney' }),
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
  const appJourneyMsg = messages.appJourney as {
    steps: AppJourneyStep[];
  };
  const successMsg = messages.success as {
    cards: Array<{ title: string; description: string }>;
  };
  const testimonialsMsg = messages.testimonials as {
    items: Array<{ quote: string; author: string; role: string; tag: string }>;
  };
  const telemetryMsg = messages.telemetry as StoryTelemetryCopy;
  const institutionsBannerMsg = (
    messages.institutions as {
      homeBanner: {
        eyebrow: string;
        headline: string;
        description: string;
        cta: string;
        pills: string[];
      };
    }
  ).homeBanner;
  const faqMsg = messages.faq as {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: FaqItem[];
  };

  const siteUrl = getSiteUrl();
  const howToJsonLd = buildHowToJsonLd({
    name: tAppJourney('headline'),
    description: tAppJourney('subheadline'),
    siteUrl,
    steps: appJourneyMsg.steps.map((step) => ({
      name: step.title,
      text: step.description,
      image: step.image,
    })),
  });

  const numberLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  const reviewsFormatted = SOCIAL_PROOF_PLACEHOLDERS.reviewsCount.toLocaleString(
    numberLocale,
  );

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <Navbar locale={locale} />

      <main className="flex-1">
        {/* 1. Above the fold: Human Hero (RSC, 0 3D JS overhead) */}
        <HeroSection locale={locale} />

        {/* 2 -> 5. Scroll-driven 3D Bus Journey */}
        <StoryExperience
          locale={locale}
          telemetryCopy={telemetryMsg}
          chapterLabels={{
            problem: tHud('chapters.problem'),
            turning: tHud('chapters.turning'),
            guide: tHud('chapters.guide'),
            plan: tHud('chapters.plan'),
            success: tHud('chapters.success'),
          }}
          fallbackLabel={tHud('fallbackLabel')}
        >
          <ProblemSection
            eyebrow={tProblem('eyebrow')}
            headline={tProblem('headline')}
            timeline={problemMsg.timeline}
            stakes={tProblem('stakes')}
            safetyNote={tProblem('safetyNote')}
            turningPoint={problemMsg.turningPoint}
          />

          <GuideSection
            locale={locale}
            eyebrow={tGuide('eyebrow')}
            empathy={tGuide('empathy')}
            authority={tGuide('authority')}
            schoolsLabel={tGuide('stats.schoolsLabel')}
            tripsLabel={tGuide('stats.tripsLabel')}
            ratingLabel={tGuide('stats.ratingLabel')}
            reviewsSub={tGuide('stats.reviewsSub', { count: reviewsFormatted })}
            placeholderBadge={tGuide('stats.placeholderBadge')}
            partnersHeading={tGuide('partnersHeading')}
          />

          <AppJourneySection
            locale={locale}
            eyebrow={tAppJourney('eyebrow')}
            headline={tAppJourney('headline')}
            subheadline={tAppJourney('subheadline')}
            ctaLabel={tAppJourney('cta')}
            schoolLabel={tAppJourney('schoolLabel')}
            arrivalNow={tAppJourney('arrivalNow')}
            arrivalTitle={tAppJourney('arrivalTitle')}
            arrivalSubtitle={tAppJourney('arrivalSubtitle')}
            steps={appJourneyMsg.steps}
          />

          <SuccessSection
            eyebrow={tSuccess('eyebrow')}
            headline={tSuccess('headline')}
            cards={successMsg.cards}
          />
        </StoryExperience>

        {/* 6. Transitional Lead Generator (WhatsApp + PDF) */}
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

        {/* 7. Stories of Transformation */}
        <TestimonialsSection
          eyebrow={tTestimonials('eyebrow')}
          headline={tTestimonials('headline')}
          placeholderNotice={tTestimonials('placeholderNotice')}
          items={testimonialsMsg.items}
        />

        {/* B2B Institutions Banner */}
        <InstitutionsBannerSection
          locale={locale}
          eyebrow={institutionsBannerMsg.eyebrow}
          headline={institutionsBannerMsg.headline}
          description={institutionsBannerMsg.description}
          cta={institutionsBannerMsg.cta}
          pills={institutionsBannerMsg.pills}
        />

        {/* Frequently Asked Questions + FAQPage JSON-LD */}
        <FaqSection
          eyebrow={faqMsg.eyebrow}
          headline={faqMsg.headline}
          subheadline={faqMsg.subheadline}
          items={faqMsg.items}
        />

        {/* 8. Closing Banner */}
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

