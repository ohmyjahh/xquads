"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Search,
  CalendarClock,
  Lightbulb,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#818CF8";

const P1 = `Busque os 5 perfis públicos de Instagram do meu nicho [escreva seu nicho] que mais cresceram nos últimos meses. Para cada um, liste os 3 Reels que mais se destacaram (mais visualizações ou comentários que a média do perfil) e escreva o gancho dos primeiros 3 segundos de cada um.
Devolva uma tabela: perfil, link do Reel, gancho, formato (fala, texto, trend, tutorial) e por que acha que funcionou. Se não conseguir ver algum dado, escreva "não consegui ver" em vez de estimar.`;

const P2 = `Olhe os meus 20 últimos posts em [@seuperfil]. Diga quais trouxeram mais seguidores novos e por quê (tema, formato, gancho, horário). Se você não conseguir ver o número de seguidores ganhos por post, use alcance, salvamentos e compartilhamentos e deixe claro que é uma estimativa.
Termine com 3 padrões que eu devo repetir e 3 que devo parar.`;

const P3 = `Leia os comentários dos meus últimos 20 posts e liste as perguntas que mais se repetem, agrupadas por tema, com quantas vezes aparecem (aproximado). Cada grupo é um tema de conteúdo pronto, de gente que já me segue. Ordene do mais pedido para o menos pedido.`;

const P4 = `Com tudo o que você achou (concorrentes, meus melhores posts e as perguntas dos comentários), escreva 5 roteiros de Reels de até 30 segundos no meu estilo: gancho nos 3 primeiros segundos, desenvolvimento, fechamento e uma chamada para ação. Para cada um, diga qual dado que você achou o inspirou.`;

const P5 = `Repita esta pesquisa inteira (os 4 pedidos) toda segunda-feira de manhã e me avise quando estiver pronta.`;

const PLANO_B = `Vou colar abaixo os dados que eu mesmo copiei: [os textos e métricas dos meus últimos 20 posts], [as 5 contas do meu nicho e os ganchos dos Reels mais vistos] e [os comentários do último mês]. Faça a análise dos 4 pedidos (o que mais cresceu, o que trouxe seguidores, perguntas repetidas) e escreva 5 roteiros de Reels. Não invente números que eu não tenha colado.`;

const IDEIAS = [
  "Liste os 10 temas mais pedidos nos comentários dos meus concorrentes e que eu ainda não cobri.",
  "Compare meus 3 melhores Reels com os 3 piores e diga o que mudou no gancho.",
  "Monte um calendário de 7 dias de conteúdo com um Reel por dia, cada um com tema, gancho e chamada para ação.",
  "Reescreva os ganchos dos meus 5 últimos Reels em 3 versões cada, mais curtas e mais ousadas.",
  "Quais hashtags e palavras aparecem nos Reels que mais cresceram no meu nicho?",
  "Qual a duração média dos Reels que mais estouraram no meu nicho?",
  "Liste as 10 dúvidas de iniciante do meu nicho para virar uma série de Reels.",
  "Resuma o que meus concorrentes estão vendendo (produtos, ofertas, preços visíveis) em uma tabela.",
  "Que formatos eles usam que eu não uso (carrossel, trend, bastidor, tutorial)?",
  "Crie 10 títulos de capa para os meus 5 roteiros.",
  "Transforme meu melhor Reel em um carrossel de 7 slides.",
  "Escreva 5 respostas padrão, no meu tom, para as perguntas mais repetidas nos comentários.",
  "Descubra em que dia e horário os meus concorrentes postam mais.",
  "Faça um resumo de 1 página do que mudou no meu nicho na última semana.",
  "Liste 5 ideias de parceria ou collab com perfis do meu tamanho.",
  "Proponha 3 testes A/B de gancho para esta semana e como medir.",
  "Monte uma tabela de métricas semanais (alcance, salvamentos, compartilhamentos, seguidores) para eu preencher.",
  "Quais erros em comum aparecem nos Reels que menos performaram no meu perfil?",
  "Escreva um briefing de 5 linhas do meu público ideal com base nos meus comentários.",
  "Crie a legenda e 3 variações de primeira linha para cada um dos 5 roteiros.",
];

const BOAS_PRATICAS = "Boa prática: nunca passe a senha do Instagram em um pedido. Se o Muse pedir login, entre você mesmo e acompanhe o que ele faz.";

