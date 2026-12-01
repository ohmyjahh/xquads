# Story 123: Página /apps, 9 apps que o Claude constrói no lugar de ferramentas pagas (carrossel APPS)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-01

---

## Descrição

Pedido do dono (Rafa), 01/12/2026, via Iron: página isca do carrossel "APPS" (CTA: comenta "APPS"). O carrossel diz que a
pessoa paga assinatura de ferramentas que pode pedir ao Claude para construir. A página entrega os 9 prompts melhorados,
completos e prontos para colar no Claude, no formato de link magnet: topo livre e prompts atrás do `LeadGate`.
Molde: `src/app/leis/page.tsx` (CopyButton, gate, prévia local). Fonte dos prompts curtos:
`Shared/Instagram/Carrosseis/gerador/exemplos/apps-v2-2026-12-01.json`. A rota é `/apps` (livre no repositório).

### Os 9 apps e a ferramenta paga que cada um substitui
1. Editor de vídeo (CapCut Pro) · 2. Editor de imagens em lote (Lightroom) · 3. Controle de gastos (Mobills) ·
4. Anotador de reuniões (tl;dv) · 5. Gerador de faturas (Conta Azul, só a parte de fatura) · 6. Painel de métricas
(Reportei) · 7. CRM (Pipedrive) · 8. Analisador de tendências (Semrush) · 9. Alternativa ao Notion e Trello.

### Decisões automáticas
- [AUTO-DECISION] Accent `#C084FC` com texto escuro no botão (reason: tom ainda não usado no gate, contraste legível).
- [AUTO-DECISION] Um array tipado com os 9 apps e um card por prompt, cada um com botão Copiar (reason: evita repetição).
- [AUTO-DECISION] Sem preços das ferramentas pagas (reason: mudam e não foram conferidos).

---

## Acceptance Criteria

**AC1:** Existe `/apps` (`src/app/apps/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** O topo livre traz badge, o gancho (pagar assinatura de ferramenta que o Claude constrói) e a lista dos 9 apps com
a ferramenta que cada um substitui, sem revelar os prompts.
**AC3:** Os 9 prompts completos ficam atrás do `LeadGate` (`source="apps-page"`, 5 campos); em localhost aparecem
abertos, com a tarja "PRÉVIA LOCAL".
**AC4:** Cada app tem: ferramenta que substitui, tecnologia simples, prompt completo (funções, telas, onde salvar os
dados), passo a passo curto de uso, a limitação honesta e botão Copiar.
**AC5:** Limitações honestas: anotador precisa de transcrição de áudio (Whisper ou voz do navegador); métricas e
tendências usam dados exportados ou APIs, o Claude não puxa as redes sozinho; fatura em PDF não é nota fiscal.
**AC6:** Aviso curto de que os apps são versões simples e pessoais, não substituem 100% a ferramenta paga, sem promessa
de resultado. `SalesCta utmContent="apps"` e assinatura `@rafa.grandi`.
**AC7:** Português com acentos, zero travessão (—) no texto; só `src/app/apps/page.tsx` e esta story alterados;
`npm run build` passa e lista `/apps`.

---

## Escopo
### IN
- `src/app/apps/page.tsx`
### OUT
- Componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat e Vercel (config)

---

## Dependências
`LeadGate`, `SalesCta`, `hasCapturedLead`; endpoint `/api/leads` existente.

## Complexidade
**S (2 pontos).** Arquivo único novo, molde conhecido; o esforço está no texto dos 9 prompts.

## Valor
Isca de alto apelo (3 mil comentários no carrossel de referência) que captura leads interessados em construir com IA.

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Prometer que o app substitui 100% a ferramenta paga | Média | AC5 e AC6: limitações e aviso |
| Fatura confundida com nota fiscal | Média | AC5: aviso explícito |
| Prompt gerar app que não roda | Baixa | Tecnologia simples indicada em cada prompt |

## Definition of Done
- [x] ACs conferidos  - [x] eslint sem erro  - [x] build passa e lista `/apps`
- [x] Formulário e cópia conferidos no navegador  - [x] Publicado e 200 em produção (aprovado pelo usuário via Iron)

## Dev Agent Record
### File List
- `docs/stories/123-apps-page.md` (novo)
- `src/app/apps/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-01 | Isca (agente) | Story criada antes do código. Status Draft |
