import crypto from 'node:crypto';

function sha256(value: string): string {
  return crypto
    .createHash('sha256')
    .update(value.trim().toLowerCase())
    .digest('hex');
}

export async function sendMetaCapiLeadEvent(params: {
  phone: string;
  email?: string;
  schoolName?: string;
  locale: string;
  sourceUrl?: string;
}): Promise<void> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    return;
  }

  const userData: Record<string, string[]> = {
    ph: [sha256(params.phone.replace(/\D/g, ''))],
  };

  if (params.email) {
    userData.em = [sha256(params.email)];
  }

  const payload = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        action_source: 'website',
        event_source_url:
          params.sourceUrl ||
          process.env.NEXT_PUBLIC_SITE_URL ||
          'https://abonne.site',
        user_data: userData,
        custom_data: {
          content_name: 'Abonne 5 Safety Standards Guide',
          has_school: Boolean(params.schoolName),
          locale: params.locale,
        },
      },
    ],
  };

  try {
    await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(4000),
      },
    );
  } catch {
    // Non-blocking server analytics
  }
}

