"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Clock,
  ExternalLink,
  GraduationCap,
  Info,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#EAB308";
const ACCENT_TEXT = "#0a0a0a";

type Curso = {
  empresa: string;
  curso: string;
  tempo: string;
  ganha: string;
  detalhe: string;
  passos: string[];
  link: string;
  linkLabel: string;
  dicaLink?: string;
};

const CURSOS: Curso[] = [
  {
    empresa: "Anthropic",
    curso: "AI Fluency: Framework & Foundations",
    tempo: "Cerca de 3 a 4 horas, em 12 lições",
    ganha: "Certificado de conclusão",
    detalhe:
      "O certificado sai depois da avaliação final. Para fazer, basta uma conta grátis no claude.ai.",
    passos: [
      "Crie uma conta grátis no claude.ai, se ainda não tiver.",
      "Entre na Anthropic Academy e abra o curso.",
      "Faça as 12 lições e a avaliação final.",
      "Baixe o certificado de conclusão.",
    ],
    link: "https://anthropic.skilljar.com/ai-fluency-framework-foundations",
    linkLabel: "Abrir o curso da Anthropic",
  },
  {
    empresa: "OpenAI",
    curso: "AI Foundations (OpenAI Academy)",
    tempo: "Curso curto, no seu ritmo",
    ganha: "Badge digital, compartilhável no LinkedIn",
    detalhe:
      "O badge sai com 80% ou mais na avaliação e é emitido pela Accredible. Ele faz parte da trilha Foundations, junto com Applied AI Foundations e Agents and Workflows: concluindo as 3 com 80% ou mais, você ganha o certificado de conclusão da trilha. A própria OpenAI avisa que o badge da Academy não é a mesma coisa que a \"OpenAI Certification\".",
    passos: [
      "Entre na OpenAI Academy com a sua conta do ChatGPT.",
      "Em Courses, abra o AI Foundations.",
      "Faça o curso e tire 80% ou mais na avaliação.",
      "Resgate o badge e, se quiser, siga para os outros 2 cursos da trilha.",
    ],
    link: "https://academy.openai.com/",
    linkLabel: "Abrir a OpenAI Academy",
    dicaLink: "Na Academy, procure em Courses pelo AI Foundations.",
  },
  {
    empresa: "Google",
    curso: "Introdução à IA Generativa (Google Skills)",
    tempo: "Cerca de 2 horas no total",
    ganha: "Skill badge digital",
    detalhe:
      "São 3 cursos curtos (Introduction to Generative AI, Introduction to Large Language Models e Introduction to Responsible AI) e um quiz. O reel chama de \"Generative AI Fundamentals\", mas o nome do badge pode ter mudado depois que o Cloud Skills Boost virou Google Skills. Vale o que aparecer na plataforma.",
    passos: [
      "Entre no Google Skills com a sua conta Google.",
      "Abra a trilha de introdução à IA generativa.",
      "Faça os 3 cursos curtos e o quiz.",
      "Confira o badge no seu perfil da plataforma.",
    ],
    link: "https://www.skills.google/paths/118",
    linkLabel: "Abrir a trilha do Google",
  },
  {
    empresa: "IBM",
    curso: "Artificial Intelligence Fundamentals (IBM SkillsBuild)",
    tempo: "Cerca de 10 horas, em 6 cursos",
    ganha: "Badge oficial da Credly, verificável por recrutador",
    detalhe:
      "Passa por introdução à IA, NLP e visão computacional, machine learning e deep learning, como rodar modelos no Watson Studio, ética em IA e o mercado de trabalho em IA. Tem quizzes e uma avaliação final.",
    passos: [
      "Abra a página oficial do badge na Credly.",
      "Siga o caminho indicado para fazer o curso no IBM SkillsBuild.",
      "Conclua os 6 cursos, os quizzes e a avaliação final.",
      "Aceite o badge na Credly, que gera um link verificável.",
    ],
    link: "https://www.credly.com/org/ibm-skillsbuild/badge/artificial-intelligence-fundamentals",
    linkLabel: "Abrir o badge da IBM",
  },
];

