"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Search,
  ListChecks,
  Terminal,
  Brain,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F472B6";

const PROMPT = `Vamos brincar de interrogatório. Eu sou o detetive e você é o suspeito sendo interrogado sobre mim.
Me conte tudo o que você aprendeu sobre mim a partir das suas memórias salvas e das nossas conversas anteriores, e escreva como um dossiê do caso.
Organize por títulos, um de cada vez: Identidade, Rotina, Trabalho, Relacionamentos, Hábitos, Gostos, Do que tenho medo, Pontos fracos, e por último "O que você deduziu sobre mim sem eu nunca ter dito".
Regra: quando não tiver informação sobre um título, escreva "sem registro". Não invente nada.
No final, me diga quais dessas informações estão nas suas memórias salvas, para eu revisar em Configurações > Personalização > Memória.`;

const PASSOS = [
  "Abra o ChatGPT (de preferência numa conversa nova).",
  "Cole o prompt abaixo e envie.",
  "Leia o dossiê: quanto mais memória salva e conversas, maior ele fica. Onde não houver nada, ele deve escrever 'sem registro'.",
  "Veja o último item do prompt: a lista do que está nas suas memórias salvas, para você revisar.",
];

const MEMORIA = [
  "Abra o ChatGPT e vá em Configurações > Personalização > Memória.",
  "Leia a lista de memórias salvas. Cada item pode ser apagado individualmente.",
  "Apague o que você não quer que ele guarde. Se preferir, desligue a memória nessa mesma tela.",
  "Lembre: apagar uma conversa não apaga a memória que foi salva a partir dela. As memórias ficam guardadas separadamente.",
  "Depois de apagar, rode o prompt de novo para conferir o que sobrou.",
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#F472B6]/50"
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

export default function SuspeitoPage() {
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
          Desafio do ChatGPT
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Se a polícia levasse o seu celular, o que o ChatGPT{" "}
          <span style={{ color: ACCENT }}>diria sobre você?</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">Um prompt que faz o ChatGPT escrever o dossiê do que ele sabe sobre você, e o caminho para ver e apagar as memórias que ele guardou.</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              O prompt completo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Interrogatório em forma de dossiê.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Brain className="h-4 w-4" style={{ color: ACCENT }} />
              Ver as memórias
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Configurações &gt; Personalização &gt; Memória.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Como apagar
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">E por que apagar a conversa não basta.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="suspeito-page"
          accent={ACCENT}
          buttonTextColor="#2e0a1b"
          title="Receba o prompt do detetive"
          description="Preencha seus dados para liberar o prompt e o passo a passo."
          contentNote="Você vai liberar: o prompt completo e como ver e apagar as memórias do ChatGPT."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Como fazer
            </h2>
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
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              O prompt completo
            </h2>
            <Comando titulo="Cole no ChatGPT" nota="Ele responde como um dossiê, com um título por tema." code={PROMPT} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Brain className="h-6 w-6" style={{ color: ACCENT }} />
              Como ver e apagar o que ele guardou
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {MEMORIA.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <p className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">O dossiê tem informações pessoais suas: guarde para você e evite postar o resultado.</p>
        </div>
      )}

      <SalesCta utmContent="suspeito" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
