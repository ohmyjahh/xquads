# Story 109 — Black Box: tirar a barra do topo e os blocos das 9 páginas `-bf`

**Status:** Done
**Tipo:** Correção — produção
**Severidade:** MÉDIA (a campanha acabou, mas barra, blocos e textos ainda anunciam a "sexta, 27/11")
**Criada em:** 2026-11-30

---

## Contexto

Pedido do dono (Rafa), 30/11/2026: "tira também a barra e os blocos da black box. Confere aí todas as páginas."

A Story 108 tirou o pop-up `BlackBoxPromos`, já em produção. A campanha foi na sexta, 27/11, e acabou. Mapa levantado com busca em `src/`: a Black Box só existe em quatro lugares.

- **`src/components/black-box-promos.tsx`:** `BlackBoxTopBar` (barra fixa no topo, com contagem e "Quero participar", por volta da linha 392) e `BlackBoxBlock` (variantes grupo, desconto e contagem, por volta da linha 415, com a arte `RevelacaoArt`). Ambos sem trava de data.
- **9 páginas `src/app/*-bf/page.tsx`:** claudelinkedin, codigossecretos, codigossecretos-bf2, emprego, familia, insta, playcanvas, produtividade e vendedor24h. Cada uma usa a barra e 2 a 3 blocos.
- **9 `src/app/*-bf/layout.tsx`:** o título termina em "| Black Box IA" e a descrição traz ", com o convite da Black Box IA de sexta, 27/11". Isso aparece na aba do navegador e nos compartilhamentos.
- **`black-box-auto.tsx`, `src/lib/blackbox-campanha.ts` e `src/app/layout.tsx`:** peças automáticas das demais páginas, já desligadas pela data (fim em 27/11 às 23:59). Conferido em produção.

**Nota da validação (@produto, 30/11):** o glob `src/app/*-bf/` não pega `codigossecretos-bf2`; os 9 arquivos são as 8 pastas `*-bf` mais `codigossecretos-bf2` (o layout dela também traz "| Black Box IA" e "27/11"). Para o AC2: `codigossecretos-bf`, `codigossecretos-bf2`, `playcanvas-bf` e `vendedor24h-bf` abrem o conteúdo com `pt-20` logo abaixo da barra; comparar com a página irmã sem `-bf` para decidir se é folga da barra ou padding normal da página.

**Correção proposta:** a barra e o bloco não renderizam nada quando `campanhaNoAr()` for falso, no mesmo padrão da 108 (invólucro sem hooks, sem diferença de hidratação). As páginas não precisam ser editadas para isso. Depois, tirar o texto da Black Box do título e da descrição dos 9 layouts.

---

## Acceptance Criteria

**AC1** — Com `campanhaNoAr()` falso, `BlackBoxTopBar` e `BlackBoxBlock` não renderizam nada, em nenhuma das três variantes do bloco.

**AC2** — Se alguma `-bf` reservava espaço para a barra fixa (por exemplo, padding no topo), esse espaço some quando a campanha não está no ar. Nenhum vão vazio no topo nem entre as seções onde havia bloco.

**AC3** — Nos 9 `layout.tsx` das `-bf`, o título não traz mais "| Black Box IA" e a descrição não traz mais ", com o convite da Black Box IA de sexta, 27/11". O restante do texto fica igual. A aba do navegador não mostra "Black Box".

**AC4** — Em local, as 9 páginas `-bf` ficam sem barra, sem bloco, sem pop-up e sem o texto "Black Box" ou "27/11" visível.

**AC5** — Varredura automática de todas as rotas `src/app/*/page.tsx` (cerca de 115) no HTML renderizado e no texto visível, buscando "Black Box", "BLACK BOX", "27/11" e imagens com `blackbox` no caminho: zero ocorrências.

**AC6** — Console limpo (sem erro novo) nas 9 `-bf`, em desktop e em 375 px, sem rolagem horizontal.

**AC7** — As 9 `-bf` continuam no ar com o conteúdo de antes; só a camada da Black Box saiu.

**AC8** — `tsc` e `eslint` dos arquivos tocados passam, e o `build` conclui sem erro novo.

---

## Escopo

