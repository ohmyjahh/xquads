"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Youtube,
  Wrench,
  ListChecks,
  Terminal,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F87171";

const PROMPT = `Quero que você consiga assistir vídeos.
1. Verifique e, se faltar, instale: yt-dlp (baixar vídeos), ffmpeg (extrair áudio e frames) e Whisper (transcrição local, gratuita).
2. Crie uma skill chamada "assistir-video". Quando eu mandar um link (YouTube, Instagram, TikTok) ou um arquivo de vídeo, você:
   a) baixa o vídeo com yt-dlp;
   b) transcreve o áudio com o Whisper, no idioma do vídeo;
   c) extrai 1 frame a cada 10 segundos com ffmpeg e analisa as imagens para ver o que aparece na tela (código, telas, textos);
   d) me entrega: resumo, passo a passo do que foi ensinado, ferramentas/links citados e o que aparece na tela.
3. Apague os arquivos temporários no final.
4. Teste agora com este vídeo: <COLE O LINK AQUI>`;

const FERRAMENTAS = [
  { nome: "yt-dlp", desc: "Baixa o vídeo (YouTube e muitos outros sites) para o seu computador, para o Claude poder trabalhar com o arquivo." },
  { nome: "FFmpeg", desc: "Extrai o áudio e tira uma imagem a cada 10 segundos, para o Claude ver o que aparece na tela: código, telas e textos." },
  { nome: "Whisper", desc: "Transcreve a fala do vídeo no idioma original, de graça e no seu computador. A primeira transcrição baixa o modelo." },
];

const PASSOS = [
  "Abra o Claude Code numa pasta do seu computador.",
  "Cole o prompt abaixo e troque <COLE O LINK AQUI> pelo link de um vídeo.",
  "Deixe o Claude instalar o que faltar (ele mostra cada comando para você aprovar).",
  "Receba o resumo, o passo a passo, as ferramentas citadas e o que apareceu na tela.",
];

const USOS = [
  { t: "Tutorial vira resumo", c: "Use a skill assistir-video neste link: [link]. Me dê um resumo de 10 linhas e a lista de passos na ordem." },
  { t: "Aula vira skill", c: "Use a skill assistir-video neste link: [link]. Com o que foi ensinado, crie uma nova skill chamada [nome] que repete esse passo a passo quando eu pedir." },
  { t: "Código e telas", c: "Use a skill assistir-video neste link: [link]. Liste todos os comandos, códigos e textos que apareceram na tela, na ordem em que aparecem." },
  { t: "Vários vídeos de uma vez", c: "Use a skill assistir-video nestes 3 links: [link 1], [link 2], [link 3]. Compare o que cada um ensina e me diga o que os três têm em comum." },
  { t: "Ferramentas citadas", c: "Use a skill assistir-video neste link: [link]. Liste todas as ferramentas, sites e repositórios citados, com uma linha sobre o que cada um faz." },
];

const LINKS = [
  { nome: "yt-dlp", url: "https://github.com/yt-dlp/yt-dlp", d: "Baixador de vídeos, código aberto." },
  { nome: "FFmpeg", url: "https://ffmpeg.org/", d: "Áudio e vídeo: cortes, extração de áudio e de imagens." },
  { nome: "Whisper (OpenAI)", url: "https://github.com/openai/whisper", d: "Transcrição de áudio, licença MIT." },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#F87171]/50"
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

export default function YoutubePage() {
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
          <Youtube className="h-4 w-4" />
          Skill assistir-video · grátis
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Ensine o Claude Code a{" "}
          <span style={{ color: ACCENT }}>assistir vídeos</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">Um prompt, três ferramentas gratuitas e o Claude Code passa a assistir qualquer vídeo: baixa, transcreve, olha as imagens e te entrega o resumo e o passo a passo.</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              Prompt pronto
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Instala as ferramentas e cria a skill sozinho.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wrench className="h-4 w-4" style={{ color: ACCENT }} />
              3 ferramentas grátis
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">yt-dlp, FFmpeg e Whisper, sem API.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4" style={{ color: ACCENT }} />
              5 exemplos de uso
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do resumo de tutorial à aula virando skill.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="youtube-page"
          accent={ACCENT}
          buttonTextColor="#2a0707"
          title="Receba o prompt do assistir-video"
          description="Preencha seus dados para liberar o prompt e os exemplos."
          contentNote="Você vai liberar: o prompt pronto, a explicação das 3 ferramentas e 5 exemplos de uso."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Wrench className="h-6 w-6" style={{ color: ACCENT }} />
              Os 3 ingredientes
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

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Passo a passo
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
              O prompt pronto
            </h2>
            <Comando titulo="Cole no Claude Code" nota="Ele instala o que faltar, cria a skill assistir-video e testa com o seu link." code={PROMPT} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              Exemplos de uso
            </h2>
            {USOS.map((u) => (
              <Comando key={u.t} titulo={u.t} code={u.c} />
            ))}
          </section>

          <section className="space-y-4">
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

          <p className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">As três ferramentas são gratuitas e rodam no seu computador, sem chave de API. Use em vídeos para estudo seu e respeite os direitos dos criadores.</p>
        </div>
      )}

      <SalesCta utmContent="youtube" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
