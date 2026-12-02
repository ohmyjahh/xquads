# Story 126: Página /linkedin-codex, o ChatGPT (Codex/Work) como assistente de LinkedIn: pesquisa, artigos e vagas

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-02

---

## Descrição

Vídeo de roteiro próprio do Rafa, CTA "LinkedIn": "comenta LinkedIn que eu te mando o passo a passo com todos os prompts que eu
citei". Tema: o ChatGPT no modo Codex/agente, com o navegador aberto e logado no LinkedIn, para (1) pesquisar todo dia às 9h e
escrever 3 artigos, (2) achar vagas 2x por dia e trazer relatórios, (3) 1x por dia entrar em perfis do tema e engajar.
Transcrição: `Shared/Transfers/drive-2026-12-02/linkedin-codex-transcricao.txt`. Pedido do dono (Rafa), via Iron, 02/12/2026.
Rota `/linkedin-codex`. Já existe `/linkedinauto` (publicar no LinkedIn com prompts); esta página é outra isca (Codex/Work,
navegador, tarefas agendadas, vagas e engajamento) e não altera aquela. Molde: `src/app/apps/page.tsx`.

### O que foi apurado nas fontes oficiais (02/12/2026)

- **Nomes de hoje (OpenAI):** o "ChatGPT agent" (modo agente, `/agent`) **não está mais disponível**; o Help Center manda usar o
  **ChatGPT Work**. O **Codex** existe no app desktop do ChatGPT. O **ChatGPT Atlas foi aposentado**.
- **Navegador:** (a) **navegador integrado** do app desktop (`@Browser`), perfil separado do seu navegador, permite entrar na
  conta direto; (b) **extensão do navegador** (Chrome, Edge, Brave, Opera, Vivaldi, `@Chrome` etc.), usa o seu perfil já logado
  (a documentação cita o LinkedIn como exemplo); (c) **navegador na nuvem do ChatGPT Work** (web e celular), pede o login
  e mantém a sessão; login em sites disponível nos planos Plus e Pro, navegador na nuvem em planos pagos (não Free e Go);
  login em sites não disponível para Enterprise e Edu.
- **Tarefas agendadas:** menu **Scheduled** na barra lateral (New task) ou pedindo no chat. Limites de tarefas ativas: 3 (Free e
  Go), 5 (Plus), 10 (Business e Edu), 15 (Pro e Enterprise). Horário exato e frequência por hora só em plano pago; Free só 1x
  por dia em janelas amplas. No app desktop, tarefas que usam arquivos locais exigem o computador ligado e o app aberto. Cada
  execução gasta o uso do plano.
- **LinkedIn (Central de Ajuda, "Software e extensões proibidos" e "Atividade automatizada"):** não permite software de
  terceiros, incluindo bots, plug-ins e extensões, que "automatizem atividade" no site; a seção 8.2 do Contrato de Usuário
  proíbe usar bots para acessar o serviço, adicionar contatos, enviar mensagens ou "criar, comentar, curtir, compartilhar ou
  recompartilhar posts" e gerar engajamento inautêntico. Contas podem ser restritas.

### O que NÃO foi confirmado
- Se uma **tarefa agendada** consegue usar o navegador integrado ou a extensão (a documentação diz que no app desktop a
  máquina precisa estar ligada, mas não detalha o navegador). A página manda testar a execução manual primeiro.
- Que o plano do usuário tenha cada recurso (varia por plano, região e liberação gradual).
- Os prompts não foram executados por mim.

### Decisões automáticas
- [AUTO-DECISION] O roteiro propõe publicar e engajar **automaticamente**. A página entrega os 3 prompts no **modo assistente**:
  a IA pesquisa e escreve rascunhos e listas; **quem publica, comenta, curte e candidata é a pessoa** (reason: a Central de
  Ajuda do LinkedIn proíbe automação dessas ações, e o pedido do Iron é ser honesto e sugerir revisar antes de publicar e
  engajar com moderação).
- [AUTO-DECISION] Accent `#2DD4BF` com texto escuro no botão.

---

## Acceptance Criteria

**AC1:** Existe `/linkedin-codex` (`src/app/linkedin-codex/page.tsx`, `"use client"`), sem editar o `app-shell` nem `/linkedinauto`.
**AC2:** O topo livre explica o que a página entrega e traz **uma frase** dizendo que o LinkedIn não permite que a IA publique,
comente ou curta sozinha, e que por isso a IA só pesquisa e escreve e a pessoa publica, sem links.
**AC3:** Atrás do `LeadGate` (`source="linkedin-codex-page"`, 5 campos): tabela "o que o vídeo chama x como se chama hoje",
passo a passo (app desktop, navegador integrado ou extensão, login, agendar), limites por plano, os **3 prompts completos**
com botão Copiar (pesquisa diária + 3 artigos; vagas 2x por dia; engajamento 1x por dia em modo assistente), e os avisos.
**AC4:** Os 3 prompts mandam **não** publicar, comentar, curtir, compartilhar, conectar, enviar mensagem nem se candidatar;
exigem links e fontes verificadas; limitam o volume; e mandam parar diante de CAPTCHA ou verificação.
**AC5:** A página cita o que o LinkedIn diz e pede para revisar tudo antes de publicar e engajar com moderação; não promete
crescimento, conexões ou emprego.
**AC6:** Links oficiais (OpenAI e LinkedIn) com nova aba. Em localhost o conteúdo aparece aberto com a tarja "PRÉVIA LOCAL".
`SalesCta utmContent="linkedin-codex"` e assinatura `@rafa.grandi`. Português com acentos e zero travessão.
**AC7:** Só `src/app/linkedin-codex/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/linkedin-codex/page.tsx`
### OUT
- `/linkedinauto` e demais páginas, componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat, Vercel (config)

## Dependências
`LeadGate`, `SalesCta`, `hasCapturedLead`; `/api/leads` existente.

## Complexidade
**M (3 pontos).** Arquivo único, mas texto longo e fatos de várias fontes oficiais.

## Valor
Isca para quem quer usar IA no LinkedIn, com um conteúdo útil e honesto sobre limites e risco de conta.

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Incentivar automação que viola os termos do LinkedIn e arrisca a conta | **Alta** | AC2, AC4 e AC5: modo assistente, revisão humana |
| Nomes e planos dos recursos mudarem | Média | Data de conferência e links oficiais |
| Prometer crescimento ou emprego | Média | AC5 |
| Vazamento de dados pelo navegador logado (injeção de prompt) | Média | Aviso e dicas de permissão |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos
- [x] Publicado e 200 em produção (aprovado pelo usuário via Iron)

## Dev Agent Record
### File List
- `docs/stories/126-linkedin-codex-page.md` (novo)
- `src/app/linkedin-codex/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-02 | Isca (agente) | Story criada antes do código. Status Draft |
| 2026-12-02 | Isca (agente) | ACs 2, 4 e 5 substituídos pela Story 128 (ajuste pedido pelo dono: aviso único no rodapé, prompts fiéis ao vídeo) |
