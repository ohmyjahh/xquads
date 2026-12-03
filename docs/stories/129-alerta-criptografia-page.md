# Story 129: Página /alerta-criptografia, artigo sobre o alerta global de criptografia pós-quântica

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-03

---

## Descrição

Pedido do dono (Rafa), via Iron, 03/12/2026: página isca com um **artigo** em linguagem simples sobre o alerta global de
criptografia pós-quântica. É a isca de uma animação de Reel com CTA **"Comenta ALERTA que eu te mando o artigo completo"**.
Rota `/alerta-criptografia`. Formato link magnet: resumo em 3 linhas no topo livre e o artigo completo atrás do `LeadGate`.
Molde: `src/app/apps/page.tsx`.

**Base factual:** `Shared/MarcaPessoal/Radar/2026-12-03/estudo-pos-quantica.md`, usando **só o que está marcado [FATO]**, com as fontes no fim.
O que está marcado [LEITURA] ou [BOATO] não entra como fato: a hipótese específica de um especialista sobre quais curvas foram
afetadas **não é usada** (só uma menção de que analistas publicam interpretações que não são confirmação); o boato
"RSA-2048 quebrado" aparece como boato sem confirmação.

### Conteúdo do artigo (todos [FATO] do estudo)
- 02/12/2026: comunicado da NSA pedindo que sistemas de segurança nacional dos EUA acelerem imediatamente a transição para
  criptografia pós-quântica; motivo: empresas de IA de fronteira revelaram "descobertas recentes" que afetam a segurança de alguns
  sistemas; alerta "colher agora, decifrar depois"; ações recomendadas.
- Declaração conjunta NSA, CISA e ONCD (via imprensa): "não representam uma ameaça imediata e generalizada".
- Carta conjunta (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle): migrar para os padrões do NIST o quanto antes.
- Matthew Prince (Cloudflare), posts de 03/12: "é grave", "ainda não podemos dar todos os detalhes", "não estamos condenados... isto não é
  mais um treino"; "assuma que é qualquer coisa que use RSA ou curva elíptica"; o briefing não tem ligação com os papers da Anthropic de 30/11.
- O que não se sabe: nenhum documento oficial diz quais algoritmos ou tamanhos de chave foram afetados; ninguém demonstrou um ataque prático.
- Bitcoin (Reuters, 03/12): queda de mais de 5%, para cerca de US$ 56 mil, perto da mínima de dois anos (US$ 55.251, em novembro);
  a Reuters liga a queda ao alerta; o Bitcoin assina transações com curva elíptica de 256 bits; mercado já fraco, com hacks recentes.
- O que fazer e acompanhar (pessoas e empresas), do estudo.

### Decisões automáticas
- [AUTO-DECISION] O artigo fica atrás do gate (é a isca "artigo completo"); o topo traz só 3 fatos curtos (reason: link magnet padrão).
- [AUTO-DECISION] Explicação de "o que é criptografia" em linguagem simples é conhecimento geral, sem número nem afirmação nova.
- [AUTO-DECISION] Aviso de que não é recomendação de investimento e data de atualização (reason: tema financeiro e em evolução).
- [AUTO-DECISION] Accent `#F59E0B`, texto escuro no botão.

---

## Acceptance Criteria

**AC1:** Existe `/alerta-criptografia` (`src/app/alerta-criptografia/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** Topo livre com badge, título e 3 fatos curtos, sem o artigo completo.
**AC3:** Atrás do `LeadGate` (`source="alerta-criptografia-page"`, 5 campos): o artigo com as seções: o que aconteceu; o que é criptografia
e pós-quântica; o que está em risco e o que não está (incluindo o boato do RSA-2048); o Bitcoin; o que fazer (pessoas e empresas); o que
acompanhar; fontes com links.
**AC4:** Só entra o que está marcado [FATO] no estudo; nada de [LEITURA] como fato; sem hipótese sobre curvas específicas; frases entre
aspas atribuídas e identificadas como tradução livre; "não é recomendação de investimento".
**AC5:** Links de fontes com `target="_blank"` e `rel="noopener noreferrer"`. Em localhost o conteúdo aparece aberto com a tarja "PRÉVIA LOCAL".
`SalesCta utmContent="alerta-criptografia"`, assinatura `@rafa.grandi`, português com acentos e zero travessão.
**AC6:** Só `src/app/alerta-criptografia/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/alerta-criptografia/page.tsx`
### OUT
- Outras páginas, componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat, Vercel (config)

## Complexidade
**S (2 pontos).**

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Alarmismo ou afirmar que algo "foi quebrado" | **Alta** | AC4: só fatos, boato identificado, tom calmo |
| Informação mudar nas próximas horas | Alta | Data e hora de atualização na página; fontes linkadas |
| Ser lido como conselho financeiro | Média | Aviso de que não é recomendação |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário conferido  - [x] Publicado e 200 em produção

## Dev Agent Record
### File List
- `docs/stories/129-alerta-criptografia-page.md` (novo)
- `src/app/alerta-criptografia/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-03 | Isca (agente) | Story criada antes do código. Status Draft |
