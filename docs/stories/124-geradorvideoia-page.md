# Story 124: Página /geradorvideoia, gerador de vídeo com IA grátis (o que o Reel mostra e o que roda no seu computador)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-02

---

## Descrição

Reel de referência (Laura Graciá, @marketingconlaurita): `https://www.instagram.com/reel/DgXYebSIshd/`, "gerador de vídeo com
IA grátis, 100% código aberto, ilimitado, instala no seu computador". CTA: "vídeo". Pedido do dono (Rafa), 02/12/2026, via
Iron: página isca do Reel, com a ferramenta exata, link e passo a passo honesto. Rota `/geradorvideoia`. Formato link magnet:
topo livre e links e prompts atrás do `LeadGate`. Molde: `src/app/apps/page.tsx` (CopyButton, gate, prévia local).

### O que foi apurado (02/12/2026)

- O Reel **não diz o nome** da ferramenta (nem no áudio nem na legenda: "Todo esto lo hace una IA mientras tú haces otra cosa").
- As telas do Reel mostram **dois serviços web**, nenhum local: (1) a página inicial "Free AI Image & Video Generator
  Unlimited" (título idêntico ao do site **vheer.com**); (2) um app com "Vídeo · modelo 2.5", contador de créditos e
  "Mejorar plan" (serviço comercial, nome não identificado).
- **Vheer** (https://vheer.com): serviço web; a página de preços mostra plano grátis com **50 créditos por mês**, sem marca
  d'água, uso pessoal; uso comercial só nos planos pagos (a partir de US$ 9,99/mês). Não é open source.
- O "open source, local e sem tokens" do áudio **não corresponde** ao que aparece na tela. Alternativas reais que cumprem
  isso: **WanGP** (https://github.com/deepbeepmeep/WanGP, interface local, licença própria "grátis para uso local",
  8 GB de VRAM para começar em modelos selecionados) e **LTX-2** (https://github.com/Lightricks/LTX-2, código Apache-2.0,
  pesos sob a "LTX-2.x Community License", vídeo com áudio sincronizado).

### Decisões automáticas
- [AUTO-DECISION] A página mostra as duas coisas, rotuladas: o site que aparece no Reel (grátis, mas com limite e não open
  source) e as opções open source locais (reason: entregar o que o Reel promete sem afirmar que o site é open source).
- [AUTO-DECISION] Accent `#F472B6` com texto escuro no botão (reason: contraste legível).
- [AUTO-DECISION] Prompts de vídeo próprios, sem citar resultado garantido (reason: o Reel não revela prompts).

---

## Acceptance Criteria

**AC1:** Existe `/geradorvideoia` (`src/app/geradorvideoia/page.tsx`, `"use client"`), sem editar o `app-shell`.
**AC2:** O topo livre traz badge, o gancho, o que a página entrega e **uma frase clara** de que o Reel não cita o nome da
ferramenta e que "open source e local" e "site grátis" são coisas diferentes, sem links.
**AC3:** Atrás do `LeadGate` (`source="geradorvideoia-page"`, 5 campos): links e termos do Vheer (50 créditos/mês, uso
comercial pago), WanGP e LTX-2 (licenças reais, requisitos), passo a passo A (navegador) e B (computador com GPU),
prompts de vídeo e de câmera com botão Copiar.
**AC4:** Nenhum texto afirma que o Vheer é open source ou "ilimitado" sem ressalva; os limites e licenças acima aparecem.
**AC5:** Aviso sobre clones de pessoas (só com consentimento) e sobre direitos de uso do vídeo gerado.
**AC6:** Em localhost o conteúdo aparece aberto com a tarja "PRÉVIA LOCAL". `SalesCta utmContent="geradorvideoia"` e
assinatura `@rafa.grandi`. Português com acentos e zero travessão.
**AC7:** Só `src/app/geradorvideoia/page.tsx` e esta story alterados; `npm run build` passa e lista a rota.

---

## Escopo
### IN
- `src/app/geradorvideoia/page.tsx`
### OUT
- Componentes compartilhados, `/api/leads`, layout, `app-shell.tsx`, ManyChat e configuração da Vercel

## Dependências
`LeadGate`, `SalesCta`, `hasCapturedLead`; `/api/leads` existente.

## Complexidade
**S (2 pontos).**

## Valor
Isca de alto apelo (6,4 mil comentários no Reel) que captura leads interessados em vídeo com IA.

## Riscos
| Risco | Severidade | Mitigação |
|---|---|---|
| Afirmar que o site do Reel é open source ou ilimitado | Alta | AC2 e AC4 |
| Requisitos de GPU criarem frustração | Média | Requisitos oficiais e opção A no navegador |
| Mau uso de clones de pessoas | Média | AC5 |
| Licenças ou limites mudarem | Média | Link para a fonte e data de conferência |

## Definition of Done
- [x] ACs conferidos  - [x] eslint e build passam  - [x] formulário e cópia conferidos
- [x] Publicado e 200 em produção (aprovado pelo usuário via Iron)

## Dev Agent Record
### File List
- `docs/stories/124-geradorvideoia-page.md` (novo)
- `src/app/geradorvideoia/page.tsx` (novo)

## Change Log
| Data | Autor | Alteração |
|---|---|---|
| 2026-12-02 | Isca (agente) | Story criada antes do código. Status Draft |
