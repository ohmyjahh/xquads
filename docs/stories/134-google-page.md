# Story 134: Página /google, vídeos animados grátis no Google Antigravity (Hyperframes, FFmpeg, Whisper, Edge TTS)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do dono (Rafael), via Iron, 14/12/2026 (roteiro 3 do dia, ele gravou). Referência: https://www.instagram.com/p/Dg3B1I0hxSz/. CTA: **GOOGLE**. Rota `/google` (pedida pelo Iron).
Briefing: `Isca/2026-12-14/briefing-3.md`. Molde: `src/app/wan22/page.tsx`.

### Fontes lidas em 14/12/2026
- **Hyperframes** (heygen-com/hyperframes): Apache-2.0, ~102,5 mil estrelas. "Escreva HTML, renderize MP4". Quatro caminhos: Studio no navegador (plano grátis com conta HeyGen, créditos iniciais), app Studio (Mac/Windows/Linux), **skills para agentes**
  (`npx skills add heygen-com/hyperframes`; plugin do Claude Code; "Cursor, Gemini CLI e outros agentes") e CLI (`npx hyperframes init/preview/render`). **Requisitos: Node.js 22.19+ e FFmpeg.**
  A skill `/media-use` cobre música, efeitos, voz e transcrições "com HeyGen ou ferramentas locais gratuitas". Planos pagos (Pro) existem para o Studio.
- **FFmpeg** (open source, usado pelo próprio Hyperframes para codificar); **Whisper** (openai/whisper, MIT, ~114 mil estrelas; transcrição para legendas, inclui português); **Edge TTS** (`rany2/edge-tts`, ~12,8 mil estrelas, licença não padronizada no GitHub): usa o **serviço online de voz do Microsoft Edge**, não é produto oficial para terceiros (pode mudar ou parar); `pip install edge-tts`, `edge-tts --list-voices`.
- **Google Antigravity:** site oficial antigravity.google (200). Segundo o blog do Google (dez/2025): usuários do plano grátis têm **limite semanal** baseado no "trabalho feito" pelo agente; Pro/Ultra têm cotas que renovam a cada 5 h. Números exatos do grátis **não publicados**; imprensa relata cortes e reclamações de cota. Modelos grátis não confirmados.

### Decisões automáticas
- [AUTO-DECISION] Corrigir a manchete: o fluxo não depende do Antigravity (Hyperframes aceita Claude Code, Codex, Cursor, Gemini CLI). O Antigravity é uma opção de ambiente; "o Google acabou com o Claude" não é verdade.
- [AUTO-DECISION] "Grátis": software sim; cota do Antigravity limitada; Edge TTS depende de serviço online; direitos de música/imagens por conta do usuário.
- [AUTO-DECISION] Prompts do vídeo reescritos por mim (os do criador vão por DM).

## Critérios de aceite
- [x] Rota `/google` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] Links oficiais, 4 ferramentas conferidas, os 4 passos, prompts, tabela vídeo x realidade, cuidados
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
