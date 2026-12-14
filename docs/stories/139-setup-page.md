# Story 139: Página /setup, Claude criando Reels no Instagram (conector Ootto)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do Rafael via Iron, 14/12/2026 (roteiro 1, esquete "O Claude agora roda o seu Instagram sozinho"). CTA: **SETUP**. O vídeo não cita o conector; a página usa o Ootto (ootto.ai/claude-connector e /pricing, lidos em 14/12/2026): conector MCP para Claude que pesquisa nicho, cria Reels/carrosséis na marca, ajusta, agenda/posta só após aprovação. Tom de guia direto, sem tabela de alerta e sem travessão. Molde: `src/app/museguia/page.tsx`.

## Critérios de aceite
- [x] Rota `/setup` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
