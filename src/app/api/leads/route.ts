import { after, NextRequest, NextResponse } from 'next/server';
import { postToRaxoLabs } from '@/lib/raxo-labs';

interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  /** Area de atuacao informada no formulario. Opcional: chamadas antigas seguem validas. */
  area?: string;
  /** Faixa de faturamento mensal. Opcional: chamadas antigas seguem validas. */
  faturamento?: string;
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
    console.warn('GOOGLE_SHEETS_WEBHOOK not set, skipping Sheets write');
    return;
  }

  await fetch(url, {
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
      faturamento: payload.faturamento ?? '',
    }),
  });
}

async function postToGene(payload: LeadPayload) {
  const url = process.env.GENE_WEBHOOK_URL;
  if (!url) {
    console.warn('GENE_WEBHOOK_URL not set, skipping GENE write');
    return;
  }

  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      area: payload.area ?? '',
      faturamento: payload.faturamento ?? '',
    }),
  });
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, area, faturamento, downloadName } = await req.json();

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

    const payload: LeadPayload = { name, email, phone: normalizedPhone, area, faturamento, downloadName };

    // 3º destino (RAXO Labs) roda DEPOIS da resposta (DEC-BS-24): nunca atrasa o formulário.
    // O timeout de 3 s fica dentro de postToRaxoLabs; falha só vira log.
    try {
      after(async () => {
        try {
          await postToRaxoLabs(payload);
        } catch (err) {
          console.error('RAXO Labs webhook failed:', err);
        }
      });
    } catch (err) {
      console.error('RAXO Labs after() not scheduled:', err);
    }

    const [sheetsResult, geneResult] = await Promise.allSettled([
      postToSheets(payload),
      postToGene(payload),
    ]);

    if (sheetsResult.status === 'rejected') {
      console.error('Sheets webhook failed:', sheetsResult.reason);
    }
    if (geneResult.status === 'rejected') {
      console.error('GENE webhook failed:', geneResult.reason);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('API /leads error:', err);
    return NextResponse.json({ ok: true });
  }
}
