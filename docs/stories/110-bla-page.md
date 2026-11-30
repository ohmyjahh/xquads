# Story 110: Página /bla, link magnet para o BLA (Blind LLM Agents), defesa contra engenharia reversa por IA

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-30

---

## Descrição

Pedido do dono (Rafa), 30/11/2026: "Na sequência precisamos fazer uma outra página mandando para esse repo
https://github.com/qybaihe/bla". Sem reel de origem. A rota definida por ele é `/bla`.

O formato é o de link magnet, o mesmo da Story 023 (`/omniroute`, molde em `src/app/omniroute/page.tsx`): conteúdo
educativo livre no topo, `LeadGate` e, depois do lead, o botão para o repositório mais um "Como usar" curto e copiável.
Os blocos de gate, prévia local e cópia seguem o padrão atual das Stories 106 e 107.

### O que é o BLA (fatos conferidos no repositório em 30/11/2026)

- BLA significa "Blind LLM Agents", de **qybaihe**, licença **MIT**, cerca de 7,3 mil estrelas, criado em 25/10/2026,
  pacote npm `bla-agents` (v3.7).
- É um servidor MCP e CLI open source de **defesa**: protege o build do próprio app contra agentes de IA que fazem
  engenharia reversa (o REA, `morluto/rea`, e afins), para não clonarem a lógica do produto.
- Método "Poison, Exhaust, Hallucinate": insere iscas (source maps e dados falsos), estoura os limites de análise do
  agente e engana ferramentas de inspeção em tempo de execução, mantendo o comportamento do app. O projeto afirma
  equivalência de entrada e saída nos 16 alvos de teste dele.
- Protege 26 formatos: JS/TS, Electron (.asar), WebAssembly, Python, binários nativos, SQLite, modelos (GGUF e
  Safetensors), Android DEX.
- Uso: `npx bla-agents setup` registra no agente (Claude Code, Cursor, Codex, Windsurf, Gemini CLI, Copilot CLI, VS Code,
  OpenCode, Antigravity), e depois se pede ao agente "Harden my software against REA". Pela CLI: `npx bla-agents harden .`
  gera uma cópia em `.bla-hardened/` sem substituir nada, `--apply` troca o build e `--restore` desfaz. Há também plugin
  de bundler (Vite, Rollup, Webpack, esbuild). Roda 100% local.
- Aviso do próprio projeto: uso só defensivo, no próprio software; instalar apenas de fontes oficiais (repo
  `qybaihe/bla` ou npm `bla-agents`).

### Gancho interno

O projeto já tem `/engenhariareversa` (`src/app/engenhariareversa/page.tsx`), que ensina a usar o REA para estudar
recursos de outros apps. O `/bla` é o outro lado: como se defender disso. A página pode citar esse gancho em uma frase,
sem link obrigatório e sem alterar a página existente.

### O que a página entrega

- **Topo livre e educativo:** badge, título com o gancho "a IA consegue clonar o seu app; o BLA cega esses agentes", o
  que é o BLA, como funciona em 3 passos em linguagem simples (Poison, Exhaust, Hallucinate) e o que ele protege.
- **`LeadGate`** com `source="bla-page"`.
- **Depois do lead:** botão para `https://github.com/qybaihe/bla` (nova aba) e um "Como usar" curto com blocos copiáveis:
  o `npx bla-agents setup`, o pedido ao agente, e o fluxo harden, testar, `--apply`, com `--restore` para desfazer.
- **Honestidade:** não promete proteção total. Deixa claro que ofusca e encarece a engenharia reversa do que vai no
  build, que segredo e regra de negócio sensível devem ficar no servidor, e que é preciso rodar os testes do app antes de
  publicar a versão protegida.
- **Créditos** ao autor qybaihe e à licença MIT.
- **`SalesCta`** com `utmContent="bla"` e rodapé `@rafa.grandi`.

### Decisões automáticas

- [AUTO-DECISION] Accent próprio → `#E11D48` (reason: diferente do `#6366F1` da `/omniroute` e do `#F97316` da
  `/seguranca`; vermelho rosado combina com tema de defesa e evita repetir cores já usadas nas outras iscas). O dev pode
  trocar por outro tom livre se o contraste do texto no botão ficar fraco.
