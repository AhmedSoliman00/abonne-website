'use client';

import { useActionState, useState } from 'react';
import {
  submitInstitutionDemo,
  type SubmitInstitutionDemoResult,
} from '@/actions/submit-institution-demo';
import { Building2, CheckCircle2, Loader2, Phone, Send } from 'lucide-react';

export interface InstitutionDemoCopy {
  eyebrow: string;
  headline: string;
  subheadline: string;
  institutionLabel: string;
  institutionPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  planLabel: string;
  planFleet: string;
  planLink: string;
  submitButton: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  errorGeneric: string;
  invalidInstitution: string;
  invalidPhone: string;
}

interface InstitutionDemoFormProps {
  locale: 'ar' | 'en';
  copy: InstitutionDemoCopy;
}

export function InstitutionDemoForm({ locale, copy }: InstitutionDemoFormProps) {
  const [selectedPlan, setSelectedPlan] = useState<'fleet' | 'link'>('fleet');
  const [state, formAction, isPending] = useActionState<
    SubmitInstitutionDemoResult | null,
    FormData
  >(submitInstitutionDemo, null);

  const errorMessage =
    state && !state.ok
      ? state.errorCode === 'invalid_institution'
        ? copy.invalidInstitution
        : state.errorCode === 'invalid_phone'
          ? copy.invalidPhone
          : copy.errorGeneric
      : null;

  return (
    <section
      id="demo-request"
      className="relative bg-gradient-to-b from-[#fcfaf8] to-[#fff4e6] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-[#051D3F]/10 bg-white p-7 shadow-2xl shadow-[#051D3F]/10 sm:p-11">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
            {copy.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-3xl">
            {copy.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
            {copy.subheadline}
          </p>
        </div>

        {state?.ok ? (
          <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/90 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-black text-emerald-900">
              {copy.successTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-emerald-800">
              {copy.successBody}
            </p>
          </div>
        ) : (
          <form action={formAction} className="mt-8 space-y-5">
            <input type="hidden" name="locale" value={locale} />
            <input type="hidden" name="planType" value={selectedPlan} />

            {/* Field 1: Institution Name */}
            <div>
              <label
                htmlFor="institutionName"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#051D3F]"
              >
                <Building2 className="h-3.5 w-3.5 text-[#FB6602]" />
                <span>{copy.institutionLabel}</span>
              </label>
              <input
                id="institutionName"
                name="institutionName"
                type="text"
                required
                minLength={2}
                maxLength={140}
                placeholder={copy.institutionPlaceholder}
                className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-semibold text-[#051D3F] placeholder:text-[#2c4059]/45 focus:border-[#FB6602] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FB6602]/20"
              />
            </div>

            {/* Field 2: Mobile / WhatsApp */}
            <div>
              <label
                htmlFor="institutionPhone"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#051D3F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FB6602]" />
                <span>{copy.phoneLabel}</span>
              </label>
              <input
                id="institutionPhone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                minLength={8}
                maxLength={24}
                placeholder={copy.phonePlaceholder}
                className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-semibold text-[#051D3F] placeholder:text-[#2c4059]/45 focus:border-[#FB6602] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FB6602]/20"
              />
            </div>

            {/* Field 3: Plan Selector (Fleet / Link) */}
            <div>
              <span className="mb-2 block text-xs font-extrabold text-[#051D3F]">
                {copy.planLabel}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('fleet')}
                  className={`rounded-2xl border-2 px-4 py-3 text-xs font-extrabold transition sm:text-sm ${
                    selectedPlan === 'fleet'
                      ? 'border-[#FB6602] bg-[#FB6602]/10 text-[#051D3F]'
                      : 'border-[#2c4059]/15 bg-[#fcfaf8] text-[#2c4059]/75 hover:border-[#2c4059]/30'
                  }`}
                >
                  {copy.planFleet}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPlan('link')}
                  className={`rounded-2xl border-2 px-4 py-3 text-xs font-extrabold transition sm:text-sm ${
                    selectedPlan === 'link'
                      ? 'border-[#10B981] bg-emerald-50 text-[#051D3F]'
                      : 'border-[#2c4059]/15 bg-[#fcfaf8] text-[#2c4059]/75 hover:border-[#2c4059]/30'
                  }`}
                >
                  {copy.planLink}
                </button>
              </div>
            </div>

            {errorMessage && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#FB6602]/30 transition hover:bg-[#e25b00] disabled:opacity-60 sm:text-base"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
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
    </section>
  );
}

