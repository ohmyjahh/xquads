"use client";

import { useState, useSyncExternalStore } from "react";
import { Scissors, ArrowUpRight, Copy, AlertTriangle, Link2, Wand2, Download, Timer } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F472B6";

const RECEBE = [
  { icone: Link2, nome: "O fluxo em 4 passos", texto: "Do link do vídeo aos cortes prontos para postar." },
  { icone: Wand2, nome: "O prompt pronto", texto: "O pedido para colar no Wizard do everygen, com o link como campo." },
  { icone: Timer, nome: "O ajuste do começo", texto: "O detalhe manual que muda como cada corte abre." },
  { icone: Download, nome: "Como julgar um corte", texto: "Três perguntas para fazer antes de postar." },
];

const ALERTAS = [
  "O everygen não tem plano grátis. A página de preços lista só planos pagos, a partir de US$ 9 por mês com cobrança anual na data em que conferi. Os créditos do plano renovam todo mês e não acumulam, e o plano renova sozinho até você cancelar. Veja a tabela atual em everygen.ai/pricing antes de assinar e anote o dia de cancelar se for só testar.",
  "Não existe garantia de visualizações nem de ganho. Campanhas de clipping costumam pagar por visualização e variam muito. O próprio guia do everygen diz que os valores que cita são estimativas do autor, não uma promessa.",
  "Cuide dos direitos do vídeo. Antes de cortar e postar, confira se o criador ou a campanha permite o uso do conteúdo, e siga as regras de cada plataforma.",
  "O recurso aparece como Wizard no site do everygen, e o guia conta que ele se chamava Supercomputer quando foi gravado. O nome, o layout e o preço podem mudar.",
  "Eu não testei o Wizard. O que está aqui vem do guia oficial do everygen. O tempo e o resultado variam com o tamanho do vídeo.",
];

const PASSOS = [
  { n: "1", t: "Ache o vídeo no YouTube", d: "Escolha o vídeo longo de onde você quer tirar os cortes." },
  { n: "2", t: "Copie o link", d: "Copie o endereço do vídeo na barra do navegador ou no botão de compartilhar." },
  { n: "3", t: "Cole no Wizard do everygen", d: "Abra o Wizard, cole o pedido abaixo trocando o link e envie." },
  { n: "4", t: "Escolha, ajuste o começo e baixe", d: "Escolha os cortes que parecem mais fortes, corte à mão os primeiros segundos para abrir direto (veja abaixo), baixe e poste." },
];

const PROMPT_PT = `corte os momentos mais virais deste vídeo [COLE O LINK DO VÍDEO AQUI]`;
const PROMPT_EN = `clip the most viral moments from this video [PASTE THE VIDEO LINK HERE]`;

const JULGAR = [
  "O primeiro segundo segura a atenção sem precisar de contexto?",
  "A legenda está legível na tela do celular?",
  "O corte termina antes de perder a graça?",
];

const FONTES = [
  { nome: "everygen: guia de clipping com o Wizard", url: "https://everygen.ai/blog/how-to-actually-make-money-ai-clipping" },
  { nome: "everygen: legendas automáticas", url: "https://everygen.ai/tools/auto-captions" },
  { nome: "everygen: preços", url: "https://everygen.ai/pricing" },
  { nome: "Rockstar: GTA VI, lançamento em 19/11/2026", url: "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026" },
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

export default function CliparPage() {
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
          <Scissors className="h-4 w-4" />
          Clipping com IA · GTA VI
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Como clipar antes do GTA 6:{" "}
          <span style={{ color: ACCENT }}>o passo a passo com IA</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Do link do vídeo aos cortes prontos para postar, em 4 passos, com o prompt para colar e
          o ajuste manual do começo de cada corte.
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
          source="clipar-page"
          accent={ACCENT}
          buttonTextColor="#500724"
          title="Receba o passo a passo e o prompt"
          description="Preencha seus dados para liberar os 4 passos, o prompt e o ajuste do começo do corte."
          contentNote="Você vai liberar: os 4 passos, o prompt para copiar e as 3 perguntas para julgar um corte."
          buttonLabel="Liberar o passo a passo"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="rounded-xl border p-5" style={{ borderColor: "#F59E0B66", backgroundColor: "#F59E0B14" }}>
            <h2 className="flex items-center gap-2 font-semibold text-[#FBBF24]">
              <AlertTriangle className="h-5 w-5" />
              Leia antes de assinar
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
            <h2 className="text-2xl font-bold tracking-tight">Os 4 passos</h2>
            {PASSOS.map((p) => (
              <article key={p.n} className="flex gap-4 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold" style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}>
                  {p.n}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{p.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#999]">{p.d}</p>
                </div>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O prompt</h2>
            <p className="text-sm leading-relaxed text-[#999]">
              O guia do everygen usa, em inglês, “clip the most viral moments from this podcast
              episode [link]”. Abaixo está adaptado para vídeo do YouTube (troquei “podcast episode”
              por “video”). Não testei no Wizard: se vier diferente, use o texto exato do guia.
            </p>
            <article className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">Em inglês (adaptado do guia)</h3>
              <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PROMPT_EN}</pre>
              </div>
              <CopyButton text={PROMPT_EN} label="Copiar em inglês" />
            </article>
            <article className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">Em português (tradução)</h3>
              <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PROMPT_PT}</pre>
              </div>
              <CopyButton text={PROMPT_PT} label="Copiar em português" />
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O ajuste manual do começo</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-sm leading-relaxed text-[#999]">
              <p>
                O corte automático costuma abrir numa frase de introdução. O guia do everygen conta
                que o autor cortou à mão os primeiros segundos para o vídeo abrir direto na pergunta,
                porque quem rola o feed vai embora nos três primeiros segundos.
              </p>
              <p>Antes de postar, assista ao começo e corte o que não prende.</p>
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Como julgar um corte antes de postar</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              {JULGAR.map((j) => (
                <p key={j} className="flex gap-3 text-sm leading-relaxed text-[#bbb]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                  <span>{j}</span>
                </p>
              ))}
            </article>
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
            <p className="mt-3 text-xs text-[#777]">Informações conferidas em 11 de novembro de 2026</p>
          </section>
        </div>
      )}

      <SalesCta utmContent="clipar" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
