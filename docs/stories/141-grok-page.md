# Story 141: Página /grok, 5 apps para pedir ao Grok Bot

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-15

---

## Descrição

Pedido do Rafael via Iron (roteiro Grok Bot, CTA **GROK** (inicialmente APP)). O Iron sugeriu `/app`, que **já existe** (Arquiteto de Apps, não alterado); a nova usa **`/grok`**. Fonte oficial: https://docs.grok.com/grok-bot/apps (lida em 15/12/2026) e FAQ. Regras: sempre "Grok Bot", sem prometer grátis nem Brasil, sem chamar de beta, sem travessão. Planos citados conforme a documentação, sem preço. Molde: `src/app/widget/page.tsx`.

## Critérios de aceite
- [x] Rota `/grok` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
