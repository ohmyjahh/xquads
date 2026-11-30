"use client";

import { useState, useSyncExternalStore } from "react";
import { Zap, Copy, AlertTriangle, Link2, ArrowDownToLine, Maximize2, Timer } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#FB7185";

const RECEBE = [
  { icone: Zap, nome: "12 hooks prontos", texto: "Para copiar e adaptar ao seu nicho, escritos como fala de vídeo." },
  { icone: Link2, nome: "As 3 famílias", texto: "Objeto preso, objeto caindo e objeto gigante: a lógica de cada uma." },
  { icone: ArrowDownToLine, nome: "A regra de encaixe", texto: "Como o hook entra e como o seu vídeo começa logo depois." },
  { icone: Timer, nome: "O teste dos 3 segundos", texto: "A pergunta para fazer antes de postar." },
];

const ALERTAS = [
  "Hook bom não garante visualização. Ele só faz a pessoa ver o começo do vídeo. O resto é o vídeo.",
  "Os 12 hooks são modelos de escrita, não resultados medidos. Não foram testados em vídeos reais e não prometem número nenhum.",
  "Use clipes seus ou com licença. Não reaproveite acidente ou cena de terceiros sem permissão, e não apresente nada encenado como se fosse um acidente real. Ao gravar, a segurança vem antes do clipe: prefira 3D, objetos de cenário ou situações controladas.",
];

type Hook = { fala: string; cena: string };
type Familia = { nome: string; icone: typeof Link2; ideia: string; hooks: Hook[] };

const FAMILIAS: Familia[] = [
  {
    nome: "Objeto preso: vai arrebentar",
    icone: Link2,
    ideia: "Algo está esticado, travado ou prestes a ceder. A pessoa espera o desfecho.",
    hooks: [
      { fala: "Essa impressora está imprimindo o próprio suporte. Olha o que acontece quando ela termina.", cena: "Impressora 3D no fim de uma impressão, suporte quase pronto." },
      { fala: "Esse prompt está prestes a quebrar o agente. Olha a resposta.", cena: "Tela com o agente processando e o cursor parado antes do enter." },
      { fala: "A tela vai travar no meio da renderização. Vai. Vai. Travou.", cena: "Barra de renderização perto do fim e a imagem congelando." },
      { fala: "O gráfico está subindo sem parar. Vai estourar a escala. Vai. Vai.", cena: "Gráfico de barras crescendo até passar do topo da moldura." },
    ],
  },
  {
    nome: "Objeto caindo: vai bater",
    icone: ArrowDownToLine,
    ideia: "Algo perdeu o equilíbrio e já está a caminho. A pessoa quer ver onde cai.",
    hooks: [
      { fala: "O robô vai derrubar a peça. Vai. Vai. Caiu.", cena: "Braço robótico (em 3D ou de brinquedo) soltando uma peça na beira da mesa." },
      { fala: "O braço robótico vai pegar o copo. Se ele errar, você vai ver.", cena: "Braço se aproximando de um copo vazio de plástico." },
      { fala: "O drone vai pousar na mesa. Se ele passar, você vai ver.", cena: "Drone pequeno descendo sobre a mesa, em ambiente controlado." },
      { fala: "Esse robô aspirador vai chegar na beira da escada. Vai. Vai. Olha.", cena: "Robô aspirador se aproximando de um degrau baixo, com almofada embaixo." },
    ],
  },
  {
    nome: "Objeto gigante: vai descer",
    icone: Maximize2,
    ideia: "Algo enorme está descendo sobre algo pequeno. A pessoa fica para ver o impacto.",
    hooks: [
      { fala: "Uma prensa gigante vai descer em cima desse chip. Olha o que sobra.", cena: "Prensa em 3D descendo sobre uma peça pequena." },
      { fala: "Esse botão de deploy é do tamanho de uma parede. Alguém vai apertar. Vai. Vai.", cena: "Botão gigante em 3D e uma mão pequena se aproximando." },
      { fala: "Esse robô de armazém vai empilhar a última caixa. A pilha é maior que ele. Olha.", cena: "Robô pequeno de brinquedo ou 3D empilhando caixas altas." },
      { fala: "Um machado gigante vai descer nessa pedra. Olha o impacto.", cena: "Escultura gigante em 3D descendo sobre uma pedra, sem ninguém no quadro." },
    ],
  },
];

