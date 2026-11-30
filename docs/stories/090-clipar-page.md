# Story 090 - Página /clipar: clipping com IA, 4 passos e prompt (everygen)

**Status:** Cancelada pelo Rafa em 12/11/2026 (o vídeo do CLIPAR vai usar a página `/gta`, já no ar). QA PASS na versão `79da6b4c4a02`, mas a página NÃO será publicada. Código parado em `src/app/clipar/page.tsx`, sem commit.
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-11
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (11/11/2026) para o time do Instagram: isca do vídeo CLIPAR (`projetos/instagram/roteiros/2026-11-12-clipping-ia.md`, seção 5). Slug `clipar` (o briefing sugeria outro; o Alfa pediu `clipar`). Livre em `src/app`. **Preview apenas:** a publicação o Alfa libera quando o Rafa marcar o post. Sem teste de cadastro (decisão do Rafa). Regra dos alertas: tudo que é alerta, custo ou limite fica atrás do formulário, abrindo o conteúdo liberado.

### Verificação da fonte (conferida em 11/11/2026)

| Item | Valor conferido | Fonte |
|---|---|---|
| Fluxo | copiar o link, abrir o Wizard, enviar o pedido de corte, escolher os cortes, ajustar o início à mão | everygen.ai/blog/how-to-actually-make-money-ai-clipping (lido) |
| Prompt | "clip the most viral moments from this podcast episode [link]"; para vídeo de criador, "this video" | mesma |
| Ajuste do hook | autor cortou os primeiros segundos "so it opens on the question"; quem rola vai embora nos 3 primeiros segundos | mesma |
| Nome do recurso | "Wizard"; "was called Supercomputer when I recorded" | mesma |
| Ganhos | "The ranges are my estimates … not a promise"; valores não usados na página | mesma |
| Preço | sem plano grátis; Starter US$ 9, Pro US$ 19, Creator US$ 49 por mês com cobrança anual; "Plan credits refresh each month and don't roll over"; "Plans renew automatically until you cancel" | everygen.ai/pricing (lido) |
| GTA VI | "Grand Theft Auto VI is Now Set to Launch November 19, 2026" | Rockstar (link 200, título lido) |

**Fora da página:** qualquer promessa de views ou ganho, os valores de campanha do guia, "maior jogo da história" e dados de pré-venda, contagem de dias. A versão em português do prompt é tradução do briefing e a página diz que não foi testada no Wizard.

### Escolhas de copy
- Antes do gate: selo, título, subtítulo, 4 cards e formulário. O bloco de custo, de renovação e de direitos fica só depois do gate (regra do Rafa e do briefing).
- Depois do gate: alertas primeiro (sem plano grátis, renovação, sem garantia de ganho, direitos do vídeo, nome do recurso, Wizard não testado), 4 passos, os 2 prompts, o ajuste do começo, 3 perguntas para julgar, fontes. Cor `#F472B6`.
- Print da demo do everygen: não incluí (o briefing manda gravar de novo no dia).

### Sobreposição
`/cortepodcast` (3 etapas e 2 prompts, cortes de podcast) e `/gta` (kit de edição local) são parentes; esta usa uma ferramenta online (everygen) e outro fluxo. O `/cortes` está parado, sem página. Decisão de manter todas é do Rafa.

### Acceptance Criteria
- [ ] AC1 rota `/clipar` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é desenvolvedor
- [ ] AC3 antes do gate: nenhum alerta, custo, renovação ou bloco amarelo
- [ ] AC4 `LeadGate` com `source="clipar-page"` e 5 campos
- [ ] AC5 alerta primeiro depois do gate, com custo e renovação do everygen
- [ ] AC6 4 passos, 2 prompts com botão de copiar (try/catch) e o ajuste do começo
- [ ] AC7 nenhuma promessa de ganho ou de views
- [ ] AC8 fatos batem com a tabela da fonte; links 200
- [ ] AC9 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC10 `SalesCta` com `utmContent="clipar"` e assinatura `@rafa.grandi`
- [ ] AC11 sem travessão

## Escopo
IN: `src/app/clipar/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas.

## Riscos
Preço, nome e layout do everygen mudam; Wizard não testado; direitos de vídeo de terceiros.

## DoD
AC1 a AC11, QA PASS, OK de publicação do Alfa/Rafa.

## File List
- `src/app/clipar/page.tsx`
- `docs/stories/090-clipar-page.md`

## Change Log
- 2026-11-11: story criada e página implementada (Diego). Não publicada.
- 2026-11-11: ajustes da QA (C1 e C2): o prompt em inglês agora é apresentado como adaptado do guia (o guia usa "this podcast episode"; troquei por "video"), sem afirmar que é o texto exato; removido "e que quase todo mundo esquece" do card e do título (sem fonte). Aguardando re-checagem do delta.
- 2026-11-12: o Rafa mudou: o vídeo do CLIPAR usa a página `/gta` (Story 080), já no ar. Story marcada como cancelada; nada commitado nem publicado. `/gta` não foi tocada. Não commitar `src/app/clipar` nem esta story sem novo pedido.
