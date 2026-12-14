# Story 132: Página /cavaleiros, os "4 cavaleiros do vibe coding" (4 repositórios do GitHub para o Claude Code)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do dono (Rafael), via Iron, 14/12/2026: criar e publicar a página do carrossel "4 repositórios do GitHub pro Claude Code".
Referência: https://www.instagram.com/p/Dgvvi5Txj8U/ (Jens Heitmann). CTA do carrossel: **CAVALEIROS**. Rota `/cavaleiros` (livre). Molde: `src/app/equipeclaude/page.tsx`.
Material: `/Users/estudiosow/OpenBot/Shared/Instagram/Carrosseis/2026-12-14-4-repositorios-github-claude-code-canva/referencia.txt`.

### Fontes lidas em 14/12/2026 (GitHub)
- **garrytan/gstack**: MIT, ~143,9 mil estrelas. Papéis em slash commands (/office-hours, /review, /qa, /gstack-ship). Instalação Claude Code:
  `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`, ou plugin
  (`/plugin marketplace add garrytan/gstack`, `/plugin install gstack@gstack`, `/gstack:gstack-setup`). Precisa de Git e Bun. O `./setup` linka skills em
  `~/.claude/skills/` e registra **2 hooks** em `~/.claude/settings.json` (guarda de comandos destrutivos e limpeza de sessão). Atualização e revisão com segundo
  modelo vêm ligadas por padrão (enviam código ao Codex/Claude sob o seu login); telemetria desligada.
- **cursor/plugins, pasta pstack** (autora: Lauren Tan, MIT): `/plugin marketplace add cursor/plugins` e `/plugin install pstack@cursor-plugins`; no Claude Code
  os comandos levam prefixo `/pstack:`; `/pstack:setup-pstack` grava as escolhas de modelo em `~/.claude/rules/pstack-models.md`; passos que exigem recursos só do Cursor são pulados.
- **mattpocock/skills**: MIT, ~346 mil estrelas. `claude plugin install mattpocock-skills@claude-plugins-official`, depois `/setup-matt-pocock-skills` uma vez por repositório.
- **Gist do Karpathy "LLM Wiki"**: é um **arquivo de ideia** (não um repositório de código) para colar no agente, que monta e mantém um wiki em markdown. Link do gist do material.
- Total de estrelas dos três repositórios: ~514 mil (mais o gist) => texto "mais de meio milhão". Nunca "1 milhão" (o vídeo diz "quase um milhão": exagero).

### Decisões automáticas
- [AUTO-DECISION] O vídeo nomeia "GStack, PStack, MStack, AStack": os nomes oficiais são gstack, pstack (dentro de cursor/plugins), mattpocock/skills e o gist; a página corrige isso.
- [AUTO-DECISION] Só comandos copiados dos READMEs oficiais; nada testado por mim (aviso no rodapé).
- [AUTO-DECISION] Cuidados: hooks e instalação em `~/.claude`, revisão por segundo modelo envia código, não empilhar tudo de uma vez, instalar só dos links oficiais (nunca por DM).

## Critérios de aceite
- [x] Rota `/cavaleiros` com LeadGate (5 campos) e conteúdo liberado após o envio
- [x] Links oficiais, o que cada um faz, comandos para copiar, cuidados; "mais de meio milhão"
- [x] `npm run lint` e `npm run build` sem erro; teste de formulário local; push e 200 em produção
