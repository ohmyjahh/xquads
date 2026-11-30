# Story 108 — Black Box: tirar o pop-up que ainda abre nas 9 páginas `-bf`

**Status:** Done
**Tipo:** Correção — produção
**Severidade:** MÉDIA (a campanha acabou, mas o modal "SEXTA, 27/11" ainda abre em 9 páginas)
**Criada em:** 2026-11-30

---

## Contexto

Pedido do dono (Rafa), 30/11/2026: "pode retirar o pop-up da blackbox".

A campanha Black Box foi na sexta, 27/11. Diagnóstico conferido em produção hoje:

- **Já sumiu sozinho:** o pop-up e a faixa automáticos das cerca de 100 páginas
  (`src/components/black-box-auto.tsx` + `src/lib/blackbox-campanha.ts`, com `FIM_DA_CAMPANHA`
  em 27/11 às 23:59). Conferido em `www.sowsales.com.br/xquads/insta`: sem pop-up.
- **Continua abrindo:** o pop-up das 9 páginas `-bf` (as de `ROTAS_EXCLUIDAS`). Elas renderizam
  `<BlackBoxPromos slug={SLUG} />` (`src/components/black-box-promos.tsx`, por volta da linha 276),
  que **não tem trava de data**. Gatilhos: tempo (6 s), rolagem (60%), saída do mouse e um
  cantinho no celular. Conferido em `www.sowsales.com.br/xquads/insta-bf`: o modal
  "SEXTA, 27/11 · BLACK BOX IA" abre.

**Correção proposta:** o `BlackBoxPromos` (modal e canto do celular) não renderiza nada quando
`campanhaNoAr()` de `src/lib/blackbox-campanha.ts` for falso. Uma mudança só, no componente. As 9
páginas não são editadas e o controle da data continua num lugar só.

---

## Acceptance Criteria

**AC1** — Com `campanhaNoAr()` falso, o `BlackBoxPromos` não renderiza nada: nem o modal, nem o
canto do celular, em nenhum dos quatro gatilhos (tempo, rolagem, saída do mouse, celular).

**AC2** — Em `/xquads/insta-bf` e em mais uma página `-bf`, aberta por 10 s, rolada até o fim e com
o cursor levado para fora da janela, nenhum modal aparece.

**AC3** — Nas mesmas duas páginas com janela de 375 px, o canto do celular também não aparece.

**AC4** — O console fica limpo (sem erro novo) nas duas páginas, em desktop e em 375 px.

**AC5** — A barra do topo (`BlackBoxTopBar`) e os blocos dentro do conteúdo (`BlackBoxBlock`) das
`-bf` continuam como estavam.

**AC6** — Nenhuma das 9 páginas `-bf` foi editada; só o componente `black-box-promos.tsx` mudou.

**AC7** — `tsc` e `eslint` do arquivo alterado passam, e o `build` conclui sem erro novo.

---

## Escopo

### IN
- `src/components/black-box-promos.tsx`: não renderizar quando `campanhaNoAr()` for falso.

### OUT
- `BlackBoxTopBar` e `BlackBoxBlock`: a barra do topo e os blocos das `-bf` ficam como estão. O
  dono pediu só o pop-up.
- `src/components/black-box-auto.tsx` (já some sozinho pela data).
- A LP `raxo.com.br/blackbox` (já sem pop-up) e qualquer outra página.
- Editar as 9 páginas `-bf`, mudar arte, texto ou link.
- Push e deploy: só commit local; o push depende do OK do Rafa.

---

## Dependências

- `src/lib/blackbox-campanha.ts` (`campanhaNoAr()` e `FIM_DA_CAMPANHA`), já existente e já em uso
  pelo automático.
- Story 103 (comportamento do pop-up e das `-bf` que não pode regredir além do pedido).
- `src/components/black-box-auto.tsx` também usa `BlackBoxPromos` (com `somenteTempo`). Ele já é barrado
  pela data, então a trava nova não muda nada nele; só conferir que continua sem erro.

---

## Complexidade

**P (pequena).** Uma condição de retorno antecipado em um componente. Cuidado único: respeitar a
ordem dos hooks do React (a trava não pode vir antes de um hook, nem criar hooks condicionais).

---

## Valor

Tira da frente de quem visita uma oferta que já acabou ("Sexta, 27/11"), o que passa
desatualização e atrapalha a captação de lead nas 9 páginas. Mantém a data controlada num lugar só.

---

## Riscos

| Risco | Severidade | Mitigação |
|---|---|---|
| Trava antes de hook quebra a regra dos hooks | Média | Chamar os hooks normalmente e barrar só o retorno do JSX, ou separar em componente interno |
| Remover mais do que o pedido (barra e blocos) | Média | AC5 e OUT explícitos |
| Texto "SEXTA, 27/11" ainda visível na barra/blocos das `-bf` | Baixa | Conhecido e fora do pedido; sinalizar ao dono como possível próximo passo |
| Verificar só a presença do nó e não o comportamento | Alta | Lição da 103: abrir, rolar, tirar o cursor e medir em 375 px |

---

## Definition of Done

- [x] Os 7 ACs conferidos (AC2–AC4 no navegador pelo orquestrador em 30/11)
- [x] `tsc` e `eslint` do arquivo passam
- [x] `build` passa
- [x] Em local, `/xquads/insta-bf` e mais uma `-bf` ficam 10 s abertas, rolam até o fim e não mostram modal nem o canto no celular (375 px)
- [x] Console limpo
- [x] Commit local feito; push e deploy só com o OK do Rafa

