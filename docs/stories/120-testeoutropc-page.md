# Story 120: Página /testeoutropc, página de teste do fluxo em outro computador

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-30

---

## Descrição

Pedido do dono (Rafa), 30/11/2026, via Iron: teste para confirmar que dá para trabalhar no projeto Xquads em outro
computador (clone, dependências, dev, story, página, lint, build). A rota é `/testeoutropc`, com conteúdo simples e o
padrão das páginas isca: topo livre, `LeadGate` de cinco campos, `SalesCta` e assinatura. Molde: `src/app/leis/page.tsx`.

### Decisões automáticas

- [AUTO-DECISION] Accent `#38BDF8` com texto escuro no botão (reason: tom claro, contraste legível).
- [AUTO-DECISION] Conteúdo liberado é só um texto de confirmação, sem link externo (reason: página de teste).

---

## Acceptance Criteria

**AC1:** Existe a rota `/testeoutropc` (`src/app/testeoutropc/page.tsx`, `"use client"`), sem editar o `app-shell`.

**AC2:** Topo livre com badge, título e um parágrafo simples, sem revelar o conteúdo liberado.

**AC3:** O conteúdo fica atrás do `LeadGate` com `source="testeoutropc-page"`, com os cinco campos do padrão (nome,
e-mail, telefone, área de atuação, faturamento mensal).

**AC4:** Em `localhost` o conteúdo aparece destravado com a tarja "PRÉVIA LOCAL".

**AC5:** `SalesCta` com `utmContent="testeoutropc"` e assinatura `@rafa.grandi`.

**AC6:** Português com acentos e zero travessão (—) no texto.

**AC7:** Nenhum outro arquivo de código alterado; `npm run lint` e `npm run build` passam.

---

## Escopo

### IN
- `src/app/testeoutropc/page.tsx`

### OUT
- Alterar componentes compartilhados, `/api/leads`, layout ou `app-shell.tsx`
- Push e deploy (só commit local; push somente com o OK explícito do Rafa)

---

## Dependências

- `LeadGate`, `SalesCta`, `hasCapturedLead`; endpoint `/api/leads` existente, sem alteração

---

## Complexidade

**XS (1 ponto).** Arquivo único novo, molde conhecido.

---

## Valor

Valida o ambiente de trabalho em outro computador antes de criar iscas reais.

---

## Riscos

| Risco | Severidade | Mitigação |
|---|---|---|
| Publicar a página de teste por engano | Média | Sem push nem deploy; commit só local |
| Lead de teste cair na planilha real | Baixa | Teste local, sem webhooks configurados |

---

## Definition of Done

- [x] ACs conferidos
- [x] `npm run lint` passa
- [x] `npm run build` passa e `/testeoutropc` aparece nas rotas
- [x] Formulário com 5 campos conferido no navegador
- [x] Commit local feito; push e deploy só com o OK do Rafa

---

## Dev Agent Record

### File List
- `docs/stories/120-testeoutropc-page.md` (novo)
- `src/app/testeoutropc/page.tsx` (novo)

## Change Log

| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | Isca (agente) | Story criada antes do código. Status Draft |
