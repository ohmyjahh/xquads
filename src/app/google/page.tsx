"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Film,
  ShieldAlert,
  Terminal,
  ListChecks,
  ArrowUpRight,
  AlertTriangle,
  Wrench,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#4ADE80";

const PASTAS = `meus-reels/
  videos-brutos/
  referencia-de-estilo/
  exportacao/`;

const PROMPT_MOTOR = `Configure o meu motor de vídeo nesta pasta com estas quatro ferramentas gratuitas:
1. Hyperframes (heygen-com/hyperframes) para montar e animar o vídeo em HTML e renderizar em MP4, com as skills dele instaladas.
2. FFmpeg para cortes e para codificar o vídeo.
3. Whisper (openai/whisper) para transcrever o áudio e gerar legendas em português.
4. Edge TTS (pacote edge-tts) para a narração em português do Brasil.
Antes de instalar qualquer coisa, me mostre a lista do que você vai instalar e cada comando. Verifique se já tenho Node.js 22.19 ou mais novo e o FFmpeg. Só execute depois que eu aprovar, um comando por vez.`;

const COMANDOS_MANUAIS = `# Hyperframes (precisa de Node.js 22.19+ e FFmpeg)
npx skills add heygen-com/hyperframes

# Narração: Edge TTS
pip install edge-tts
edge-tts --list-voices
edge-tts --voice pt-BR-FranciscaNeural --text "Olá, este é um teste" --write-media teste.mp3

# Legendas: Whisper
pip install -U openai-whisper
whisper teste.mp3 --language Portuguese --model small`;

const PROMPT_ESTILO = `Analise os 3 vídeos de referência na pasta referencia-de-estilo/: transições, tipo de animação do texto, ritmo dos cortes, uso de som e música, cores e fontes.
Escreva uma folha de estilo (estilo.md) com regras claras e curtas que eu possa reaproveitar e salve-a como regra do projeto.
Importante: copie só o estilo (ritmo, tipo de animação, paleta). Não copie imagens, textos, músicas nem trechos desses vídeos.`;

const PROMPT_VIDEO = `Siga a folha de estilo estilo.md e faça um Reel vertical de 30 segundos sobre: [seu tema ou cole o áudio transcrito].
Etapas: 1) me mostre o roteiro cena a cena e as fontes e efeitos sonoros escolhidos para eu aprovar; 2) gere a narração com Edge TTS em português; 3) gere as legendas; 4) monte em Hyperframes e renderize um MP4 na pasta exportacao/.
Se algo falhar, me mostre o erro em vez de tentar sem avisar.`;

const PROMPT_AJUSTE = `No vídeo da pasta exportacao/, troque [o que quer mudar: fonte do título, velocidade dos cortes, efeito sonoro da cena 3] e renderize de novo, sem refazer o resto.`;

const LINKS = [
  { nome: "Google Antigravity (site oficial)", url: "https://antigravity.google/", d: "O ambiente de agente de código do Google. Baixe só daqui." },
  { nome: "Hyperframes (heygen-com/hyperframes)", url: "https://github.com/heygen-com/hyperframes", d: "Editor de vídeo open source (Apache 2.0): escreve HTML, renderiza MP4." },
  { nome: "Documentação do Hyperframes", url: "https://hyperframes.heygen.com/quickstart", d: "Início rápido, skills e catálogo." },
  { nome: "Whisper (openai/whisper)", url: "https://github.com/openai/whisper", d: "Transcrição de áudio e legendas. Licença MIT." },
  { nome: "Edge TTS (rany2/edge-tts)", url: "https://github.com/rany2/edge-tts", d: "Voz do serviço online do Edge. Projeto não oficial." },
  { nome: "FFmpeg", url: "https://ffmpeg.org/", d: "Corta, junta e converte vídeo e áudio." },
];