const LINKEDIN_PASSOS = [
  "No seu perfil do LinkedIn, clique em \"Adicionar seção\" e escolha \"Licenças e certificados\".",
  "Em Nome, coloque o nome do curso como aparece no certificado ou no badge.",
  "Em Organização emissora, escolha a empresa: Anthropic, OpenAI, Google ou IBM.",
  "Preencha a data de emissão e, se houver, o ID da credencial.",
  "Cole o link da credencial (o link do certificado, da Accredible ou da Credly), para quem ver poder conferir.",
  "Salve e repita para cada certificado ou badge.",
];

const AVISO =
  "Os cursos são em inglês, o certificado comprova curso concluído e não substitui experiência, e as plataformas podem mudar nomes e regras.";

export default function CertificadosPage() {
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
          <Award className="h-4 w-4" />
          Grátis · Anthropic, OpenAI, Google e IBM
        </span>
        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          4 certificados gratuitos de IA{" "}
          <span style={{ color: ACCENT }}>para colocar no currículo</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#999]">
          Cursos oficiais da Anthropic, da OpenAI, do Google e da IBM, de graça, que terminam com
          certificado ou badge digital. Veja o que é cada um, quanto tempo leva e como tirar.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <GraduationCap className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          Os 4 cursos
        </h2>
        <div className="space-y-4">
          {CURSOS.map((c, i) => (
            <article
              key={c.empresa}
              className="min-w-0 space-y-4 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                >
                  {i + 1}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>
                    {c.empresa}
                  </p>
                  <p className="break-words text-base font-semibold text-white">{c.curso}</p>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <p className="flex items-start gap-2 text-sm text-[#ccc]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  {c.tempo}
                </p>
                <p className="flex items-start gap-2 text-sm text-[#ccc]">
                  <Award className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  {c.ganha}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#aaa]">{c.detalhe}</p>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-white">Como tirar</p>
                <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-[#aaa]">
                  {c.passos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#999]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
          {AVISO}
        </p>
      </section>

      {!unlocked ? (
        <LeadGate
          source="certificados-page"
          accent={ACCENT}
          buttonTextColor={ACCENT_TEXT}
          title="Libere os links dos 4 certificados"
          description="Preencha seus dados para liberar os links oficiais de cada curso e a dica de como colocar no LinkedIn."
          contentNote="Você vai liberar: os 4 links oficiais (Anthropic, OpenAI, Google e IBM) e o passo a passo para mostrar cada certificado ou badge no seu LinkedIn."
          buttonLabel="Liberar os links"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sm" style={{ color: ACCENT }}>
              <Sparkles className="h-4 w-4 shrink-0" />
              Acesso liberado. Escolha o curso e comece.
            </div>
            <div className="space-y-3">
              {CURSOS.map((c) => (
                <div key={c.link} className="space-y-1.5">
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-4 text-center text-base font-bold transition-transform hover:scale-[1.02]"
                    style={{
                      backgroundColor: ACCENT,
                      color: ACCENT_TEXT,
                      boxShadow: `0 10px 30px -8px ${ACCENT}80`,
                    }}
                  >
                    <ExternalLink className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 break-words">{c.linkLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  {c.dicaLink && (
                    <p className="text-center text-xs text-[#777]">{c.dicaLink}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <Linkedin className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              Como colocar no LinkedIn
            </h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Cada certificado ou badge entra na seção &quot;Licenças e certificados&quot; do seu
              perfil. Faça assim:
            </p>
            <ol className="space-y-3">
              {LINKEDIN_PASSOS.map((p, i) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-4 py-3 text-sm leading-relaxed text-[#aaa]"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">{p}</span>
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
                Os 4 cursos são em inglês. Se precisar, use o tradutor do navegador para acompanhar
                as lições.
              </p>
              <p>
                Certificado ou badge comprova que você concluiu o curso. É um bom sinal no
                currículo, mas não substitui experiência nem garante vaga: o que pesa mesmo é
                mostrar o que você já fez com IA.
              </p>
              <p>
                Nomes, regras e duração dos cursos são definidos pelas plataformas e podem mudar.
                Vale sempre o que aparecer na página oficial de cada uma.
              </p>
            </div>
          </section>
        </div>
      )}

      <p className="text-center text-[13px] leading-relaxed text-[#777]">
        Os cursos, certificados e badges são das próprias empresas. Esta página só aponta para as
        fontes oficiais.
      </p>

      <SalesCta utmContent="certificados" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
