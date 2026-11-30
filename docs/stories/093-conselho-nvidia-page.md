# Story 093 - Página /conselho-nvidia: o caso Nvidia em 5 pontos (notícia quente)

**Status:** InReview (aguardando QA – Funis de isca; preview, não publicada)
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-12
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (12/11/2026), PRIORIDADE, para o time do Instagram: isca do vídeo CONSELHO (`projetos/instagram/roteiros/2026-11-11-nvidia-queda.md` v2, seção 5). Palavra CONSELHO, slug `conselho-nvidia` (o mesmo do briefing). Livre em `src/app`. **Preview apenas:** publicação quando o Rafa marcar o post. Sem teste de cadastro. `source="conselho-nvidia-page"`, `utm_content=conselho-nvidia`.

### Conflito entre o briefing e a regra do Rafa
O briefing diz: "Aviso antes e depois do formulário: conteúdo educacional, não é recomendação de investimento". A regra fixa do Rafa (06 e 10/11) é nenhum alerta ou aviso legal antes do formulário. **Segui a regra do Rafa:** o aviso está só depois do formulário, como 1º item do bloco de alerta. Antes do formulário fica a data e hora da conferência (metadado, não aviso) e a promessa. Alfa avisado; se o Rafa quiser o aviso antes, é decisão dele.

### Conferência (ATUALIZADA 12/11/2026, 11h10, horário de Brasília, depois da renúncia; versões anteriores: 09h30 e 09h33, sem decisão)
Até as 09h33 não havia decisão do conselho (superado: ver Change Log da renúncia): CNN atualizada às 7h28 ET ("Nvidia board weighs Huang's future"); o comunicado mais recente da Nvidia sobre o caso é o de 10/11. **Reconferir e atualizar o carimbo antes de publicar** (constante `CONFERIDO` e o 2º item do alerta no código). Se houver decisão, a página abre com o resultado.

### Verificação da fonte

| Fato | Valor conferido | Fonte (lida em 12/11) |
|---|---|---|
| 08/11 | Conselho inicia investigação independente "in light of recent reporting that founder and CEO Jensen Huang has been the target of a foreign intelligence effort"; "no reason to believe that either national security or NVIDIA secrets were compromised"; "confidence in Jensen" | nvidianews, comunicado de 08/11 (lido) |
| 10/11 | Contratação de Joon H. Kim (ex-procurador federal interino do SDNY) e Wachtell, Lipton, Rosen & Katz; "thorough and independent" | nvidianews, 10/11 (lido) |
| 12/11 | **Renúncia:** "Jensen Huang has resigned as President, Chief Executive Officer, and a member of the Board, effective immediately"; Colette Kress (EVP e CFO desde 09/2013) CEO interina, continua CFO até sucessor permanente; Harvey C. Jones primeiro Chair do conselho; busca por CEO permanente, candidatos internos e externos; balanço do 3º tri fiscal de 2027 em terça 17/11 (~13h20 PT) com call às 14h PT; "full confidence in Colette" e "operations, customer commitments and product roadmap to continue without interruption"; o comunicado NÃO traz motivo nem resultado da investigação | nvidianews.nvidia.com/news/nvidia-announces-ceo-transition (lido às 11h07) |
| 12/11 | CNN (9h02 ET): "Nvidia shares drop 10% after Jensen Huang resigns", queda no pré-mercado; "Nvidia's board said Thursday that Jensen Huang has resigned" | CNN ao vivo (atualizada 9h04 ET, lida às 11h07) |
| 11/11 | Reunião do conselho para decidir sobre o futuro do CEO (segundo reportagens); WSJ citado pelo Guardian; CNN "board weighs Huang's future" | Guardian e CNN (lidos via curl) |
| Regra | remoção "with or without cause" por maioria dos diretores; 11 diretores, todos independentes exceto o CEO | Guardian |
| CEO | cofundador em 1993; mais de 870 milhões de ações, ~3,6%; sem sucessor óbvio | Guardian |
| Mercado | ações caíram "more than 8%" no after-hours (Guardian); "shed more than $300 billion … this week alone" (CNN); ~US$ 685 bi "if those losses hold" (Guardian) | Guardian e CNN |
| Suspeita | CNN: "US officials believe" ela "was working as a spy for China"; Ministério chinês: "groundless speculation" | CNN |
| Canal China | CNN: analista cita o Sudeste Asiático como brecha; tensão no governo dos EUA (2 fontes anônimas) | CNN |
| Vera Rubin | comunicado de 27/10: "Nvidia and Oracle Expand Nvidia Vera Rubin to Multi-Gigawatt Scale" (só o título lido) | nvidianews |

### Diferenças em relação ao roteiro (v2)
- US$ 600 bi (Reuters): **não verificado** (Reuters retorna 401). A página usa os números que li: CNN (> US$ 300 bi na semana) e Guardian (~US$ 685 bi se mantidas), dizendo que divergem por período.
- Preço de fechamento US$ 173,73 e pré-mercado US$ 160,23 (Yahoo): **não verificados** e mudam por hora. Fora da página.
- FT, The Information e Politico para o canal China: **não encontrei**. O canal China está atribuído à CNN, que li. Briefing pedia esses três: não conferi.
- WSJ e Reuters: bloqueados; só aparecem como "segundo" Guardian/CNN.
- Nomes de terceiros, vida privada e detalhes da reportagem sobre relacionamento: fora da página de propósito (o roteiro também veta nome de terceiro).
- Bullet 5 (o que fazer antes de fechar compromisso de compute, o que observar nas 48 h): orientação geral minha, marcada como "nossa" e "não recomendação financeira". As "leituras" dos pontos 3 e 4 estão marcadas como leitura nossa, não fato.