const QUINZE = [
  ["Responder as mensagens diretas", "Leia as minhas mensagens diretas novas e escreva uma resposta curta e simpática para cada uma, no meu tom de voz. Me mostre antes de enviar."],
  ["Responder o WhatsApp", "Veja as mensagens que chegaram no meu WhatsApp hoje e prepare as respostas. Me mostre antes de enviar."],
  ["Clonar a sua voz", "Quero criar uma versão da minha voz para narrar meus vídeos. Me explique o que preciso gravar e como configurar."],
  ["Responder os e-mails", "Leia os e-mails não respondidos de hoje, separe os urgentes e escreva um rascunho de resposta para cada um."],
  ["Fazer as publicações de Instagram", "Monte as legendas, hashtags e o melhor horário para os meus 3 próximos posts sobre [tema]."],
  ["Analisar o seu perfil e o dos concorrentes", "Analise o meu perfil e o de 3 concorrentes do meu nicho e liste os ganchos que mais funcionam, para eu adaptar."],
  ["Encontrar conteúdo viral", "Encontre 10 conteúdos que viralizaram esta semana no meu nicho e me diga o que eles têm em comum."],
  ["Criar carrosséis", "Crie um carrossel de 8 slides sobre [tema]: capa com gancho, um ponto por slide e chamada para ação no final."],
  ["Agendar reuniões", "Encontre um horário livre esta semana na minha agenda e prepare o convite para uma reunião de 30 minutos com [nome]."],
  ["Criar páginas web", "Crie uma página simples para [o meu serviço], com título, benefícios, depoimentos e um botão de contato."],
  ["Fazer orçamentos", "Monte um orçamento para [o serviço], com itens, valores, prazo e condições de pagamento, pronto para enviar."],
  ["Fazer compras online", "Compare 3 opções de [produto] até R$ [valor] e me mostre antes de comprar."],
  ["Gerenciar campanhas de anúncios", "Revise as minhas campanhas de anúncios, diga o que está caro e o que está funcionando e sugira 3 ajustes."],
  ["Planejar viagens", "Planeje uma viagem de [X] dias para [destino] com roteiro por dia, hospedagem e orçamento total."],
  ["Organizar o Google Drive", "Organize o meu Google Drive: proponha uma estrutura de pastas e uma regra de nomes, e me mostre antes de mover qualquer arquivo."],
];

