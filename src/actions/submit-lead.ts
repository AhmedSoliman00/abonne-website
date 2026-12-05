'use server';

import { z } from 'zod';
import { sendMetaCapiLeadEvent } from '@/lib/meta-capi';

const leadSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(8, 'invalid_phone')
    .max(24, 'invalid_phone'),
  email: z
    .string()
    .trim()
    .email('invalid_email')
    .optional()
    .or(z.literal('')),
  schoolName: z.string().trim().max(120).optional().or(z.literal('')),
  locale: z.enum(['ar', 'en']).default('ar'),
});

export interface SubmitLeadResult {
  ok: boolean;
  deliveryChannel: 'whatsapp' | 'download';
  downloadUrl: string;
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

async function deliverGuideViaEvolution(params: {
  number: string;
  locale: 'ar' | 'en';
  guideUrl: string;
}): Promise<boolean> {
  const apiUrl = process.env.EVOLUTION_API_URL?.replace(/\/$/, '');
  const apiKey = process.env.EVOLUTION_API_KEY;
  const instance = process.env.EVOLUTION_INSTANCE || 'abonne';

  if (!apiUrl || !apiKey) {
    return false;
  }

  const caption =
    params.locale === 'ar'
      ? `أهلاً بك في Abonne 🚌✨\n\nإليك دليل «٥ معايير أمان لازم تتأكد منها في باصات المدارس والنوادي».\nتقدر تحمّل التطبيق مجاناً لمتابعة رحلة طفلك لحظة بلحظة: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://abonne.site'}/ar/download`
      : `Welcome to Abonne 🚌✨\n\nHere is your free guide: "5 Safety Standards Every Parent Should Verify in School & Club Buses".\nDownload Abonne free: ${process.env.NEXT_PUBLIC_SITE_URL || 'https://abonne.site'}/en/download`;

  // Attempt 1: sendMedia with PDF document URL (Evolution API v2)
  try {
    const mediaRes = await fetch(`${apiUrl}/message/sendMedia/${instance}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
      },
      body: JSON.stringify({
        number: params.number,
        mediatype: 'document',
        mimetype: 'application/pdf',
        fileName: 'Abonne-Child-Transit-Safety-Guide.pdf',
        media: params.guideUrl,
        caption,
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (mediaRes.ok) {
      return true;
    }
  } catch {
    // Fall back to sendText
  }

  // Attempt 2: sendText fallback with direct download link
  try {
    const textRes = await fetch(`${apiUrl}/message/sendText/${instance}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
      },
      body: JSON.stringify({
        number: params.number,
        text: `${caption}\n\n📄 ${params.guideUrl}`,
      }),
      signal: AbortSignal.timeout(5000),
    });
    return textRes.ok;
  } catch {
    return false;
  }
}

async function syncLeadToAbonneApi(payload: {
  phone: string;
  email?: string;
  schoolName?: string;
  locale: 'ar' | 'en';
}): Promise<void> {
  const apiUrl = process.env.ABONNE_API_URL?.replace(/\/$/, '');
  if (!apiUrl) return;

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (process.env.ABONNE_LEADS_SECRET) {
      headers['x-leads-secret'] = process.env.ABONNE_LEADS_SECRET;
    }

    await fetch(`${apiUrl}/public/leads`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        ...payload,
        source: 'website_safety_guide',
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Non-blocking sync
  }
}

export async function submitLead(
  _prevState: SubmitLeadResult | null,
  formData: FormData,
): Promise<SubmitLeadResult> {
  const raw = {
    phone: String(formData.get('phone') ?? ''),
    email: String(formData.get('email') ?? ''),
    schoolName: String(formData.get('schoolName') ?? ''),
    locale: String(formData.get('locale') ?? 'ar'),
  };

  const parsed = leadSchema.safeParse(raw);
  const downloadPath = '/guides/abonne-safety-guide.pdf';

  if (!parsed.success) {
    return {
      ok: false,
      deliveryChannel: 'download',
      downloadUrl: downloadPath,
      errorCode: 'validation_failed',
    };
  }

  const normalizedPhone = normalizeWhatsAppNumber(parsed.data.phone);
  if (!normalizedPhone) {
    return {
      ok: false,
      deliveryChannel: 'download',
      downloadUrl: downloadPath,
      errorCode: 'invalid_phone',
    };
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://abonne.site'
  ).replace(/\/$/, '');
  const fullGuideUrl = `${siteUrl}${downloadPath}`;

  const [delivered] = await Promise.all([
    deliverGuideViaEvolution({
      number: normalizedPhone,
      locale: parsed.data.locale,
      guideUrl: fullGuideUrl,
    }),
    syncLeadToAbonneApi({
      phone: normalizedPhone,
      email: parsed.data.email || undefined,
      schoolName: parsed.data.schoolName || undefined,
      locale: parsed.data.locale,
    }),
    sendMetaCapiLeadEvent({
      phone: normalizedPhone,
      email: parsed.data.email || undefined,
      schoolName: parsed.data.schoolName || undefined,
      locale: parsed.data.locale,
    }),
  ]);

  return {
    ok: true,
    deliveryChannel: delivered ? 'whatsapp' : 'download',
    downloadUrl: downloadPath,
  };
}