const TODOS = FAMILIAS.flatMap((f) => f.hooks).map((h, i) => `${i + 1}. ${h.fala}`).join("\n");

const ENCAIXE = [
  "O hook dura de 1 a 3 segundos, com o desfecho aparecendo.",
  "Corte seco e o seu vídeo começa. O hook não é introdução: é o começo do seu vídeo.",
  "Nunca explique o hook antes de mostrar. A graça é a pessoa ainda não saber o que acontece.",
];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(text);
      setState("ok");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 3000);
    }
  }
  return (
    <button
      type="button"
      onClick={copiar}
      className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
      style={{ borderColor: `${ACCENT}66`, color: ACCENT }}
    >
      <Copy className="h-3.5 w-3.5" />
      {state === "ok" ? "Copiado" : state === "error" ? "Não copiou, selecione o texto" : label}
    </button>
  );
}

export default function HooksPage() {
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
        <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium" style={{ borderColor: `${ACCENT}4D`, color: ACCENT }}>
          <Zap className="h-4 w-4" />
          12 hooks de antecipação
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Hooks de antecipação:{" "}
          <span style={{ color: ACCENT }}>o clipe que segura o dedo antes do seu vídeo</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Uma cena em que a pessoa entende que algo vai acontecer e ainda não viu o desfecho. Aqui
          estão 12 hooks em 3 famílias, a regra de encaixe e o teste para fazer antes de postar.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você recebe</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {RECEBE.map((r) => (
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
          source="hooks-page"
          accent={ACCENT}
          buttonTextColor="#4c0519"
          title="Receba os 12 hooks e a regra de encaixe"
          description="Preencha seus dados para liberar os 12 hooks, as 3 famílias, a regra de encaixe e o teste dos 3 segundos."
          contentNote="Você vai liberar: os 12 hooks para copiar, a regra de encaixe e o teste dos 3 segundos."
          buttonLabel="Liberar os hooks"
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
            <h2 className="text-2xl font-bold tracking-tight">Os 12 hooks</h2>
            <p className="text-sm leading-relaxed text-[#999]">
              O cérebro não gosta de ciclo aberto: a pessoa fica para ver o desfecho. Troque o
              objeto por algo do seu nicho e mantenha a mesma lógica.
            </p>
            <CopyButton text={TODOS} label="Copiar os 12 hooks" />
            {FAMILIAS.map((f, fi) => (
              <article key={f.nome} className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <f.icone className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  {f.nome}
                </h3>
                <p className="text-sm leading-relaxed text-[#999]">{f.ideia}</p>
                <ul className="space-y-3">
                  {f.hooks.map((h, hi) => (
                    <li key={h.fala} className="space-y-2 rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                      <p className="text-sm leading-relaxed text-[#ddd]">
                        <span className="font-semibold" style={{ color: ACCENT }}>{fi * 4 + hi + 1}. </span>
                        {h.fala}
                      </p>
                      <p className="text-xs leading-relaxed text-[#888]">
                        <span className="font-semibold text-[#aaa]">Cena: </span>
                        {h.cena}
                      </p>
                      <CopyButton text={h.fala} label="Copiar hook" />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">A regra de encaixe</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              {ENCAIXE.map((e) => (
                <p key={e} className="flex gap-3 text-sm leading-relaxed text-[#bbb]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                  <span>{e}</span>
                </p>
              ))}
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O teste dos 3 segundos</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-sm leading-relaxed text-[#999]">
              <p>
                Nos 3 primeiros segundos, alguém que nunca viu você entende o que está prestes a
                acontecer?
              </p>
              <p>Se a pessoa precisa de contexto para entender, o hook está errado: troque.</p>
            </article>
          </section>
        </div>
      )}

      <SalesCta utmContent="hooks" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
