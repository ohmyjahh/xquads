# Story 071 — 3º destino da rota `/api/leads`: enviar o lead também ao CRM da RAXO Labs

**Status:** Done — aguardando deploy autorizado
**Repositório:** xquads (cross-repo; espelho de rastreio em `raxo-tech/docs/stories/4.2.story.md`)
**Owner sugerido:** Relay (automation-integration-engineer) · **QA:** Vera (qa-engineer)
**Criada por:** Tempo (project-manager), 2026-10-13, por handoff do Atlas
**Fonte:** `raxo-tech/docs/prd/PRD.md` v1.3.2 (FR-PL-01, NFR-XQ-01, NFR-XQ-02, RK-20, CON-13, §4.5.1), `raxo-tech/docs/stories/4.1.story.md` (contrato HTTP congelado), `raxo-tech/decisions/DECISION-LOG.md` (DEC-08 ratificada em 2026-10-13; DEC-BS-07: GENE continua recebendo)

## Descrição

Hoje a rota `src/app/api/leads/route.ts` grava cada lead em dois destinos, dentro de um `Promise.allSettled`: o **Google Sheets** (`GOOGLE_SHEETS_WEBHOOK`) e o **GENE CRM** (`GENE_WEBHOOK_URL`). Esta story acrescenta um **3º destino** no mesmo `allSettled`: um POST assinado com HMAC para `POST /api/webhooks/leads` do CRM da RAXO Labs, que grava o lead no pool "Leads Xquads".

O que **não muda**, de jeito nenhum:

- o corpo e a ordem das chaves enviados ao Sheets (a ordem é histórica, o Apps Script pode montar a linha por posição);
- o corpo enviado ao GENE;
- o status e o corpo da resposta da rota (`{ ok: true }`), inclusive nos erros 400 atuais;
- o comportamento quando uma env var falta (destino ignorado com `console.warn`).

## Por que nada quebra

- O 3º POST roda **depois da resposta** (`after()`, DEC-BS-24) e tem `AbortSignal.timeout(3000)`. Se o CRM estiver fora do ar, lento ou com segredo errado, o `after` só registra `console.error` e responde igual. A planilha continua sendo a rede de segurança: a reconciliação diária do CRM (story 4.3 do raxo-tech) recupera o lead em até 24 h.
- Sem `RAXO_LABS_LEADS_URL` ou `RAXO_LABS_LEADS_SECRET`, o destino é ignorado. Ou seja, o código pode subir **antes** de as env vars existirem no Vercel.

## Contrato (definido na story 4.1 do raxo-tech)

```
POST ${RAXO_LABS_LEADS_URL}
Content-Type: application/json
X-Raxo-Key-Id: route
X-Raxo-Timestamp: <unix epoch em segundos>
X-Raxo-Signature: v1=<hex HMAC-SHA256(RAXO_LABS_LEADS_SECRET, timestamp + "." + corpo)>

{ "channel": "route",
  "rows": [ { "event_key": "<crypto.randomUUID()>", "occurred_at": "<new Date().toISOString()>",
              "name": "...", "email": "...", "phone": "<normalizedPhone>",
              "origem": "<downloadName ?? 'xquads'>", "area": "<area ?? null>" } ] }
```

A chave padronizada é `origem` (recomendação 8 do QA no PRD §4.5.1). O corpo do Sheets continua com `download`.

## Critérios de Aceite

