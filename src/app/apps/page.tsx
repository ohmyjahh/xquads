"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, AppWindow, Wrench, ListChecks, AlertTriangle } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#C084FC";

interface AppItem {
  n: number;
  nome: string;
  substitui: string;
  tecnologia: string;
  limite: string;
  passos: string[];
  prompt: string;
}

const APPS: AppItem[] = [
  {
    n: 1,
    nome: "Editor de vídeo pessoal",
    substitui: "CapCut Pro",
    tecnologia: "Claude Code + Python, com FFmpeg e Whisper instalados no seu computador. Um arquivo HTML sozinho não edita vídeo.",
    limite: "É um editor simples (cortar silêncios, legenda e exportar). Não tem efeitos, transições nem biblioteca de músicas como o CapCut Pro.",
    passos: [
      "Abra o Claude Code em uma pasta vazia e cole o prompt.",
      "Deixe o Claude instalar o que faltar e rodar o app.",
      "Escolha um vídeo bruto, aperte o botão e pegue o arquivo pronto na pasta saida.",
    ],
    prompt: `Crie um editor de vídeo simples que roda no meu computador, em Python, usando FFmpeg e Whisper (modelo pequeno, local).

O que o app deve fazer:
1. Abrir uma tela local (HTML servido por um servidor Python simples) onde eu escolho um vídeo bruto do meu computador.
2. Detectar e cortar os silêncios (com o filtro silencedetect do FFmpeg), com um controle para eu ajustar o tamanho mínimo do silêncio e o nível de volume.
3. Gerar a legenda automática em português com o Whisper, mostrar o texto numa lista editável e deixar eu corrigir antes de exportar.
4. Queimar a legenda no vídeo (letras brancas com contorno preto, centralizadas embaixo) e exportar em 1080x1920 (vertical) em MP4.

Telas: (a) escolher o vídeo, (b) configurar o corte de silêncio e ver a prévia dos trechos mantidos, (c) revisar a legenda, (d) exportar e ver o arquivo final.

Onde salvar: o vídeo original nunca é alterado. Os arquivos gerados vão para a pasta "saida" ao lado do app, e as configurações em um arquivo config.json.

Regras: se o FFmpeg ou o Whisper não estiverem instalados, me diga exatamente o que instalar e como. Mostre o progresso em porcentagem. Escreva um README curto com o comando para abrir o app. Ao final, teste com um vídeo de exemplo e me mostre o resultado.`,
  },
  {
    n: 2,
    nome: "Editor de imagens em lote",
    substitui: "Lightroom",
    tecnologia: "Claude Code + Python com a biblioteca Pillow. Roda local, sem enviar suas fotos para a internet.",
    limite: "Faz ajustes em lote (tamanho, compressão, formato, marca d'água). Não tem edição de cor avançada nem revelação de arquivos RAW.",
    passos: [
      "Coloque as imagens em uma pasta chamada entrada.",
      "Cole o prompt no Claude Code e abra o app que ele criar.",
      "Escolha as opções, rode e pegue o resultado na pasta saida.",
    ],
    prompt: `Crie um app local em Python (biblioteca Pillow) que processa uma pasta inteira de imagens de uma vez.

Funções:
1. Redimensionar para um tamanho que eu escolho (padrão 1080x1350), com opção de manter a proporção ou cortar no centro.
2. Comprimir com qualidade ajustável (padrão 85) e converter para JPG, PNG ou WebP.
3. Colocar a minha marca d'água (um PNG que eu indico) em um canto à escolha, com tamanho e transparência ajustáveis.
4. Renomear em sequência (ex.: foto-001, foto-002) se eu quiser.

Telas (HTML local simples): escolher a pasta de entrada, escolher as opções, ver uma prévia com 1 imagem, rodar em lote e mostrar a barra de progresso e o resumo (quantas imagens, quanto espaço economizou).

Onde salvar: leia da pasta "entrada" e grave em "saida", sem nunca alterar os originais. Guarde as últimas opções usadas em config.json.

Regras: ignore arquivos que não sejam imagem, avise sobre os que falharem sem parar o lote, e escreva um README curto. Teste com 5 imagens de exemplo antes de me entregar.`,
  },
  {
    n: 3,
    nome: "Controle de gastos",
    substitui: "Mobills",
    tecnologia: "Um único arquivo HTML aberto no navegador. Os dados ficam no seu próprio computador (localStorage), sem servidor.",
    limite: "Não se conecta ao banco sozinho: você importa o extrato em CSV. A categorização é por regras de palavras, então você ajusta o que errar.",
    passos: [
      "Cole o prompt no Claude e salve o HTML que ele gerar.",
      "Baixe o extrato do seu banco em CSV e importe no app.",
      "Revise as categorias e veja o gasto por categoria e as assinaturas recorrentes.",
    ],
    prompt: `Crie um app de controle de gastos em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas), que funciona abrindo o arquivo no navegador.

Funções:
1. Importar o extrato do banco em CSV (me deixe mapear quais colunas são data, descrição e valor) e também adicionar gastos manualmente.
2. Categorizar cada transação por regras de palavras-chave que eu posso editar (ex.: "uber" vira Transporte, "ifood" vira Alimentação). O que não casar fica em "Sem categoria" para eu classificar com um clique, e o app aprende essa regra.
3. Mostrar o gasto por categoria (gráfico de barras ou pizza feito em SVG), o total do mês e a comparação com o mês anterior.
4. Detectar assinaturas recorrentes: mesma descrição, valor parecido, repetindo todo mês. Listar com o valor mensal e o total por ano.
5. Definir um limite por categoria e avisar quando passar.

Telas: Importar, Transações (com filtro por mês e categoria), Resumo do mês, Assinaturas.

Onde salvar: tudo no localStorage do navegador, com botões de exportar e importar um backup em JSON. Avise na tela que os dados ficam só neste computador e neste navegador.

Regras: visual limpo e escuro, valores em reais (R$), datas no formato brasileiro, e teste com um CSV de exemplo que você mesmo cria.`,
  },
  {
    n: 4,
    nome: "Anotador de reuniões",
    substitui: "tl;dv",
    tecnologia: "Claude Code + Python com Whisper (transcrição local). O resumo e as tarefas usam a API do Claude (chave sua, paga por uso) ou você cola a transcrição no chat do Claude.",
    limite: "Precisa de transcrição de áudio: o app não entra sozinho na sua reunião online. Você grava o áudio e envia o arquivo. Sem identificar quem falou, a menos que você configure.",
    passos: [
      "Grave a reunião (o próprio Zoom, Meet ou o gravador do celular geram o áudio).",
      "Abra o app, escolha o arquivo de áudio e espere a transcrição.",
      "Leia o resumo e a lista de tarefas com responsável e prazo, e exporte.",
    ],
    prompt: `Crie um app local para transformar a gravação de uma reunião em ata, em Python.

Funções:
1. Receber um arquivo de áudio ou vídeo da reunião (mp3, m4a, wav, mp4) e transcrever em português com o Whisper rodando local.
2. Mostrar a transcrição com marcação de tempo e deixar eu corrigir trechos.
3. Gerar o resumo da reunião (5 a 8 linhas) e a lista de tarefas com responsável e prazo de cada uma, usando a API do Claude. A chave fica em um arquivo .env que eu mesmo preencho. Se eu não tiver a chave, ofereça o botão "Copiar transcrição e instruções" para eu colar o texto direto no chat do Claude.
4. Exportar a ata em Markdown e em PDF.

Telas: Enviar áudio, Transcrição, Ata (resumo e tarefas), Histórico de reuniões.

Onde salvar: um banco SQLite local (arquivo reunioes.db) com data, título, transcrição, resumo e tarefas, e os exportados na pasta "atas".

Regras: explique na tela que a transcrição vem do áudio gravado (o app não entra na reunião sozinho), avise se o áudio estiver ruim, e nunca envie o áudio para fora do computador, só o texto da transcrição para a API quando eu pedir o resumo. Escreva um README curto e teste com um áudio de exemplo.`,
  },
  {
    n: 5,
    nome: "Gerador de faturas",
    substitui: "Conta Azul (só a parte de fatura)",
    tecnologia: "Um único arquivo HTML aberto no navegador. O PDF sai pela função de imprimir do navegador. Dados no localStorage.",
    limite: "Gera fatura e recibo em PDF com a sua marca. NÃO emite nota fiscal e não substitui um sistema contábil: nota fiscal continua sendo emitida na prefeitura ou no sistema do seu contador.",
    passos: [
      "Cole o prompt, salve o HTML e abra no navegador.",
      "Cadastre sua logo e seus dados, depois seus clientes.",
      "Crie a fatura, exporte em PDF e acompanhe quem ainda não pagou.",
    ],
    prompt: `Crie um gerador de faturas em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas) que funciona no navegador.

Funções:
1. Cadastro dos meus dados (nome ou empresa, CNPJ ou CPF, e-mail, telefone, chave Pix) e upload da minha logo.
2. Cadastro de clientes (nome, documento, e-mail, endereço).
3. Criar fatura: escolher o cliente, adicionar itens (descrição, quantidade, valor unitário), desconto em valor ou porcentagem, total, data de emissão, vencimento e observações. Numeração automática e sequencial.
4. Exportar a fatura em PDF com a minha marca, bonita e pronta para enviar (use a função de imprimir do navegador com um CSS de impressão caprichado). Inclua a chave Pix e o texto "Documento sem valor fiscal".
5. Lista de faturas com status (pendente, paga, atrasada) e botão para marcar como paga. Destaque as atrasadas e mostre o total a receber.

Telas: Meus dados, Clientes, Nova fatura, Lista de faturas.

Onde salvar: localStorage do navegador, com exportar e importar backup em JSON.

Regras: deixe claro na tela que isto NÃO é nota fiscal, valores em reais (R$), datas no formato brasileiro, e teste criando uma fatura de exemplo.`,
  },
  {
    n: 6,
    nome: "Painel de métricas",
    substitui: "Reportei",
    tecnologia: "Um único arquivo HTML que lê planilhas CSV que você exporta. Gráficos em SVG, sem bibliotecas. Dados no localStorage.",
    limite: "O Claude e o app não puxam as redes sozinhos. Você exporta os dados (site, Instagram, vendas) e importa. Para dados automáticos seria preciso usar as APIs de cada rede, com chave e aprovação.",
    passos: [
      "Exporte os dados em CSV de cada fonte (por exemplo, do Instagram e do Google Analytics).",
      "Importe cada planilha no painel e confira as colunas.",
      "Veja visitas, seguidores, conversões e a evolução ao longo do tempo.",
    ],
    prompt: `Crie um painel de métricas em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas) que lê planilhas CSV exportadas por mim.

Funções:
1. Importar até 3 fontes em CSV: site (data, visitas), Instagram (data, seguidores, alcance, curtidas) e vendas (data, valor, quantidade). Me deixe mapear as colunas de cada arquivo, porque cada plataforma exporta de um jeito.
2. Mostrar cartões com os números principais: visitas, seguidores, conversões (vendas dividido por visitas) e faturamento no período.
3. Gráficos de linha (feitos em SVG) com a evolução de cada métrica, com filtro de período (7 dias, 30 dias, 90 dias, personalizado) e comparação com o período anterior em porcentagem.
4. Destacar o melhor e o pior dia de cada métrica.
5. Botão para exportar um relatório simples em PDF pela função de imprimir do navegador.

Telas: Importar dados, Painel geral, Detalhe de cada fonte.

Onde salvar: localStorage do navegador, com exportar e importar backup em JSON.

Regras: explique na tela que os dados vêm das planilhas importadas, que o painel não se conecta às redes sozinho, e crie 3 CSVs de exemplo para eu testar.`,
  },
  {
    n: 7,
    nome: "CRM de vendas",
    substitui: "Pipedrive",
    tecnologia: "Um único arquivo HTML aberto no navegador, com funil em colunas (arrastar e soltar). Dados no localStorage.",
    limite: "Os lembretes aparecem dentro do app quando você o abre; não manda notificação nem e-mail sozinho. Sem integração com WhatsApp ou e-mail.",
    passos: [
      "Cole o prompt, salve o HTML e abra no navegador.",
      "Cadastre seus leads e arraste cada um pelo funil.",
      "Abra o app todo dia e veja os follow-ups de hoje.",
    ],
    prompt: `Crie um CRM simples de vendas em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas).

Funções:
1. Cadastro de leads: nome, empresa, telefone, e-mail, origem (indicação, Instagram, site etc.) e observações.
2. Funil em colunas estilo kanban: Novo, Proposta, Negociação, Ganho e Perdido. Arrastar e soltar o cartão entre as colunas.
3. Cada negócio tem valor em reais (R$). Mostrar o total de cada coluna e a previsão de receita (soma de Proposta e Negociação).
4. Histórico de contatos de cada lead (data e anotação) e um campo de próximo follow-up com data.
5. Tela "Hoje": lista os follow-ups de hoje e os atrasados, em destaque, com botão de marcar como feito e agendar o próximo.
6. Busca e filtro por origem e por coluna.

Telas: Funil, Lista de leads, Hoje, Detalhe do lead.

Onde salvar: localStorage do navegador, com exportar e importar backup em JSON e exportar os leads em CSV.

Regras: deixe claro na tela que os lembretes aparecem só quando o app está aberto, visual limpo, datas no formato brasileiro, e crie 5 leads de exemplo para eu testar.`,
  },
  {
    n: 8,
    nome: "Analisador de tendências",
    substitui: "Semrush",
    tecnologia: "Um único arquivo HTML que lê dados CSV exportados (ex.: Google Trends, planilha de palavras-chave, métricas dos seus posts).",
    limite: "Não tem a base de dados do Semrush e não puxa dados sozinho. Ele analisa o que você exporta ou cola. Para dados automáticos seria preciso usar APIs, com chave e custo próprios.",
    passos: [
      "Exporte dados de tendência do seu nicho (por exemplo, no Google Trends) em CSV.",
      "Importe o arquivo no app e escolha o período.",
      "Veja o ranking do que está crescendo e o que está caindo, e anote ideias de conteúdo.",
    ],
    prompt: `Crie um analisador de tendências em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas) que lê dados CSV exportados por mim.

Funções:
1. Importar CSVs de séries de interesse ao longo do tempo (como os exportados pelo Google Trends: uma coluna de data e uma coluna por termo) e também uma planilha simples de palavras-chave (termo, volume de busca, dificuldade). Me deixe mapear as colunas.
2. Calcular para cada termo: variação percentual entre o início e o fim do período, média das últimas 4 semanas contra a média anterior, e marcar como "em alta", "estável" ou "em queda".
3. Ranking dos termos em alta, com um gráfico de linha em SVG por termo e um mini gráfico (sparkline) na lista.
4. Comparar até 5 termos no mesmo gráfico.
5. Um bloco "Ideias de conteúdo": para cada termo em alta, sugerir 3 títulos (com base em modelos que eu edito) e permitir salvar em uma lista de pautas.

Telas: Importar, Ranking de tendências, Comparar termos, Minhas pautas.

Onde salvar: localStorage do navegador, com exportar e importar backup em JSON.

Regras: explique na tela que o app analisa só os dados importados, sem base própria e sem buscar nada sozinho, e crie um CSV de exemplo com 6 termos para eu testar.`,
  },
  {
    n: 9,
    nome: "Notas, tarefas e quadros",
    substitui: "Notion e Trello",
    tecnologia: "Um único arquivo HTML aberto no navegador. Dados no localStorage, com backup em JSON.",
    limite: "É um app pessoal e local: sem trabalho em equipe em tempo real, sem aplicativo de celular e sem as integrações do Notion e do Trello.",
    passos: [
      "Cole o prompt, salve o HTML e abra no navegador.",
      "Crie suas páginas, listas de tarefas e quadros.",
      "Faça backup em JSON de vez em quando, para não perder nada.",
    ],
    prompt: `Crie uma alternativa pessoal ao Notion e ao Trello em um único arquivo HTML (HTML, CSS e JavaScript, sem bibliotecas externas).

Funções:
1. Páginas de notas com título e texto formatado (negrito, itálico, títulos, listas, caixas de marcar) e uma barra lateral com a lista de páginas, que posso reordenar e organizar em pastas.
2. Listas de tarefas com prazo, prioridade e marcar como feita, com filtro por hoje, semana e atrasadas.
3. Quadros estilo kanban (colunas que eu nomeio, cartões que arrasto entre as colunas, com descrição, etiqueta de cor e data).
4. Um banco de dados simples: uma tabela onde eu defino as colunas (texto, número, data, seleção) e posso ordenar e filtrar.
5. Busca em tudo, com atalho de teclado (Ctrl+K).

Telas: Barra lateral com páginas e quadros, Editor de página, Quadro, Tarefas, Tabela.

Onde salvar: localStorage do navegador, com botões de exportar e importar backup completo em JSON e exportar uma página em Markdown. Avise na tela que os dados ficam só neste computador e navegador.

Regras: visual limpo com modo escuro, atalhos de teclado, tudo funcionando sem internet, e já crie uma página de boas-vindas, um quadro e uma lista de tarefas de exemplo.`,
  },
];

