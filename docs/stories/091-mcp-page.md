# Story 091 - Página /mcp: o que a Adobe mostrou de MCP (agentes de IA em Photoshop, Illustrator e Premiere)

**Status:** InReview (aguardando QA – Funis de isca; preview, não publicada)
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-12
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (12/11/2026) para o time do Instagram: isca do vídeo MCP (`projetos/instagram/roteiros/2026-11-12-mcp-adobe.md`, seção 5). Palavra MCP, slug `mcp` (o briefing sugeria `mcp-adobe`; o Alfa pediu `mcp`). Livre em `src/app`. **Preview apenas:** publicação só quando o Rafa marcar o post. Sem teste de cadastro. Regra dos alertas: alertas e avisos de disponibilidade só depois do formulário.

### Sobreposição
`/mcpmeta` já existe, mas é o **Facebook Ads MCP** (outro tema: anúncios do Meta). Não é o mesmo conteúdo; não alterei a `/mcpmeta`. Nenhuma outra isca de Adobe ou de MCP em Creative Cloud.

### Verificação da fonte (conferida em 12/11/2026)

| Item | Valor conferido | Fonte |
|---|---|---|
| Anúncio | "previewing MCP integrations that will let you keep working from the third-party agent you already use … while it calls on Photoshop, Illustrator, Premiere and After Effects when a task needs them" | Adobe Blog, 10/11/2026 (lido) |
| Local e arquivos nativos | "Because it runs locally on your computer", o agente trabalha nos arquivos nativos; "layers, sequences and compositions staying editable" | Adobe Blog e release (lidos) |
| Status | release: "Local MCP integrations (preview)"; blog: "MCP integrations are coming to Creative Cloud customers in early 2027" | Adobe (lidos) |
| **Beta privado** | "We're also previewing Firefly Builder in private beta": o beta privado é do **Firefly Builder**, NÃO do MCP | Adobe Blog e release (lidos) |
| Exemplo com Drive e Slack | agente conectado a outras ferramentas MCP puxa briefing do Google Docs, trabalha nas ferramentas da Adobe e manda pelo Slack | Adobe Blog |
| Conectores | release: "Building on connectors launched in collaboration with Anthropic, OpenAI, Slack and others" (o que cada um faz não foi lido) | release |
| Inscrição | formulário de atualizações `survey.adobe.com/jfe/form/SV_e9ch9LUoFApKrum` (200), citado pelo blog | Adobe Blog |
| O que é MCP | "open-source standard for connecting AI applications to external systems"; "like a USB-C port for AI applications" | modelcontextprotocol.io (lido) |
| Três demos | pôster/serigrafia/Premiere: narração do vídeo de referência, não texto da Adobe | roteiro (referência @heyhellorecruiter) |

**CORREÇÃO DE FATO ao roteiro:** o roteiro e a fala do vídeo dizem "o beta privado começa no começo de 2027" para o MCP. A Adobe chama o MCP de prévia e diz início de 2027; "private beta" é do Firefly Builder. A página usa só "prévia" e "início de 2027". Alfa avisado em 12/11.

**Fora da página de propósito:** "criado pela Anthropic" (o site lido não diz), os nomes de modelos da demo ("Astra", "Opus 5.5": não confirmados), a lista completa de funções (a Adobe não a trouxe no que li), o que cada conector faz.

### Escolhas de copy
- Título: "O que a Adobe mostrou: agentes de IA dentro do Photoshop, Illustrator e Premiere" (o briefing dizia "ChatGPT e Claude dentro", mas a Adobe fala em "agente de terceiros", sem nomear; e "mostrou" não promete disponibilidade).
- Antes do gate: selo, título, subtítulo, 4 cards e formulário. Nada de "prévia", "início de 2027" ou "não disponível" antes do gate (regra dos alertas); o alerta de disponibilidade é o primeiro bloco depois.
- Cor `#60A5FA`.

### Acceptance Criteria
- [ ] AC1 rota `/mcp` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é desenvolvedor
- [ ] AC3 antes do gate: nenhum alerta, aviso de disponibilidade ou bloco amarelo
- [ ] AC4 `LeadGate` com `source="mcp-page"` e 5 campos
- [ ] AC5 alerta é o primeiro bloco depois do gate e diz que é prévia com chegada prevista para o início de 2027, sem dizer "beta privado"
- [ ] AC6 nenhuma afirmação sobre o MCP ser "beta privado"
- [ ] AC7 fatos batem com a tabela da fonte; as demos atribuídas à narração do vídeo
- [ ] AC8 links externos 200; link de inscrição oficial da Adobe
- [ ] AC9 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC10 `SalesCta` com `utmContent="mcp"` e assinatura `@rafa.grandi`
- [ ] AC11 sem travessão

## Escopo
IN: `src/app/mcp/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas (inclui `/mcpmeta`).

## Riscos
Adobe pode mudar prazo e escopo; demos vêm de narração de terceiro; conectores existentes não conferidos.

## DoD
AC1 a AC11, QA PASS, OK de publicação do Alfa/Rafa.

## File List
- `src/app/mcp/page.tsx`
- `docs/stories/091-mcp-page.md`

## Change Log
- 2026-11-12: story criada e página implementada (Diego). Não publicada.
