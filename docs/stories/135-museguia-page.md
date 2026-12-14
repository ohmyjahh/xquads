# Story 135: Página /museguia, o Muse pesquisando a concorrência no Instagram (4 pedidos + repetição semanal + 20 ideias)

**Status:** Done
**Epic:** Páginas de conteúdo + captura de leads (Xquads)
**Criada em:** 2026-12-14

---

## Descrição

Pedido do dono (Rafael), via Iron, 14/12/2026 (roteiro 7, ele gravou). Referência: https://www.instagram.com/p/Dg0HDkUoc90/ (Miriam Lao). CTA: **MUSE**. O Iron sugeriu o slug `/muse`,
**que já existe** (página antiga no ar, não alterada), assim como `/muse-openbot`; a nova usa **`/museguia`**, estruturada em seções para receber depois a lista "15 coisas que o Muse faz" (CTA "15")
e "como desligar o Muse do WhatsApp" (CTA DESLIGAR) como página única de Muse. Hoje só a seção da concorrência é publicada. Briefing: `Isca/2026-12-14/briefing-7.md`. Molde: `src/app/google/page.tsx`.

### O que o Muse faz de fato no Brasil hoje (leitura de 14/12/2026)
- Lançado no Brasil em **03/12/2026**, em português, no **app (iPhone/Android), muse.ai e WhatsApp**, para **maiores de 18 anos**, **grátis até um limite não divulgado** (reportagem do Cut.Pro citando a Meta Brasil; não achei o comunicado da Meta).
- Segundo a Meta (mesma fonte): envia e-mails, reserva viagens, **abre um navegador, preenche formulários**, continua trabalhando com o app fechado e **pede aprovação** em ações sensíveis (ex.: compra).
- **Tarefas agendadas:** um teste do Canaltech (via Cut.Pro) mostra o Muse aceitando "checar preço todo dia" e agendando sozinho. **Não confirmei** nenhuma tarefa "toda segunda" nem análise de concorrentes: o vídeo é a fonte.
- **Parte do Instagram:** a integração do Muse nas DMs do Instagram **não chegou ao Brasil** (fontes divergem sobre o app com Instagram conectado). Análise de desempenho com conta profissional conectada é relatada por blogs, sem confirmação oficial para o Brasil.
- O Muse **não publica vídeos, não agenda posts e não responde comentários**; privacidade: relato de reportagens de que funcionários da Meta receberam dados que não haviam conectado (Cut.Pro cita a Reuters, 18/11; **não conferi**).
- Política oficial (muse.ai/privacy, lida em 08/12): treino de IA desligável; memória pode permanecer após apagar conversa.

### Decisões automáticas
- [AUTO-DECISION] Prompts do vídeo (4 pedidos) reescritos por mim; página diz "teste primeiro" e traz **plano B** (colar os dados em qualquer assistente), porque o acesso do Muse ao Instagram no Brasil não está confirmado.
- [AUTO-DECISION] Só perfis públicos; aviso de Termos do Instagram (coleta automatizada) e de privacidade.

## Critérios de aceite
- [x] Rota `/museguia` com LeadGate (5 campos), conteúdo liberado após o envio
- [x] 4 pedidos, repetição semanal, 20 ideias, tabela "o que o Muse faz hoje no Brasil", cuidados
- [x] lint e build sem erro; teste local do formulário; push e 200 em produção

## Ajuste (14/12/2026, pedido do Rafa via Iron)
O Rafa testou: o Muse analisa o Instagram dele e de concorrentes normalmente. A tabela "o que o Muse faz hoje no Brasil", as ressalvas ("não confirmado", "teste primeiro") e a seção de cuidados foram removidas;
a página apresenta os 4 pedidos como funcionais (fonte: teste do próprio Rafa), mantém o plano B como dica opcional e uma linha neutra de boas práticas (não dar senha). Nenhum recurso novo foi acrescentado.

## Atualização 14/12/2026 (roteiro 9, CTA "15")
Acrescentadas à `/museguia` a seção `#15` ("15 coisas para pedir ao Muse", pedidos copiáveis) e "Outras 40 coisas para pedir" (lista prática de pedidos), mesmo tom positivo, sem tabela de alerta. Lista das 15 vem do roteiro 9; os 40 são pedidos práticos genéricos.
