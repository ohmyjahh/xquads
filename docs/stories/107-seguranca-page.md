# Story 107: Página /seguranca, um prompt geral para auditar a segurança do app feito com vibe code

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-11-30

---

## Descrição

Rafa publicou um reel (45 s, `https://www.instagram.com/p/DgKzRTctIUW/`) alertando quem criou um app com vibe code
sobre 14 pontos de segurança que alguém de má-fé poderia explorar. A legenda do post diz: "Comenta 'Segurança' que eu te
envio o prompt pra deixar teu app 100% seguro!". O pedido do dono: uma página com o tema do vídeo e **um prompt geral de
segurança** para a pessoa rodar no app dela. A rota é `/seguranca`.

A página é uma isca no padrão das demais do projeto: topo livre e educativo, e o conteúdo principal (o prompt de
auditoria) atrás do `LeadGate`. O molde estrutural é `src/app/appseguro/page.tsx` (mesmo tema) e
`src/app/social/page.tsx` (CopyButton, gate, prévia local).

### O que o vídeo diz (transcrição conferida com Whisper)

> "Quer dizer que você criou um app com VibeCode? E se eu digitar barra admin, mudar o ID na URL, ou encontrar sua chave
> de API no teu navegador front-end, forçar uma alteração de preço dentro do teu aplicativo, criar um pedido totalmente
> falso, simular um pagamento fake, usar o mesmo cupom 100 vezes, me dar o acesso ao admin pela tua interface de login,
> descobrir o teu código de autenticação do teu admin, pedir pra tua IA ignorar todas as instruções de segurança do teu
> código, colocar um script maléfico no meio do meu nome de usuário, enviar um arquivo pro teu aplicativo que não é
> foto, encontrar o teu .env no teu git, mandar uma consulta direto no teu banco de dados. Eu não vou fazer isso, eu sou
> teu brother, mas alguém vai. Então se você cria um aplicativo, você precisa se preocupar com a parte de segurança
> dele. Quer um prompt pra auditar esses 14 pontos que eu falei dentro do teu aplicativo? Comenta aqui, segurança, que
> eu vou te enviar."

### Os 14 pontos (frase do vídeo, nome técnico, o que a auditoria verifica)

| # | No vídeo | Nome técnico | Foco da auditoria |
|---|---|---|---|
| 1 | Digitar /admin | Rota de admin exposta | Checagem de papel feita no servidor, não só escondendo o botão |
| 2 | Mudar o ID na URL | IDOR (falha de autorização por objeto) | O servidor confere se o recurso pertence a quem pediu |
| 3 | Chave de API no front-end | Segredo exposto no bundle/navegador | Chaves privadas fora do código do cliente |
| 4 | Forçar alteração de preço | Preço/total confiado ao cliente | Valor recalculado no servidor a partir do catálogo |
| 5 | Pedido totalmente falso | Criação de pedido sem validação de servidor | Dono, itens, estoque e estado validados no servidor |
| 6 | Pagamento fake | Webhook sem verificação de assinatura / status confiado ao cliente | Assinatura do webhook verificada; status só muda via provedor |
| 7 | Mesmo cupom 100 vezes | Falta de limite de uso, idempotência e race condition | Limite por cupom e por usuário, operação atômica |
| 8 | Acesso ao admin pela tela de login | Bypass de login | Injeção, elevação de papel no cadastro, papel vindo do cliente |
| 9 | Descobrir o código de autenticação do admin | Credencial fraca / sem limite de tentativas | Força bruta, falta de 2FA, segredo previsível |
| 10 | Pedir pra IA ignorar as instruções | Prompt injection na feature de IA | Separação entre instrução e entrada, limites do que a IA pode fazer |
| 11 | Script no nome de usuário | XSS armazenado | Escape de saída, sanitização, política de conteúdo |
| 12 | Arquivo que não é foto | Upload sem validação | Tipo, tamanho e conteúdo checados no servidor |
| 13 | .env no git | Segredo versionado | `.gitignore`, histórico do repositório, rotação de chaves |
| 14 | Consulta direto no banco | Banco exposto | RLS/regras ausentes, chave `service_role` no cliente, SQL injection |

### O que a página entrega

- **Topo livre e educativo:** badge, título no gancho do vídeo (ex.: "Criou um app com vibe code?") e os 14 pontos como
  cards curtos, cada um com a frase do vídeo, o que é e por que é perigoso. **Só risco e defesa, sem passo a passo de
  ataque.**
