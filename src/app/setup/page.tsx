"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Wrench,
  ListChecks,
  Terminal,
  ArrowUpRight,
  Clapperboard,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#E1306C";

const URL_CONECTOR = `https://mcp.ootto.ai/mcp`;

const CLAUDE_CODE = `claude mcp add --transport http ootto https://mcp.ootto.ai/mcp`;

const PASSOS = [
  "Crie a sua conta em ootto.ai e cadastre a sua marca: digite o seu site, o seu @ do Instagram ou uma frase sobre o que você vende. O Ootto lê e anota o que você vende, para quem e o seu tom de voz. Dá para ajustar tudo.",
  "Conecte o Instagram (opcional): use uma conta Business ou Creator. Sem ele o Ootto pesquisa, escreve e cria os Reels, só não publica.",
  "No Claude, abra Customize, depois Connectors, clique em + Add e escolha Add custom connector. No claude.ai e no Claude Desktop os passos são iguais.",
  "Dê o nome Ootto e cole o endereço do conector (abaixo). Deixe as configurações avançadas vazias.",
  "Clique em Connect, entre no Ootto com a mesma conta e clique em Allow. Não existe chave para copiar.",
  "Abra uma conversa nova, cole o primeiro prompt abaixo e comece.",
];

const PROMPTS = [
  {
    t: "1. Pesquisar o seu nicho",
    n: "Troque o que está entre colchetes.",
    c: `Use o conector Ootto. Pesquise os criadores e os Reels que mais estão funcionando no meu nicho [escreva o seu nicho]. Para cada um dos 10 melhores Reels, me diga o gancho, o roteiro e a estrutura. No final, resuma o que eles têm em comum.`,
  },
  {
    t: "2. Ideias a partir do que funciona",
    c: `Com a pesquisa que você fez e a minha marca no Ootto, sugira 15 ideias de Reels para mim. Para cada uma: gancho de 3 segundos, resumo do roteiro e por que ela tende a funcionar no meu nicho. Priorize o que me diferencia dos outros.`,
  },
  {
    t: "3. Criar os primeiros Reels",
    n: "Comece com poucos para ver o resultado e ajustar. A quantidade final depende do seu plano.",
    c: `Escolha as 3 melhores ideias da lista e crie os 3 Reels verticais na minha marca (cores e tom de voz do Ootto), com legenda. Salve na minha biblioteca do Ootto. Não publique nada ainda e me avise quando estiverem prontos.`,
  },
  {
    t: "4. Ajustar um Reel",
    c: `No Reel [número ou nome], deixe o gancho mais forte e a legenda mais curta. Gere uma nova versão e mantenha a anterior.`,
  },
  {
    t: "5. Aprovar e agendar",
    n: "O Ootto só publica depois da sua aprovação.",
    c: `Mostre os 3 Reels prontos. Os que eu aprovar, agende em horários diferentes ao longo desta semana. Me liste o que foi agendado.`,
  },
  {
    t: "6. Estudar os vencedores e repetir",
    n: "É o ciclo do vídeo: postar, ver o que funcionou e fazer mais parecidos.",
    c: `Leia o desempenho dos meus últimos Reels (visualizações, curtidas e comentários). Diga quais foram os 3 melhores e por quê. Depois crie mais 5 Reels parecidos com eles, em versões diferentes, e deixe prontos na biblioteca para eu aprovar.`,
  },
  {
    t: "7. Comentários",
    c: `Leia os comentários dos meus últimos posts, agrupe as perguntas que mais se repetem e escreva uma resposta para cada grupo no meu tom de voz. Me mostre antes de responder qualquer coisa.`,
  },
];

