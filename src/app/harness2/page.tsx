"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Copy, RefreshCcw, ListChecks, AlertTriangle, ArrowUpRight, Terminal, Scale } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#60A5FA";
const REPO = "https://github.com/google-research/harness2";

const INSTALACAO = `uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install -e '.[render]'
harness2-demo --output runs/demo --k 2`;

const CLONE = `git clone https://github.com/google-research/harness2.git
cd harness2`;

const MODELOS = `cp .env.example .env
# edite o .env com o seu projeto Vertex AI e os IDs dos modelos
gcloud auth application-default login`;

const BENCHMARK = `harness2-setup jb
harness2-check --bench jb
harness2 --bench jb --k 1 --mode parallel --dry-run
# quando a prévia estiver certa, rode sem --dry-run (gera custo de API)`;

const LINKS = [
  { nome: "Repositório oficial", url: REPO, d: "Código, README e guias (Apache-2.0)." },
  { nome: "Artigo (arXiv 2610.14224)", url: "https://arxiv.org/pdf/2610.14224", d: "Harness²: Recursive Agent Harnessing for an Open World." },
  { nome: "Site do projeto", url: "https://harness2.github.io", d: "Página do projeto, indicada no README." },
];

const CICLO = [
  {
    t: "Propor",
    d: "Um editor propõe mudanças no \"harness\" do agente: o prompt de sistema, as ferramentas, a memória, as skills.",
  },
  {
    t: "Testar",
    d: "As mudanças são executadas na mesma tarefa, e o framework compara o comportamento das execuções.",
  },
  {
    t: "Compor",
    d: "Ele monta uma versão refinada do harness a partir do que funcionou melhor, sem precisar do gabarito da tarefa.",
  },
  {
    t: "Guardar a lição",
    d: "Um \"harness de melhoria\" persistente guarda o que deu certo para orientar as próximas tarefas.",
  },
];

const CONFERE = [
  { reel: "Foi criado pelo Google Research", real: "Está no GitHub do google-research. O README avisa: não é um produto oficialmente suportado pelo Google." },
  { reel: "É grátis", real: "O código é grátis (Apache-2.0). Rodar com modelos gera custo de API (os exemplos usam Vertex AI, da Google Cloud)." },
  { reel: "Funciona com Claude Code e Codex", real: "O README lista os executores OpenCode e Codex. Claude Code não aparece." },
  { reel: "Seu agente melhora sozinho toda vez que você usa", real: "O ciclo refina o agente por tarefa. Os resultados do README vêm de benchmarks (JobBench, LAB, WorkBuddy-Bench), não de uso geral no dia a dia." },
];

const REQUISITOS = [
  "Linux, Python 3.12 e uv (gerenciador de pacotes do Python).",
  "Para a demo local: nada além disso, sem chave de API.",
  "Para rodar com modelos: Node.js 20 ou mais novo, Google Cloud CLI e um projeto Vertex AI.",
  "Dependendo do benchmark: Pandoc e Poppler (LAB) ou Docker (WorkBuddy-Bench).",
];

function CopyButton({ text, label = "Copiar comandos" }: { text: string; label?: string }) {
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#60A5FA]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            {label}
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

function Comando({ titulo, code }: { titulo: string; code: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">{titulo}</h3>
        <CopyButton text={code} />
      </div>
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{code}</pre>
      </div>
    </div>
  );
}

export default function Harness2Page() {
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
          <RefreshCcw className="h-4 w-4" />
          Google Research · Harness²
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O framework do Google que ajuda um agente de IA a{" "}
          <span style={{ color: ACCENT }}>melhorar a cada tarefa</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O Harness² refina a estrutura em volta do modelo (prompts, ferramentas, memória e skills) tarefa a tarefa e
          guarda as lições para a próxima, sem mudar o modelo. Aqui está o repositório oficial e o guia para testar.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          É um projeto de pesquisa, não um produto oficial do Google, e funciona com os executores Codex e OpenCode,
          não com o Claude Code.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <Scale className="h-6 w-6" style={{ color: ACCENT }} />O que você leva
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Os links oficiais</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Repositório, artigo e site do projeto.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Guia de instalação</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Comandos prontos e uma demo que roda sem chave de API.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">O que é verdade</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O que o Reel diz, comparado com o que o repositório diz.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="harness2-page"
          accent={ACCENT}
          buttonTextColor="#08203d"
          title="Receba o guia do Harness²"
          description="Preencha seus dados para liberar os links oficiais e o passo a passo."
          contentNote="Você vai liberar: os links oficiais, os requisitos, os comandos de instalação e de teste, e a conferência do que o Reel diz."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Links oficiais</h2>
            <div className="grid gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#60A5FA]/50"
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

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Como funciona, em 4 passos</h2>
            <ol className="space-y-2">
              {CICLO.map((c, i) => (
                <li key={c.t} className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <span className="font-mono font-bold" style={{ color: ACCENT }}>
                    {i + 1}
                  </span>
                  <span className="text-[#ccc] leading-relaxed">
                    <span className="font-semibold text-white">{c.t}: </span>
                    {c.d}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Instalar e testar
            </h2>
            <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
                Requisitos
              </h3>
              <ul className="space-y-1 text-sm text-[#ccc]">
                {REQUISITOS.map((r) => (
                  <li key={r} className="flex gap-2">
                    <span style={{ color: ACCENT }}>•</span>
                    <span className="leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Comando titulo="1. Baixar o repositório" code={CLONE} />
            <Comando titulo="2. Instalar e rodar a demo local (sem chave de API)" code={INSTALACAO} />
            <Comando titulo="3. Para rodar com modelos: configurar o Vertex AI" code={MODELOS} />
            <Comando titulo="4. Testar um benchmark (comece pela prévia, sem custo)" code={BENCHMARK} />
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O que o Reel diz e o que o repositório diz</h2>
            <div className="space-y-2">
              {CONFERE.map((c) => (
                <div key={c.reel} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <p className="text-[#999]">
                    <span className="font-semibold text-[#ccc]">Reel: </span>
                    {c.reel}
                  </p>
                  <p className="mt-1 text-[#ccc]">
                    <span className="font-semibold" style={{ color: ACCENT }}>
                      Repositório:{" "}
                    </span>
                    {c.real}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              É um lançamento de pesquisa: os ganhos citados são dos autores, em benchmarks próprios. Exige terminal e
              Linux, e rodar com modelos gera custo de API, então comece pela demo e pela prévia. Dados conferidos no
              repositório oficial em 02/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="harness2" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