---

## Dev Agent Record

**Agente:** @desenvolvedor (Dex) · **Modo:** YOLO · **Data:** 2026-11-30

### Implementação
- `BlackBoxPromos` virou um invólucro sem hooks: `if (!campanhaNoAr()) return null;` e, no ar,
  renderiza o novo `BlackBoxPromosAtivo` (o corpo antigo, intacto, com todos os hooks e gatilhos).
  Fora da campanha nada monta: sem modal, sem canto do celular, sem timer nem listeners.
- Ordem dos hooks preservada (o retorno antecipado fica num componente sem hooks).
- Hidratação: o componente interno não gera DOM no primeiro render (modal fechado, canto oculto),
  então servidor e cliente produzem o mesmo vazio mesmo se discordarem da data.
- `black-box-auto.tsx` segue igual (já barrado pela data); `BlackBoxTopBar`, `BlackBoxBlock` e as 9 `-bf` não foram tocados.

### Decisões
- [AUTO-DECISION] Trava no render ou dentro dos efeitos? → invólucro sem hooks (reason: um ponto só, desmonta todos os listeners, zero risco à regra dos hooks).

### Validação
- `npx tsc --noEmit`: OK.
- `npx eslint src/components/black-box-promos.tsx`: 0 erros; 3 warnings de `slug` não usado, já existentes antes (PromoModal, TopBar, Block).
- `npm run build`: OK.
- Teste no navegador (AC2–AC4) não executado: sem servidor de dev nesta sessão, fica para o QA.

### File List
- `src/components/black-box-promos.tsx` (modificado)

## Change Log

| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | @mestre | Story criada (Draft) a pedido do dono: tirar o pop-up que ainda abre nas `-bf` |
| 2026-11-30 | @produto | Validada 9/10 (GO). Ajuste: dependência do `black-box-auto.tsx`, que também usa `BlackBoxPromos`. Status Draft → Ready |
| 2026-11-30 | @desenvolvedor | Trava `campanhaNoAr()` no `BlackBoxPromos` via invólucro; tsc/eslint/build OK. Status Ready → InReview |

## QA Results

**Revisor:** @qualidade (Quinn) · **Data:** 2026-11-30 · **Escopo:** revisão de código + tsc/eslint (build e navegador ficam com o orquestrador)

**Verdict: PASS (código)**, com AC2–AC4 pendentes do teste no navegador. Status mantido em InReview até esse teste.

| # | Check | Resultado |
|---|---|---|
| 1 | Code review | OK. `BlackBoxPromos` virou invólucro sem hooks (`if (!campanhaNoAr()) return null`); o corpo antigo foi para `BlackBoxPromosAtivo` sem alteração de lógica. Tipo extraído em `BlackBoxPromosProps`, defaults preservados (6000 / false). |
| 2 | Testes | `npx tsc --noEmit` = 0 erros. `npx eslint` do arquivo = 0 erros, 3 warnings de `slug` não usado (linhas 198, 392, 415), já existentes antes (PromoModal, TopBar, Block). Sem testes unitários no projeto para o componente. |
| 3 | ACs | AC1 OK no código: fora da campanha nada monta (sem modal, canto, timer nem listeners de scroll/mouseout). AC5 OK: `BlackBoxTopBar` e `BlackBoxBlock` intocados. AC6 OK: `git diff --stat` = só `src/components/black-box-promos.tsx`. AC7: tsc/eslint OK; build não rodado por mim (orientação). AC2–AC4: pendentes no navegador. |
| 4 | Regressões | Ordem dos hooks: OK, o retorno antecipado fica num componente sem hooks, então nenhum hook condicional. `black-box-auto.tsx`: segue correto; ele já barra por `useSyncExternalStore(campanhaNoAr)` antes de montar `BlackBoxPromos`, a trava nova é redundante e inofensiva ali; props (`slug`, `delayMs`, `somenteTempo`) compatíveis. Consumidores: as 9 `-bf` + `black-box-auto.tsx`, nenhum editado. |
| 5 | Performance | Melhora: fora da campanha não registra timer nem listeners. |
| 6 | Segurança | Sem superfície nova. |
| 7 | Hidratação / docs | Sem diferença de hidratação: no primeiro render o interno retorna vazio (`modal=null` → `PromoModal` faz `if (!open) return null`; `corner=false`), então servidor (incluindo página estática gerada no build) e cliente produzem o mesmo vazio mesmo se discordarem da data. JSDoc atualizado explicando a trava. |

**Observações (não bloqueiam):**
- [LOW] O texto "sexta, 27/11" segue na `BlackBoxTopBar` e nos blocos das `-bf`; fora do escopo pedido (já listado nos Riscos), vale sinalizar ao dono.
- [LOW] `ATIVA = true` em `blackbox-campanha.ts` continua; a data já desliga tudo. Opcional pôr `false` numa próxima story.

**Para fechar (orquestrador):** AC2–AC4 no navegador (`/xquads/insta-bf` + outra `-bf`, 10 s, rolar ao fim, cursor para fora, 375 px, console limpo) e build. Com isso OK, status → Done.
| 2026-11-30 | @raxos | Teste no navegador: `/insta-bf` (desktop) e `/familia-bf` (375 px) abertas 10 s, rolagem até o fim e saída do mouse simulada: nenhum modal nem canto; só a barra do topo (fora do escopo). Console limpo. Status InReview → Done. Commit local, sem push |