const FERRAMENTAS = [
  {
    nome: "Hyperframes",
    existe: "Existe e é real: open source, Apache 2.0, mais de 100 mil estrelas.",
    faz: "Monta o vídeo com animações, legendas e transições escritas em HTML, e renderiza em MP4. Funciona com Claude Code, Codex, Cursor e Gemini CLI, não só com o Antigravity.",
    limite: "Precisa de Node.js 22.19+ e FFmpeg. O editor visual (Studio) tem plano grátis e planos pagos.",
  },
  {
    nome: "FFmpeg",
    existe: "Existe há décadas, open source.",
    faz: "Cortes, junção, conversão de formato e a codificação do MP4 final (o próprio Hyperframes usa).",
    limite: "É uma ferramenta de linha de comando, o agente é quem a opera.",
  },
  {
    nome: "Whisper",
    existe: "Existe, da OpenAI, licença MIT.",
    faz: "Transcreve a fala do áudio e gera as legendas, inclusive em português.",
    limite: "Em computador sem placa de vídeo é mais lento; pode errar nomes e termos técnicos, revise as legendas.",
  },
  {
    nome: "Edge TTS",
    existe: "Existe, mas é um projeto não oficial.",
    faz: "Gera a narração usando as vozes online do navegador Edge, com vozes em português do Brasil.",
    limite: "Depende de um serviço online da Microsoft sem garantia: pode mudar ou parar. Para vídeo comercial, confira os termos de uso das vozes.",
  },
];

const CONFERE = [
  {
    video: "\"O Google acabou com o Claude\"",
    real: "Manchete exagerada. O Antigravity é um ambiente de agente de código do Google, não um substituto de tudo. O mesmo fluxo roda no Claude Code, no Codex ou no Cursor, porque o Hyperframes funciona com todos eles.",
  },
  {
    video: "\"Vídeos animados sem gastar nenhum centavo\"",
    real: "As quatro ferramentas são gratuitas. Mas o Antigravity tem limite de uso no plano grátis (hoje semanal, e o Google não publica o número exato), e relatos na imprensa dizem que os limites já foram reduzidos. Pode ser que você precise de um plano pago para uso intenso.",
  },
  {
    video: "\"Sem linha do tempo, sem edição manual\"",
    real: "Em boa parte, sim: você pede e o agente edita o projeto, e pode ajustar só o que quiser. Mas você aprova roteiro, comandos e resultado, e algumas rodadas de ajuste são normais.",
  },
  {
    video: "\"Joga Reels virais na pasta, ele copia o estilo\"",
    real: "Analisar ritmo e tipo de animação para criar uma folha de estilo é razoável. Copiar imagens, textos, músicas ou trechos de vídeos de outras pessoas pode violar direitos autorais. Copie o estilo, não o conteúdo.",
  },
  {
    video: "\"Seu Reels fica pronto com um único prompt\"",
    real: "Um prompt inicia o processo, mas o resultado depende do roteiro, da voz e da revisão. O vídeo gerado precisa de uma conferência antes de publicar.",
  },
];