- [AUTO-DECISION] Aviso antes do gate → uma linha curta: usar só no próprio software (reason: padrão das Stories 104,
  106 e 107 e aviso do próprio projeto).
- [AUTO-DECISION] Sem download (reason: pedido do dono; o conteúdo é o link e os comandos copiáveis).
- [AUTO-DECISION] Citação da `/engenhariareversa` → só em texto, sem link e sem edição da página (reason: o pedido não
  exige link e a regra é não mexer em outras páginas).

---

## Acceptance Criteria

**AC1:** Existe a rota `/bla` (`src/app/bla/page.tsx`, `"use client"`), renderizando sem erro próprio no console, em modo
standalone automático (a rota não está em `isDashboardRoute` do `app-shell.tsx`), sem editar o `app-shell`.

**AC2:** O topo livre traz badge, título com o gancho "a IA consegue clonar o seu app; o BLA cega esses agentes", o que é
o BLA e o que ele protege (os formatos principais), sem revelar o botão do repositório nem os comandos.

**AC3:** O topo explica o método em 3 passos em linguagem simples, nesta ordem: Poison, Exhaust, Hallucinate.

**AC4:** O botão do repositório e o "Como usar" ficam atrás do `LeadGate`, com `source="bla-page"`, e só aparecem após o
cadastro. O formulário traz os cinco campos do padrão atual do `LeadGate`.

**AC5:** Em `localhost` o conteúdo aparece destravado, com a tarja "PRÉVIA LOCAL".

**AC6:** Após o lead, há botão grande para `https://github.com/qybaihe/bla`, com `target="_blank"` e
`rel="noopener noreferrer"`.

**AC7:** O "Como usar" traz blocos copiáveis (`CopyButton` com `try/catch` e aviso visível em caso de falha, como em
`/social`) para: `npx bla-agents setup`, o pedido ao agente ("Harden my software against REA") e o fluxo `npx bla-agents
harden .`, testar o app, `--apply`, com `--restore` para desfazer. A explicação diz que o `harden` gera uma cópia em
`.bla-hardened/` e nada é substituído até o `--apply`.

**AC8:** O texto lista os agentes compatíveis e cita o plugin de bundler (Vite, Rollup, Webpack, esbuild) e que roda 100%
local.

**AC9:** A página define `const ACCENT` próprio, diferente de `#6366F1` e `#F97316`, com texto legível sobre ele nos
botões.

**AC10:** Honestidade: a página não promete proteção total nem imunidade. Afirma que o BLA ofusca e encarece a
engenharia reversa do que vai no build, que segredo e regra de negócio sensível devem ficar no servidor, e que é preciso
rodar os testes do app antes de publicar a versão protegida. Pode citar que o próprio projeto admite que vários
limites do passo Exhaust podem ser elevados por quem ataca (custa uma nova tentativa, não bloqueia de vez).

**AC11:** Um aviso curto, de uma linha, antes do gate: uso só defensivo, no próprio software, instalando apenas de fontes
oficiais (repo `qybaihe/bla` ou npm `bla-agents`).

**AC12:** Créditos visíveis ao autor qybaihe e à licença MIT, com a ressalva de que o projeto é de terceiros e open
source.

**AC13:** Pode haver uma frase ligando ao `/engenhariareversa` (aquele ensina a estudar apps, este ensina a se defender),
sem exigir link e sem alterar a página existente.

**AC14:** Conteúdo só de defesa: sem instrução para quebrar a proteção ou atacar app de terceiros.

**AC15:** `SalesCta` com `utmContent="bla"` e assinatura `@rafa.grandi`.

**AC16:** Layout sem rolagem lateral e legível em 375 px de largura.

**AC17:** Português com acentos e zero travessão (—) no texto. Verificável por `grep -n "—" src/app/bla/page.tsx` sem
resultado.

**AC18:** `/engenhariareversa`, `/omniroute` e as demais páginas ficam intactas (nenhum outro arquivo alterado).

---

## Escopo

### IN
- `src/app/bla/page.tsx`

### OUT
- Alterar `/engenhariareversa`, `/omniroute` ou qualquer outra página
- Alterar componentes compartilhados (`LeadGate`, `SalesCta`, hooks), `/api/leads`, layout ou `app-shell.tsx`
- Download de arquivo ou cópia do código do BLA
- Passo a passo para burlar a proteção ou atacar app de terceiros
- Prometer proteção total ou resultado garantido
- Push e deploy (só commit local; push somente com o OK explícito do Rafa)

