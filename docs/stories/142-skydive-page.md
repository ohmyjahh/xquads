# Story 142: Página /skydive, como ativar o Skydive (ChatGPT no Mac)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-15

---

## Descrição

Pedido do Rafael via Iron (CTA **SKYDIVE**). Fonte oficial: https://openai.com/index/meet-skydive/ (lida em 15/12/2026). Só promete o que a OpenAI confirma: ChatGPT Pro fora do EEE, Reino Unido e Suíça, e Business Premium; só macOS por enquanto; sem prometer Plus, grátis nem Windows; sem travessão. 5 pedidos tirados do vídeo oficial. Molde: `src/app/grok/page.tsx`.

## Critérios de aceite
- [x] Rota `/skydive` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
