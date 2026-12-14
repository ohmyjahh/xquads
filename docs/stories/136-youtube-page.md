# Story 136: Página /youtube, Claude Code assistindo vídeos (yt-dlp + FFmpeg + Whisper)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do Rafael via Iron, 14/12/2026 (roteiro 5). CTA: **YOUTUBE**. Fonte do conteúdo: prompt-5-dm.txt; briefing `Isca/2026-12-14/briefing-5.md`. Tom de guia direto e positivo, sem tabelas de alerta, sem inventar nada. Molde: `src/app/museguia/page.tsx`.

## Critérios de aceite
- [x] Rota `/youtube` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
