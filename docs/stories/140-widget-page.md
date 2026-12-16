# Story 140: Página /widget, pack de prompts de widget do Claude

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-15

---

## Descrição

Pedido do Rafael via Iron (roteiro D, CTA **WIDGET**). Fonte oficial: https://claude.com/resources/articles/make-widgets (lida em 15/12/2026): 4 prompts oficiais traduzidos, 6 extras marcados "ideias para testar" (sem saúde e finanças), passo a passo iPhone/Android, requisitos (Pro/Max/Ultra beta, iOS 26.4+ ou Android 12+). Sem travessão. Briefing: `Isca/2026-12-15/briefing-widget.md`. Molde: `src/app/setup/page.tsx`. A página /tela NÃO foi criada (roteiro B não será gravado).

## Critérios de aceite
- [x] Rota `/widget` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