- **Conteúdo atrás do `LeadGate`** (`source="seguranca-page"`): **um prompt geral de segurança** copiável (CopyButton),
  para colar no Claude Code, Cursor ou similar com o projeto aberto. O prompt:
  - é uma auditoria **defensiva do PRÓPRIO app** da pessoa;
  - cobre os 14 pontos, um bloco por ponto com o que verificar;
  - trabalha a partir do código real e pede o arquivo quando faltar contexto, sem chutar;
  - devolve um relatório com severidade (crítico, alto, médio, baixo), arquivo e linha, explicação simples e a
    correção;
  - **não aplica mudança sem a pessoa aprovar**, e corrige um item por vez, começando pelos críticos;
  - ao final, sugere como testar cada correção no próprio app (ambiente local ou de teste) e entrega um checklist para
    rodar de novo antes de cada publicação;
  - funciona em qualquer stack (Supabase, Firebase, Next, etc.), citando exemplos sem depender de uma.
- **Bloco curto "Como usar":** abrir o projeto no Claude Code/Cursor, colar o prompt, ler o relatório, aprovar as
  correções uma a uma, rodar de novo.
- **`SalesCta`** com `utmContent="seguranca"` e rodapé `@rafa.grandi`.
- **`const ACCENT` próprio**, diferente do `#EF4444` da `/appseguro` (sugestão: `#F97316`).

### Decisões automáticas

- [AUTO-DECISION] Frase de promessa "100% seguro" da legenda → não repetir na página (reason: nenhuma auditoria
  garante segurança total; a página promete achar e corrigir falhas conhecidas, não imunidade).
- [AUTO-DECISION] Tom dos cards → defesa e consequência, sem instruir como explorar (reason: público é quem constrói o
  app; o conteúdo de ataque passo a passo não agrega e é risco).
- [AUTO-DECISION] Aviso antes do gate → uma linha curta (padrão das Stories 104 e 106): rodar o prompt só no próprio
  projeto e, de preferência, em ambiente local ou de teste (reason: evita uso em app de terceiros e correção direto em
  produção).
- [AUTO-DECISION] Sem download (reason: pedido do dono; o prompt é copiável na própria página).

---

## Acceptance Criteria

**AC1:** Existe a rota `/seguranca` (`src/app/seguranca/page.tsx`, `"use client"`), renderizando sem erro próprio no
console, em modo standalone automático (a rota não está em `isDashboardRoute` do `app-shell.tsx`), sem editar o `app-shell`.

**AC2:** O conteúdo principal (prompt, "Como usar") fica atrás do `LeadGate`, com `source="seguranca-page"`.

**AC3:** O formulário traz os cinco campos do padrão atual do `LeadGate`.

**AC4:** Em `localhost` o conteúdo aparece destravado, com a tarja "PRÉVIA LOCAL".

**AC5:** A página define `const ACCENT` próprio e diferente do `#EF4444` da `/appseguro` (sugestão `#F97316`), com
texto legível sobre ele nos botões.

**AC6:** O topo livre traz badge, título no gancho do vídeo e **os 14 pontos como cards curtos**, na ordem do vídeo.
Cada card tem a frase do vídeo, o que é e por que é perigoso, conforme a tabela da Descrição.

**AC7:** Os cards descrevem apenas risco e defesa. Não há passo a passo de ataque, payload pronto, comando de
exploração nem instrução para atacar app de terceiros.

**AC8:** Um único aviso curto, de uma linha, aparece antes do gate: usar o prompt só no próprio projeto, de preferência
em ambiente local ou de teste. Sem outros avisos soltos antes do formulário.

**AC9:** Atrás do gate há **um único prompt geral** de segurança, copiável por `CopyButton` (com `try/catch` e aviso
visível em caso de falha, como em `/social`), que copia o texto inteiro.

**AC10:** O prompt é uma auditoria defensiva do próprio app e contém **um bloco por ponto, cobrindo os 14**, cada um
com o que verificar (conforme a coluna "Foco da auditoria").

**AC11:** O prompt manda trabalhar a partir do código real, pedir o arquivo quando faltar contexto e não inventar
achados que não consegue sustentar com o código.

**AC12:** O prompt exige relatório com, para cada achado: severidade (crítico, alto, médio, baixo), arquivo e linha,
explicação em linguagem simples e a correção proposta.

**AC13:** O prompt proíbe aplicar qualquer mudança sem aprovação da pessoa e manda corrigir **um item por vez,
começando pelos críticos**.

**AC14:** O prompt, ao final, sugere como testar cada correção no próprio app (ambiente local ou de teste) e entrega um
checklist para rodar de novo antes de cada publicação.

**AC15:** O prompt funciona em qualquer stack: cita exemplos de mais de uma tecnologia (ex.: Supabase RLS, regras do
Firebase, rotas do Next) sem depender de uma só.

**AC16:** O prompt não pede nem aceita colar segredos reais no chat; ao achar chave exposta, manda trocar (rotacionar)
a chave e não repeti-la no relatório.

