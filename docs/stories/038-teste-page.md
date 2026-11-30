# Story 038 — Página de teste do fluxo de leads

## Objetivo

Criar a rota `/teste` para validar o fluxo completo de captura, desbloqueio e cópia de conteúdo do Xquads.

## Critérios de aceitação

- [x] A página está disponível em `/xquads/teste`.
- [x] O visitante sem captura anterior visualiza o formulário compartilhado de leads.
- [x] O formulário identifica a origem como `teste-page`.
- [x] Após o envio, dois prompts são liberados em sequência.
- [x] Cada prompt possui uma ação individual de copiar.
- [x] O visitante já capturado visualiza os prompts sem preencher novamente.
- [x] A página possui CTA comercial identificado por `utm_content=teste`.
- [x] A interface é responsiva e segue o padrão visual do Xquads.
- [x] A página não exibe sidebar ou cabeçalho de dashboard.

## Validação

- [x] Lint dos arquivos alterados executado.
- [x] TypeScript verificado pelo build.
- [x] Build de produção executado.
- [x] Fluxo disponível para aprovação local.

## File List

- `src/app/teste/page.tsx`
- `src/components/layout/app-shell.tsx`
- `docs/stories/038-teste-page.md`
