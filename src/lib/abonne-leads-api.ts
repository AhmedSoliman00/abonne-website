export interface SyncLeadPayload {
  type: 'institution' | 'parent';
  name: string;
  institutionName?: string;
  phone: string;
  driverPhone?: string;
  email?: string;
  planType?: 'fleet' | 'link';
  schoolName?: string;
  notes?: string;
  locale: 'ar' | 'en';
  source: string;
}

function resolveLeadsEndpoint(apiUrl: string): string {
  const trimmed = apiUrl.replace(/\/+$/, '');
  return trimmed.endsWith('/api')
    ? `${trimmed}/public/leads`
    : `${trimmed}/api/public/leads`;
}

export async function syncLeadToAbonneApi(
  payload: SyncLeadPayload,
): Promise<boolean> {
  const apiUrl = process.env.ABONNE_API_URL?.trim();
  if (!apiUrl) return false;

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (process.env.ABONNE_LEADS_SECRET) {
      headers['x-leads-secret'] = process.env.ABONNE_LEADS_SECRET;
    }

    const res = await fetch(resolveLeadsEndpoint(apiUrl), {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });

    return res.ok;
  } catch {
    return false;
  }
}