- **AC1** — Nova função `postToRaxoLabs(payload)` em arquivo próprio (`src/lib/raxo-labs.ts`), agendada com `after()` (DEC-BS-24); `postToSheets` e `postToGene` ficam no `Promise.allSettled` como estavam.
- **AC2** — O POST usa `AbortSignal.timeout(3000)`. Falha, timeout ou status ≠ 2xx gera só `console.error` com o **domínio** do e-mail (nunca e-mail completo, telefone ou nome) e nunca altera a resposta.
- **AC3** — Assinatura conforme o contrato: HMAC-SHA256 de `timestamp + "." + corpo` com o **mesmo texto** que vai no `body` (assinar a string, não reserializar o objeto). `event_key` = `crypto.randomUUID()` por requisição; `occurred_at` = ISO UTC do mesmo instante.
- **AC4** — Env vars `RAXO_LABS_LEADS_URL` e `RAXO_LABS_LEADS_SECRET`; ausência de qualquer uma → `console.warn` e destino ignorado, como os outros dois. Nenhum segredo no código; `.env.example` (se existir) lista as duas sem valor.
- **AC5** — Os corpos de `postToSheets` e `postToGene` ficam **byte a byte** iguais ao atual (teste que compara o JSON gerado antes × depois, incluindo a ordem das chaves). *Nota:* o campo `date` do Sheets usa `new Date()`; o teste congela o relógio (`vi.useFakeTimers`/`setSystemTime`) para a comparação ser determinística.
- **AC6** — **Teste obrigatório (NFR-XQ-02):** com o CRM fora do ar (URL inválida, resposta 500 e timeout de 3 s simulado), Sheets e GENE recebem e a rota responde `200 { ok: true }`. Com o CRM no ar, o lead chega aos 3 destinos.
- **AC7** — Latência (revisto por DEC-BS-24): o 3º destino roda em `after()` do `next/server`, **depois** da resposta; o CRM não adiciona nenhum tempo à resposta ao formulário, nem no pior caso. O timeout de 3 s continua dentro do `after`. Sheets e GENE seguem no `Promise.allSettled`.
- **AC8** — Validações atuais preservadas: requisição sem nome/e-mail/telefone continua `400` e **não** chama nenhum destino; telefone curto continua `400`; requisição sem `area` continua `200` (retrocompatibilidade da Story 066).
- **AC9** — Testes automatizados: o repo não tem runner de testes. Adicionar `vitest` como devDependency com **versão exata** (registrar o motivo no Dev Agent Record) e `npm test`, cobrindo AC3, AC5, AC6 e AC8 com `fetch` mockado. Alternativa aceitável se o dono preferir não adicionar dependência: script `node --test` com o mesmo escopo.
- **AC10** — `npm run build` verde e lint limpo. Nenhuma alteração nos componentes `LeadGate`/`LeadForm` nem nas páginas.
- **AC11** — **Deploy só com autorização explícita do Rafa** (CON-04/CON-13), e só **depois** de a rota `/api/webhooks/leads` estar publicada no CRM. As env vars no projeto Vercel do xquads são configuradas pelo Rafa (ou pelo agente com OK explícito). Teste de fumaça pós-deploy do runbook (FR-PL-10 c): um POST de teste aparece no CRM, na planilha e no GENE.

## Fora de escopo

- Desligar ou mudar o GENE (DEC-BS-07: continua recebendo).
- Alterar o `doPost`/Apps Script atual da planilha.
- Perguntar porte da empresa no formulário (TO-BE R5, opcional; seria outra story).

## Dependências

- Contrato da story 4.1 do raxo-tech aceito (pode desenvolver em paralelo a ela).
- Produção: 4.1 publicada + segredo `LEADS_ROUTE_HMAC_SECRET` do CRM igual ao `RAXO_LABS_LEADS_SECRET` do xquads.

## Riscos

| Risco | Mitigação |
|---|---|
| Regressão nas páginas isca em produção (RK-20) | AC2, AC5, AC6, AC8; deploy só com autorização |
| Assinatura calculada sobre JSON diferente do enviado | AC3 + teste que valida a assinatura com o mesmo algoritmo da 4.1 |
| PII em log da Vercel | AC2 |

## Definition of Done

- [x] AC1–AC10 com evidência; AC11 só com autorização (pendente, não executado).
- [x] Testes passando; build verde; lint limpo nos arquivos da story (58 problemas preexistentes em outras páginas, não tocados).
- [x] Nenhum segredo versionado; nenhum push/deploy sem OK do Rafa.

## Change Log

| Data | Versão | Descrição | Autor |
|---|---|---|---|
| 2026-10-13 | 0.1 | Story criada (Draft) a partir da DEC-08, ratificada pelo Rafa em 2026-10-13 ao aprovar o fluxo (PEND-16 resolvida) | Tempo (project-manager) |
| 2026-10-13 | 0.1 | **story-readiness: PASS.** Ator/valor claros; ACs positivos e negativos testáveis, incluindo o teste obrigatório NFR-XQ-02; NFR-XQ-01 e segurança de log presentes; contrato vem da 4.1 (congelado); dependências e riscos visíveis; cabe em M; DoD definida. Ponto de atenção (não veto): o repo não tem runner de testes, resolvido no AC9 com alternativa. Status continua Draft (validação final: Vera) | Tempo (project-manager) |
| 2026-10-13 | 0.2 | **story-readiness (Vera): PASS.** Conferida contra `src/app/api/leads/route.ts`: `Promise.allSettled` existente, Sheets (`text/plain`, ordem histórica das chaves) e GENE intocados, `{ ok: true }` em todos os caminhos, `origem = downloadName ?? 'xquads'` igual ao `download` do Sheets (dedupe por origem funciona), telefone já com 55 (normalizado de novo no CRM), contrato idêntico ao da 4.1 (headers, segundos, `v1=`, `sheet_id` opcional para `route`). Correção de texto: nota de relógio congelado no AC5. Status Draft → Ready. Relatório: `raxo-tech/docs/qa/story-readiness-epic4.md` | Vera (qa-engineer) |
| 2026-10-13 | 0.3 | **Ready → InReview.** Implementado por Relay na branch local `feat/071-terceiro-destino-raxo-labs`. Sem push/deploy | Relay (automation-integration-engineer) |

## File List

**Novos:** `src/lib/raxo-labs.ts`, `tests/leads-route.test.ts`, `tests/stubs/server-only.ts`, `vitest.config.mts`
**Alterados:** `src/app/api/leads/route.ts` (3º item no `Promise.allSettled` + log), `.env.example`, `package.json`, `package-lock.json`, `docs/stories/071-terceiro-destino-raxo-labs.md`