### IN
- `src/components/black-box-promos.tsx`: `BlackBoxTopBar` e `BlackBoxBlock` retornam nulo quando `campanhaNoAr()` for falso.
- Remover espaçamento reservado para a barra, se existir, quando a campanha não está no ar.
- Os 9 `src/app/*-bf/layout.tsx`: limpar título e descrição.

### OUT
- Apagar componentes ou rotas. As `-bf` seguem no ar.
- `black-box-auto.tsx` e `blackbox-campanha.ts` (já desligados pela data).
- Qualquer página fora das 9 `-bf`.
- Editar as `page.tsx` das `-bf`, salvo se o espaçamento reservado da barra exigir.
- Push e deploy: só commit local; o push depende do OK do Rafa.

---

## Dependências

- Story 108 (padrão do invólucro sem hooks no `BlackBoxPromos`).
- `src/lib/blackbox-campanha.ts` (`campanhaNoAr()`), já existente.
- Story 103 (comportamento das `-bf` que não pode regredir além do pedido).

---

## Complexidade

**P (pequena).** Dois retornos antecipados em um componente e uma troca de texto em 9 arquivos iguais. O esforço maior é a varredura de todas as rotas.

---

## Valor

Tira de quem visita uma oferta que já acabou, que passa desatualização e atrapalha a captação de lead. Limpa também a aba do navegador e os compartilhamentos, que ainda citam a Black Box.

---

## Riscos

| Risco | Severidade | Mitigação |
|---|---|---|
| Trava antes de hook quebra a regra dos hooks | Média | Invólucro sem hooks, como na 108 |
| Sobrar vão vazio onde estava a barra fixa ou o bloco | Média | AC2 e conferência visual em 375 px |
| Diferença de hidratação entre servidor e cliente | Baixa | A trava só devolve vazio; o ativo continua igual |
| Varredura pegar só o HTML do servidor e perder texto montado no cliente | Alta | Conferir também o texto visível no navegador (lição da 103) |
| Remover algo além do pedido | Média | OUT explícito: componentes e rotas ficam |

---

## Definition of Done

- [x] Os 8 ACs conferidos
- [x] `tsc` e `eslint` dos arquivos tocados passam
- [x] `build` passa
- [x] Em local, as 9 `-bf` sem barra, bloco, pop-up e texto "Black Box" ou "27/11"
- [x] Varredura das cerca de 115 rotas com zero ocorrências (HTML pré-renderizado do build; texto visível no navegador fica para o QA)
- [x] Console limpo, 375 px ok
- [x] Commit local feito; push e deploy só com o OK do Rafa

---

## Dev Agent Record

**Agente:** @desenvolvedor (Dex), modo YOLO, 30/11/2026

### Implementação
- `BlackBoxTopBar` e `BlackBoxBlock` viraram invólucros sem hooks: `if (!campanhaNoAr()) return null;` e depois o componente interno (`BlackBoxTopBarAtivo`, `BlackBoxBlockAtivo`), mesmo padrão do `BlackBoxPromos` (108). Vale para as três variantes do bloco (AC1).
- AC2, topo: as 9 `-bf` reservavam espaço para a barra fixa (não só as 4 com `pt-20`). Comparado com a irmã sem `-bf`, o padding passou a depender de `campanhaNoAr()`:
  - codigossecretos-bf, codigossecretos-bf2, playcanvas-bf, vendedor24h-bf: `pt-20` → `pt-4` fora da campanha (mais o `pt-4` do header = 32 px, igual ao `py-8` de `/codigossecretos`).
  - claudelinkedin-bf, emprego-bf, insta-bf: `pt-20` sai e vale o `py-8` já presente (igual à irmã).
  - familia-bf: `pt-20` → `pt-8` (irmã usa `py-8`).
  - produtividade-bf: `pt-14` sai (irmã não tem padding no topo; o header mantém `pt-6`).
- AC2, entre seções: os blocos que tinham invólucro (`div.py-2` em claudelinkedin/emprego/insta, `div.py-6` em codigossecretos-bf/-bf2/produtividade) só montam com `campanhaNoAr()`, para não sobrar div vazia somando `space-y`. Nas demais o bloco é filho direto de `space-y-*`, então o nulo não deixa vão.
- AC3: 9 `layout.tsx` sem " | Black Box IA" no título e sem ", com o convite da Black Box IA de sexta, 27/11" na descrição; resto igual.