function CopyButton({ text }: { text: string }) {
  const [estado, setEstado] = useState<"parado" | "copiado" | "erro">("parado");

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setEstado("copiado");
    } catch {
      setEstado("erro");
    }
    setTimeout(() => setEstado("parado"), 3000);
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={copiar}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#C084FC]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copiar prompt
          </>
        )}
      </button>
      {estado === "erro" && (
        <span className="text-xs text-[#FCA5A5]">
          Seu navegador bloqueou a cópia. Selecione o texto abaixo e copie na mão.
        </span>
      )}
    </div>
  );
}

export default function AppsPage() {
  const [formUnlocked, setFormUnlocked] = useState(false);

  const storedLead = useSyncExternalStore(() => () => {}, () => hasCapturedLead(), () => false);
  const review = useSyncExternalStore(
    () => () => {},
    () => ["localhost", "127.0.0.1"].includes(window.location.hostname),
    () => false
  );
  const unlocked = review || storedLead || formUnlocked;

  return (
    <div className="mx-auto max-w-3xl space-y-12 pb-16 text-white">
      {review && (
        <div
          className="rounded-xl px-4 py-3 text-center text-xs font-mono"
          style={{ backgroundColor: `${ACCENT}1A`, color: ACCENT }}
        >
          PRÉVIA LOCAL · conteúdo aberto. Em produção, o acesso fica protegido.
        </div>
      )}

      <header className="space-y-5 pt-6 text-center">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium"
          style={{ borderColor: `${ACCENT}4D`, color: ACCENT }}
        >
          <AppWindow className="h-4 w-4" />9 apps para pedir ao Claude
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Pare de pagar assinatura de ferramenta que o Claude{" "}
          <span style={{ color: ACCENT }}>constrói para você</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Separei 9 apps que dá para pedir ao Claude em vez de assinar: do seu jeito e só com o que você usa. Cada
          um vem com o prompt completo, pronto para copiar e colar.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Os 9 apps e o que cada um substitui</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {APPS.map((a) => (
            <article key={a.n} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <span className="font-mono" style={{ color: ACCENT }}>
                  {a.n}
                </span>
                {a.nome}
              </h3>
              <p className="mt-1 text-sm text-[#999]">
                Você paga: <span className="text-[#ccc] line-through">{a.substitui}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="apps-page"
          accent={ACCENT}
          buttonTextColor="#1e0b33"
          title="Receba os 9 prompts"
          description="Preencha seus dados para liberar os prompts completos."
          contentNote="Você vai liberar: os 9 prompts completos, com a tecnologia, o passo a passo e as limitações de cada app."
          buttonLabel="Liberar os prompts"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              São versões simples e pessoais, feitas para o seu uso. Elas não substituem 100% a ferramenta paga, e o
              resultado depende de como você ajusta o prompt e testa o app.
            </p>
          </div>

          {APPS.map((a) => (
            <section key={a.n} className="space-y-4 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4 sm:p-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {a.n}.
                  </span>{" "}
                  {a.nome}
                </h2>
                <p className="mt-1 text-sm text-[#999]">
                  Substitui: <span className="text-[#ccc]">{a.substitui}</span>
                </p>
              </div>

              <div className="flex gap-3 text-sm text-[#bbb] leading-relaxed">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                <p>
                  <span className="font-semibold text-white">Tecnologia: </span>
                  {a.tecnologia}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold">Prompt para colar no Claude</h3>
                  <CopyButton text={a.prompt} />
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                  <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">
                    {a.prompt}
                  </pre>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="flex items-center gap-2 font-semibold">
                  <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
                  Como usar
                </h3>
                <ol className="space-y-1.5 text-sm text-[#ccc]">
                  {a.passos.map((p, i) => (
                    <li key={p} className="flex gap-2">
                      <span className="font-mono font-bold" style={{ color: ACCENT }}>
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="rounded-lg bg-[#1a1a1d] p-3 text-sm text-[#999] leading-relaxed">
                <span className="font-semibold text-[#ccc]">Limite honesto: </span>
                {a.limite}
              </p>
            </section>
          ))}
        </div>
      )}

      <SalesCta utmContent="apps" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