const AVISOS = [
  "Baixe cada ferramenta só dos links oficiais desta página. Existem muitos forks e sites com nomes parecidos.",
  "O agente instala programas no seu computador. Deixe a aprovação de comandos ligada e leia cada um antes de aceitar.",
  "Música, efeitos sonoros, imagens e vozes têm direitos. Use material livre ou seu, e confira a licença de cada item.",
  "O Edge TTS usa um serviço online não oficial e pode parar de funcionar do dia para a noite. Tenha um plano B para a narração.",
  "Confira legendas e roteiro antes de postar: transcrição e IA erram nomes, números e termos técnicos.",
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#4ADE80]/50"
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

export default function GooglePage() {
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
          <Film className="h-4 w-4" />4 ferramentas gratuitas · 4 passos
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Reels animados com IA,{" "}
          <span style={{ color: ACCENT }}>sem timeline e sem edição manual</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O passo a passo do vídeo no Google Antigravity: Hyperframes, FFmpeg, Whisper e Edge TTS. Com os links oficiais, os
          prompts prontos e o que cada ferramenta realmente faz.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          As ferramentas são gratuitas, mas o Antigravity tem limite de uso. O mesmo fluxo funciona no Claude Code.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Wrench className="h-4 w-4" style={{ color: ACCENT }} />
              As 4 ferramentas conferidas
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Existem? O que fazem e quais são os limites de cada uma.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              Os 4 passos com prompts
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Pastas, instalação, folha de estilo e o Reels, para copiar.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Vídeo x realidade
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O que a manchete promete e o que é verdade.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="google-page"
          accent={ACCENT}
          buttonTextColor="#04200f"
          title="Receba o guia dos Reels animados"
          description="Preencha seus dados para liberar os links oficiais, os 4 passos e os prompts."
          contentNote="Você vai liberar: links oficiais, as 4 ferramentas conferidas, os 4 passos com prompts e a conferência do vídeo."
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
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#4ADE80]/50"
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
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Wrench className="h-6 w-6" style={{ color: ACCENT }} />
              As 4 ferramentas: existem e dão conta?
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {FERRAMENTAS.map((f) => (
                <article key={f.nome} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <h3 className="text-base font-semibold" style={{ color: ACCENT }}>
                    {f.nome}
                  </h3>
                  <p className="mt-1 text-[#ccc]">{f.existe}</p>
                  <p className="mt-2 text-[#ccc]">
                    <span className="font-semibold">O que faz: </span>
                    {f.faz}
                  </p>
                  <p className="mt-2 text-[#999]">
                    <span className="font-semibold text-[#ccc]">Limite: </span>
                    {f.limite}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Os 4 passos
            </h2>
            <Comando
              titulo="Passo 1: abra o Antigravity e crie as pastas"
              nota="Baixe o Antigravity no site oficial, crie esta estrutura e arraste a pasta para dentro dele. Se preferir, o mesmo vale no Claude Code."
              code={PASTAS}
            />
            <Comando
              titulo="Passo 2: peça para o agente instalar as 4 ferramentas"
              nota="Ele mostra o que vai instalar e você aprova cada comando."
              code={PROMPT_MOTOR}
            />
            <Comando
              titulo="Se preferir instalar na mão"
              nota="Precisa de Node.js 22.19+, FFmpeg, Python e pip instalados. O comando do Whisper baixa um modelo de linguagem na primeira vez."
              code={COMANDOS_MANUAIS}
            />
            <Comando
              titulo="Passo 3: crie a folha de estilo"
              nota="Coloque 2 ou 3 Reels de referência na pasta. O agente descreve o estilo, não copia o conteúdo."
              code={PROMPT_ESTILO}
            />
            <Comando
              titulo="Passo 4: peça o Reels"
              nota="Você aprova o roteiro antes de ele gastar tempo renderizando. Pode mandar um áudio seu ou só o tema."
              code={PROMPT_VIDEO}
            />
            <Comando titulo="Ajustar sem refazer tudo" code={PROMPT_AJUSTE} />
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />O que o vídeo diz e o que é verdade
            </h2>
            <div className="space-y-2">
              {CONFERE.map((c) => (
                <div key={c.video} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <p className="text-[#999]">
                    <span className="font-semibold text-[#ccc]">Vídeo: </span>
                    {c.video}
                  </p>
                  <p className="mt-1 text-[#ccc]">
                    <span className="font-semibold" style={{ color: ACCENT }}>
                      Na prática:{" "}
                    </span>
                    {c.real}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#777]">Dados conferidos em 14/12/2026. Limites, preços e estrelas mudam.</p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldAlert className="h-6 w-6" style={{ color: ACCENT }} />
              Cuidados
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {AVISOS.map((a) => (
                <li key={a} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Eu li os READMEs e as páginas oficiais, mas não rodei esse fluxo completo aqui. O resultado depende do seu
              computador e do seu plano no Antigravity. Dados conferidos em 14/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="google" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
