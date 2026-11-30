"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  Code2,
  FileText,
  GraduationCap,
  Info,
  Layers,
  PlayCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#5EEAD4";
const ACCENT_TEXT = "#0a0a0a";
const SITE = "https://cs329z.stanford.edu/";

type Aula = {
  numero: number;
  titulo: string;
  data: string;
  video: string;
  slides?: string;
  codigo?: string;
};

const slides = (n: number) =>
  `https://web.stanford.edu/class/cs329z/slides/lecture${String(n).padStart(2, "0")}.pdf`;

// Slides conferidos (HTTP 200, PDF) em 30/11/2026. A aula 14 (conversa) não tem PDF.
const AULAS: Aula[] = [
  { numero: 1, titulo: "Introdução: o que são sistemas agênticos", data: "23/09", video: "https://youtu.be/DGI4vucR71w", slides: slides(1) },
  { numero: 2, titulo: "LLMs para quem constrói agentes", data: "28/09", video: "https://youtu.be/Vr1NzH8bT44", slides: slides(2) },
  { numero: 3, titulo: "RAG: buscar respostas nos seus arquivos", data: "30/09", video: "https://youtu.be/psLc-46GqY0", slides: slides(3) },
  { numero: 4, titulo: "Uso de ferramentas, function calling e MCP", data: "05/10", video: "https://youtu.be/s0S38lz6O7M", slides: slides(4) },
  {
    numero: 5,
    titulo: "Frameworks e orquestração (DSPy, LangGraph)",
    data: "07/10",
    video: "https://youtu.be/q0Q-Hy8TTps",
    slides: slides(5),
    codigo: "https://github.com/cs329z/lecture5-frameworks",
  },
  { numero: 6, titulo: "Padrões de design de agentes (ReAct, Reflexion, CodeAct)", data: "12/10", video: "https://youtu.be/JC_pLC5EX_w", slides: slides(6) },
  { numero: 7, titulo: "Arquiteturas de memória de agentes", data: "14/10", video: "https://youtu.be/qh5tP6PBZ6U", slides: slides(7) },
  { numero: 8, titulo: "Sistemas multiagente", data: "19/10", video: "https://youtu.be/TlX_ft_PQIM", slides: slides(8) },
  { numero: 9, titulo: "Otimização", data: "21/10", video: "https://youtu.be/e_m99aR7_3Q", slides: slides(9) },
  { numero: 10, titulo: "Aula convidada: Terminal-Bench, com Ryan Marten e Alex Shaw", data: "26/10", video: "https://youtu.be/7GW-9ug2nvw", slides: slides(10) },
  { numero: 11, titulo: "Que dados os agentes precisam", data: "28/10", video: "https://youtu.be/HbgZFwWj4vY", slides: slides(11) },
  { numero: 12, titulo: "Seleção e qualidade de dados", data: "02/11", video: "https://youtu.be/y2cwbmOy12U", slides: slides(12) },
  { numero: 13, titulo: "Avaliação de sistemas agênticos e benchmarks", data: "04/11", video: "https://youtu.be/_iVIugwpiUI", slides: slides(13) },
  { numero: 14, titulo: "Conversa com Andrew Ng", data: "09/11", video: "https://youtu.be/aDHf1r6ZZRA" },
  { numero: 15, titulo: "LLM como juiz e infraestrutura de avaliação", data: "11/11", video: "https://youtu.be/J61-q-mk9y0", slides: slides(15) },
];

const PROXIMAS = [
  "SWE-bench, com o convidado Carlos Jimenez",
  "Segurança e guardrails",
  "Agentes de programação",
  "Agentes pessoais",
  "Demo Day",
];

const APRENDE = [
  "RAG, para o agente buscar respostas nos seus arquivos",
  "Uso de ferramentas (function calling e MCP)",
  "Loops de agente construídos do zero",
  "Frameworks como DSPy e LangGraph",
  "Memória, sistemas multiagente e avaliação",
];

const BLOCOS = [
  {
    faixa: "Aulas 1 a 4",
    nome: "A base",
    texto:
      "O que é um agente, como os LLMs funcionam por dentro, RAG e uso de ferramentas. Com isso você já entende as peças de qualquer agente.",
  },
  {
    faixa: "Aulas 5 a 8",
    nome: "Frameworks, padrões, memória e multiagente",
    texto:
      "Como montar agentes de verdade com DSPy e LangGraph, os padrões que funcionam (ReAct, Reflexion, CodeAct), memória e vários agentes trabalhando juntos.",
  },
  {
    faixa: "Aulas 9 a 15",
    nome: "Otimização, dados e avaliação",
    texto:
      "Como melhorar o agente, que dados ele precisa e como medir se ele funciona, com benchmarks e LLM como juiz. Inclui as aulas convidadas e a conversa com Andrew Ng.",
  },
];

const AVISO =
  "É grátis para assistir, mas não dá certificado nem matrícula em Stanford, e as aulas são em inglês.";

