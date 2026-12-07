# Story 131: Página /claude-instagram, Claude como estrategista de conteúdo do Instagram pelo navegador

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-07

---

## Descrição

Pedido do dono (Rafa), via Iron, 07/12/2026, para postar o Reel hoje. Reel "Conecta o Claude no teu Instagram" (versão própria, roteiro 1 de
05/12; referência original usa o conector Otto). CTA: **"comenta INSTAGRAM que eu te mando o passo a passo completo e gratuito"**. Fluxo do vídeo:
(1) pede ao Claude para abrir o navegador; (2) faz login no Instagram; (3) o Claude vê curtidas, comentários, insights e métricas; (4) age como
estrategista (métricas, ideias, roteiros, concorrentes); (5) melhores práticas. Rota `/claude-instagram` (livre; a `/claudeinstagram` do briefing
de 05/12 era para o conector Otto e não foi criada). Molde: `src/app/apps/page.tsx`.

### Fontes oficiais lidas em 07/12/2026
- **Claude in Chrome** (Central de Ajuda da Anthropic, "Get started with Claude in Chrome", e documentação do Claude Code): extensão do **Google Chrome**
  (desktop; **não** em outros navegadores baseados em Chromium nem no celular), instalada pela Chrome Web Store ("Add to Chrome"), entrar com a conta
  Claude e fixar a extensão; painel lateral. Disponível nos **planos pagos: Pro, Max, Ultra, Team e Enterprise** (no Enterprise o dono precisa liberar).
  **Não** está no plano gratuito.
- No app **Claude (desktop)**: Configurações > Customizar (Customize) > Conectores > Claude in Chrome > Configurar, ligar e instalar a extensão; o
  conector vem **desativado por padrão** em cada conversa e é preciso ativá-lo. O Claude Cowork também tem um **navegador embutido** no app desktop
  (sem instalar nada, liberado aos poucos); se você já usa o Claude in Chrome, ele continua o preferido (Configurações > Cowork > Navegador preferido).
- O Claude usa o **estado de login do seu navegador** (acessa sites em que você já está logado); ao encontrar página de login ou CAPTCHA, **pausa e pede que
  você resolva**. O Claude "não vê" senhas em campos de senha, cartão e códigos de uso único (a detecção "não pega tudo").
- **Modos de permissão:** Manually approve (pede antes de cada ação), Automatically approve (revisa e bloqueia o que julgar inseguro) e Skip all approvals.
  Ações que o Claude não faz por segurança: compras, criar contas, burlar autorização de bot etc.
- **Riscos (página "Use Claude in Chrome safely"):** injeção de prompt; capturas de tela do que estiver na aba; recomendação de **não usar em sites sensíveis e,
  se possível, usar um perfil de navegador separado**. "O risco não é zero."
- **Instagram (Termos de Uso, em português, seção 4.2, lida em help.instagram.com):** é proibido "acessar ou coletar informações de forma automatizada sem
  nossa permissão expressa, independentemente de ser realizada enquanto estiver conectado a uma conta" e "solicitar, coletar ou usar credenciais de login".
  A conta pode ser restringida ou encerrada (seção 6).

### Decisões automáticas
- [AUTO-DECISION] O recurso é **Claude in Chrome** (plano pago), com o navegador embutido do Cowork como alternativa liberada aos poucos; os passos não citam
  botão que não esteja nas fontes.
- [AUTO-DECISION] Avisos obrigatórios pedidos pelo dono: plano pago e risco com os termos do Instagram; ficam **antes do formulário**, em caixa curta, e repetidos
  no passo a passo. Recomendação: modo manual, só leitura, verificação em duas etapas, nunca senha em prompt, perfil de navegador separado.
- [AUTO-DECISION] Os prompts pedem **análise e sugestão**, sem publicar, curtir, comentar nem seguir (reason: pedido do dono "prefira só leitura").
- [AUTO-DECISION] Melhores práticas de crescimento sem promessa de resultado, sem números inventados.
- [AUTO-DECISION] Accent `#E1306C` com texto branco no botão.

---

## Acceptance Criteria

**AC1:** Existe `/claude-instagram` (`src/app/claude-instagram/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** O topo livre traz gancho, o que você leva e **os dois avisos** (plano pago; risco com os termos do Instagram), sem o passo a passo.
**AC3:** Atrás do `LeadGate` (`source="claude-instagram-page"`, 5 campos): como dar ao Claude acesso a um navegador (Claude in Chrome: planos, instalação,
conector no app desktop, modos de permissão; alternativa do navegador embutido do Cowork), a conta e o login feitos por você, 5 prompts copiáveis (análise do
perfil, análise de concorrente, análise de métricas, modelagem de conteúdo viral e plano da semana com roteiro de Reel), melhores práticas e checklist de segurança.
**AC4:** Os prompts mandam só ler e sugerir, e parar em login, CAPTCHA ou verificação; nenhum manda publicar, curtir, comentar, seguir ou mandar mensagem.
**AC5:** Sem dado privado nem caminho do computador; links oficiais com `noopener`. Em localhost o conteúdo aparece aberto. `SalesCta utmContent="claude-instagram"`,
assinatura `@rafa.grandi`, português com acentos, zero travessão.
**AC6:** Só `src/app/claude-instagram/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

## Escopo
### IN
- `src/app/claude-instagram/page.tsx`
### OUT
- Outras páginas, componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat, Vercel (config)

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Leitor ter a conta do Instagram restringida por acesso automatizado | **Alta** | Aviso no topo, modo manual, só leitura, perfil separado |
| Vazar senha ou dado sensível | Alta | Nunca senha em prompt; login feito pela pessoa; 2 etapas |
| Recurso mudar de nome ou plano | Média | Fontes oficiais linkadas e data de conferência |
| Prometer crescimento | Média | Sem números; boas práticas como orientação |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos  - [x] Publicado e 200 em produção

## Dev Agent Record
### File List
- `docs/stories/131-claude-instagram-page.md` (novo)
- `src/app/claude-instagram/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-07 | Isca (agente) | Story criada antes do código. Status Draft |
| 2026-12-07 | Isca (agente) | Complemento do dono (via Iron): 5 prompts detalhados, passo a passo curto, avisos mantidos |