const QUARENTA = [
  "Resumir um e-mail longo em 3 linhas e dizer o que preciso responder.",
  "Escrever um e-mail de cobrança educado para um cliente atrasado.",
  "Preparar a pauta de uma reunião e o resumo depois dela.",
  "Montar a minha agenda da semana por prioridade.",
  "Criar uma lista de tarefas do dia a partir das minhas anotações.",
  "Escrever o roteiro de um vídeo de 30 segundos sobre [tema].",
  "Criar 10 ideias de Reels para o meu nicho.",
  "Escrever 5 legendas diferentes para a mesma foto.",
  "Sugerir 20 hashtags do meu nicho, divididas por tamanho.",
  "Responder um comentário difícil com educação.",
  "Escrever a minha biografia do Instagram em 3 versões.",
  "Criar um calendário de conteúdo do mês.",
  "Transformar um texto longo em um carrossel.",
  "Transformar um carrossel em um roteiro de vídeo.",
  "Criar uma sequência de 5 stories para vender [produto].",
  "Escrever um texto de vendas curto para [produto].",
  "Criar uma proposta comercial de 1 página.",
  "Montar um contrato simples de prestação de serviço para eu revisar com um profissional.",
  "Escrever uma mensagem de follow-up para quem pediu orçamento e sumiu.",
  "Criar respostas prontas para as 10 perguntas mais comuns dos meus clientes.",
  "Montar uma tabela de preços com 3 pacotes.",
  "Pesquisar 5 concorrentes e comparar preço, oferta e diferencial.",
  "Pesquisar o melhor [produto] para o meu caso e justificar.",
  "Comparar 3 ferramentas e dizer qual faz mais sentido para mim.",
  "Criar um planejamento de estudos de 30 dias sobre [assunto].",
  "Explicar um assunto difícil como se eu tivesse 10 anos.",
  "Resumir um artigo ou PDF que eu colar.",
  "Traduzir um texto mantendo o tom natural.",
  "Revisar um texto meu e corrigir erros sem mudar o meu jeito.",
  "Criar um cardápio semanal de refeições com a lista de compras.",
  "Montar um treino de 4 semanas para o meu nível.",
  "Planejar o orçamento do mês com as minhas despesas.",
  "Montar uma lista de presentes por faixa de preço para [pessoa].",
  "Planejar uma festa: lista de convidados, tarefas e custos.",
  "Criar o roteiro de um fim de semana na cidade [destino].",
  "Montar uma checklist de mala para a viagem.",
  "Preparar perguntas para uma entrevista de emprego e as respostas.",
  "Escrever um currículo e uma carta de apresentação.",
  "Escrever o discurso de um brinde ou de uma apresentação.",
  "Criar um passo a passo para eu repetir uma tarefa do meu trabalho todo dia.",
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#818CF8]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copiar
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

function Comando({ titulo, nota, code }: { titulo: string; nota?: string; code: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-semibold">{titulo}</h4>
        <CopyButton text={code} />
      </div>
      {nota && <p className="text-sm text-[#999] leading-relaxed">{nota}</p>}
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{code}</pre>
      </div>
    </div>
  );
}

export default function MuseGuiaPage() {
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
          <Search className="h-4 w-4" />
          Guia do Muse · concorrência no Instagram
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Os 4 pedidos para o Muse{" "}
          <span style={{ color: ACCENT }}>pesquisar a sua concorrência</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Quem cresceu no seu nicho, o que está funcionando no seu perfil, o que seus seguidores perguntam e 5 roteiros prontos,
          com a repetição toda segunda e mais 20 ideias de pedidos.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          Pedidos testados pelo Rafa: o Muse analisa o seu perfil e o da concorrência. É só copiar, colar e adaptar ao seu nicho.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Search className="h-4 w-4" style={{ color: ACCENT }} />4 pedidos prontos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Para copiar e colar, do concorrente ao roteiro.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <CalendarClock className="h-4 w-4" style={{ color: ACCENT }} />
              Repetição semanal
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O pedido para o Muse repetir tudo toda segunda.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4" style={{ color: ACCENT }} />
              20 ideias extras
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Mais pedidos para usar no Muse ou em outra IA.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="museguia-page"
          accent={ACCENT}
          buttonTextColor="#0f1030"
          title="Receba o guia do Muse"
          description="Preencha seus dados para liberar os 4 pedidos, o agendamento semanal, as 20 ideias, as 15 coisas e mais 40 pedidos."
          contentNote="Você vai liberar: os 4 pedidos, o pedido semanal, as 20 ideias, as 15 coisas e mais 40 pedidos."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Search className="h-6 w-6" style={{ color: ACCENT }} />
              Os 4 pedidos
            </h2>
            <Comando titulo="Pedido 1: quem cresceu no seu nicho" nota="Troque [seu nicho]. Peça um de cada vez, na mesma conversa do Muse." code={P1} />
            <Comando titulo="Pedido 2: o que funcionou no seu perfil" nota="Troque @seuperfil pelo seu usuário." code={P2} />
            <Comando titulo="Pedido 3: as perguntas que se repetem" code={P3} />
            <Comando titulo="Pedido 4: 5 roteiros com tudo isso" nota="Só depois dos três primeiros." code={P4} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <CalendarClock className="h-6 w-6" style={{ color: ACCENT }} />
              Repetir toda segunda
            </h2>
            <p className="text-sm text-[#999] leading-relaxed">
              Faça a pesquisa uma vez e peça para o Muse repetir toda segunda-feira de manhã, avisando quando estiver pronta. Assim
              o material da semana já chega pronto e você só escolhe o que gravar.
            </p>
            <Comando titulo="Pedido semanal" code={P5} />
            <Comando
              titulo="Dica: usar os seus próprios dados colados"
              nota="Dica opcional: o mesmo vale para qualquer assistente de IA. Você cola os dados dos seus posts e dos perfis que quer estudar."
              code={PLANO_B}
            />
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              Mais 20 ideias de pedidos
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {IDEIAS.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <section id="15" className="scroll-mt-6 space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              15 coisas para pedir ao Muse
            </h2>
            <p className="text-sm text-[#999]">Copie o pedido, troque o que está entre colchetes e cole no Muse.</p>
            {QUINZE.map(([t, c], i) => (
              <Comando key={t} titulo={`${i + 1}. ${t}`} code={c} />
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              Outras 40 coisas para pedir
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {QUARENTA.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <p className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">{BOAS_PRATICAS}</p>
        </div>
      )}

      <SalesCta utmContent="museguia" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
