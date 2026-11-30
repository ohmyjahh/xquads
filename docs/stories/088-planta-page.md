# Story 088 - Página /planta: planta 2D virando tour 3D, prompt e 6 passos

**Status:** InReview (roteiro v2: caminho grátis incluído na página, aguardando QA do delta; versão anterior `9fa8140329c5` tinha PASS; preview, não publicada)
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-11
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (11/11/2026) para o time do Instagram: isca do vídeo PLANTA (`projetos/instagram/roteiros/2026-11-11-planta-3d.md`, seção 5). Slug `planta` (o briefing sugeria outro; o Alfa pediu `planta`). Livre em `src/app`. **Preview apenas:** a publicação o Alfa libera quando o Rafa marcar o post. Sem teste de cadastro (decisão do Rafa). Regra dos alertas: tudo que é alerta, custo ou limite fica atrás do formulário, abrindo o conteúdo liberado.

### Verificação da fonte (conferida em 11/11/2026)

| Item | Valor conferido | Fonte |
|---|---|---|
| Prompt | texto do briefing, traduzido do post de @everestchris6, copiado sem mudar o conteúdo | briefing do roteiro (post de X, link 200) |
| Google Maps Scraper | extrai nome, endereço, telefone, site etc.; cobrança por evento, "from $1.50 / 1,000 scraped places", extras à parte | apify.com/compass/crawler-google-places (lido) |
| Website Content Crawler, Blender API, three.js, Seedance, Fable 5.2 | links respondem 200 (páginas não lidas a fundo, só citadas como fonte do prompt) | páginas oficiais |
| "US$ 5 a 10 mil por planta" | afirmação do autor do post, sem fonte independente | briefing; entra só atribuída, no bloco de alerta |

| openPlan3D | licença MIT (API do GitHub); último envio 10/11/2026; editor SvelteKit + Three.js; demo app.openplan3d.com (200); "Toggle with Tab", "Walkthrough mode", sem conta e sem servidor; guia `docs/skills/openplan3d-plan-authoring/SKILL.md` que ensina a IA a escrever o arquivo de plano para "Export, Import JSON" | github.com/laanlabs/openPlan3D (README e SKILL.md lidos) |
| FloorplanToBlender3d | licença GPL-3.0 (API do GitHub); último envio 09/10/2024; "create 3d rooms in blender from floorplans"; README recomenda Docker para evitar problemas de versão | github.com/grebtsew/FloorplanToBlender3d (README lido) |
| GPT Image 2.5 e Seedance como pagos | afirmação do briefing v2; a página diz "podem cobrar", sem preço | briefing do roteiro v2 |

**Fora da página:** nenhum valor próprio, nenhuma promessa de renda, nenhum número de views. Não testei o prompt em ferramenta nenhuma.

### Escolhas de copy
- Antes do gate: selo, título, subtítulo, 4 cards do que a pessoa recebe e o formulário. Nada de travas, custo, faixa de US$ nem aviso.
- Depois do gate, primeiro bloco = alertas (travas do prompt, nada enviado sem aprovação, faixa atribuída ao autor, custo da Apify, prompt não testado). Depois: 6 passos, prompt (botão de copiar), o que conferir, fontes.
- Cor `#A3E635` (verde-limão; o âmbar foi evitado para não parecer bloco de alerta).

### Sobreposição
Nenhuma isca de planta, 3D ou prospecção de construtoras. Sem duplicação.

### Acceptance Criteria
- [ ] AC1 rota `/planta` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é desenvolvedor
- [ ] AC3 antes do gate: nenhum alerta, trava, custo, faixa de US$ ou bloco amarelo
- [ ] AC4 `LeadGate` com `source="planta-page"` e 5 campos
- [ ] AC5 alerta é o primeiro bloco depois do gate e atribui a faixa de US$ ao autor
- [ ] AC6 prompt do briefing completo, com botão de copiar (try/catch com aviso de falha)
- [ ] AC7 6 passos na ordem do briefing
- [ ] AC8 fatos batem com a tabela da fonte; nenhum número inventado
- [ ] AC9 links externos 200
- [ ] AC10 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC11 `SalesCta` com `utmContent="planta"` e assinatura `@rafa.grandi`
- [ ] AC12 sem travessão
- [ ] AC13 (roteiro v2) depois do gate, na ordem: prompt, os dois projetos grátis com link e licença (MIT e GPL-3.0), como usar com o Claude Code (3 passos e 2 pedidos com botão de copiar), 6 passos
- [ ] AC14 FloorplanToBlender3d aparece como parado desde out/2024; o alerta separa o caminho grátis de construir (os 2 projetos) do custo de achar leads (Apify); a faixa de US$ segue só atribuída ao autor, depois do formulário
- [ ] AC15 antes do gate: só promessa ("caminho grátis" e cards), sem alerta, custo, limite ou licença como aviso

## Escopo
IN: `src/app/planta/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas.

## Riscos
Prompt não testado; faixa de US$ é fala do autor; ferramentas cobram por uso; prospecção por e-mail frio tem regras próprias.

## DoD
AC1 a AC12, QA PASS, OK de publicação do Alfa/Rafa.

## File List
- `src/app/planta/page.tsx`
- `docs/stories/088-planta-page.md`

## Change Log
- 2026-11-11: story criada e página implementada (Diego). Não publicada.
- 2026-11-12: roteiro v2 (pedido do Rafa, via Alfa): título "Planta 2D → tour 3D: o caminho grátis e o prompt"; 2 cards novos antes do gate (projetos grátis, como usar com o Claude Code); depois do gate a ordem virou alerta, prompt, projetos, como usar, 6 passos, conferir, fontes; alerta da Apify restrito à parte de leads, mais alerta dos limites dos projetos e dos serviços pagos da amostra; passo 3 cita a vista 3D do openPlan3D como amostra; 3 fontes novas. Prompt do briefing sem alteração. Volta para a QA.
- 2026-11-12: ajuste da QA (CONCERNS P1): o alerta agora diz que os dois projetos são grátis e o openPlan3D roda no navegador sem pagar, mas que usar com o Claude Code exige plano pago do Claude (Pro ou superior) ou conta de API (fonte: code.claude.com/docs/en/setup, citada pela QA); mesmo aviso no passo 1 de "Como usar". Aguardando re-checagem do delta.
