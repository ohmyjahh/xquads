"use client";

import { useEffect, useState } from "react";
import { Check, Copy, FlaskConical, LockKeyhole, WandSparkles } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { SalesCta } from "@/components/sales-cta";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";

const ACCENT = "#A78BFA";

const PROMPTS = [
  {
    label: "Explorar",
    title: "Transforme um objeto comum em uma ideia de negócio",
    text: "Escolha um objeto comum que esteja perto de você agora. Crie três ideias de negócio digitais inspiradas nele. Para cada ideia, explique o público, o problema resolvido e uma forma simples de validar a demanda em 24 horas, sem gastar dinheiro.",
  },
  {
    label: "Construir",
    title: "Crie um plano de execução em sete dias",
    text: "Escolha a melhor ideia da resposta anterior e transforme-a em um plano de execução de sete dias. Defina uma entrega concreta por dia, limite cada tarefa a no máximo duas horas e finalize com uma métrica objetiva que indique se vale continuar ou abandonar a ideia.",
  },
];

function PromptCard({ prompt, index }: { prompt: (typeof PROMPTS)[number]; index: number }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="relative rounded-2xl border border-[#2A2A2E] bg-[#18181B] p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-bold"
            style={{ color: ACCENT, borderColor: `${ACCENT}55`, backgroundColor: `${ACCENT}12` }}
          >
            {index + 1}
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: ACCENT }}>
              {prompt.label}
            </p>
            <h2 className="mt-1 text-lg font-semibold leading-snug text-white">{prompt.title}</h2>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#111113] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          style={{ backgroundColor: ACCENT }}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span className="hidden sm:inline">{copied ? "Copiado" : "Copiar"}</span>
        </button>
      </div>
      <p className="mt-5 whitespace-pre-wrap rounded-xl bg-[#101012] p-4 font-mono text-[13px] leading-relaxed text-[#B8B8C0]">
        {prompt.text}
      </p>
    </article>
  );
}

export default function TestePage() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (hasCapturedLead()) {
      queueMicrotask(() => setUnlocked(true));
    }
  }, []);

  return (
    <main className="mx-auto max-w-3xl space-y-10 px-4 py-8">
      <header className="text-center">
        <div
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border"
          style={{ color: ACCENT, borderColor: `${ACCENT}55`, backgroundColor: `${ACCENT}12` }}
        >
          <FlaskConical className="h-7 w-7" />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: ACCENT }}>
          Laboratório Xquads
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Dois prompts para testar o fluxo
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#92929A]">
          Preencha seus dados uma vez, libere a sequência e copie os dois prompts na ordem.
        </p>
      </header>

      {!unlocked ? (
        <LeadGate
          source="teste-page"
          accent={ACCENT}
          buttonTextColor="#111113"
          title="Libere a sequência de teste"
          description="Use este formulário para validar o envio do lead e o desbloqueio do conteúdo."
          contentNote="Você receberá dois prompts curtos para copiar e testar em sequência."
          buttonLabel="Liberar os prompts"
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <section className="space-y-4" aria-label="Sequência de prompts liberada">
          <div className="flex items-center justify-center gap-2 rounded-xl border border-[#2A2A2E] bg-[#18181B] px-4 py-3 text-sm text-[#A7A7AF]">
            <LockKeyhole className="h-4 w-4" style={{ color: ACCENT }} />
            Conteúdo liberado. Execute os prompts na ordem.
          </div>
          <div className="relative space-y-4 before:absolute before:bottom-8 before:left-10 before:top-8 before:w-px before:bg-[#34343A] before:content-['']">
            {PROMPTS.map((prompt, index) => (
              <PromptCard key={prompt.title} prompt={prompt} index={index} />
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#66666E]">
            <WandSparkles className="h-4 w-4" style={{ color: ACCENT }} />
            Fim da sequência de teste
          </div>
        </section>
      )}

      <SalesCta utmContent="teste" />
    </main>
  );
}
