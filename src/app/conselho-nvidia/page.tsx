"use client";

import { useState, useSyncExternalStore } from "react";
import { Cpu, ArrowUpRight, AlertTriangle, CheckCircle2, ShieldQuestion, Server, ListChecks, Clock, Users } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#22C55E";
const CONFERIDO = "12/11/2026, às 11h10 (horário de Brasília)";
const NEWSROOM = "https://nvidianews.nvidia.com/";
const COMUNICADO = "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition";

const PONTOS = [
  { icone: CheckCircle2, nome: "1. O que o comunicado confirma", texto: "A renúncia, a data e o que a Nvidia disse, com a fonte." },
  { icone: Users, nome: "2. Quem comanda agora", texto: "A CEO interina, o novo presidente do conselho e a busca por um CEO permanente." },
  { icone: Server, nome: "3. O que muda no roadmap e no fornecimento", texto: "O que a Nvidia diz sobre operações, clientes e produtos, e o que ainda não se sabe." },
  { icone: ShieldQuestion, nome: "4. O que o comunicado não diz", texto: "O motivo e a investigação: o que é fato e o que é reportagem." },
  { icone: ListChecks, nome: "5. O que observar no balanço de 17/11", texto: "Quem assina contrato de compute agora e o que acompanhar nos próximos dias." },
];

const ALERTAS = [
  "Conteúdo educacional. Não é recomendação de investimento, de compra nem de venda de ações.",
  "A notícia muda rápido. Os fatos abaixo foram conferidos em 12/11/2026, às 11h10 (horário de Brasília). Se a Nvidia publicar um novo comunicado, esta página fica desatualizada: confira o site oficial antes de agir.",
  "O comunicado da Nvidia sobre a renúncia não informa o motivo e não menciona o resultado da investigação independente. Esta página não especula motivo, e o silêncio do comunicado não é prova de nada.",
  "Suspeita não é condenação. O que se diz sobre espionagem é reportagem e avaliação atribuída a autoridades dos EUA, não decisão da Justiça. Esta página não nomeia terceiros e não trata da vida privada de ninguém.",
  "Os números de mercado mudam por hora e variam por fonte. O valor abaixo está atribuído a quem o publicou, com a hora.",
  "WSJ e Reuters estão atrás de assinatura ou bloqueiam a leitura automática, então não os abri.",
];

type Fato = { data: string; texto: string; fonte: string; url: string };

const ULTIMO: Fato = {
  data: "12/11 · último fato",
  texto:
    "A Nvidia anunciou que Jensen Huang renunciou aos cargos de presidente (President), CEO e membro do conselho, com efeito imediato. Colette Kress, vice-presidente executiva e diretora financeira (CFO) desde 2013, é a CEO interina e continua como CFO até haver um sucessor permanente. Harvey C. Jones foi nomeado o primeiro presidente do conselho (Chair). O conselho iniciou a busca por um CEO permanente e vai considerar candidatos internos e externos. O balanço do terceiro trimestre fiscal de 2027 continua marcado para terça-feira, 17/11.",
  fonte: "Comunicado oficial da Nvidia, 12/11/2026",
  url: COMUNICADO,
};

const CONFIRMADO: Fato[] = [
  {
    data: "08/11",
    texto:
      "O conselho da Nvidia anunciou uma investigação independente por causa de reportagens de que o CEO teria sido alvo de um esforço de inteligência estrangeira. No mesmo comunicado, disse não ter motivo para acreditar que a segurança nacional ou segredos da empresa tenham sido comprometidos, e que tinha confiança no CEO.",
    fonte: "Comunicado do conselho, Nvidia",
    url: "https://nvidianews.nvidia.com/news/statement-from-nvidia-board-of-directors",
  },
  {
    data: "10/11",
    texto:
      "Os diretores independentes contrataram Joon H. Kim, ex-procurador federal interino de Nova York, e o escritório Wachtell, Lipton, Rosen & Katz para conduzir uma investigação \"completa e independente\".",
    fonte: "Comunicado dos diretores independentes, Nvidia",
    url: "https://nvidianews.nvidia.com/news/statement-from-the-independent-members-of-the-nvidia-board",
  },
  {
    data: "11/11 (quarta)",
    texto:
      "O conselho se reuniu na noite de quarta para decidir sobre o futuro do CEO, segundo reportagens do Guardian e da CNN. A renúncia foi anunciada na manhã seguinte.",
    fonte: "Guardian e CNN",
    url: "https://www.theguardian.com/technology/2026/nov/12/nvidia-board-decision-ceo-jensen-huang-alleged-second-affair",
  },
];

const QUEM_COMANDA = [
  "Colette Kress, executiva da Nvidia desde setembro de 2013 e diretora financeira (CFO), é a CEO interina. Ela acumula as duas funções até que um sucessor permanente seja nomeado.",
  "Harvey C. Jones foi nomeado o primeiro presidente do conselho (Chair) da história da empresa. Segundo o comunicado, ele é empreendedor, executivo de tecnologia e investidor há mais de 30 anos, e já foi CEO e presidente executivo da Synopsys.",
  "O conselho iniciou a busca por um CEO permanente e vai considerar candidatos internos e externos. Até a conferência, não havia nome anunciado.",
];

