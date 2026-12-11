'use client';

import { useActionState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { submitLead, type SubmitLeadResult } from '@/actions/submit-lead';
import { trackLeadSubmit } from '@/lib/analytics';
import { CheckCircle2, FileDown, Loader2, MessageCircle, Send } from 'lucide-react';

interface LeadMagnetSectionProps {
  locale: 'ar' | 'en';
  copy: {
    badge: string;
    title: string;
    description: string;
    coverTag: string;
    coverTitle: string;
    coverSubtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    schoolLabel: string;
    schoolPlaceholder: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successWhatsApp: string;
    successFallback: string;
    downloadPdf: string;
    errorGeneric: string;
  };
}

export function LeadMagnetSection({ locale, copy }: LeadMagnetSectionProps) {
  const [state, formAction, isPending] = useActionState<
    SubmitLeadResult | null,
    FormData
  >(submitLead, null);
  const metaRef = useRef({ hasEmail: false, hasSchool: false });

  useEffect(() => {
    if (state?.ok) {
      trackLeadSubmit({
        hasEmail: metaRef.current.hasEmail,
        hasSchool: metaRef.current.hasSchool,
        deliveryChannel: state.deliveryChannel,
        locale,
      });
    }
  }, [state, locale]);

  return (
    <section
      id="lead-guide"
      className="relative bg-gradient-to-b from-[#fcfaf8] to-[#fff4e6] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2.5rem] border border-[#ef7b3e]/20 bg-white p-7 shadow-2xl shadow-[#2c4059]/8 sm:p-12 lg:grid-cols-12">
        {/* Stylish Guide Cover Mockup */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-3xl border border-[#2c4059]/10 bg-[#fcfaf8] shadow-xl">
            <Image
              src="/images/guide-cover.webp"
              alt={copy.coverTitle}
              fill
              quality={80}
              sizes="(max-width: 1024px) 320px, 360px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#2c4059]/90 via-[#2c4059]/65 to-transparent p-6 text-white">
              <span className="inline-block rounded-full bg-[#ef7b3e] px-3 py-1 text-[11px] font-bold">
                {copy.coverTag}
              </span>
              <h3 className="mt-3 text-lg font-black leading-snug">
                {copy.coverTitle}
              </h3>
              <p className="mt-1 text-xs text-white/80">{copy.coverSubtitle}</p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ef7b3e]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
              <MessageCircle className="h-3.5 w-3.5" />
              {copy.badge}
            </span>
            <h2 className="mt-3 text-2xl font-black text-[#2c4059] sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2c4059]/75">
              {copy.description}
            </p>
          </div>

          {state?.ok ? (
            <div className="space-y-4 rounded-3xl border border-emerald-200 bg-emerald-50/75 p-6">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                <h3 className="text-lg font-extrabold">{copy.successTitle}</h3>
              </div>
              <p className="text-sm leading-relaxed text-emerald-900/80">
                {state.deliveryChannel === 'whatsapp'
                  ? copy.successWhatsApp
                  : copy.successFallback}
              </p>
              <a
                href={state.downloadUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2c4059] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1e2d40]"
              >
                <FileDown className="h-4 w-4" />
                <span>{copy.downloadPdf}</span>
              </a>
            </div>
          ) : (
            <form
              action={formAction}
              onSubmit={(e) => {
                const fd = new FormData(e.currentTarget);
                metaRef.current = {
                  hasEmail: Boolean(String(fd.get('email') ?? '').trim()),
                  hasSchool: Boolean(String(fd.get('schoolName') ?? '').trim()),
                };
              }}
              className="space-y-4"
            >
              <input type="hidden" name="locale" value={locale} />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="lead-phone"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.phoneLabel} <span className="text-[#ef7b3e]">*</span>
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
                    placeholder={copy.phonePlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#ef7b3e] focus:ring-2 focus:ring-[#ef7b3e]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-email"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    placeholder={copy.emailPlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#ef7b3e] focus:ring-2 focus:ring-[#ef7b3e]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-school"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.schoolLabel}
                  </label>
                  <input
                    id="lead-school"
                    name="schoolName"
                    type="text"
                    placeholder={copy.schoolPlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#ef7b3e] focus:ring-2 focus:ring-[#ef7b3e]/20"
                  />
                </div>
              </div>

              {state?.errorCode && (
                <p className="text-sm font-semibold text-red-600">
                  {copy.errorGeneric}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c74700] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-[#c74700]/25 transition hover:bg-[#ad3d00] disabled:opacity-65 sm:w-auto"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{copy.submitting}</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{copy.submitButton}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