**AC17:** Há bloco curto "Como usar" com os cinco passos: abrir o projeto no Claude Code/Cursor, colar o prompt, ler o
relatório, aprovar as correções uma a uma, rodar de novo.

**AC18:** A página não promete "100% seguro" nem imunidade; afirma que a auditoria ajuda a achar e corrigir falhas
comuns e não substitui revisão profissional em app com dados sensíveis ou pagamentos.

**AC19:** Zero travessão (—) em todo o texto e no prompt. Verificável por `grep -n "—" src/app/seguranca/page.tsx` sem
resultado.

**AC20:** `SalesCta` com `utmContent="seguranca"` e assinatura `@rafa.grandi`.

**AC21:** Layout sem rolagem lateral e legível em 375 px de largura.

**AC22:** A `/appseguro` e as demais páginas ficam intactas (nenhum outro arquivo alterado).

---

## Escopo

### IN
- `src/app/seguranca/page.tsx`

### OUT
- Alterar a `/appseguro` ou qualquer outra página
- Alterar componentes compartilhados (`LeadGate`, `SalesCta`, hooks), `/api/leads`, layout ou `app-shell.tsx`
- Passo a passo de ataque, payloads de exploração, instruções para testar app de terceiros
- Download de arquivo (o prompt é copiado na própria página)
- Prometer "100% seguro" ou qualquer resultado garantido
- Executar o prompt ou auditar o código de quem usa (a página só entrega o texto)
- Commit com push, deploy (só commit local; push somente com o OK explícito do Rafa)

---

## Dependências

- Padrões existentes: `src/app/appseguro/page.tsx` (tema), `src/app/social/page.tsx` (CopyButton, gate, prévia local)
- Componentes compartilhados já existentes: `LeadGate`, `SalesCta`
- Endpoint de leads existente (`/api/leads`), sem alteração
- Story 106 como referência de formato e de padrão de aviso único (Story 104)

---

## Complexidade

**M (3 pontos).** Arquivo único novo, de molde conhecido. O esforço está no conteúdo: 14 cards e um prompt longo,
coerente e cobrindo os 14 pontos sem virar manual de ataque.

---

## Valor

Captura leads de quem constrói apps com vibe code, público central do Rafa, com uma isca útil e verificável que
responde ao "Comenta Segurança" do reel. Também reduz risco real para quem usa a página: apps com preço no cliente,
chaves expostas e banco aberto são o erro mais comum desse público.

---

## Riscos

| Risco | Severidade | Mitigação |
|---|---|---|
| Página virar guia de ataque | **Alta** | AC7 e OUT: só risco e defesa; o prompt audita o próprio app |
| Prompt aplicar mudanças sozinho e quebrar o app | **Alta** | AC13: nada sem aprovação, um item por vez; AC8 recomenda ambiente local |
| Pessoa colar segredo real no chat ou o relatório repetir a chave | **Alta** | AC16: pedir rotação e não repetir segredos |
| Promessa de "100% seguro" gerar falsa sensação de segurança | Média | AC18: sem promessa, página avisa os limites |
| Prompt muito longo e genérico, sem achar nada útil | Média | AC10 a AC12: um bloco por ponto, evidência em arquivo e linha, sem chute |
| Sobreposição com a `/appseguro` | Média | AC5 e OUT: accent próprio, conteúdo próprio, página antiga intacta |
| Prompt com travessão | Baixa | AC19: grep obrigatório na DoD |
| Texto estourar em tela pequena | Baixa | AC21: conferência em 375 px |

---

## Definition of Done

- [x] Os 22 ACs conferidos
- [x] `grep -n "—" src/app/seguranca/page.tsx` sem resultado
- [x] `npm run build` passa e `/seguranca` aparece na lista de rotas
- [x] Lint do arquivo novo sem erro (`npx eslint src/app/seguranca/page.tsx`)
- [x] Página abre em `localhost:3001/xquads/seguranca` sem erro de console
- [x] `LeadGate` bloqueia fora do localhost e libera após o cadastro (bloqueio conferido pelo IP da rede; liberação é o fluxo padrão do componente, sem lead de teste enviado)
- [x] Botão de copiar copia o prompt inteiro (conferir os 14 blocos no texto copiado)
- [x] Layout conferido em 375 px, sem rolagem lateral
- [x] Nenhum arquivo fora de `src/app/seguranca/page.tsx` alterado
- [x] Commit local feito; push e deploy só com o OK do Rafa

---

## Dev Agent Record

**Agente:** @desenvolvedor (Dex), modo YOLO, 2026-11-30

### File List
- `src/app/seguranca/page.tsx` (novo)

