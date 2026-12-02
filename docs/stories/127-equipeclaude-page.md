# Story 127: Página /equipeclaude, o ECC: 72 agentes e 328 skills para o Claude Code

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-02

---

## Descrição

Reel de referência (João Pedro): `https://www.instagram.com/reel/DgXwQ-XoUPS/` (6,7 mil comentários), "uma configuração com 72
agentes e 328 skills que passou o próprio Claude Code no GitHub". CTA falado no vídeo: **"equipe"** (e "vídeo" para outro
conteúdo). Pedido do dono (Rafa), via Iron, 02/12/2026. Rota `/equipeclaude`. Molde: `src/app/apps/page.tsx`.

### O que foi apurado (02/12/2026, no repositório oficial)

- **Repositório oficial:** https://github.com/affaan-m/ECC (antes `everything-claude-code`; há muitos forks homônimos), licença MIT,
  **314.970 estrelas**, 46 mil forks, última atualização 01/12/2026. Pacote npm **`ecc-universal`**, versão 2.2.3 (latest).
- **Números do vídeo:** 72 agentes (`agents/*.md`), 328 skills (diretórios em `skills/`) e 99 comandos (`commands/*.md`, que o
  README chama de atalhos de compatibilidade; as skills são a superfície principal). Confere.
- **"Passou o Claude Code oficial, que tem a metade":** `anthropics/claude-code` tem 157.864 estrelas, cerca de metade do ECC. Confere
  (estrelas medem popularidade, não qualidade).
- **Hackathon:** o README, em primeira pessoa, diz que o autor ganhou o hackathon **Anthropic x Forum Ventures (set/2025)**, em
  dupla com @DRodriguezFX, com o zenith.chat. O ECC não é o projeto premiado. Não foi verificado com a Anthropic. Um módulo do
  ECC (AgentShield) foi feito num hackathon Cerebral Valley x Anthropic (fev/2026), sem dizer que ganhou.
- **"Um único comando":** `npx ecc-universal@2.2.3 setup` é um assistente guiado que faz perguntas (escopo e perfil de hooks); a
  alternativa nativa são dois comandos do Claude Code (`/plugin marketplace add` e `/plugin install ecc@ecc`).
- **SEO, marketing e edição de vídeo:** existem (skills `seo`, `marketing-campaign`, `video-editing`, `remotion-video-creation`;
  agentes `seo-specialist` e `marketing-agent`). Confere.
- **Grátis:** MIT. Existe o "ECC Pro" pago, só para repositórios privados no app do GitHub; não é necessário.
- **Divergência de CTA:** o Iron citou a palavra "time"; no áudio do vídeo a palavra falada é **"equipe"**.

### Decisões automáticas
- [AUTO-DECISION] A página trata como "confere" o que confere e corrige o que não: o hackathon (em dupla, outro projeto) e o
  "um único comando" (é um assistente com escolhas). Accent `#A78BFA` com texto escuro no botão.
- [AUTO-DECISION] Recomenda começar pelo perfil mínimo (sem hooks) e instalar de um caminho só (reason: o README avisa para não
  empilhar métodos, e hooks rodam comandos no computador do usuário).

---

## Acceptance Criteria

**AC1:** Existe `/equipeclaude` (`src/app/equipeclaude/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** O topo livre traz o gancho, o que a página entrega e uma frase de que se deve instalar só do repositório oficial e que o ECC
é um conjunto de configurações (agentes e skills em texto), não uma equipe que faz tudo sozinha, sem links.
**AC3:** Atrás do `LeadGate` (`source="equipeclaude-page"`, 5 campos): tabela "o que o vídeo diz x o que o repositório diz" (estrelas,
agentes, skills e comandos, hackathon, "passou o Claude Code", "um comando", SEO/marketing/vídeo, grátis); links oficiais; requisitos e
instalação com comandos copiáveis; perfil mínimo sem hooks; verificação e desinstalação; tabela "o que quero fazer, comando e agente".
**AC4:** Avisos: hooks rodam comandos no computador; instalar só do oficial (forks); não empilhar métodos; mais componentes pesam no
contexto; resultados dependem do projeto; sem promessa de ganho.
**AC5:** Em localhost o conteúdo aparece aberto com a tarja "PRÉVIA LOCAL". `SalesCta utmContent="equipeclaude"` e assinatura
`@rafa.grandi`. Português com acentos e zero travessão.
**AC6:** Só `src/app/equipeclaude/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/equipeclaude/page.tsx`
### OUT
- Outras páginas, componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat, Vercel (config)

## Dependências
`LeadGate`, `SalesCta`, `hasCapturedLead`; `/api/leads` existente; repositório `affaan-m/ECC`.

## Complexidade
**S (2 pontos).**

## Valor
Isca de alto apelo (6,7 mil comentários no Reel) para desenvolvedores e criadores que usam o Claude Code.

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Instalação de um fork malicioso ou de um plugin com hooks | **Alta** | AC2 e AC4: só o repositório oficial, revisar hooks, perfil mínimo |
| Repetir o hackathon como se fosse do ECC | Média | AC3: corrige a informação |
| Números mudarem (estrelas, versão) | Média | Data de conferência e links oficiais |
| Prometer "equipe completa" que não existe | Média | AC2 e AC4 |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos
- [x] Publicado e 200 em produção (aprovado pelo usuário via Iron)

## Dev Agent Record
### File List
- `docs/stories/127-equipeclaude-page.md` (novo)
- `src/app/equipeclaude/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-02 | Isca (agente) | Story criada antes do código. Status Draft |
