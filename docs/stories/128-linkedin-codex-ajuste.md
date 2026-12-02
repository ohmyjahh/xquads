# Story 128: Ajuste da /linkedin-codex: tom do Rafa, um aviso no rodapé e prompts fiéis ao vídeo

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-02

---

## Descrição

Pedido do dono (Rafa), 02/12/2026, via Iron, com aprovação para editar e republicar a página `/linkedin-codex` (Story 126):

1. **Nomes:** a página fala do "modo Codex no app do ChatGPT", como no vídeo. Sai a tabela "no vídeo x como se chama hoje" e o tom
   de correção; basta uma nota curta com o nome atual.
2. **Avisos:** saem o aviso grande de risco, a frase do topo e o "modo assistente" obrigatório. Fica **um aviso simples no
   rodapé**: "O LinkedIn não permite o uso de bots e automações na plataforma. Use com sabedoria: revise o que a IA escreve e
   não exagere no volume."
3. **Prompts:** os 3 prompts ficam fiéis ao que o vídeo promete (pesquisa às 9h e 3 artigos por dia em horários alternados; vagas
   2x por dia com relatório; engajamento diário com os principais perfis do tema), sem obrigar o modo assistente. Boas práticas
   curtas dentro do prompt (ex.: parar se aparecer CAPTCHA).

Esta story **substitui** os critérios AC2, AC4 e AC5 da Story 126 (aviso no topo, prompts obrigatoriamente em modo assistente e
aviso grande). Os demais (gate de 5 campos, botão Copiar, prévia local, SalesCta, assinatura) continuam.

### Fatos mantidos (conferidos em 02/12/2026 nas páginas oficiais da OpenAI)
- O Codex existe no app desktop do ChatGPT (macOS e Windows); o navegador integrado é citado com `@Browser`; o menu **Scheduled**
  cria as tarefas agendadas. O "modo agente" antigo (`/agent`) foi substituído pelo ChatGPT Work (vira só uma nota curta).
- Não foram usadas imagens do app (não há capturas disponíveis); o passo a passo descreve as telas em texto.

### Decisões automáticas
- [AUTO-DECISION] Cada artigo pode ser **publicado** pela IA ou salvo como rascunho, conforme um campo do prompt (reason: fiel ao
  vídeo, que fala em escrever os artigos dentro do LinkedIn, e dá a quem prefere revisar uma opção sem obrigar).
- [AUTO-DECISION] No prompt de vagas, a IA só traz o relatório (como no vídeo: "quem sabe, esse candidatar").
- [AUTO-DECISION] Boas práticas de moderação ficam dentro do prompt (volume por dia, intervalos, parar em CAPTCHA).

---

## Acceptance Criteria

**AC1:** A página não tem a tabela "no vídeo x hoje", o aviso grande de risco, a frase de aviso no topo nem o "modo assistente"
obrigatório. Tem uma nota curta de uma linha com o nome atual.
**AC2:** O texto fala do "modo Codex no app do ChatGPT" e do navegador interno, em tom direto, sem tom de correção.
**AC3:** Existe **um único aviso**, no rodapé, com o texto combinado.
**AC4:** Os 3 prompts cumprem o que o vídeo promete e trazem boas práticas curtas (parar em CAPTCHA, moderação).
**AC5:** Continua valendo: gate de 5 campos, botão Copiar, prévia local, `SalesCta utmContent="linkedin-codex"`, assinatura
`@rafa.grandi`, português com acentos e zero travessão.
**AC6:** Só `src/app/linkedin-codex/page.tsx` e as stories são alterados; `npm run build` passa.

---

## Escopo
### IN
- `src/app/linkedin-codex/page.tsx`
### OUT
- Outras páginas, componentes compartilhados, `/api/leads`, layout, ManyChat, Vercel (config)

## Complexidade
**S (2 pontos).**

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Leitores usarem automação e terem a conta restringida pelo LinkedIn | Média | Aviso de rodapé (decisão do dono) e moderação dentro dos prompts |
| Nome ou plano dos recursos mudar | Baixa | Nota com o nome atual e link da documentação |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos  - [x] Republicado e 200 em produção

## Dev Agent Record
### File List
- `docs/stories/128-linkedin-codex-ajuste.md` (novo)
- `docs/stories/126-linkedin-codex-page.md` (Change Log)
- `src/app/linkedin-codex/page.tsx` (alterado)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-02 | Isca (agente) | Story criada antes do código. Status Draft |
