import { createHmac, randomUUID } from 'node:crypto';

/**
 * 3º destino da rota /api/leads: CRM da RAXO Labs (story 071 / raxo-tech 4.1 e 4.2).
 * Contrato HTTP congelado na story 4.1 do raxo-tech:
 *   POST ${RAXO_LABS_LEADS_URL}
 *   X-Raxo-Key-Id: route
 *   X-Raxo-Timestamp: <epoch em segundos>
 *   X-Raxo-Signature: v1=<hex HMAC-SHA256(segredo, timestamp + "." + corpo)>
 */
export const RAXO_LABS_TIMEOUT_MS = 3000;
export const RAXO_LABS_KEY_ID = 'route';

export interface RaxoLabsLead {
  name: string;
  email: string;
  phone: string;
  area?: string;
  faturamento?: string;
  downloadName?: string;
}

/** `v1=<hex>` sobre `timestamp + "." + corpo`, com o MESMO texto que vai no body. */
export function signRaxoLabsBody(secret: string, timestamp: string, body: string): string {
  return `v1=${createHmac('sha256', secret).update(`${timestamp}.${body}`, 'utf8').digest('hex')}`;
}

export function buildRaxoLabsBody(payload: RaxoLabsLead, now: Date, eventKey: string): string {
  return JSON.stringify({
    channel: 'route',
    rows: [
      {
        event_key: eventKey,
        occurred_at: now.toISOString(),
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        origem: payload.downloadName ?? 'xquads',
        area: payload.area ?? null,
        faturamento: payload.faturamento ?? null,
      },
    ],
  });
}

function emailDomain(email: string): string {
  const at = email.lastIndexOf('@');
  return at >= 0 ? email.slice(at + 1) : 'desconhecido';
}

export async function postToRaxoLabs(payload: RaxoLabsLead): Promise<void> {
  const url = process.env.RAXO_LABS_LEADS_URL;
  const secret = process.env.RAXO_LABS_LEADS_SECRET;
  if (!url || !secret) {
    console.warn('RAXO_LABS_LEADS_URL/RAXO_LABS_LEADS_SECRET not set, skipping RAXO Labs write');
    return;
  }

  const now = new Date();
  const body = buildRaxoLabsBody(payload, now, randomUUID());
  const timestamp = String(Math.floor(now.getTime() / 1000));

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Raxo-Key-Id': RAXO_LABS_KEY_ID,
        'X-Raxo-Timestamp': timestamp,
        'X-Raxo-Signature': signRaxoLabsBody(secret, timestamp, body),
      },
      body,
      signal: AbortSignal.timeout(RAXO_LABS_TIMEOUT_MS),
    });
    if (!res.ok) {
      throw new Error(`status ${res.status}`);
    }
  } catch (err) {
    // Sem PII no log: só o domínio do e-mail e o tipo do erro.
    const reason = err instanceof Error ? `${err.name}: ${err.message}` : 'erro desconhecido';
    throw new Error(`RAXO Labs webhook failed (domínio ${emailDomain(payload.email)}): ${reason}`);
  }
}
