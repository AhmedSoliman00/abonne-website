'use server';

import { z } from 'zod';
import { sendMetaCapiLeadEvent } from '@/lib/meta-capi';
import { syncLeadToAbonneApi } from '@/lib/abonne-leads-api';

const institutionDemoSchema = z.object({
  institutionName: z
    .string()
    .trim()
    .min(2, 'invalid_institution')
    .max(140, 'invalid_institution'),
  phone: z
    .string()
    .trim()
    .min(8, 'invalid_phone')
    .max(24, 'invalid_phone'),
  planType: z.enum(['fleet', 'link']).default('fleet'),
  locale: z.enum(['ar', 'en']).default('ar'),
});

export interface SubmitInstitutionDemoResult {
  ok: boolean;
  planType: 'fleet' | 'link';
  errorCode?: 'invalid_institution' | 'invalid_phone' | 'unknown';
}

async function notifyAdminViaEvolution(payload: {
  institutionName: string;
  phone: string;
  planType: 'fleet' | 'link';
  locale: 'ar' | 'en';
}): Promise<void> {
  const apiUrl = process.env.EVOLUTION_API_URL?.replace(/\/$/, '');
  const apiKey = process.env.EVOLUTION_API_KEY;
  const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER?.replace(/\D/g, '');
  const instance = process.env.EVOLUTION_INSTANCE || 'abonne';

  if (!apiUrl || !apiKey || !adminNumber) {
    return;
  }

  const text = [
    `🏫 *New Abonne B2B Demo Request*`,
    `• Institution: ${payload.institutionName}`,
    `• Plan: ${payload.planType.toUpperCase()}`,
    `• Phone / WhatsApp: ${payload.phone}`,
    `• Locale: ${payload.locale.toUpperCase()}`,
  ].join('\n');

  try {
    await fetch(`${apiUrl}/message/sendText/${instance}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
      },
      body: JSON.stringify({
        number: adminNumber,
        text,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking notification
  }
}

export async function submitInstitutionDemo(
  _prevState: SubmitInstitutionDemoResult | null,
  formData: FormData,
): Promise<SubmitInstitutionDemoResult> {
  const rawPlan = String(formData.get('planType') ?? 'fleet');
  const rawLocale = String(formData.get('locale') ?? 'ar');

  const raw = {
    institutionName: String(formData.get('institutionName') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    planType: rawPlan === 'link' ? 'link' : 'fleet',
    locale: rawLocale === 'en' ? 'en' : 'ar',
  };

  const parsed = institutionDemoSchema.safeParse(raw);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    const errorCode =
      firstIssue === 'invalid_institution' || firstIssue === 'invalid_phone'
        ? firstIssue
        : 'unknown';

    return {
      ok: false,
      planType: raw.planType === 'link' ? 'link' : 'fleet',
      errorCode,
    };
  }

  const data = parsed.data;

  console.info('[B2B Demo Request]', {
    institutionName: data.institutionName,
    phone: data.phone,
    planType: data.planType,
    locale: data.locale,
    timestamp: new Date().toISOString(),
  });

  await Promise.allSettled([
    syncLeadToAbonneApi({
      type: 'institution',
      name: data.institutionName,
      institutionName: data.institutionName,
      phone: data.phone,
      planType: data.planType,
      locale: data.locale,
      source: 'website_institutions',
    }),
    notifyAdminViaEvolution(data),
    sendMetaCapiLeadEvent({
      phone: data.phone,
      schoolName: `${data.institutionName} (${data.planType.toUpperCase()})`,
      locale: data.locale,
      sourceUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://abonne.site'}/${data.locale}/institutions`,
    }),
  ]);

  return {
    ok: true,
    planType: data.planType,
  };
}

