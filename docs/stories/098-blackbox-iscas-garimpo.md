# Story 098: Iscas Black Box dos vídeos do garimpo (22/11)

Status: InReview (local, sem deploy)
Branch: feat/blackbox-garimpo
Roteiros: /Users/rafa/OpenBot/Shared/projetos/instagram/roteiros/2026-11-22-*.md (seção "Para a isca")

## Escopo
Páginas isca novas no molde das -bf no ar (conteúdo liberado, sem formulário e sem /api/leads, noindex, 3 cards e pop-ups com a arte Revelação, utm_content = slug). Componente compartilhado novo: src/components/isca-bf-page.tsx.

| Slug | Vídeo | Conteúdo |
|---|---|---|
| codigos-chatgpt-bf | códigos "/" (CÓDIGOS) | 6 atalhos-modelo, um por comando citado no roteiro; aviso "não são comandos nativos"; plugin da Higgsfield só no /billboard video (assinatura e créditos, fonte oficial) |
| upgrade-voo-bf | upgrade (UPGRADE) | modo work + 3 prompts do roteiro em português; cuidados (sem senha/cartão, sem garantia, sem fonte oficial do modo work) |
| editar-video-ia-bf | editar (EDITAR) | 4 passos do roteiro + link oficial higgsfield.ai/editing-room; sem preço nem desconto; fonte: changelog da Higgsfield de 20/11/2026 |
| claude-skill-bf | claude (CLAUDE) | passo a passo + download da skill NOSSA (arquivo do Animador); pendente |

## Checklist
- [x] codigos, upgrade e editar testados a 390 e 1440
- [x] claude-skill-bf testada (skill do Animador: public/skills/stickman-animation.zip e exemplo-stickman-duel.mp4)
- [ ] QA
- [ ] Alfa libera o deploy