---

## Dependências

- Padrões existentes: `src/app/omniroute/page.tsx` (link magnet), `src/app/social/page.tsx` (CopyButton, gate, prévia
  local), `src/app/seguranca/page.tsx` (padrão atual de aviso único)
- Componentes compartilhados já existentes: `LeadGate`, `SalesCta`, `hasCapturedLead`
- Endpoint de leads existente (`/api/leads`), sem alteração
- Repositório `https://github.com/qybaihe/bla` no ar (conferido em 30/11/2026)

---

## Complexidade

**S (2 pontos).** Arquivo único novo, molde conhecido (`/omniroute` com blocos copiáveis do `/social`). O esforço está em
explicar o método em linguagem simples e em manter o tom honesto sobre os limites.

---

## Valor

Captura leads de quem constrói apps e produtos digitais, público central do Rafa, com um tema novo e atual: a IA já
consegue clonar a lógica de um app, e existe uma ferramenta open source para dificultar isso. Complementa a
`/engenhariareversa` (ataque e estudo) com o lado da defesa, e o link magnet é leve de manter.

---

## Riscos

| Risco | Severidade | Mitigação |
|---|---|---|
| Promessa de proteção total gerar falsa segurança | **Alta** | AC10: página afirma os limites e manda segredo e regra sensível para o servidor |
| Versão protegida quebrar o app publicado | **Alta** | AC7 e AC10: `harden` gera cópia, testar antes do `--apply`, `--restore` para desfazer |
| Instalação de pacote falso (typosquatting) | Média | AC11: instalar só do repo `qybaihe/bla` ou do npm `bla-agents` |
| Projeto de terceiros mudar ou sair do ar | Média | AC12 e dependência: créditos, e conferir o repo antes de publicar |
| Página ser lida como guia de ataque por causa do tema | Média | AC14: conteúdo só defensivo |
| Accent parecido com outra isca | Baixa | AC9: tom próprio, conferir contraste |
| Travessão no texto | Baixa | AC17: grep obrigatório na DoD |
| Texto estourar em tela pequena | Baixa | AC16: conferência em 375 px |

---

## Definition of Done

- [x] Os 18 ACs conferidos
- [x] `npx tsc --noEmit` passa
- [x] `npx eslint src/app/bla/page.tsx` sem erro
- [x] `npm run build` passa e `/bla` aparece na lista de rotas
- [x] `grep -n "—" src/app/bla/page.tsx` sem resultado
- [x] Página abre em `localhost:3001/xquads/bla` sem erro de console
- [x] `LeadGate` bloqueia fora do localhost
- [x] Link do repositório abre em nova aba e os blocos copiáveis copiam o texto certo
- [x] Layout conferido em 375 px, sem rolagem lateral
- [x] Nenhum arquivo fora de `src/app/bla/page.tsx` alterado
- [x] Commit local feito; push e deploy só com o OK do Rafa

---

## Dev Agent Record

**Agente:** @desenvolvedor (Dex), modo YOLO, 2026-11-30

### File List
- `src/app/bla/page.tsx` (novo)

### IDS
- REUSE: `LeadGate`, `hasCapturedLead`, `SalesCta`.
- ADAPT (local, sem componente compartilhado): `CopyButton` com `try/catch` e aviso de falha e o padrão de prévia local (`useSyncExternalStore`) vindos de `src/app/seguranca/page.tsx`; botão do repositório vindo de `src/app/omniroute/page.tsx`.

### Decisões
- [AUTO-DECISION] Accent → `#E11D48` com texto branco `#ffffff` nos botões (contraste ~4,7:1, passa AA).
- [AUTO-DECISION] Citação da `/engenhariareversa` → só em texto ("página de engenharia reversa aqui do Xquads"), sem link (AC13).
- [AUTO-DECISION] Fluxo da CLI em um único bloco copiável com comentários (`harden .`, testar, `--apply`, `--restore`), mais blocos separados para o `setup` e o pedido ao agente.

