'use server';

import { z } from 'zod';
import { sendMetaCapiLeadEvent } from '@/lib/meta-capi';
import { syncLeadToAbonneApi } from '@/lib/abonne-leads-api';

const leadSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, 'invalid_name')
    .max(120, 'invalid_name'),
  phone: z
    .string()
    .trim()
    .min(8, 'invalid_phone')
    .max(24, 'invalid_phone'),
  driverPhone: z
    .string()
    .trim()
    .max(24, 'invalid_driver_phone')
    .optional()
    .or(z.literal('')),
  notes: z.string().trim().max(800).optional().or(z.literal('')),
  locale: z.enum(['ar', 'en']).default('ar'),
});

export interface SubmitLeadResult {
  ok: boolean;
  deliveryChannel: 'whatsapp' | 'saved';
  errorCode?: string;
}

/**
 * Normalizes Egyptian local numbers (010/011/012/015) and E.164 numbers
 * into Evolution API format (e.g. 201012345678).
 */
function normalizeWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return null;

  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  if (digits.startsWith('01') && digits.length === 11) {
    return `2${digits}`;
  }
  if (digits.startsWith('201') && digits.length === 12) {
    return digits;
  }
  if (digits.length >= 10 && digits.length <= 15) {
    return digits;
  }
  return null;
}

async function sendConfirmationViaEvolution(params: {
  number: string;
  parentName: string;
  locale: 'ar' | 'en';
}): Promise<boolean> {
  const apiUrl = process.env.EVOLUTION_API_URL?.replace(/\/$/, '');
  const apiKey = process.env.EVOLUTION_API_KEY;
  const instance = process.env.EVOLUTION_INSTANCE || 'abonne';

  if (!apiUrl || !apiKey) {
    return false;
  }

  const text =
    params.locale === 'ar'
      ? `أهلاً ${params.parentName} في Abonne 🚗✨\n\nاستلمنا طلبك لتفعيل خدمة التتبّع المباشر والإشعارات على سواقك وعربيتك الخاصة.\nسيتواصل معك فريق Abonne خلال ساعات قليلة لتفعيل الحساب بكل سهولة.`
      : `Welcome ${params.parentName} to Abonne 🚗✨\n\nWe received your request to activate live GPS tracking and arrival alerts for your own private driver & car.\nOur team will reach out shortly to get you set up.`;

  try {
    const textRes = await fetch(`${apiUrl}/message/sendText/${instance}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
      },
      body: JSON.stringify({
        number: params.number,
        text,
      }),
      signal: AbortSignal.timeout(5000),
    });
    return textRes.ok;
  } catch {
    return false;
  }
}

async function notifyAdminParentLeadViaEvolution(params: {
  parentName: string;
  phone: string;
  driverPhone?: string;
  notes?: string;
  locale: 'ar' | 'en';
}): Promise<void> {
  const apiUrl = process.env.EVOLUTION_API_URL?.replace(/\/$/, '');
  const apiKey = process.env.EVOLUTION_API_KEY;
  const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER?.replace(/\D/g, '');
  const instance = process.env.EVOLUTION_INSTANCE || 'abonne';

  if (!apiUrl || !apiKey || !adminNumber) {
    return;
  }

  const lines = [
    `🚗 *New Parent Private-Driver Lead*`,
    `• Name: ${params.parentName}`,
    `• Parent WhatsApp: ${params.phone}`,
    params.driverPhone ? `• Driver Mobile: ${params.driverPhone}` : null,
    params.notes ? `• Details: ${params.notes}` : null,
    `• Locale: ${params.locale.toUpperCase()}`,
  ].filter(Boolean);

  try {
    await fetch(`${apiUrl}/message/sendText/${instance}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
      },
      body: JSON.stringify({
        number: adminNumber,
        text: lines.join('\n'),
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking notification
  }
}

export async function submitLead(
  _prevState: SubmitLeadResult | null,
  formData: FormData,
): Promise<SubmitLeadResult> {
  const raw = {
    parentName: String(formData.get('parentName') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    driverPhone: String(formData.get('driverPhone') ?? ''),
    notes: String(formData.get('notes') ?? ''),
    locale: String(formData.get('locale') ?? 'ar'),
  };

  const parsed = leadSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false,
      deliveryChannel: 'saved',
      errorCode: parsed.error.issues[0]?.message || 'validation_failed',
    };
  }

  const normalizedPhone = normalizeWhatsAppNumber(parsed.data.phone);
  if (!normalizedPhone) {
    return {
      ok: false,
      deliveryChannel: 'saved',
      errorCode: 'invalid_phone',
    };
  }

  const rawDriverPhone = parsed.data.driverPhone?.trim();
  const normalizedDriverPhone = rawDriverPhone
    ? normalizeWhatsAppNumber(rawDriverPhone) || rawDriverPhone
    : undefined;

  const [delivered] = await Promise.all([
    sendConfirmationViaEvolution({
      number: normalizedPhone,
      parentName: parsed.data.parentName,
      locale: parsed.data.locale,
    }),
    notifyAdminParentLeadViaEvolution({
      parentName: parsed.data.parentName,
      phone: normalizedPhone,
      driverPhone: normalizedDriverPhone,
      notes: parsed.data.notes || undefined,
      locale: parsed.data.locale,
    }),
    syncLeadToAbonneApi({
      type: 'parent',
      name: parsed.data.parentName,
      phone: normalizedPhone,
      driverPhone: normalizedDriverPhone,
      notes: parsed.data.notes || undefined,
      locale: parsed.data.locale,
      source: 'website_private_driver',
    }),
    sendMetaCapiLeadEvent({
      phone: normalizedPhone,
      schoolName: parsed.data.notes || 'Private Driver Service',
      locale: parsed.data.locale,
    }),
  ]);

  return {
    ok: true,
    deliveryChannel: delivered ? 'whatsapp' : 'saved',
  };
}
