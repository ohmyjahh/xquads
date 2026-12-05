# Story 130: Página /muse-openbot, por que não usar o Muse na empresa e como montar um time de agentes com o OpenBot

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-05

---

## Descrição

Pedido do dono (Rafa), via Iron, 05/12/2026: página isca do Reel "Por que não usar o Muse na tua empresa, e a alternativa OpenBot"
(roteiro próprio 8, contraintuitivo). CTA: **"Comenta OPENBOT que eu te mando o link e como montar o teu time"**. Rota sugerida
`/openbot`, **que já existe** (Story 079, página do passo a passo do OpenBot, no ar), então a nova usa **`/muse-openbot`** e a
`/openbot` não é alterada. Molde: `src/app/apps/page.tsx`.

**Fontes:** (a) site oficial do OpenBot (`openbot.run`: home, download, preços e o guia de licença), lido em 05/12/2026; (b) o arquivo de fatos
do Muse (marcados [Oficial], Meta). Nada de dado privado do Rafa nem caminho do computador; preço do OpenBot não é afirmado.

### Fatos do OpenBot confirmados no site oficial (05/12/2026)
- App para **macOS 13+ (Apple silicon ou Intel)**, **Windows 10/11 x64**, **Linux (AppImage x64 e arm64)**; iPhone (iOS 16.4+) e Android
  (7+) **conectam ao computador**, não rodam sozinhos.
- "Rode Codex, Claude, Gemini, Grok e seus próprios modelos num espaço de trabalho persistente"; "usa a assinatura de IA que você já tem"
  (opções: Codex, Claude Code, Gemini, Grok, OpenCode, Cursor, Cline, Muse Code, Pi, Mercury, agente ACP, endpoint compatível com OpenAI,
  Ollama, LM Studio).
- Cada agente tem **nome, instruções e espaço de trabalho próprios**; eles se mandam mensagens, passam tarefas, compartilham arquivos e
  revisam resultados; há fluxos com gatilho (ex.: "toda segunda às 9h") e etapas de **aprovação**, e modo multiusuário.
- **Dados:** espaços de trabalho, conversas, arquivos e dados do navegador ficam **no computador que roda o OpenBot, não nos servidores do
  OpenBot**; o provedor de IA conectado recebe os pedidos de que precisa.
- **Licença e preço (ponto crítico):** "Uso pessoal é grátis, todos os recursos, no seu computador, com os planos de IA que você já
  paga". O código é público sob **PolyForm Noncommercial 1.0.0** (grátis para uso **não comercial**). **Uso comercial (empresa, funcionários
  trabalhando, trabalho para clientes) exige licença comercial por pessoa; agentes de IA não contam como licença; os valores estão em
  `openbot.run/pricing`.** O roteiro diz "É gratuito": isso vale para uso pessoal, e a página diz que **empresa precisa de licença**.
- Repositório: `github.com/nightly-labs/openbot` (código público; licença não OSI).

### Fatos do Muse usados (todos [Oficial], política do Muse e comunicados da Meta)
Agente **pessoal**; treino de IA **ligado por padrão** no primeiro uso (dá para desligar em Configurações > Controles de dados);
roda numa máquina virtual na **nuvem da Meta**, com **conta Meta** obrigatória e maiores de 18; depois de apagar, o Muse "ainda poderá
lembrar" do que aprendeu; grátis com **limite de uso não publicado** e planos em dólar em testes limitados; versão para pequenas empresas
(Muse for Small Business) lançada nos EUA, **não confirmada no Brasil**. A página também traz o que a Meta diz a favor (não compartilha
conversas com os anúncios da Meta; pede aprovação antes de ações importantes; permite desligar o treino).

### Decisões automáticas
- [AUTO-DECISION] Slug `/muse-openbot` (o `/openbot` está ocupado) e nenhuma alteração na `/openbot`.
- [AUTO-DECISION] O bloco "Muse x OpenBot" é uma tabela só de fatos oficiais, com uma linha do que a Meta diz a favor (honestidade).
- [AUTO-DECISION] Exemplo de time só com **papéis** (garimpar conteúdo, editar vídeo, criar página, cuidar do funil) e instruções-modelo
  escritas para a página (reason: o pedido manda mostrar papéis, sem nomes ou dados privados).
- [AUTO-DECISION] Accent `#22D3EE` com texto escuro no botão.

---

## Acceptance Criteria

**AC1:** Existe `/muse-openbot` (`src/app/muse-openbot/page.tsx`, `"use client"`), sem editar o `app-shell` nem a `/openbot`.
**AC2:** O topo livre traz badge, o gancho (Muse é pessoal, empresa precisa de outra coisa) e o que você leva, sem links de download.
**AC3:** Atrás do `LeadGate` (`source="muse-openbot-page"`, 5 campos): o link oficial do OpenBot (site, download, preços, licença), o passo a
passo (baixar, conectar a assinatura de IA que você já paga, criar os agentes com funções, deixar trabalharem juntos, automatizar com
aprovação), o time de exemplo com 4 papéis e instruções-modelo com botão Copiar, e o bloco "Muse x OpenBot".
**AC4:** A página diz que o OpenBot é grátis para **uso pessoal** e que **uso em empresa exige licença comercial** (sem citar valores).
**AC5:** O bloco Muse usa só fatos oficiais da checagem e inclui o que a Meta afirma a favor; nada sobre preço em reais do Muse.
**AC6:** Sem dado privado do Rafa e sem caminho do computador. Em localhost o conteúdo aparece aberto com "PRÉVIA LOCAL".
`SalesCta utmContent="muse-openbot"`, assinatura `@rafa.grandi`, português com acentos, zero travessão.
**AC7:** Só `src/app/muse-openbot/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/muse-openbot/page.tsx`
### OUT
- `/openbot`, `/muse` e demais páginas, componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat, Vercel (config)

## Complexidade
**S (2 pontos).**

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Dizer "grátis" para empresa e contrariar a licença | **Alta** | AC4: grátis só para uso pessoal; empresa precisa de licença |
| Afirmar preço ou recurso não confirmado | Média | Só fatos do site oficial; sem valores |
| Tom injusto com o Muse | Média | Fatos oficiais e a linha "o que a Meta diz a favor" |
| Slug colidir com a `/openbot` | Média | Slug `/muse-openbot` |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos  - [x] Publicado e 200 em produção

## Dev Agent Record
### File List
- `docs/stories/130-muse-openbot-page.md` (novo)
- `src/app/muse-openbot/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-05 | Isca (agente) | Story criada antes do código. Status Draft |