### Decisões (IDS)
- REUSE: `LeadGate`, `hasCapturedLead`, `SalesCta` sem alteração.
- ADAPT: padrão de `CopyButton` com `try/catch` e aviso de erro e prévia local via `useSyncExternalStore`, copiados de `src/app/social/page.tsx` para dentro da página (sem componente compartilhado novo).
- CREATE: conteúdo próprio (14 cards, prompt geral, "Como usar"). Estrutura e tema seguem `src/app/appseguro/page.tsx`, que não foi alterada.
- [AUTO-DECISION] Cor do texto sobre o ACCENT `#F97316` → `#1f0d00` (reason: contraste alto, legível no botão do gate e no botão de copiar).
- [AUTO-DECISION] Aviso de limites (AC18) → nota curta abaixo dos 14 cards e frase final no próprio prompt (reason: AC8 pede um único aviso de uma linha logo antes do gate).

### Verificação
- `npx tsc --noEmit`: OK
- `npx eslint src/app/seguranca/page.tsx`: OK
- `npm run build`: OK, rota `/seguranca` listada (estática)
- `grep -n "—"` no arquivo: sem resultado
- Pendente para QA no navegador: console, gate fora do localhost, cópia do prompt inteiro, layout em 375 px.

## QA Results

**Revisor:** @qualidade (Quinn), 2026-11-30 · **Veredito: PASS** (pendente só a conferência no navegador feita pelo orquestrador)

### 7 checks
1. **Código:** segue o molde da `/appseguro` (LeadGate `source="seguranca-page"`, `SalesCta utmContent="seguranca"`, accent próprio `#F97316` com texto `#1f0d00`) e da `/social` (CopyButton com `try/catch` e aviso visível, prévia local via `useSyncExternalStore`). OK.
2. **Testes/estático:** `npx tsc --noEmit` OK; `npx eslint src/app/seguranca/page.tsx` OK; `grep "—"` sem resultado; `grep "100%"` sem resultado. Build não rodado por instrução (dev já registrou OK).
3. **ACs:** AC1 a AC20 e AC22 conferidos no código. Prompt (linhas 106 a 216) tem os 14 blocos na ordem do vídeo, cada um alinhado à coluna "Foco da auditoria"; código real e "a confirmar" sem chute (AC11); relatório com severidade, arquivo/linha, explicação e correção (AC12); nada sem aprovação, um item por vez a partir dos críticos (AC13); teste local e checklist de 14 perguntas (AC14); exemplos multi-stack (AC15); não pede segredo, manda rotacionar e não repetir o valor (AC16); limites declarados no prompt e na página (AC18). AC21 depende do teste em 375 px (classes `min-w-0`, `break-words`, `whitespace-pre-wrap` indicam OK).
4. **Regressões:** arquivo único novo; `/appseguro` intacta.
5. **Performance:** página estática, sem fetch próprio. OK.
6. **Segurança/conteúdo:** prompt e cards são defensivos; sem payload, comando de exploração ou instrução contra terceiros. Português com acentos correto.
7. **Docs:** story com File List e Dev Agent Record completos.

### Observações (LOW, não bloqueiam)
- `src/app/seguranca/page.tsx:344-348`: a nota de limites fica antes do gate junto do aviso de 1 linha (l. 351-356). Interpretação razoável de AC8 + AC18 (registrada pelo dev); opcional mover a nota para depois do gate.
- `src/app/seguranca/page.tsx:238`: o aviso de erro de cópia some após 3 s; opcional manter o estado "erro" até o próximo clique.
- `src/app/seguranca/page.tsx:296`: badge usa "pra" (coloquial, coerente com o tom do Rafa).

### Pendente no navegador (orquestrador)
Console limpo, gate fora do localhost, cópia do prompt inteiro (14 blocos), layout em 375 px.

## Change Log

| Data | Autor | Alteração |
|---|---|---|
| 2026-11-30 | @mestre | Story criada a partir do reel DgKzRTctIUW (transcrição conferida) e do pedido do dono. Status Draft |
| 2026-11-30 | @produto | Validação 10 pontos: 10/10, GO. Ajuste no AC1 (standalone vem de `isDashboardRoute`, conferido). Status Draft → Ready |
| 2026-11-30 | @desenvolvedor | Implementada `src/app/seguranca/page.tsx`. tsc, eslint e build OK. Status Ready → InReview |
| 2026-11-30 | @qualidade | QA gate: PASS (3 observações LOW). Status mantido InReview até o teste no navegador |
| 2026-11-30 | @raxos | Teste no navegador: console limpo, cópia de 8.667 caracteres idêntica ao prompt (14 blocos), 375 px e desktop sem rolagem lateral, gate bloqueando fora do localhost. Status InReview → Done. Commit local, sem push |