const DIA_A_DIA = [
  "O presidente do conselho diz, no comunicado, que o conselho tem \"total confiança\" na CEO interina e na equipe de liderança, e que espera que as operações, os compromissos com clientes e o roadmap de produtos continuem \"sem interrupção\". É a expectativa declarada pela Nvidia, não uma garantia.",
  "A CEO interina diz no comunicado que se compromete a construir sobre a base criada pelo fundador nos últimos 33 anos e que o foco segue em clientes, parceiros, desenvolvedores e acionistas.",
  "Exemplo de compromisso grande em andamento: em 27/10, a Nvidia comunicou a expansão do Vera Rubin com a Oracle, em escala de vários gigawatts (comunicado da Nvidia).",
  "Mercado, segundo a CNN: às 9h02 ET (11h02 em Brasília) de 12/11, as ações caíam 10% no pré-mercado depois do anúncio. É um número do pré-mercado, que muda a cada minuto.",
];

const LEITURA_CUSTO =
  "Leitura nossa, não fato confirmado: contrato de GPU de vários anos e roadmap de produto dependem de quem assina e de quem decide. Enquanto a liderança é interina, o que os clientes vão querer ver é se os compromissos e o roadmap seguem como a Nvidia diz. É isso que pode chegar ao seu custo de compute.";

const NAO_DIZ = [
  "O comunicado de 12/11 diz que Huang renunciou. Não diz o motivo e não menciona a investigação independente anunciada em 08/11 (Joon H. Kim e o escritório Wachtell, contratados em 10/11).",
  "Não transforme silêncio em acusação: a ausência de explicação no comunicado não é prova de nada.",
  "A Nvidia, no comunicado de 08/11, dizia que o conselho \"não tinha motivo para acreditar\" que segredos da empresa ou a segurança nacional foram comprometidos.",
  "A CNN reporta que autoridades dos EUA acreditam que uma pessoa ligada ao CEO trabalhava como espiã da China. Essa é a avaliação atribuída a elas, não uma condenação.",
  "A CNN também registra que o Ministério das Relações Exteriores da China chamou as acusações de \"especulação infundada\".",
];

const ANTES_DE_FECHAR = [
  "Antes de assinar um contrato longo de compute, peça cláusulas que permitam revisar preço e prazo de entrega se algo mudar no fornecedor.",
  "Evite concentrar toda a capacidade em um único fornecedor ou região quando houver alternativa, e compare opções antes de decidir.",
  "Se não houver urgência, considere esperar o balanço de 17/11 e os próximos comunicados antes da decisão de maior valor.",
];

const OBSERVAR = [
  "O balanço do terceiro trimestre fiscal de 2027, na terça, 17/11, por volta de 13h20 no horário do Pacífico (cerca de 18h20 em Brasília), com teleconferência às 14h (19h em Brasília), e o que a Nvidia disser ali sobre o roadmap e os clientes.",
  "O nome do CEO permanente, em novos comunicados no site de notícias da Nvidia.",
  "Qualquer aviso da sua nuvem ou fornecedor sobre preço ou prazo de GPU.",
];

const CHINA = [
  "A CNN reporta que um analista aponta o Sudeste Asiático como brecha para chips avançados chegarem à China apesar dos controles dos EUA.",
  "A CNN também reporta tensão dentro do governo dos EUA sobre o acesso chinês a chips da Nvidia, segundo duas pessoas a par do assunto ouvidas pela CNN.",
  "Tudo isso é reportagem e opinião de analista. O comunicado de 12/11 não fala desse tema e, nas fontes que li, não há anúncio de lei nova nem de decisão do governo nesse sentido.",
];

const LEITURA_CHINA =
  "Leitura nossa: se as regras de exportação endurecerem, a oferta de GPU e o preço podem mudar. É uma variável a acompanhar, mas ainda não é um fato.";

const FONTES = [
  { nome: "Nvidia: anúncio de transição de CEO (12/11/2026)", url: COMUNICADO },
  { nome: "Nvidia: comunicado do conselho (08/11/2026)", url: "https://nvidianews.nvidia.com/news/statement-from-nvidia-board-of-directors" },
  { nome: "Nvidia: comunicado dos diretores independentes (10/11/2026)", url: "https://nvidianews.nvidia.com/news/statement-from-the-independent-members-of-the-nvidia-board" },
  { nome: "Nvidia: Vera Rubin com a Oracle (27/10/2026)", url: "https://nvidianews.nvidia.com/news/nvidia-and-oracle-expand-nvidia-vera-rubin-to-multi-gigawatt-scale-and-bring-nvidia-vera-cpu-to-oracle-cloud-infrastructure" },
  { nome: "CNN: cobertura ao vivo (atualizada em 12/11/2026)", url: "https://www.cnn.com/2026/11/11/business/live-news/nvidia-jensen-huang-investigation-fallout" },
  { nome: "The Guardian (12/11/2026)", url: "https://www.theguardian.com/technology/2026/nov/12/nvidia-board-decision-ceo-jensen-huang-alleged-second-affair" },
];

