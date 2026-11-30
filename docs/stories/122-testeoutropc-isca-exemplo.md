# Story 122: /testeoutropc como isca de exemplo (prompt para landing pages com o Claude)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-30

## Descrição
Pedido do usuário (via Iron): ver uma página de isca de teste rodando neste computador, no mesmo padrão das iscas
existentes, com uma isca de exemplo realista sobre IA. A página `/testeoutropc` (Story 120) passa a entregar um prompt
"Criar landing pages com o Claude", marcado como EXEMPLO. Molde: `src/app/leis/page.tsx` (CopyButton, gate, prévia local).

## Acceptance Criteria
- AC1: Topo livre com badge "Exemplo", título e explicação, sem revelar o prompt.
- AC2: Prompt completo atrás do `LeadGate` (`source="testeoutropc-page"`, 5 campos), com botão Copiar.
- AC3: Texto deixa claro que a isca é um exemplo de teste, sem promessa de resultado.
- AC4: `SalesCta utmContent="testeoutropc"` e assinatura `@rafa.grandi`; zero travessão; PT-BR com acentos.
- AC5: Só `src/app/testeoutropc/page.tsx` e esta story alterados; `npm run build` passa.

## Escopo
IN: `src/app/testeoutropc/page.tsx`. OUT: componentes compartilhados, `/api/leads`, push e deploy.

## Riscos
Baixo: página de teste, sem publicação.

## Definition of Done
- [x] Build passa  - [x] Formulário conferido no navegador  - [x] Commit local, sem push

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | Isca (agente) | Criada antes do código. Status Done após conferência |
