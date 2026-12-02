# Story 125: Página /harness2, o framework do Google Research para agentes que se aprimoram

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-02

---

## Descrição

Reel de referência (Nick Saraev): `https://www.instagram.com/p/DgXun4MvJmQ/`, "o Google lançou uma ferramenta grátis que faz o
seu agente de IA se aprimorar sozinho". CTA: "Google". Pedido do dono (Rafa), 02/12/2026, via Iron: página isca com o
repositório oficial e o guia de configuração. Rota `/harness2`. Molde: `src/app/apps/page.tsx`.

### O que foi apurado (02/12/2026, no repositório oficial)

- Repositório: https://github.com/google-research/harness2 (organização `google-research`, Apache-2.0, ~26,4 mil estrelas).
  Artigo: https://arxiv.org/pdf/2610.14224. Site: https://harness2.github.io.
- O README diz: "**Este não é um produto oficialmente suportado pelo Google**".
- É um **framework de pesquisa**: o ciclo Propose, Probe, Compose refina o "harness" do agente (prompts, ferramentas,
  memória, skills) para **uma tarefa**, e um "improvement harness" guarda as lições para as próximas. Pesos do modelo fixos.
- O README lista os executores **OpenCode e Codex**; **Claude Code não aparece** (o Reel diz que funciona com Claude Code).
- Instalação: Linux, Python 3.12, uv. A demo local não precisa de credenciais: `harness2-demo --output runs/demo --k 2`.
  Benchmarks com modelo exigem Node.js 20+, Google Cloud CLI e projeto **Vertex AI** (`.env`, `gcloud auth application-default
  login`), com **custo de API**; LAB precisa de Pandoc e Poppler; WorkBuddy-Bench precisa de Docker.

### Decisões automáticas
- [AUTO-DECISION] O aviso "projeto de pesquisa, não é produto oficial do Google; funciona com Codex e OpenCode, não com
  Claude Code" fica no topo livre (reason: corrige o Reel antes do formulário).
- [AUTO-DECISION] Accent `#60A5FA` com texto escuro no botão.
- [AUTO-DECISION] Sem prometer que "o agente fica mais inteligente sozinho no dia a dia" (reason: o README descreve
  benchmarks, não uso geral).

---

## Acceptance Criteria

**AC1:** Existe `/harness2` (`src/app/harness2/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** O topo livre explica o que é, com o aviso único de que é projeto de pesquisa (não produto oficial do Google) e que
os executores são Codex e OpenCode, não Claude Code, sem links.
**AC3:** Atrás do `LeadGate` (`source="harness2-page"`, 5 campos): links oficiais (repositório, artigo, site), requisitos,
instalação e demo sem credenciais com comandos copiáveis, execução com modelo (Vertex AI, custo de API), explicação do
ciclo em português e a tabela "o que o Reel diz x o que o repositório diz".
**AC4:** Nenhum texto afirma que funciona com Claude Code nem que melhora sozinho em qualquer uso.
**AC5:** Em localhost o conteúdo aparece aberto com a tarja "PRÉVIA LOCAL". `SalesCta utmContent="harness2"` e assinatura
`@rafa.grandi`. Português com acentos e zero travessão.
**AC6:** Só `src/app/harness2/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/harness2/page.tsx`
### OUT
- Componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat e configuração da Vercel

## Dependências
`LeadGate`, `SalesCta`, `hasCapturedLead`; `/api/leads` existente; repositório oficial do Harness².

## Complexidade
**S (2 pontos).**

## Valor
Isca para desenvolvedores e entusiastas de agentes (2,6 mil comentários no Reel), com fonte oficial.

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Prometer compatibilidade com Claude Code ou "melhora sozinho" | Alta | AC2 e AC4 |
| Custo de API ao rodar benchmarks | Média | AC3 avisa e sugere começar pela demo |
| Repositório mudar (novos executores) | Média | Data de conferência e link oficial |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos
- [x] Publicado e 200 em produção (aprovado pelo usuário via Iron)

## Dev Agent Record
### File List
- `docs/stories/125-harness2-page.md` (novo)
- `src/app/harness2/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-02 | Isca (agente) | Story criada antes do código. Status Draft |
