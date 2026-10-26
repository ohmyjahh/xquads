import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

// `after()` só existe dentro de um request do Next; aqui ele só enfileira, e `flushAfter` roda depois da resposta.
const afterQueue = vi.hoisted(() => [] as Array<() => unknown>);
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  after: (fn: () => unknown) => { afterQueue.push(fn); },
}));
async function flushAfter() {
  while (afterQueue.length) await afterQueue.shift()?.();
}
import { POST } from '@/app/api/leads/route';
import { signRaxoLabsBody } from '@/lib/raxo-labs';

const SHEETS = 'https://sheets.test/exec';
const GENE = 'https://gene.test/webhook';
const CRM = 'https://crm.test/api/webhooks/leads';
const SECRET = 'a'.repeat(64);
const FROZEN = new Date('2026-10-13T15:30:45.000Z'); // 12:30:45 em America/Sao_Paulo

// Corpos de referência gerados pelo código ANTERIOR à story 071 (relógio congelado).
const SHEETS_BODY_FULL =
  '{"name":"Ana","email":"ana@x.com","phone":"5585999991234","download":"guia","date":"13/10/2026, 12:30:45","area":"Saúde","faturamento":"De R$ 20 mil a R$ 50 mil"}';
const SHEETS_BODY_MIN =
  '{"name":"Ana","email":"ana@x.com","phone":"5585999991234","download":"xquads","date":"13/10/2026, 12:30:45","area":"","faturamento":""}';
const GENE_BODY_FULL = '{"name":"Ana","phone":"5585999991234","email":"ana@x.com","area":"Saúde","faturamento":"De R$ 20 mil a R$ 50 mil"}';
const GENE_BODY_MIN = '{"name":"Ana","phone":"5585999991234","email":"ana@x.com","area":"","faturamento":""}';

type Call = { url: string; init: RequestInit };
let calls: Call[];
let crmBehavior: 'ok' | '500' | 'timeout' | 'invalid-url';

function req(body: unknown) {
  return new NextRequest('http://localhost/xquads/api/leads', { method: 'POST', body: JSON.stringify(body) });
}
/** Chama a rota e, DEPOIS da resposta, roda o que foi agendado em after(). */
async function postAndFlush(body: unknown) {
  const res = await POST(req(body));
  await flushAfter();
  return res;
}
const crmCalls = () => calls.filter((c) => c.url === CRM);
const to = (url: string) => calls.find((c) => c.url === url);

beforeEach(() => {
  afterQueue.length = 0;
  calls = [];
  crmBehavior = 'ok';
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(FROZEN);
  process.env.GOOGLE_SHEETS_WEBHOOK = SHEETS;
  process.env.GENE_WEBHOOK_URL = GENE;
  process.env.RAXO_LABS_LEADS_URL = CRM;
  process.env.RAXO_LABS_LEADS_SECRET = SECRET;
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      if (url === CRM) {
        if (crmBehavior === '500') return new Response('boom', { status: 500 });
        if (crmBehavior === 'timeout') throw new DOMException('The operation timed out', 'TimeoutError');
        if (crmBehavior === 'invalid-url') throw new TypeError('fetch failed');
      }
      return new Response('ok', { status: 200 });
    }),
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  delete process.env.RAXO_LABS_LEADS_URL;
  delete process.env.RAXO_LABS_LEADS_SECRET;
});

const full = { name: 'Ana', email: 'ana@x.com', phone: '(85) 99999-1234', area: 'Saúde', faturamento: 'De R$ 20 mil a R$ 50 mil', downloadName: 'guia' };
const min = { name: 'Ana', email: 'ana@x.com', phone: '85999991234' };

describe('AC5 - Sheets e GENE byte a byte', () => {
  it('com todos os campos', async () => {
    await postAndFlush(full);
    expect(to(SHEETS)?.init.body).toBe(SHEETS_BODY_FULL);
    expect((to(SHEETS)?.init.headers as Record<string, string>)['Content-Type']).toBe('text/plain');
    expect(to(GENE)?.init.body).toBe(GENE_BODY_FULL);
  });
  it('sem area nem downloadName', async () => {
    await postAndFlush(min);
    expect(to(SHEETS)?.init.body).toBe(SHEETS_BODY_MIN);
    expect(to(GENE)?.init.body).toBe(GENE_BODY_MIN);
  });
});