export default function StanfordPage() {
  const [formUnlocked, setFormUnlocked] = useState(false);

  const storedLead = useSyncExternalStore(() => () => {}, () => hasCapturedLead(), () => false);
  const review = useSyncExternalStore(
    () => () => {},
    () => ["localhost", "127.0.0.1"].includes(window.location.hostname),
    () => false
  );
  const unlocked = review || storedLead || formUnlocked;

  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 pb-16 text-white">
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
          <GraduationCap className="h-4 w-4" />
          CS329Z · Stanford · outono 2026
        </span>
        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          A Stanford liberou o curso inteiro de agentes de IA,{" "}
          <span style={{ color: ACCENT }}>de graça para assistir</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#999]">
          As aulas do CS329Z, Engineering AI Agents, estão no YouTube com os slides públicos. Dá
          para aprender a construir agentes de IA com o mesmo material dos alunos de Stanford.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <BookOpen className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          O que é o CS329Z
        </h2>
        <div className="space-y-4 text-[15px] leading-relaxed text-[#aaa]">
          <p>
            CS329Z, Engineering AI Agents, é a disciplina de engenharia de agentes de IA da
            Stanford no outono de 2026. Ela vai de pipelines simples até sistemas compostos e
            agentes autônomos.
          </p>
          <p className="flex items-start gap-2.5">
            <Users className="mt-1 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
            <span>
              Quem ensina: <span className="font-semibold text-white">Diyi Yang</span>,{" "}
              <span className="font-semibold text-white">Michael Ryan</span> e{" "}
              <span className="font-semibold text-white">John Yang</span>.
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
          <p className="mb-3 text-sm font-semibold text-white">O que você aprende</p>
          <ul className="space-y-2">
            {APRENDE.map((a) => (
              <li key={a} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#aaa]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                <span className="min-w-0">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <CalendarClock className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          15 aulas com vídeo, e o curso continua
        </h2>
        <p className="text-[15px] leading-relaxed text-[#aaa]">
          Em 30/11/2026 havia <span className="font-semibold text-white">15 aulas com vídeo</span>{" "}
          publicadas. O curso segue em andamento e novas aulas entram depois. As próximas, ainda
          sem vídeo:
        </p>
        <ul className="flex flex-wrap gap-2">
          {PROXIMAS.map((p) => (
            <li
              key={p}
              className="rounded-full border border-[#2a2a2e] bg-[#1a1a1d] px-3 py-1.5 text-sm text-[#ccc]"
            >
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#999]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
          {AVISO}
        </p>
      </section>

      {!unlocked ? (
        <LeadGate
          source="stanford-page"
          accent={ACCENT}
          buttonTextColor={ACCENT_TEXT}
          title="Libere o curso de agentes da Stanford"
          description="Preencha seus dados para liberar o site do curso, as 15 aulas com link de vídeo e a ordem sugerida de estudo."
          contentNote="Você vai liberar: o site oficial do CS329Z, a lista das 15 aulas em português com o link de cada vídeo e dos slides, e a ordem de estudo em 3 blocos."
          buttonLabel="Liberar o curso"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sm" style={{ color: ACCENT }}>
              <Sparkles className="h-4 w-4 shrink-0" />
              Acesso liberado. Abra o site e comece pela aula 1.
            </div>
            <a
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-center text-base font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: ACCENT,
                color: ACCENT_TEXT,
                boxShadow: `0 10px 30px -8px ${ACCENT}80`,
              }}
            >
              <GraduationCap className="h-5 w-5 shrink-0" />
              Abrir o site do CS329Z
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <Layers className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              Ordem sugerida de estudo
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {BLOCOS.map((b, i) => (
                <article
                  key={b.faixa}
                  className="min-w-0 space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                      style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{b.faixa}</p>
                      <p className="text-xs" style={{ color: ACCENT }}>
                        {b.nome}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#aaa]">{b.texto}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <PlayCircle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              As 15 aulas
            </h2>
            <ol className="space-y-3">
              {AULAS.map((a) => (
                <li
                  key={a.numero}
                  className="min-w-0 space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                      style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                    >
                      {a.numero}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <p className="break-words text-sm font-semibold text-white">{a.titulo}</p>
                      <p className="text-xs text-[#777]">{a.data}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-10">
                    <a
                      href={a.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                      style={{ backgroundColor: ACCENT, color: ACCENT_TEXT }}
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Assistir
                    </a>
                    {a.slides && (
                      <a
                        href={a.slides}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2a2e] px-3 py-1.5 text-xs font-semibold text-[#ccc] transition-colors hover:text-white"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Slides (PDF)
                      </a>
                    )}
                    {a.codigo && (
                      <a
                        href={a.codigo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#2a2a2e] px-3 py-1.5 text-xs font-semibold text-[#ccc] transition-colors hover:text-white"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Código da aula
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <Info className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              Antes de começar
            </h2>
            <div className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-sm leading-relaxed text-[#aaa]">
              <p>
                É grátis para assistir: as aulas estão no YouTube e os slides são públicos no site
                do curso.
              </p>
              <p>
                Assistir não dá certificado nem matrícula em Stanford. É o material da disciplina,
                aberto para quem quiser estudar.
              </p>
              <p>
                As aulas são em inglês. No YouTube, ative a legenda automática e, se quiser, a
                tradução automática para português.
              </p>
            </div>
          </section>
        </div>
      )}

      <p className="text-center text-[13px] leading-relaxed text-[#777]">
        O CS329Z é da Stanford e de seus professores. Esta página só aponta para as fontes
        oficiais.
      </p>

      <SalesCta utmContent="stanford" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