### Acceptance Criteria
- [ ] AC1 rota `/conselho-nvidia` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é especialista
- [ ] AC3 antes do gate: só selo, data/hora da conferência, título, subtítulo, 5 cards e formulário; nenhum aviso, alerta, "não é recomendação", "suspeita não é condenação" nem bloco amarelo
- [ ] AC4 `LeadGate` com `source="conselho-nvidia-page"` e 5 campos; `utm_content=conselho-nvidia`
- [ ] AC5 aviso de conteúdo educacional e sem recomendação de investimento é o 1º item do 1º bloco depois do gate
- [ ] AC6 data e hora da última conferência visíveis no topo (antes do gate) e repetidas no alerta e nas fontes
- [ ] AC7 suspeita de espionagem apresentada como avaliação atribuída, não condenação; canal China só como reportagem atribuída; sem nome de terceiro
- [ ] AC8 cada fato tem data e fonte; números de mercado atribuídos; nada de preço de ação, alvo ou recomendação
- [ ] AC14 (renúncia) a página abre o ponto 1 com a renúncia do comunicado oficial, usa "renunciou" (nunca "demitido"), não especula motivo e não resta texto de decisão pendente
- [ ] AC9 leituras e orientações marcadas como nossas, não fato
- [ ] AC10 links externos 200
- [ ] AC11 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC12 `SalesCta` e assinatura `@rafa.grandi`
- [ ] AC13 sem travessão

## Escopo
IN: `src/app/conselho-nvidia/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas.

## Riscos
Notícia muda por hora e a página pode ficar desatualizada (carimbo precisa ser atualizado antes de publicar); assunto sensível (suspeita de espionagem, vida privada) tratado só em nível corporativo; sem recomendação de investimento; fontes WSJ/Reuters/FT/The Information/Politico não abertas.

## DoD
AC1 a AC13, QA PASS, reconferência dos fatos e do carimbo antes de publicar, OK de publicação do Alfa/Rafa.

## File List
- `src/app/conselho-nvidia/page.tsx`
- `docs/stories/093-conselho-nvidia-page.md`

## Change Log
- 2026-11-12: story criada e página implementada (Diego), fatos conferidos às 09h30. Não publicada.
- 2026-11-12: ajustes da QA (CONCERNS N1 e N2): "Exemplo de anúncio que depende de quem lidera" virou "Exemplo de compromisso grande em andamento" (opinião fora da lista de fatos); "duas fontes que pediram anonimato" virou "segundo duas pessoas a par do assunto ouvidas pela CNN". Reconferência às 09h33: sem decisão do conselho (CNN 7h28 ET, Guardian 07h43 GMT, comunicado mais recente da Nvidia de 10/11); carimbo atualizado para 09h33. Aguardando re-checagem do delta.
- 2026-11-12 11h07: **FATO NOVO, página reescrita (pedido do Alfa):** a Nvidia anunciou a renúncia de Jensen Huang (comunicado oficial "NVIDIA Announces CEO Transition", 12/11/2026). Trocado tudo que falava em decisão pendente: o 12/11 abre o ponto 1 como "último fato" com o comunicado; "Como chegamos até aqui" traz 08/11, 10/11 e a reunião de 11/11; o ponto 3 vira "Por que a troca de CEO mexe no seu custo" (declaração da Nvidia de continuidade, interinidade, busca, pré-mercado da CNN); o ponto 5 vira "nos próximos dias" (balanço de 17/11 e busca por CEO permanente). Usa "renunciou", nunca "demitido"; sem motivo especulado (alerta diz que o comunicado não traz motivo nem resultado da investigação); sem recomendação de compra ou venda. Saíram: regra de destituição "com ou sem justa causa", ações e participação do CEO, ~US$ 685 bi, >8% after-hours e >US$ 300 bi na semana (eram do cenário pré-renúncia). Única reação de mercado: CNN, 10% no pré-mercado às 9h02 ET, atribuída e com hora. Carimbo 11h07. Volta à QA; NÃO publicada.
- 2026-11-12 11h10: **roteiro v3 (Alfa): topo alinhado à promessa.** Título "O que muda pra quem usa IA: a saída de Jensen Huang em 5 pontos"; subtítulo "Quem assina contrato de compute agora, o que a transição muda no roadmap e no fornecimento e o que observar no balanço de 17/11"; os 5 pontos agora seguem o briefing v3: (1) o que o comunicado confirma, (2) quem comanda agora (Kress CEO interina e CFO desde 2013; Harvey C. Jones primeiro Chair, ex-CEO e presidente executivo da Synopsys; busca interna e externa), (3) o que muda no roadmap e no fornecimento (continuidade "sem interrupção" como expectativa da Nvidia, Vera Rubin/Oracle, 10% de pré-mercado da CNN), (4) o que o comunicado não diz (motivo e investigação; suspeita não é condenação; silêncio não é prova), (5) o que observar no balanço de 17/11 (13h20 PT, cerca de 18h20 em Brasília; call 14h PT, 19h em Brasília) e antes de fechar contrato, com o canal China como fator externo (reportagem). Carimbo 11h10 (comunicado e CNN reconferidos: sem nome de CEO permanente). "Sem recomendação de compra ou venda" fica só depois do formulário. Volta à QA; NÃO publicada.