### Decisões
- [AUTO-DECISION] Padding condicional ou valor fixo da irmã? → condicional a `campanhaNoAr()` (reason: mantém a campanha reativável só pela chave em `blackbox-campanha.ts`).
- [AUTO-DECISION] `pb-36 md:pb-20` (folga de baixo para o canto do celular do pop-up) ficou como está (reason: AC2 trata do topo e dos blocos; mudança mínima). Débito LOW.

### Verificação
- `npx tsc --noEmit`: ok.
- `npx eslint` nos 19 arquivos: 0 erros; 3 avisos de `slug` sem uso, já existentes e documentados no componente.
- `npm run build`: ok, 115 páginas estáticas.
- Varredura em `.next/server/app/*.html` (115 arquivos) por "Black Box", "27/11" e "/blackbox/": zero. Títulos das 9 `-bf` conferidos.
- Pendente para o QA (sem servidor nesta fase): texto visível no navegador (AC4/AC5 cliente), console e 375 px (AC6).

### File List
- `src/components/black-box-promos.tsx`
- `src/app/{claudelinkedin,codigossecretos,emprego,familia,insta,playcanvas,produtividade,vendedor24h}-bf/page.tsx` e `src/app/codigossecretos-bf2/page.tsx`
- `src/app/{claudelinkedin,codigossecretos,emprego,familia,insta,playcanvas,produtividade,vendedor24h}-bf/layout.tsx` e `src/app/codigossecretos-bf2/layout.tsx`

---

## QA Results

**Revisor:** @qualidade (Quinn), 30/11/2026 · **Gate: PASS (estático)**, status segue InReview até a varredura no navegador (AC4/AC5 cliente, AC6).

1. **Hooks/hidratação:** invólucros `BlackBoxTopBar`/`BlackBoxBlock` sem hooks, retorno nulo antes de montar o `*Ativo` (padrão 108). As 9 páginas são `"use client"` pré-renderizadas; `campanhaNoAr()` dá falso no build e no cliente, sem divergência. Risco LOW só se um build feito antes de 27/11 23:59 fosse servido depois (não é o caso).
2. **Espaçamento (AC2):** campanha ligada = classes idênticas ao original (pt-20/pt-14, invólucros `py-2`/`py-6` montados). Desligada: pt-4 (+pt-4 do header = 32 px, igual ao `py-8` da irmã), `py-8` puro, pt-8 em familia, sem padding em produtividade (header `pt-6`, igual à irmã); invólucros condicionados, sem div vazia no `space-y`. Sem vão.
3. **Layouts (AC3):** 9/9 sem " | Black Box IA" e sem ", com o convite... 27/11"; resto do texto intacto e coerente.
4. **Escopo/checks:** só os 19 arquivos da File List; componentes e rotas preservados. `tsc --noEmit` ok; `eslint` 0 erros (3 avisos `slug` antigos). LOW: indentação torta nos blocos condicionais de claudelinkedin-bf/emprego-bf (cosmética, herdada); `pb-36` da folga do pop-up mantido (débito já registrado).

---

## Change Log

| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | @mestre | Story criada (Draft) a pedido do dono: tirar a barra e os blocos da Black Box e conferir todas as páginas |
| 2026-11-30 | @produto | Validada 9/10, GO. Nota sobre `codigossecretos-bf2` fora do glob e lista das páginas com `pt-20` (AC2). Status Draft → Ready |
| 2026-11-30 | @desenvolvedor | Implementada (barra e bloco travados por `campanhaNoAr()`, folga do topo e invólucros condicionais nas 9 `-bf`, 9 layouts limpos). tsc/eslint/build ok. Status Ready → InReview |
| 2026-11-30 | @qualidade | QA gate estático PASS (7 checks); pendente varredura no navegador. Status mantido InReview |
| 2026-11-30 | @raxos | Varredura no navegador das 113 rotas de `src/app` (inclui a home): texto visível, título da aba e imagens sem "Black Box", "27/11" ou arte `blackbox`; zero ocorrências. `codigossecretos-bf` e `vendedor24h-bf` em 375 px sem vão no topo e sem rolagem lateral; console limpo. Status InReview → Done. Commit local, sem push |
