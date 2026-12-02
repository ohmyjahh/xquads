"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Clapperboard,
  Globe,
  Cpu,
  ListChecks,
  AlertTriangle,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F472B6";

const PROMPTS = [
  {
    titulo: "Texto para vídeo (cena de cinema)",
    texto: `Cena de cinema: [descreva o que acontece, em uma frase]. Local: [onde]. Hora do dia e luz: [ex.: entardecer, luz dourada suave]. Estilo: filme realista, cores naturais, profundidade de campo. Câmera: [movimento, ex.: travelling lento para a frente]. Som: [ex.: ondas, vento, passos]. Duração: 5 a 8 segundos.`,
  },
  {
    titulo: "Imagem para vídeo (dar movimento a uma foto)",
    texto: `Use a imagem enviada como primeiro quadro. Mantenha o personagem, o cenário e as cores. Movimento: [ex.: o personagem vira a cabeça e sorri, o cabelo se move com o vento]. Câmera: [ex.: aproximação lenta]. Sem cortes, sem texto na tela. Som ambiente suave.`,
  },
  {
    titulo: "Controle de câmera (para colar no fim de qualquer prompt)",
    texto: `Câmera: [escolha uma] plano fixo, travelling para a frente, travelling lateral, panorâmica da esquerda para a direita, aproximação lenta (zoom in), afastamento (zoom out), câmera na mão com leve tremor, vista aérea de drone descendo. Ritmo: lento e estável.`,
  },
  {
    titulo: "Anúncio curto de produto",
    texto: `Vídeo vertical 9:16 de um produto: [produto] sobre uma mesa limpa, luz de estúdio suave, giro lento de 360 graus, detalhes em close, fundo [cor]. Sem pessoas, sem texto, sem marca d'água. Som: música leve de fundo.`,
  },
];

const OPCOES = [
  {
    nome: "Vheer (o site que aparece no Reel)",
    tipo: "Site no navegador, não é open source",
    url: "https://vheer.com/",
    linhas: [
      "Gera imagem e vídeo a partir de texto ou de imagem, direto no navegador.",
      "Plano grátis: 50 créditos por mês, sem marca d'água, uso pessoal (página de preços do site, conferida em 02/12/2026).",
      "Uso comercial e mais créditos só nos planos pagos (a partir de US$ 9,99 por mês).",
      "O título do site diz \"unlimited\", mas a página de preços mostra o limite de créditos: confira antes de contar com isso.",
    ],
  },
  {
    nome: "WanGP (roda no seu computador)",
    tipo: "Interface local, grátis para uso local",
    url: "https://github.com/deepbeepmeep/WanGP",
    linhas: [
      "Interface única para vários modelos de vídeo e imagem (inclui LTX e Wan), rodando na sua máquina.",
      "Grátis para usar localmente, em casa ou no trabalho. A licença é própria do projeto: leia antes de usar comercialmente.",
      "Requisitos (README): placa NVIDIA (de GTX 10XX a RTX 50XX) ou AMD (RDNA 2, 3, 3.5 e 4). 8 GB de VRAM bastam para começar em modelos selecionados, alguns rodam com 4 GB.",
      "Instalação guiada: WanGP Manager (Windows, experimental) ou os guias de instalação para NVIDIA e AMD no repositório.",
    ],
  },
  {
    nome: "LTX-2 (vídeo com áudio sincronizado)",
    tipo: "Código aberto; modelo com licença própria",
    url: "https://github.com/Lightricks/LTX-2",
    linhas: [
      "Gera vídeo e áudio juntos (efeitos sonoros, ambiente e fala), a partir de texto ou imagem.",
      "O código é Apache-2.0. Os pesos do modelo (LTX-2.5) têm a \"LTX-2.x Community License\", diferente da Apache: leia os termos.",
      "É um modelo grande (22 bilhões de parâmetros) e o README não dá um número mínimo de VRAM. Com pouca memória, use as opções de quantização e descarga indicadas no repositório, ou prefira o WanGP.",
      "Instalação por linha de comando (uv) e download dos pesos no Hugging Face: serve para quem já usa terminal.",
    ],
  },
];

