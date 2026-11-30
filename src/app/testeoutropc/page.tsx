"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, FlaskConical, LayoutTemplate, ListChecks, AlertTriangle } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#38BDF8";

const PROMPT = `Você é um designer e redator de conversão. Crie uma landing page completa em HTML e CSS (arquivo único, responsiva, sem bibliotecas externas) para o produto abaixo.

PRODUTO: [descreva o que você vende em uma frase]
PÚBLICO: [quem compra e qual dor ele tem]
OFERTA: [o que a pessoa recebe e por quanto]
AÇÃO DESEJADA: [ex.: preencher o formulário, chamar no WhatsApp]

Estrutura obrigatória:
1. Título com a promessa principal e subtítulo curto
2. Três benefícios, cada um com uma frase objetiva
3. Prova ou exemplo real (use [placeholder] se eu não informar)
4. Perguntas frequentes (3 itens)
5. Botão de ação repetido no topo e no final

Regras: texto em português do Brasil, frases curtas, sem exageros nem promessas de ganho garantido, contraste legível e boa leitura em celular de 375 px. Ao final, liste 3 testes A/B que eu poderia fazer no título.`;

const PASSOS = [
  "Troque os trechos entre colchetes pelas informações do seu produto.",
  "Cole o prompt no Claude e peça o arquivo HTML completo.",
  "Abra o arquivo no navegador, ajuste o texto e teste no celular.",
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

export default function TesteOutroPcPage() {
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
          <FlaskConical className="h-4 w-4" />
          Isca de exemplo
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Prompt para criar landing pages{" "}
          <span style={{ color: ACCENT }}>com o Claude</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Um prompt pronto que pede ao Claude uma landing page completa em HTML, com título, benefícios,
          perguntas frequentes e botão de ação. Você só troca os dados do seu produto.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          Esta página é um exemplo de teste: o conteúdo serve para validar o fluxo, não é uma oferta real.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <LayoutTemplate className="h-6 w-6" style={{ color: ACCENT }} />
          O que você leva
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Prompt completo</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">
              Com estrutura, regras de texto e campos para você preencher.
            </p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Passo a passo de uso</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">
              Três passos curtos, do prompt à página no navegador.
            </p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="testeoutropc-page"
          accent={ACCENT}
          buttonTextColor="#04202e"
          title="Receba o prompt"
          description="Preencha seus dados para liberar o prompt de exemplo."
          contentNote="Você vai liberar: o prompt completo para copiar e o passo a passo de uso."
          buttonLabel="Liberar o prompt"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-6">
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-bold tracking-tight">O prompt</h2>
              <CopyButton text={PROMPT} />
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
              <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">
                {PROMPT}
              </pre>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Como usar
            </h2>
            <ol className="space-y-2">
              {PASSOS.map((p, i) => (
                <li key={p} className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <span className="font-mono font-bold" style={{ color: ACCENT }}>
                    {i + 1}
                  </span>
                  <span className="text-[#ccc] leading-relaxed">{p}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Exemplo de teste. O resultado depende do que você escrever no prompt, e não há promessa de ganho
              ou de resultado.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="testeoutropc" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
