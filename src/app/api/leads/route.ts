import { NextRequest, NextResponse } from 'next/server';

interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  /** Area de atuacao informada no formulario. Opcional: chamadas antigas seguem validas. */
  area?: string;
  downloadName?: string;
}

function normalizePhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  // Numero brasileiro nacional tem 10 (fixo) ou 11 (celular) digitos.
  // Com prefixo pais 55, fica 12 ou 13. Se ja >= 12 e comeca com 55, ja tem prefixo.
  // Caso contrario, prepend 55 (cobre DDD 55 de Santa Maria-RS que ficaria 11 digitos).
  if (digits.length >= 12 && digits.startsWith('55')) {
    return digits;
  }
  return `55${digits}`;
}

async function postToSheets(payload: LeadPayload) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK;
  if (!url) {
    throw new Error('GOOGLE_SHEETS_WEBHOOK not set');
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({
      // ATENCAO: a ordem das cinco primeiras chaves e historica. O Apps Script pode
      // montar a linha por posicao, entao campo novo entra sempre no FIM.
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      download: payload.downloadName ?? 'xquads',
      date: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
      area: payload.area ?? '',
    }),
  });
  if (!res.ok) throw new Error(`Sheets responded ${res.status}`);
}

async function postToGene(payload: LeadPayload) {
  const url = process.env.GENE_WEBHOOK_URL;
  if (!url) {
    throw new Error('GENE_WEBHOOK_URL not set');
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      area: payload.area ?? '',
    }),
  });
  if (!res.ok) throw new Error(`GENE responded ${res.status}`);
}

/** Loga so o motivo da falha (sem dados pessoais do lead). */
function reasonOf(r: PromiseRejectedResult): string {
  return r.reason instanceof Error ? r.reason.message : 'unknown';
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, area, downloadName } = await req.json();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Nome, email e telefone obrigatorios' },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizePhoneBR(phone);
    if (normalizedPhone.length < 12) {
      return NextResponse.json({ error: 'Telefone invalido' }, { status: 400 });
    }

    const payload: LeadPayload = { name, email, phone: normalizedPhone, area, downloadName };

    // Identificador opaco para correlacionar logs sem expor email/telefone.
    const leadId = crypto.randomUUID().slice(0, 8);
    const source = downloadName ?? 'xquads';

    const [sheetsResult, geneResult] = await Promise.allSettled([
      postToSheets(payload),
      postToGene(payload),
    ]);

    const failed: Array<'sheets' | 'gene'> = [];
    if (sheetsResult.status === 'rejected') {
      failed.push('sheets');
      console.error(`[leads] lead=${leadId} source=${source} sheets failed: ${reasonOf(sheetsResult)}`);
    }
    if (geneResult.status === 'rejected') {
      failed.push('gene');
      console.error(`[leads] lead=${leadId} source=${source} gene failed: ${reasonOf(geneResult)}`);
    }

    if (failed.length === 2) {
      console.error(`[leads] lead=${leadId} source=${source} LOST: all destinations failed`);
      return NextResponse.json(
        { ok: false, error: 'destinations_unavailable' },
        { status: 503 }
      );
    }

    if (failed.length === 1) {
      return NextResponse.json({ ok: true, partial: failed });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'unknown';
    console.error(`API /leads error: ${msg}`);
    if (err instanceof SyntaxError) {
      return NextResponse.json({ error: 'JSON invalido' }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: 'internal_error' }, { status: 500 });
  }
}