function Lista({ itens }: { itens: string[] }) {
  return (
    <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
      {itens.map((t) => (
        <p key={t} className="flex gap-3 text-sm leading-relaxed text-[#bbb]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
          <span>{t}</span>
        </p>
      ))}
    </article>
  );
}

export default function ConselhoNvidiaPage() {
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
        <div className="rounded-xl px-4 py-3 text-center text-xs font-mono" style={{ backgroundColor: `${ACCENT}1A`, color: ACCENT }}>
          PRÉVIA LOCAL · conteúdo aberto. Em produção, o acesso fica protegido.
        </div>
      )}

      <header className="space-y-5 pt-6 text-center">
        <p className="inline-flex items-center gap-2 text-xs font-mono text-[#999]">
          <Clock className="h-3.5 w-3.5" />
          Fatos conferidos em {CONFERIDO}
        </p>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${ACCENT}4D`, color: ACCENT }}>
            <Cpu className="h-4 w-4" />
            Nvidia · fatos datados e com fonte
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O que muda pra quem usa IA:{" "}
          <span style={{ color: ACCENT }}>a saída de Jensen Huang em 5 pontos</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Quem assina contrato de compute agora, o que a transição muda no roadmap e no
          fornecimento e o que observar no balanço de 17/11.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Os 5 pontos</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PONTOS.map((r) => (
            <article key={r.nome} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <r.icone className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                {r.nome}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#999]">{r.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="conselho-nvidia-page"
          accent={ACCENT}
          buttonTextColor="#052e16"
          title="Receba o resumo dos 5 pontos"
          description="Preencha seus dados para liberar o resumo com as datas, as fontes e o que observar."
          contentNote="Você vai liberar: os 5 pontos com data e fonte de cada fato."
          buttonLabel="Liberar o resumo"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="rounded-xl border p-5" style={{ borderColor: "#F59E0B66", backgroundColor: "#F59E0B14" }}>
            <h2 className="flex items-center gap-2 font-semibold text-[#FBBF24]">
              <AlertTriangle className="h-5 w-5" />
              Leia antes de usar
            </h2>
            <ul className="mt-3 space-y-2">
              {ALERTAS.map((a) => (
                <li key={a} className="flex gap-3 text-sm leading-relaxed text-[#ddd]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBBF24]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">1. O que o comunicado confirma</h2>
            <article className="space-y-2 rounded-xl border p-5" style={{ borderColor: `${ACCENT}66`, backgroundColor: `${ACCENT}0F` }}>
              <p className="text-sm font-semibold" style={{ color: ACCENT }}>{ULTIMO.data}</p>
              <p className="text-sm leading-relaxed text-[#ddd]">{ULTIMO.texto}</p>
              <a href={ULTIMO.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: ACCENT }}>
                {ULTIMO.fonte}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
            <h3 className="pt-2 text-lg font-semibold">Como chegamos até aqui</h3>
            {CONFIRMADO.map((f) => (
              <article key={f.data} className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <p className="text-sm font-semibold" style={{ color: ACCENT }}>{f.data}</p>
                <p className="text-sm leading-relaxed text-[#bbb]">{f.texto}</p>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: ACCENT }}>
                  {f.fonte}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">2. Quem comanda agora</h2>
            <Lista itens={QUEM_COMANDA} />
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">3. O que muda no roadmap e no fornecimento</h2>
            <Lista itens={DIA_A_DIA} />
            <p className="text-sm leading-relaxed text-[#999]">{LEITURA_CUSTO}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">4. O que o comunicado não diz</h2>
            <Lista itens={NAO_DIZ} />
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">5. O que observar no balanço de 17/11</h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Para quem assina contrato de compute agora. Orientações gerais nossas, não recomendação financeira.
            </p>
            <Lista itens={ANTES_DE_FECHAR} />
            <h3 className="pt-2 text-lg font-semibold">O que observar nos próximos dias</h3>
            <Lista itens={OBSERVAR} />
            <h3 className="pt-2 text-lg font-semibold">Um fator externo: o canal China (reportagem)</h3>
            <Lista itens={CHINA} />
            <p className="text-sm leading-relaxed text-[#999]">{LEITURA_CHINA}</p>
            <a
              href={NEWSROOM}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-6 py-4 text-sm font-semibold text-[#bbb] transition-colors hover:text-white"
            >
              Abrir o site de notícias da Nvidia
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </section>

          <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
            <h2 className="text-lg font-semibold">Fontes</h2>
            <ul className="mt-3 space-y-2">
              {FONTES.map((f) => (
                <li key={f.url}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 text-sm leading-relaxed text-[#bbb] hover:text-white">
                    <span>{f.nome}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#777]">Fatos conferidos em {CONFERIDO}</p>
          </section>
        </div>
      )}

      <SalesCta utmContent="conselho-nvidia" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
