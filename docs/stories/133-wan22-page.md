# Story 133: Página /wan22, Wan 2.2 (vídeo de IA de código aberto da Alibaba) e o Claude como diretor

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do dono (Rafael), via Iron, 14/12/2026 (ele gravou o vídeo). Referência: https://www.instagram.com/p/Dg4-kguSmi9/. CTA: **WAN**. Rota `/wan22` (livre).
Molde: `src/app/cavaleiros/page.tsx` / `equipeclaude`. Briefing anterior: `Isca/2026-12-10/briefing-4.md`.

### Fontes lidas em 14/12/2026
- **Wan-Video/Wan2.2** (GitHub, Alibaba): Apache-2.0, ~19,8 mil estrelas, criado em 28/07/2025 (não é lançamento novo). Instalação: `git clone`, `pip install -r requirements.txt`
  (torch >= 2.4.0; `flash_attn` por último se falhar), download dos pesos com `huggingface-cli download`. Modelos: T2V-A14B, I2V-A14B (480p e 720p), TI2V-5B (720p, 24 fps), S2V-14B, Animate-14B.
- **Hardware (README):** A14B em GPU única: "pelo menos **80 GB de VRAM**" (com `--offload_model True --convert_model_dtype`); **TI2V-5B: pelo menos 24 GB (ex.: RTX 4090)** com `--offload_model True --convert_model_dtype --t5_cpu`.
  O código é voltado a CUDA (placa NVIDIA). Alternativas citadas no README: ComfyUI (guia oficial em docs.comfy.org, modelo `wan2.2_ti2v_5B_fp16`), Diffusers, Kijai/ComfyUI-WanVideoWrapper, DiffSynth-Studio (offload e FP8), WanGP; versões GGUF/FP8 da comunidade reduzem a memória, sem número oficial.
- **Conectar ao Claude:** **não existe conector oficial** do Wan para o Claude. Os MCPs que achei (ex.: `HighCWu/comfyui-mcp`, 2 estrelas; `wan27-mcp`, 0 estrelas, é outro modelo, Wan 2.7) são de terceiros sem uso comprovado: **não recomendados**. O método real e verificável: o Claude (Claude Code) escreve as cenas/prompts e **roda `generate.py` no seu computador**; o ComfyUI também tem API própria.
- **Higgsfield:** o blog oficial lista o plano Ultra **a partir de US$ 129/mês** (3.000, 6.000 ou 9.000 créditos); valores variam por país e por cobrança anual (fontes de terceiros divergem em Plus). Conferir em higgsfield.ai/pricing.

### Decisões automáticas
- [AUTO-DECISION] Página honesta: "grátis" = o software; precisa de GPU NVIDIA forte ou nuvem paga. Sem placa: ComfyUI com versões leves, Hugging Face Space do 5B (se estiver no ar) ou alternativas pagas.
- [AUTO-DECISION] Sem prometer "sem limites" nem qualidade igual ao Higgsfield; vídeos curtos e tempo de geração dependem da placa.
- [AUTO-DECISION] Prompts de cena escritos por mim (o vídeo não traz os do criador).

## Critérios de aceite
- [x] Rota `/wan22` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] Links oficiais, requisitos reais, instalação, conexão com o Claude (o que existe), prompts, avisos
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção
