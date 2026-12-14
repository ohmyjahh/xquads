"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Search,
  ShieldAlert,
  ListChecks,
  AlertTriangle,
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

const P5 = `Repita esta pesquisa inteira (os 4 pedidos) toda segunda-feira de manhã e me avise quando estiver pronta. Se não for possível agendar tarefas repetidas, me diga isso agora e me explique o que é possível.`;

const PLANO_B = `Vou colar abaixo os dados que eu mesmo copiei: [os textos e métricas dos meus últimos 20 posts], [as 5 contas do meu nicho e os ganchos dos Reels mais vistos] e [os comentários do último mês]. Faça a análise dos 4 pedidos (o que mais cresceu, o que trouxe seguidores, perguntas repetidas) e escreva 5 roteiros de Reels. Não invente números que eu não tenha colado.`;

const HOJE = [
  { item: "App em português, no Brasil", status: "Confirmado", nota: "Lançado em 03/12/2026 no app, em muse.ai e no WhatsApp, para maiores de 18, grátis até um limite não divulgado." },
  { item: "Abrir navegador e preencher formulários", status: "Segundo a Meta", nota: "E pedir sua aprovação em ações sensíveis, como compra." },
  { item: "Tarefas agendadas", status: "Parcial", nota: "Um teste mostrou o Muse agendando uma checagem de preço diária. Não achei confirmação de tarefas semanais." },
  { item: "Conversar nas DMs do Instagram", status: "Ainda não no Brasil", nota: "Essa integração não chegou ao Brasil até onde achei." },
  { item: "Ler o Instagram de concorrentes e o seu", status: "Não confirmado", nota: "Perfis públicos podem ser visíveis pelo navegador dele, mas teste antes. Contas privadas, não." },
  { item: "Postar, agendar posts ou responder comentários", status: "Não faz", nota: "Segundo as reportagens. Você grava e posta." },
];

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

const AVISOS = [
  "Só perfis públicos. Nunca dê sua senha do Instagram ao Muse nem a qualquer ferramenta, e não entre na conta de outras pessoas.",
  "O Instagram proíbe, nos Termos de Uso, a coleta automatizada de informações sem permissão. Use para estudar o que é público e não para copiar conteúdo: copie o formato e a ideia, não o texto nem o vídeo dos outros.",
  "Aprove você mesmo cada ação sensível. Há relatos, que eu não conferi, de o Muse agir com dados que o usuário não havia liberado: leia cada pedido de aprovação antes de aceitar.",
  "Revise o que ele conectou em Configurações do app, desligue o uso das conversas para treino em Controles de dados e lembre que apagar a conversa não apaga a memória: peça para o Muse esquecer.",
  "Números e análises vindos de IA podem errar. Confira os dados importantes no próprio Instagram (Insights) antes de decidir.",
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
          Sem enrolação: a tabela abaixo mostra o que o Muse faz de fato no Brasil hoje, e o que ainda precisa de teste.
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
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O pedido para rodar toda segunda, e o plano B se não der.</p>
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
          description="Preencha seus dados para liberar os 4 pedidos, o agendamento semanal e as 20 ideias."
          contentNote="Você vai liberar: os 4 pedidos, o pedido semanal, o plano B, as 20 ideias e o que o Muse faz hoje no Brasil."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />O que o Muse faz de fato no Brasil hoje
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#2a2a2e]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1a1a1d] text-[#999]">
                  <tr>
                    <th className="p-3 font-medium">O quê</th>
                    <th className="p-3 font-medium">Situação</th>
                    <th className="p-3 font-medium">Observação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2e] text-[#ccc]">
                  {HOJE.map((h) => (
                    <tr key={h.item}>
                      <td className="p-3 font-semibold">{h.item}</td>
                      <td className="p-3" style={{ color: ACCENT }}>
                        {h.status}
                      </td>
                      <td className="p-3 text-[#999]">{h.nota}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#777]">
              Fontes: política oficial em muse.ai/privacy e reportagens sobre o lançamento no Brasil em 03/12/2026 (o Cut.Pro cita a Meta
              Brasil e um teste do Canaltech). Não achei o comunicado original da Meta. O vídeo mostra o pedido funcionando, mas teste no
              seu app: o Muse e o acesso ao Instagram mudam rápido.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Search className="h-6 w-6" style={{ color: ACCENT }} />
              Os 4 pedidos
            </h2>
            <Comando titulo="Pedido 1: quem cresceu no seu nicho" nota="Troque [seu nicho]. Peça um de cada vez, na mesma conversa." code={P1} />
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
              O vídeo diz que o Muse repete tudo sozinho e avisa quando termina. Reportagens mostram que ele aceita tarefas agendadas (por
              exemplo, checar um preço todo dia), mas não confirmei uma rotina semanal desse tipo. Faça o pedido abaixo e veja a resposta:
              se ele aceitar, confira na primeira segunda se chegou.
            </p>
            <Comando titulo="Pedido semanal" code={P5} />
            <Comando
              titulo="Plano B: se o Muse não conseguir ver o Instagram"
              nota="Funciona no Muse e em qualquer outro assistente de IA. Você copia os dados do seu Insights e dos perfis públicos e cola."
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

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldAlert className="h-6 w-6" style={{ color: ACCENT }} />
              Cuidados
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {AVISOS.map((a) => (
                <li key={a} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Os pedidos são meus, escritos a partir do vídeo. Não testei o Muse com Instagram aqui e não há promessa de resultado. Dados
              conferidos em 14/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="museguia" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
