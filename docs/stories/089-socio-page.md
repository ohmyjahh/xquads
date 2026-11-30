# Story 089 - Página /socio: regras e prompt do agente que responde, registra e escala

**Status:** Cancelada pelo Rafa em 11/11/2026 (vídeo do Jarvis cancelado). QA PASS na versão `fd221d400530`, mas a página NÃO será publicada. Código parado em `src/app/socio/page.tsx`, sem commit.
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-11
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (11/11/2026) para o time do Instagram: isca do vídeo SÓCIO (`projetos/instagram/roteiros/2026-11-11-agente-jarvis.md`, seção 5). Slug `socio` (o briefing sugeria outro; o Alfa pediu `socio`). Livre em `src/app`. **Preview apenas:** a publicação o Alfa libera quando o Rafa marcar o post. Sem teste de cadastro (decisão do Rafa). Regra dos alertas: tudo que é alerta, custo ou limite fica atrás do formulário, abrindo o conteúdo liberado.

### Verificação da fonte (conferida em 11/11/2026)

| Item | Valor conferido | Fonte |
|---|---|---|
| Janela de 24 h do WhatsApp | cronômetro de 24 h que começa quando o usuário escreve; fora dela só templates pré-aprovados | Meta, `whatsapp/messages/send-messages` (lido em 10/11) |
| Templates | "the only type of message that can be sent … outside of a customer service window" | Meta, `whatsapp/templates/overview` (lido em 10/11) |
| Vídeo de referência | encenação do criador; link 200 | instagram.com/p/Dfkt52lBqrn |

**Fora da página de propósito:** os números da encenação (31 perguntas, 14 membros, 162, 61, 15%, US$ 2.000, "Azaris"), o nome "Jarvis" e qualquer resultado. O alerta diz que a história é encenação.

### Escolhas de copy
- O prompt e as regras são texto meu a partir dos bullets do briefing (escalonamento, desconto, relatório de 3 linhas, registro, o que não faz). O prompt traz placeholders `[VALOR LIMITE]` e `[PERCENTUAL MÁXIMO]%`: nenhum valor fixo.
- Antes do gate: selo, título, subtítulo, 4 cards e formulário. Nada de "o que ele não faz", limites ou avisos.
- Depois do gate: alertas primeiro, regras de escalonamento, prompt, fontes. Cor `#818CF8`.
- Título do briefing ("toca o negócio por 5 dias") trocado por "responde e registra e só te chama se for grande": sem promessa de tempo nem de resultado.
- Termos oficiais do WhatsApp Business para IA não lidos: o alerta manda conferir.

### Sobreposição
`/agenda` (agente de agendamento de clínica) é parente, mas tema e prompt são outros. Nenhuma isca de agente de operação/escalonamento. Sem duplicação.

### Acceptance Criteria
- [ ] AC1 rota `/socio` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é desenvolvedor
- [ ] AC3 antes do gate: nenhum alerta, limite, proibição ou bloco amarelo
- [ ] AC4 `LeadGate` com `source="socio-page"` e 5 campos
- [ ] AC5 alerta primeiro depois do gate, dizendo que a história do vídeo é encenação
- [ ] AC6 prompt com botão de copiar (try/catch), com escalonamento, regra de desconto, o que não faz e relatório de 3 linhas
- [ ] AC7 nenhum número da encenação nem promessa de resultado
- [ ] AC8 fatos do WhatsApp batem com a fonte; links 200
- [ ] AC9 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC10 `SalesCta` com `utmContent="socio"` e assinatura `@rafa.grandi`
- [ ] AC11 sem travessão

## Escopo
IN: `src/app/socio/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas.

## Riscos
Agente com decisão de dinheiro; prompt não testado; política do WhatsApp para IA não lida.

## DoD
AC1 a AC11, QA PASS, OK de publicação do Alfa/Rafa.

## File List
- `src/app/socio/page.tsx`
- `docs/stories/089-socio-page.md`

## Change Log
- 2026-11-11: story criada e página implementada (Diego). Não publicada.
- 2026-11-11: QA PASS; ajuste S1 (baixo): histórico de descontos só como referência, sempre dentro de [PERCENTUAL MÁXIMO]%. Aguardando re-checagem do delta.
- 2026-11-11: o Rafa cancelou o vídeo do Jarvis (via Alfa). Story marcada como cancelada; nada commitado nem publicado. Não commitar `src/app/socio` nem esta story sem novo pedido.
