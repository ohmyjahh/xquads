# Story 092 - Página /hooks: 12 hooks de antecipação em 3 famílias

**Status:** Cancelada pelo Rafa em 12/11/2026 (vídeo HOOKS cancelado: "não tem nada a ver com o nosso nicho, que é a inteligência artificial"). QA PASS na versão `a5010fbe71c5`, mas a página NÃO sobe. Fica em preview, sem commit.
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-12
**Implementa:** Diego (dev de funil). **QA:** QA – Funis de isca (quem implementa não aprova).

## Descrição

Pedido do Alfa (12/11/2026) para o time do Instagram: isca do vídeo HOOKS (`projetos/instagram/roteiros/2026-11-12-hooks-antecipacao.md`, seção 5). Palavra HOOKS, slug `hooks` (o briefing sugeria `hooks-antecipacao`; o Alfa pediu `hooks`). Livre em `src/app`. **Preview apenas.** Sem teste de cadastro. Alertas só depois do formulário.

### Fonte
O briefing diz: "Nada aqui é dado de plataforma: é mecânica de atenção e produção nossa. Não citar estudos sem ter o estudo." Nenhum estudo, número de retenção ou promessa de views na página. Não há fonte externa a verificar; os 12 hooks são **texto de produção nossa**.

### Os 12 hooks
- 6 vêm do briefing (impressora e suporte, prompt que quebra o agente, tela travando na renderização, robô derrubando a peça, braço robótico e copo, drone pousando).
- 6 são texto meu no mesmo molde (gráfico estourando a escala, robô aspirador na escada, prensa gigante sobre o chip, botão de deploy gigante, robô de armazém empilhando, machado gigante na pedra).
- Distribuídos em 3 famílias de 4: objeto preso, objeto caindo, objeto gigante. Cada hook traz a fala e uma cena sugerida segura (3D, brinquedo, ambiente controlado), com botão de copiar, mais "Copiar os 12".
- O hook do machado vem do roteiro (escultura gigante em 3D, sem ninguém em risco).

### Escolhas de copy
- Antes do gate: selo "12 hooks de antecipação", título, subtítulo, 4 cards e formulário. Nada de "não prometemos", "licença" ou "segurança" antes do gate.
- Depois do gate, primeiro bloco = alertas (hook não garante view, hooks são modelos não testados, clipes seus ou licenciados e nada encenado como acidente real). Depois: os 12 hooks, a regra de encaixe (1 a 3 s, corte seco), o teste dos 3 segundos.
- Cor `#FB7185`.

### Sobreposição
Nenhuma isca de hooks de vídeo. Sem duplicação.

### Acceptance Criteria
- [ ] AC1 rota `/hooks` sem erro de build nem de console
- [ ] AC2 linguagem de quem não é desenvolvedor
- [ ] AC3 antes do gate: nenhum alerta, aviso, bloco amarelo ou "não prometemos"
- [ ] AC4 `LeadGate` com `source="hooks-page"` e 5 campos
- [ ] AC5 alerta é o primeiro bloco depois do gate
- [ ] AC6 exatamente 12 hooks, em 3 famílias de 4, cada um com botão de copiar, mais "Copiar os 12" (try/catch com aviso de falha)
- [ ] AC7 regra de encaixe e teste dos 3 segundos presentes
- [ ] AC8 nenhum estudo, número de retenção ou promessa de views; clipes de terceiros não reaproveitados
- [ ] AC9 localhost destravado com "PRÉVIA LOCAL"
- [ ] AC10 `SalesCta` com `utmContent="hooks"` e assinatura `@rafa.grandi`
- [ ] AC11 sem travessão

## Escopo
IN: `src/app/hooks/page.tsx`. OUT: componentes compartilhados, `/api/leads`, config, layout, automações, outras páginas.

## Riscos
Hooks não testados em vídeo real; 6 dos 12 são texto meu, o Rafa aprova na prévia; cenas sugeridas devem ser gravadas com segurança.

## DoD
AC1 a AC11, QA PASS, OK de publicação do Alfa/Rafa.

## File List
- `src/app/hooks/page.tsx`
- `docs/stories/092-hooks-page.md`

## Change Log
- 2026-11-12: story criada e página implementada (Diego). Não publicada.
- 2026-11-12: o Rafa cancelou o vídeo HOOKS (via Alfa). Story marcada como cancelada; nada commitado nem publicado. Não commitar `src/app/hooks` nem esta story sem novo pedido.