### Verificações
- `npx tsc --noEmit`: OK
- `npx eslint src/app/bla/page.tsx`: OK
- `npm run build`: OK, `/bla` listada como estática (o aviso "Failed to parse agents" é preexistente e não vem desta página)
- `grep -n "—" src/app/bla/page.tsx`: sem resultado
- `/bla` não aparece em `isDashboardRoute` (`src/components/layout/app-shell.tsx`), então fica standalone
- Pendentes para QA (sem servidor nesta sessão, por instrução): console em `localhost:3001/xquads/bla`, gate fora do localhost, cópia real no navegador e conferência visual em 375 px. Commit local fica com o lead.

## QA Results

**Revisor:** @qualidade (Quinn) · **Data:** 2026-11-30 · **Gate:** PASS (com 1 observação LOW)

| # | Check | Resultado |
|---|---|---|
| 1 | Code review | OK. Segue o molde `/omniroute` + `/seguranca` (CopyButton com try/catch e aviso, prévia local via `useSyncExternalStore`) |
| 2 | Testes/estática | `npx tsc --noEmit` OK · `npx eslint src/app/bla/page.tsx` OK (build e servidor não rodados, por instrução) |
| 3 | ACs | AC1 a AC18 atendidos no código. Fatos conferidos com `gh repo view qybaihe/bla` e README: MIT, 7.312 estrelas, criado 25/10/2026, 26 formatos, 16 alvos, 9 agentes, plugin de bundler, comandos `setup`, `harden .`, `--apply`, `--restore` e `.bla-hardened/` idênticos ao README |
| 4 | Regressões | Nenhum outro arquivo rastreado alterado (`git status` só mostra não rastreados) |
| 5 | Performance | Página estática client, sem fetch próprio |
| 6 | Segurança | Link com `target="_blank"` e `rel="noopener noreferrer"` (l.327-330); só defesa; aviso de fonte oficial (l.83-84) |
| 7 | Docs/texto | Português com acentos; zero travessão (grep vazio); honestidade OK (l.286-298: não imune, segredo no servidor, testar antes) |

Conferências: `LeadGate source="bla-page"` (l.311), `SalesCta utmContent="bla"` (l.412), créditos qybaihe/MIT (l.407-409), `/engenhariareversa` só em texto (l.217-219).

**Observação LOW (não bloqueia):** l.72-81, o `FLUXO` não diz que é preciso gerar o build antes do `harden .` (o README diz "Build first", o `harden` atua sobre a saída do build). Sugestão opcional: um comentário `# 0. Gere o build do app primeiro`.

**Pendentes de verificação manual (não executados nesta revisão):** console em localhost, gate fora do localhost, cópia real no navegador e visual em 375 px. Pelo código não há risco de rolagem lateral (`pre` com `whitespace-pre-wrap break-words`, `min-w-0`, `flex-wrap`).

Status mantido em InReview.

## Change Log

| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | @mestre | Story criada a partir do pedido do dono e dos fatos conferidos no repositório e no README. Status Draft |
| 2026-11-30 | @produto | Validação 10 pontos: 10/10, GO. Fatos conferidos no repo (MIT, 7,3 mil estrelas, npm `bla-agents` 3.7.0, comandos setup/harden/--apply/--restore, 9 agentes, plugin de bundler, 16 alvos, 26 formatos) e molde `/omniroute`. AC10 ganhou ressalva opcional do README sobre limites elevados. Status Draft → Ready |
| 2026-11-30 | @desenvolvedor | Página `src/app/bla/page.tsx` implementada; tsc, eslint, build e grep de travessão OK. Status Ready → InReview |
| 2026-11-30 | @qualidade | QA gate: PASS com 1 observação LOW (FLUXO sem lembrete de gerar o build antes do harden). Status mantido InReview |
| 2026-11-30 | @desenvolvedor | Ajuste LOW da QA: passo de gerar o build no início do `FLUXO` (numeração 1 a 4) e frase "o BLA protege o que o build gerou" na explicação do bloco 3 |
| 2026-11-30 | @raxos | Teste no navegador: console limpo em aba nova (erros só do HMR de aba antiga), 3 botões de copiar com o texto certo, link do repo em nova aba com noopener, 375 px sem rolagem lateral, gate bloqueando pelo IP da rede. Ajuste LOW da QA (gerar o build antes) aplicado. Status InReview → Done. Commit local, sem push |
