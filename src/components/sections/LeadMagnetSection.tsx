'use client';

import { useActionState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { submitLead, type SubmitLeadResult } from '@/actions/submit-lead';
import { trackLeadSubmit } from '@/lib/analytics';
import {
  BellRing,
  CarFront,
  CheckCircle2,
  Loader2,
  MapPin,
  Radio,
  Send,
  ShieldCheck,
} from 'lucide-react';

interface LeadMagnetSectionProps {
  locale: 'ar' | 'en';
  copy: {
    badge: string;
    title: string;
    description: string;
    coverTag: string;
    coverTitle: string;
    coverSubtitle: string;
    visualDriverBadge: string;
    visualEta: string;
    visualStatus: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    driverPhoneLabel: string;
    driverPhonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successWhatsApp: string;
    successFallback: string;
    errorGeneric: string;
  };
}

export function LeadMagnetSection({ locale, copy }: LeadMagnetSectionProps) {
  const [state, formAction, isPending] = useActionState<
    SubmitLeadResult | null,
    FormData
  >(submitLead, null);
  const metaRef = useRef({ hasNotes: false });

  useEffect(() => {
    if (state?.ok) {
      trackLeadSubmit({
        hasNotes: metaRef.current.hasNotes,
        deliveryChannel: state.deliveryChannel,
        locale,
      });
    }
  }, [state, locale]);

  return (
    <section
      id="lead-guide"
      className="relative overflow-x-clip bg-gradient-to-b from-[#fcfaf8] to-[#fff4e6] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 overflow-hidden rounded-[2rem] border border-[#ef7b3e]/20 bg-white p-5 shadow-2xl shadow-[#2c4059]/8 sm:gap-10 sm:rounded-[2.5rem] sm:p-10 lg:grid-cols-12 lg:p-12">
        {/* Visual Card: Private Driver & Family Car Connected to Abonne Live Tracking */}
        <div className="w-full min-w-0 lg:col-span-5">
          <div className="relative mx-auto flex w-full max-w-sm flex-col justify-between overflow-hidden rounded-3xl border border-[#051D3F]/15 bg-gradient-to-b from-[#051D3F] via-[#0d2b57] to-[#13386b] p-5 text-start text-white shadow-2xl shadow-[#051D3F]/25 sm:aspect-[3/4] sm:p-6">
            {/* Ambient warm sunlight & emerald telemetry glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FB6602]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-emerald-400/20 blur-3xl"
            />

            {/* Top Copy Header */}
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                <CarFront className="h-3.5 w-3.5" />
                {copy.coverTag}
              </span>
              <h3 className="mt-3 text-xl font-black leading-snug text-white">
                {copy.coverTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                {copy.coverSubtitle}
              </p>
            </div>

            {/* Illustrated Live Route & Private Family Car Scene */}
            <div className="relative z-10 my-4 overflow-hidden rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  {copy.visualDriverBadge}
                </span>
                <Radio className="h-4 w-4 text-[#ffa66b]" />
              </div>

              <svg
                viewBox="0 0 280 128"
                fill="none"
                aria-hidden="true"
                className="h-32 w-full"
              >
                {/* Soft map grid */}
                <path
                  d="M0 32H280M0 64H280M0 96H280M56 0V128M140 0V128M224 0V128"
                  stroke="white"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
                {/* Live GPS route path */}
                <path
                  d="M28 96 C 72 96, 86 42, 146 56 C 194 67, 214 34, 248 34"
                  stroke="#FB6602"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="10 8"
                />
                {/* Origin Home Node */}
                <circle cx="28" cy="96" r="9" fill="#051D3F" stroke="#10B981" strokeWidth="3" />
                <circle cx="28" cy="96" r="3" fill="#10B981" />

                {/* Destination School/Club Pin */}
                <circle cx="248" cy="34" r="11" fill="#FB6602" fillOpacity="0.25" />
                <circle cx="248" cy="34" r="6" fill="#FB6602" />
                <circle cx="248" cy="34" r="2.5" fill="#FFFFFF" />

                {/* Private Family Sedan Illustration along the route */}
                <g transform="translate(106, 36)">
                  {/* Shadow */}
                  <ellipse cx="38" cy="40" rx="34" ry="6" fill="#020B18" fillOpacity="0.45" />
                  {/* Car Body */}
                  <path
                    d="M8 28 C8 22 14 18 22 17 L32 8 C36 5 44 5 52 8 L63 17 C70 18 74 22 74 28 L74 34 C74 36 72 37 69 37 L13 37 C10 37 8 36 8 34 Z"
                    fill="#FFFFFF"
                  />
                  {/* Accent stripe */}
                  <rect x="14" y="26" width="54" height="4" rx="2" fill="#FB6602" />
                  {/* Cabin Windows */}
                  <path
                    d="M25 17 L34 10 C37 8 43 8 49 10 L57 17 Z"
                    fill="#0D2B57"
                  />
                  <line x1="41" y1="9" x2="41" y2="17" stroke="#FFFFFF" strokeWidth="2" />
                  {/* Headlight */}
                  <rect x="69" y="23" width="5" height="4" rx="1.5" fill="#FDE68A" />
                  {/* Wheels */}
                  <circle cx="22" cy="36" r="6.5" fill="#051D3F" stroke="#CBD5E1" strokeWidth="2" />
                  <circle cx="58" cy="36" r="6.5" fill="#051D3F" stroke="#CBD5E1" strokeWidth="2" />
                  {/* Floating GPS Pin above Car */}
                  <circle cx="41" cy="-6" r="9" fill="#FB6602" />
                  <circle cx="41" cy="-6" r="3.5" fill="#FFFFFF" />
                </g>
              </svg>
            </div>

            {/* Bottom Live Parent Notification Pill */}
            <div className="relative z-10 rounded-2xl border border-white/20 bg-white/95 p-3.5 text-[#051D3F] shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FB6602] shadow-sm">
                  <Image
                    src="/brand/ab-logo-orange.webp"
                    alt=""
                    aria-hidden="true"
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-xs font-black text-[#051D3F]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FB6602]" />
                    <span className="truncate">{copy.visualEta}</span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <BellRing className="h-3 w-3 shrink-0" />
                    <span className="truncate">{copy.visualStatus}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="w-full min-w-0 space-y-6 lg:col-span-7">
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:max-w-none lg:text-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-bold text-[#c25319]">
              <ShieldCheck className="h-3.5 w-3.5" />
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
            <div className="mx-auto w-full max-w-xl space-y-3 rounded-3xl border border-emerald-200 bg-emerald-50/80 p-6 text-start lg:mx-0 lg:max-w-none">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
                <h3 className="text-lg font-extrabold">{copy.successTitle}</h3>
              </div>
              <p className="text-sm leading-relaxed text-emerald-900/85">
                {state.deliveryChannel === 'whatsapp'
                  ? copy.successWhatsApp
                  : copy.successFallback}
              </p>
            </div>
          ) : (
            <form
              action={formAction}
              onSubmit={(e) => {
                const fd = new FormData(e.currentTarget);
                metaRef.current = {
                  hasNotes: Boolean(String(fd.get('notes') ?? '').trim()),
                };
              }}
              className="mx-auto w-full max-w-xl space-y-4 text-start lg:mx-0 lg:max-w-none"
            >
              <input type="hidden" name="locale" value={locale} />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="lead-parent-name"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.nameLabel} <span className="text-[#FB6602]">*</span>
                  </label>
                  <input
                    id="lead-parent-name"
                    name="parentName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={copy.namePlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-phone"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.phoneLabel} <span className="text-[#FB6602]">*</span>
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    required
                    autoComplete="tel"
                    placeholder={copy.phonePlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/20 rtl:text-right"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="lead-driver-phone"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.driverPhoneLabel}
                  </label>
                  <input
                    id="lead-driver-phone"
                    name="driverPhone"
                    type="tel"
                    dir="ltr"
                    placeholder={copy.driverPhonePlaceholder}
                    className="w-full rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3.5 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/20 rtl:text-right"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="lead-notes"
                    className="mb-1.5 block text-sm font-bold text-[#2c4059]"
                  >
                    {copy.notesLabel}
                  </label>
                  <textarea
                    id="lead-notes"
                    name="notes"
                    rows={3}
                    placeholder={copy.notesPlaceholder}
                    className="w-full resize-none rounded-2xl border border-[#2c4059]/20 bg-[#fcfaf8] px-4 py-3 text-sm font-medium text-[#2c4059] outline-none transition focus:border-[#FB6602] focus:ring-2 focus:ring-[#FB6602]/20"
                  />
                </div>
              </div>

              {state?.errorCode && (
                <p className="text-sm font-semibold text-red-600">
                  {copy.errorGeneric}
                </p>
              )}

              <div className="flex justify-center lg:justify-start">
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FB6602] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-[#FB6602]/25 transition hover:bg-[#e25b00] disabled:opacity-65 sm:w-auto"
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
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