describe('AC3/AC4 - POST ao CRM', () => {
  it('envia contrato, cabeçalhos e assinatura sobre o corpo exato', async () => {
    const res = await postAndFlush(full);
    expect(await res.json()).toEqual({ ok: true });
    const c = crmCalls()[0];
    const h = c.init.headers as Record<string, string>;
    const body = c.init.body as string;
    const parsed = JSON.parse(body);
    expect(parsed.channel).toBe('route');
    expect(parsed.rows).toHaveLength(1);
    expect(parsed.rows[0]).toMatchObject({
      occurred_at: FROZEN.toISOString(),
      name: 'Ana',
      email: 'ana@x.com',
      phone: '5585999991234',
      origem: 'guia',
      area: 'Saúde',
      faturamento: 'De R$ 20 mil a R$ 50 mil',
    });
    expect(parsed.rows[0].event_key).toMatch(/^[0-9a-f-]{36}$/);
    expect(h['X-Raxo-Key-Id']).toBe('route');
    expect(h['Content-Type']).toBe('application/json');
    expect(h['X-Raxo-Timestamp']).toBe(String(Math.floor(FROZEN.getTime() / 1000)));
    expect(h['X-Raxo-Signature']).toBe(signRaxoLabsBody(SECRET, h['X-Raxo-Timestamp'], body));
    expect(c.init.signal).toBeInstanceOf(AbortSignal);
  });
  it('origem padrão xquads e area null; event_key único por requisição', async () => {
    await postAndFlush(min);
    await postAndFlush(min);
    const [a, b] = crmCalls().map((c) => JSON.parse(c.init.body as string).rows[0]);
    expect(a.origem).toBe('xquads');
    expect(a.area).toBeNull();
    expect(a.faturamento).toBeNull();
    expect(a.event_key).not.toBe(b.event_key);
  });
  it('usa AbortSignal.timeout(3000)', async () => {
    const spy = vi.spyOn(AbortSignal, 'timeout');
    await postAndFlush(min);
    expect(spy).toHaveBeenCalledWith(3000);
  });
  it('sem qualquer env: pula com warn e não chama o CRM', async () => {
    delete process.env.RAXO_LABS_LEADS_SECRET;
    const res = await postAndFlush(min);
    expect(await res.json()).toEqual({ ok: true });
    expect(crmCalls()).toHaveLength(0);
    expect(to(SHEETS)).toBeDefined();
    expect(to(GENE)).toBeDefined();
    expect(console.warn).toHaveBeenCalled();
    delete process.env.RAXO_LABS_LEADS_URL;
    process.env.RAXO_LABS_LEADS_SECRET = SECRET;
    await postAndFlush(min);
    expect(crmCalls()).toHaveLength(0);
  });
});

describe('AC6 - CRM fora do ar (NFR-XQ-02)', () => {
  for (const mode of ['invalid-url', '500', 'timeout'] as const) {
    it(`CRM ${mode}: Sheets e GENE recebem e a resposta é 200 { ok: true }`, async () => {
      crmBehavior = mode;
      const res = await postAndFlush(full);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
      expect(to(SHEETS)?.init.body).toBe(SHEETS_BODY_FULL);
      expect(to(GENE)?.init.body).toBe(GENE_BODY_FULL);
      expect(crmCalls()).toHaveLength(1);
      const logged = JSON.stringify((console.error as unknown as { mock: { calls: unknown[] } }).mock.calls.map(String));
      expect(logged).toContain('x.com');
      expect(logged).not.toContain('ana@x.com');
      expect(logged).not.toContain('5585999991234');
      expect(logged).not.toContain('Ana');
    });
  }
  it('com o CRM no ar, o lead chega aos 3 destinos', async () => {
    await postAndFlush(full);
    expect([to(SHEETS), to(GENE), crmCalls()[0]].every(Boolean)).toBe(true);
  });
});

