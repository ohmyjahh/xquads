import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';

const SHEETS = 'https://sheets.test/exec';
const GENE = 'https://gene.test/hook';

function req() {
  return new NextRequest('http://localhost/api/leads', {
    method: 'POST',
    body: JSON.stringify({ name: 'Ana Souza', email: 'ana@example.com', phone: '85999998888', downloadName: 'teste' }),
  });
}

function mockFetch(sheetsOk: boolean, geneOk: boolean) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      const ok = url === SHEETS ? sheetsOk : geneOk;
      if (!ok) throw new Error('network down');
      return new Response('ok', { status: 200 });
    })
  );
}

describe('POST /api/leads (matriz sheets x gene)', () => {
  let errSpy: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    process.env.GOOGLE_SHEETS_WEBHOOK = SHEETS;
    process.env.GENE_WEBHOOK_URL = GENE;
    errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => vi.unstubAllGlobals());

  it('ambos ok -> 200 { ok: true }', async () => {
    mockFetch(true, true);
    const res = await POST(req());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it('so sheets falha -> 200 partial sheets', async () => {
    mockFetch(false, true);
    const res = await POST(req());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, partial: ['sheets'] });
  });

  it('so gene falha -> 200 partial gene', async () => {
    mockFetch(true, false);
    const res = await POST(req());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, partial: ['gene'] });
  });

  it('ambos falham -> 503 e log sem PII', async () => {
    mockFetch(false, false);
    const res = await POST(req());
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ ok: false, error: 'destinations_unavailable' });
    const logged = errSpy.mock.calls.flat().join(' ');
    expect(logged).toContain('LOST');
    expect(logged).not.toMatch(/ana@example|Ana Souza|85999998888/);
  });

  it('destino respondendo 5xx conta como falha; sem env conta como falha', async () => {
    delete process.env.GENE_WEBHOOK_URL;
    vi.stubGlobal('fetch', vi.fn(async () => new Response('x', { status: 500 })));
    const res = await POST(req());
    expect(res.status).toBe(503);
  });
});