const FERRAMENTAS = [
  { nome: "Pesquisa", desc: "Encontra os criadores e Reels que estão funcionando no seu nicho e lê o gancho, o roteiro e a estrutura de cada um." },
  { nome: "Ideias", desc: "Sugere ideias de Reels e carrosséis a partir do que funciona e do que diferencia o seu negócio." },
  { nome: "Criar", desc: "Cria Reels verticais e carrosséis na cor e no tom da sua marca. Vai para a sua biblioteca no Ootto." },
  { nome: "Ajustar", desc: "Gera uma nova versão do Reel com a mudança que você pedir. A anterior fica guardada." },
  { nome: "Agendar e postar", desc: "Agenda ou publica no seu Instagram depois da sua aprovação. Dá para mudar ou cancelar um agendamento." },
  { nome: "Desempenho e comentários", desc: "Lê como os seus posts foram (visualizações, curtidas, comentários). Responder um comentário é um pedido separado seu." },
];

const LINKS = [
  { nome: "Ootto para o Claude: guia oficial de conexão", url: "https://www.ootto.ai/claude-connector", d: "Os passos e as ferramentas do conector." },
  { nome: "Planos do Ootto", url: "https://www.ootto.ai/pricing", d: "Valores e o que cada plano inclui." },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#E1306C]/50"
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

export default function SetupPage() {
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
          <Clapperboard className="h-4 w-4" />
          Setup completo · Claude + Instagram
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O setup para o Claude criar os seus <span style={{ color: ACCENT }}>Reels no Instagram</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Conecte um conector ao Claude e peça Reels na sua marca: ele pesquisa o seu nicho, estuda o que viralizou, cria, ajusta e agenda. Você só aprova.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Passo a passo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do cadastro à primeira conversa, em cerca de 2 minutos de conexão.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />7 prompts prontos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Da pesquisa do nicho ao ciclo semanal de Reels.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wrench className="h-4 w-4" style={{ color: ACCENT }} />
              O que o conector faz
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">As ferramentas que o Claude passa a usar.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="setup-page"
          accent={ACCENT}
          buttonTextColor="#2a0714"
          title="Receba o setup"
          description="Preencha seus dados para liberar o passo a passo, o endereço do conector e os prompts."
          contentNote="Você vai liberar: o passo a passo, o endereço do conector e os 7 prompts."
          buttonLabel="Liberar o setup"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Passo a passo
            </h2>
            <p className="text-sm text-[#999]">
              O vídeo não cita o nome do conector. Este guia usa o Ootto, o conector que faz Reels dentro do Claude. Para o Claude, o plano Pro ou Max é o recomendado.
            </p>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {PASSOS.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <Comando titulo="Endereço do conector" nota="Cole exatamente este endereço, nunca o link do seu Instagram ou do seu site." code={URL_CONECTOR} />
            <Comando titulo="No Claude Code" nota="Rode o comando e entre no Ootto quando o Claude Code pedir." code={CLAUDE_CODE} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Os 7 prompts
            </h2>
            {PROMPTS.map((p) => (
              <Comando key={p.t} titulo={p.t} nota={p.n} code={p.c} />
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Wrench className="h-6 w-6" style={{ color: ACCENT }} />O que o conector faz
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {FERRAMENTAS.map((f) => (
                <article key={f.nome} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <h3 className="text-base font-semibold" style={{ color: ACCENT }}>
                    {f.nome}
                  </h3>
                  <p className="mt-1 text-[#ccc]">{f.desc}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ArrowUpRight className="h-6 w-6" style={{ color: ACCENT }} />
              Links oficiais
            </h2>
            <div className="grid gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-white/30"
                >
                  <span>
                    <span className="block font-semibold">{l.nome}</span>
                    <span className="block text-sm text-[#999]">{l.d}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
          </section>

          <p className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            O Ootto é um serviço com planos pagos (a partir de US$ 10 por semana ou US$ 48 por mês, valores do site em 14/12/2026). Em todos os planos nada é publicado sem a sua aprovação. Entre no Instagram você mesmo e nunca passe a senha em um pedido.
          </p>
        </div>
      )}

      <SalesCta utmContent="setup" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
