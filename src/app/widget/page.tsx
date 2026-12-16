"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Smartphone,
  ListChecks,
  Terminal,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#38BDF8";

const OFICIAIS = [
  {
    t: "1. Próxima reunião",
    n: "Prompt oficial da Anthropic, traduzido.",
    c: "Faça para mim um widget de tela inicial com a minha próxima reunião, o que eu preciso saber para ela e um botão para entrar.",
    en: "Make me a Home Screen widget with my next meeting, what I need to know for it, and a button to join.",
  },
  {
    t: "2. Contagem regressiva do lançamento",
    n: "Troque a data e os itens pelos seus.",
    c: "Faça para mim um widget de tela inicial que conta os dias até o nosso lançamento de 14 de janeiro e lista o que falta: QA, a página de preços e o press kit.",
    en: "Make me a Home Screen widget that counts down to our January 14 launch and lists what's left: QA, the pricing page, and the press kit.",
  },
  {
    t: "3. Pedidos da loja (Android)",
    n: "Precisa de uma planilha conectada ao Claude.",
    c: "Faça para mim um widget de tela inicial com os pedidos da planilha da minha loja, onde eu possa fazer perguntas sobre eles.",
    en: "Make me a Home Screen widget with the orders in my store's spreadsheet where I can ask questions about them.",
  },
  {
    t: "4. Placar retrô",
    n: "Troque o esporte pelo seu.",
    c: "Faça para mim um widget de tela inicial com um placar retrô para acompanhar as minhas vitórias e derrotas no pickleball.",
    en: "Make me a Home Screen widget with a retro scoreboard to track my pickleball wins and losses.",
  },
];

const EXTRAS = [
  { t: "Tarefas do dia", c: "Faça para mim um widget de tela inicial com as 5 tarefas mais importantes de hoje, que eu possa riscar quando terminar." },
  { t: "Metas de vendas da semana", c: "Faça para mim um widget de tela inicial com as minhas metas de vendas da semana e quanto já foi feito, usando a minha planilha de vendas conectada." },
  { t: "Contagem regressiva de prova ou evento", c: "Faça para mim um widget de tela inicial que conta os dias até [data da prova ou do evento] e mostra o que ainda falta estudar ou preparar." },
  { t: "Próxima viagem", c: "Faça para mim um widget de tela inicial com a minha próxima viagem: destino, data, horário de saída e uma lista do que falta levar." },
  { t: "Treino do dia", c: "Faça para mim um widget de tela inicial com o treino de hoje que eu vou digitar: exercícios, séries e repetições." },
  { t: "Lista de compras (Android)", c: "Faça para mim um widget de tela inicial onde eu possa digitar a minha lista de compras direto nele e você organize por corredor." },
];

const REQUISITOS = [
  "Plano Claude Pro, Max ou Ultra (os widgets estão em beta nesses planos).",
  "iPhone com iOS 26.4 ou mais novo, ou Android 12 ou mais novo.",
  "App do Claude atualizado.",
  "Se o widget precisar de dados, o app que você quer usar conectado ao Claude. Cada widget usa um app conectado, ou sites que você aprovar.",
];

const IPHONE = [
  "Abra o app do Claude e peça: faça um widget de tela inicial com o que você quer ver. Ajuste pedindo mudanças até gostar.",
  "Segure a tela inicial do iPhone e toque em Editar.",
  "Toque em Adicionar Widget e escolha Claude.",
  "Deslize até Widgets e toque em Adicionar Widget.",
  "Toque em Escolher e pegue o seu widget.",
];

const ANDROID = [
  "Peça o widget no app do Claude, do mesmo jeito.",
  "Adicione o widget do Claude na tela inicial pelo menu de widgets do seu aparelho (os toques variam por marca) e escolha o seu.",
  "No Android você ainda pode rolar listas, digitar direto no widget e combinar com o papel de parede.",
];

const COMO = [
  "O Claude geralmente pede a sua permissão antes de usar um app ou site.",
  "O widget continua atualizando com o app fechado, normalmente a cada 15 a 60 minutos.",
  "Se você ficar 7 dias sem abrir o app do Claude, as atualizações pausam até você abrir de novo.",
  "Criar o widget e as atualizações dele contam no limite do seu plano.",
  "Se um widget não sair certo de primeira, peça o ajuste. Por enquanto não dá para compartilhar widgets.",
];

const LINKS = [
  { nome: "Make your own phone widgets with Claude (Anthropic)", url: "https://claude.com/resources/articles/make-widgets", d: "O anúncio oficial, com os prompts e os requisitos." },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#38BDF8]/50"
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

export default function WidgetPage() {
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
          <Smartphone className="h-4 w-4" />
          Widgets do Claude · beta
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Pack de prompts para criar <span style={{ color: ACCENT }}>widgets com o Claude</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Descreva o que quer ver na tela inicial do celular e o Claude monta o widget. Aqui estão os prompts prontos, o passo a passo para adicionar e os requisitos.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              4 prompts oficiais
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Da Anthropic, traduzidos para o português.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4" style={{ color: ACCENT }} />
              6 ideias extras
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Para testar e adaptar ao seu dia a dia.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Passo a passo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">iPhone e Android, com o checklist de requisitos.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="widget-page"
          accent={ACCENT}
          buttonTextColor="#04202e"
          title="Receba o pack de widgets"
          description="Preencha seus dados para liberar os prompts, o passo a passo e o checklist."
          contentNote="Você vai liberar: os 4 prompts oficiais, 6 ideias extras, o passo a passo e os requisitos."
          buttonLabel="Liberar o pack"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Antes de começar
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {REQUISITOS.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Os 4 prompts oficiais
            </h2>
            <p className="text-sm text-[#999]">Os mesmos exemplos da Anthropic. O seu widget pode ficar diferente do exemplo, e dá para pedir ajustes.</p>
            {OFICIAIS.map((p) => (
              <div key={p.t} className="space-y-2">
                <Comando titulo={p.t} nota={p.n} code={p.c} />
                <p className="text-xs text-[#666]">Original: {p.en}</p>
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              6 ideias extras para testar
            </h2>
            <p className="text-sm text-[#999]">Ideias nossas, para você adaptar e testar. Ajuste até ficar do seu jeito.</p>
            {EXTRAS.map((p) => (
              <Comando key={p.t} titulo={p.t} code={p.c} />
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Smartphone className="h-6 w-6" style={{ color: ACCENT }} />
              Como adicionar na tela inicial
            </h2>
            <h3 className="font-semibold">iPhone</h3>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {IPHONE.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <h3 className="font-semibold">Android</h3>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {ANDROID.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Como os widgets funcionam
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {COMO.map((t, i) => (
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
              <ArrowUpRight className="h-6 w-6" style={{ color: ACCENT }} />
              Fonte oficial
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
        </div>
      )}

      <SalesCta utmContent="widget" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