const CAMINHO_A = [
  "Abra o site, escolha \"Text to Video\" ou \"Image to Video\" e cole um dos prompts abaixo.",
  "Gere o vídeo e baixe. Anote quantos créditos gastou, para saber quantos testes cabem no mês.",
  "Refine o prompt (câmera, luz, duração) e gere de novo.",
];

const CAMINHO_B = [
  "Confira sua placa de vídeo e a VRAM (no Windows: Gerenciador de Tarefas, aba Desempenho, GPU).",
  "Instale o WanGP pelo guia do repositório (Windows: WanGP Manager). Deixe o instalador baixar o que faltar.",
  "Abra a interface, escolha um modelo leve, cole um prompt e gere um vídeo curto de teste antes dos longos.",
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

export default function GeradorVideoIaPage() {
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
          <Clapperboard className="h-4 w-4" />
          Vídeo com IA, de graça
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Gerador de vídeo com IA grátis:{" "}
          <span style={{ color: ACCENT }}>no navegador ou no seu computador</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Escreva uma cena ou suba uma imagem e a IA devolve um vídeo com movimento de câmera e som. Aqui estão os
          caminhos que funcionam hoje, com os limites de cada um e prompts prontos para copiar.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          O Reel não cita o nome da ferramenta. Um site grátis no navegador e uma ferramenta open source que roda no
          seu computador são coisas diferentes, e esta página mostra as duas, cada uma com o seu limite.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Globe className="h-4 w-4" style={{ color: ACCENT }} />
              Opção no navegador
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O site que aparece no Reel, com o limite real do plano grátis.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Cpu className="h-4 w-4" style={{ color: ACCENT }} />
              Opções open source
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">WanGP e LTX-2, com licenças e requisitos de placa de vídeo.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Prompts prontos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Texto para vídeo, imagem para vídeo e controle de câmera.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="geradorvideoia-page"
          accent={ACCENT}
          buttonTextColor="#2a0a1a"
          title="Receba os links e os prompts"
          description="Preencha seus dados para liberar as ferramentas e os prompts de vídeo."
          contentNote="Você vai liberar: os links oficiais, os requisitos de cada opção, o passo a passo e 4 prompts de vídeo prontos."
          buttonLabel="Liberar o acesso"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">As três opções</h2>
            {OPCOES.map((o) => (
              <article key={o.nome} className="space-y-3 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4 sm:p-6">
                <div>
                  <h3 className="text-xl font-bold">{o.nome}</h3>
                  <p className="text-sm" style={{ color: ACCENT }}>
                    {o.tipo}
                  </p>
                </div>
                <ul className="space-y-1.5 text-sm text-[#ccc] leading-relaxed">
                  {o.linhas.map((l) => (
                    <li key={l} className="flex gap-2">
                      <span style={{ color: ACCENT }}>•</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold"
                  style={{ backgroundColor: ACCENT, color: "#2a0a1a" }}
                >
                  Abrir {o.url.replace("https://", "")}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4">
              <h3 className="font-semibold">Caminho A: no navegador (5 minutos)</h3>
              <ol className="space-y-1.5 text-sm text-[#ccc]">
                {CAMINHO_A.map((p, i) => (
                  <li key={p} className="flex gap-2">
                    <span className="font-mono font-bold" style={{ color: ACCENT }}>
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-2 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4">
              <h3 className="font-semibold">Caminho B: no seu computador (precisa de GPU)</h3>
              <ol className="space-y-1.5 text-sm text-[#ccc]">
                {CAMINHO_B.map((p, i) => (
                  <li key={p} className="flex gap-2">
                    <span className="font-mono font-bold" style={{ color: ACCENT }}>
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Prompts prontos</h2>
            {PROMPTS.map((p) => (
              <div key={p.titulo} className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold">{p.titulo}</h3>
                  <CopyButton text={p.texto} />
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                  <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{p.texto}</pre>
                </div>
              </div>
            ))}
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Clones de IA de uma pessoa só com o consentimento dela: nunca use o rosto ou a voz de outra pessoa sem
              autorização. Confira também os termos de cada ferramenta antes de usar o vídeo em anúncios ou para
              vender. O resultado varia, e limites e licenças podem mudar: dados conferidos em 02/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="geradorvideoia" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