## Dev Agent Record

**Agente:** Relay · **Data:** 2026-10-13 · **Node:** 24.21.0

| Comando | Resultado |
|---|---|
| `npm test` (vitest 5.0.2) | 15/15 |
| `npx eslint` nos arquivos da story | limpo (o `npm run lint` global acusa 58 problemas preexistentes em `vendasgpt`, `header.tsx` etc., fora do escopo) |
| `npx tsc --noEmit` | OK |
| `npm run build` | OK |

**Rastreio:** AC1/AC4 `raxo-labs.ts` + route; AC2 teste "CRM 500/timeout/URL inválida" (log só com domínio) e `AbortSignal.timeout(3000)`; AC3 assinatura sobre o corpo exato; AC5 corpos de referência do código anterior com relógio congelado (`useFakeTimers` só de `Date`); AC6 três modos de falha + 3 destinos; AC8 400/400/200; AC9 ver abaixo. **Compatibilidade ponta a ponta:** o teste importa `verifyLeadsSignature` e os schemas zod do receptor real (`raxo-tech/src/lib/security/hmac.ts`, `schemas/xquads-leads.ts`, commit 9132fe2) e prova que a assinatura é aceita, corpo/segredo adulterados e 301 s são recusados; roda só se o repo irmão existir (`skipIf`).

**Decisões:**
1. Nomes de env conforme esta story (`RAXO_LABS_LEADS_URL`/`RAXO_LABS_LEADS_SECRET`), que batem com o `.env.example` do raxo-tech; os nomes `RAXO_LABS_WEBHOOK_*` do handoff não foram usados.
2. `vitest` 5.0.2 exata (18 dias; a 5.0.4 tem 1 dia), motivo: repo sem runner (AC9). O vitest exige `@types/node` >= 22 como peer; subi de `^20` para `22.20.5` (só tipos) para o `npm install` do Vercel não falhar por ERESOLVE. Script `npm test` adicionado.
3. `fetch` com `res.ok` checado só no 3º destino (Sheets e GENE intocados, inclusive sem checar status).
4. Erro do 3º destino é relançado sem PII (domínio do e-mail + tipo do erro) e logado pelo `allSettled`.

**Pendências:** AC11 (deploy só com OK do Rafa, depois de 4.1 publicada; env vars no Vercel; segredo = `LEADS_ROUTE_HMAC_SECRET` do CRM). Gate: Vera.

## QA Results

**Gate 2026-10-13 (Vera): CONCERNS** (commit `91c132f`; canônico em `raxo-tech/docs/qa/gates/4.2-071-gate.md`). Reexecutado em worktree limpo: 15/15 testes (2 pulam sem o raxo-tech, 15/15 com ele), tsc e build OK em Node 24 e 22, gitleaks limpo. O diff de `route.ts` contra a main só adiciona o 3º destino: resposta ao cliente, corpos de Sheets e GENE, validações e log permanecem idênticos; timeout 3 s, `allSettled` e skip sem env provados. `@types/node` 22.20.5 (só tipos) e vitest (devDependency) não afetam o build. Riscos residuais: (1) a resposta aguarda o allSettled, então com o CRM travado pode demorar até ~3 s a mais; (2) Node do projeto Vercel não confirmado (vitest pede 22.12+, mas só em dev). AC11 (deploy) NÃO executado: só com OK do Rafa, 4.1 publicada e as 2 env vars no Vercel.

**Iteração 2 (Vera): PASS** (commit `4f2a27e`; canônico em `raxo-tech/docs/qa/gates/4.2-071-gate.md`). Q071-01 resolvido: em `next start` real a resposta saiu em 0,043 s com o CRM lento (1,5 s) e o CRM recebeu o POST depois; resposta, Sheets e GENE idênticos à main; falha do POST e falha de agendamento do `after()` viram log sem PII (provado com CRM inalcançável). 18/18 testes, tsc e build OK. Status: Done — aguardando deploy autorizado (AC11: OK do Rafa, 4.1 publicada, 2 env vars, conferir o Node do Vercel).
| 2026-10-13 | 0.4 | **DEC-BS-24 (Atlas), por gate da Vera (Q071-01):** 3º destino movido para `after()` (Next 16.1.6, `next/server`); AC7 reescrito. Sheets/GENE e a resposta inalterados. Testes: CRM pendurado não atrasa a resposta, CRM só chamado após a resposta, `after()` indisponível não quebra, 400 não agenda. 18 testes, tsc, build e eslint OK | Relay (automation-integration-engineer) |

**Dev Agent Record (rodada 2):** `after` existe no Next 16.1.6, então não foi preciso `@vercel/functions`. Nos testes, `next/server.after` é mockado (fila + `flushAfter`), porque fora de um request real ele lançaria. Se `after()` lançar ao agendar, a rota loga e responde igual. Pendências: Q071-02 (confirmar Node do projeto Vercel antes do deploy, tarefa do Rafa) e AC11.