describe('DEC-BS-24 - o CRM não atrasa a resposta (after)', () => {
  it('com o CRM pendurado, a rota responde 200 sem esperar; Sheets e GENE já foram chamados; o CRM só roda no after()', async () => {
    let releaseCrm: () => void = () => {};
    const gate = new Promise<void>((resolve) => { releaseCrm = resolve; });
    const base = fetch as unknown as (url: string, init: RequestInit) => Promise<Response>;
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => {
      if (url === CRM) { calls.push({ url, init }); await gate; return new Response('late', { status: 200 }); }
      return base(url, init);
    }));
    const res = await POST(req(full)); // resolve MESMO com o CRM nunca respondendo
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(to(SHEETS)?.init.body).toBe(SHEETS_BODY_FULL);
    expect(to(GENE)?.init.body).toBe(GENE_BODY_FULL);
    expect(crmCalls()).toHaveLength(0); // ainda não saiu: está agendado para depois da resposta
    expect(afterQueue).toHaveLength(1);
    const pending = flushAfter();
    await Promise.resolve();
    await Promise.resolve();
    expect(crmCalls()).toHaveLength(1);
    releaseCrm();
    await pending;
  });
  it('se after() não puder ser agendado, a resposta continua 200 e Sheets/GENE recebem', async () => {
    const original = afterQueue.push;
    afterQueue.push = () => { throw new Error('fora de request'); };
    let res: Response;
    try {
      res = await POST(req(full));
    } finally {
      afterQueue.push = original;
    }
    expect(await res.json()).toEqual({ ok: true });
    expect(to(SHEETS)).toBeDefined();
    expect(to(GENE)).toBeDefined();
  });
  it('requisição inválida (400) não agenda nada', async () => {
    await POST(req({ email: 'a@b.com' }));
    expect(afterQueue).toHaveLength(0);
  });
});

describe('AC8 - validações preservadas', () => {
  it('sem nome/e-mail/telefone: 400 e nenhum destino', async () => {
    const res = await postAndFlush({ email: 'a@b.com', phone: '85999991234' });
    expect(res.status).toBe(400);
    expect(calls).toHaveLength(0);
  });
  it('telefone curto: 400 e nenhum destino', async () => {
    const res = await postAndFlush({ name: 'A', email: 'a@b.com', phone: '1234' });
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Telefone invalido' });
    expect(calls).toHaveLength(0);
  });
  it('sem area: 200', async () => {
    expect((await postAndFlush(min)).status).toBe(200);
  });
});

// Compatibilidade ponta a ponta com o receptor real (raxo-tech, story 4.1). Pula se o repo irmão não existir.
const RECEIVER = fileURLToPath(new URL('../../raxo-tech/src/lib/security/hmac.ts', import.meta.url));
describe.skipIf(!existsSync(RECEIVER))('compatibilidade com o receptor do raxo-tech', () => {
  it('a assinatura do xquads é aceita por verifyLeadsSignature (key-id route) e recusada se adulterada', async () => {
    const { verifyLeadsSignature } = await import(/* @vite-ignore */ RECEIVER);
    await postAndFlush(full);
    const c = crmCalls()[0];
    const h = c.init.headers as Record<string, string>;
    const body = c.init.body as string;
    const secrets = { current: SECRET };
    const input = { timestamp: h['X-Raxo-Timestamp'], signature: h['X-Raxo-Signature'], body, secrets, now: FROZEN };
    expect(verifyLeadsSignature(input)).toBe(true);
    expect(verifyLeadsSignature({ ...input, body: body.replace('Ana', 'Anb') })).toBe(false);
    expect(verifyLeadsSignature({ ...input, secrets: { current: 'b'.repeat(64) } })).toBe(false);
    expect(verifyLeadsSignature({ ...input, now: new Date(FROZEN.getTime() + 301_000) })).toBe(false);
  });
  it('o corpo passa no schema zod do receptor', async () => {
    const schemaPath = fileURLToPath(new URL('../../raxo-tech/src/lib/schemas/xquads-leads.ts', import.meta.url));
    const { envelopeSchema, rowSchema } = await import(/* @vite-ignore */ schemaPath);
    await postAndFlush(full);
    const parsed = JSON.parse(crmCalls()[0].init.body as string);
    expect(envelopeSchema.safeParse(parsed).success).toBe(true);
    expect(rowSchema.safeParse(parsed.rows[0]).success).toBe(true);
  });
});
