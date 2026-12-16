"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Mic,
  ListChecks,
  Terminal,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#34D399";

const PEDIDOS = [
  {
    t: "1. Agenda e reunião",
    n: "Exemplo do vídeo oficial da OpenAI.",
    c: "Mostre a minha agenda de hoje. O que está marcado para a revisão criativa? Mova essa reunião para amanhã.",
  },
  {
    t: "2. Receita em lista de compras",
    n: "Exemplo do vídeo oficial.",
    c: "Leia esta receita na minha tela e transforme em uma lista com todos os ingredientes.",
  },
  {
    t: "3. Prioridades do e-mail",
    n: "Exemplo do vídeo oficial. Peça para revisar antes de enviar qualquer coisa.",
    c: "Abra o meu e-mail e me diga o que eu devo priorizar agora. Não envie nada sem a minha revisão.",
  },
  {
    t: "4. Resposta com um print anexado",
    n: "Exemplo do vídeo oficial. Troque nome e texto.",
    c: "Tire um print deste gráfico e anexe em um e-mail para a [nome]. Escreva que eu topo a proposta, mas com mais prazo. Deixe o e-mail pronto para eu revisar.",
  },
  {
    t: "5. Ajuste ao vivo numa ferramenta",
    n: "Exemplo do vídeo oficial: é aqui que falar rende mais, porque você corrige no meio do caminho.",
    c: "Abra esta ferramenta e deixe o visual mais dinâmico, com mais cores. Agora gire em outros eixos. Agora faça uma grade de 2 por 2 com quatro versões.",
  },
];

const REQUISITOS = [
  "Skydive é uma novidade do app ChatGPT para desktop no macOS, anunciada pela OpenAI em 14/12/2026.",
  "Está sendo liberado para usuários do ChatGPT Pro fora do Espaço Econômico Europeu, do Reino Unido e da Suíça, e para o Business Premium no mundo todo.",
  "Por enquanto só no app de macOS. A OpenAI diz que trabalha para levar para o Windows e para o Pro nessas regiões, mas não deu data.",
  "O app do ChatGPT para Mac precisa estar atualizado.",
];

const PASSOS = [
  "Atualize o app do ChatGPT para desktop no Mac.",
  "Abra o app e clique no novo ícone do Skydive, no canto inferior esquerdo, ao lado do seu perfil.",
  "Na primeira vez, siga as permissões que o macOS pedir para ele ver a tela e usar o computador.",
  "Diga ou digite o que você quer. Você pode alternar entre voz e texto na mesma sessão.",
  "Para começar de novo depois, clique no ícone do Skydive no ChatGPT, o mesmo ícone no dock, ou use o atalho de teclado.",
];

const CONTROLE = [
  "Para parar na hora: botão de parar na tela, tecla Esc duas vezes ou o mesmo atalho que inicia a sessão.",
  "Mexeu o mouse, o controle volta para você. O Skydive sempre dá prioridade ao que você faz.",
  "Antes de ações como enviar uma mensagem ou apagar arquivos de vez, ele pede a sua revisão e espera alguns segundos.",
  "Você pode mudar a velocidade do mouse dele, mais devagar para acompanhar ou mais rápido.",
  "Segundo a OpenAI, imagens, vídeo da tela e áudio do microfone não são guardados. Ela pode guardar a transcrição, um resumo em texto do que estava na tela e o registro das ações se a segurança sinalizar algo.",
  "O Skydive usa o seu limite atual de ChatGPT e Codex. Na tabela da OpenAI, gastando todo o limite só nele, são 5 horas por semana no Pro 100 e no Business Premium, e 10 horas no Pro 200.",
  "Ele ainda depende de sites e apps responderem: se uma página demora, o Skydive também espera.",
];

const LINKS = [
  { nome: "Meet Skydive (OpenAI)", url: "https://openai.com/index/meet-skydive/", d: "O anúncio oficial, com disponibilidade, limites e segurança." },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#34D399]/50"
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

export default function SkydivePage() {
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
          <Mic className="h-4 w-4" />
          Skydive · ChatGPT no Mac
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Como ativar o <span style={{ color: ACCENT }}>Skydive</span> no seu Mac
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O Skydive transforma palavras em ações no seu computador: você fala ou digita e ele clica, digita e navega pelos seus apps. Veja como ativar e 5 pedidos para testar falando.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Passo a passo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do app atualizado à primeira sessão.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              5 pedidos para falar
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Exemplos do vídeo oficial da OpenAI.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-4 w-4" style={{ color: ACCENT }} />
              Como parar e controlar
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Parar na hora e o que ele pede para confirmar.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="skydive-page"
          accent={ACCENT}
          buttonTextColor="#03241a"
          title="Receba o guia do Skydive"
          description="Preencha seus dados para liberar o passo a passo, os 5 pedidos e as dicas de controle."
          contentNote="Você vai liberar: o passo a passo, os 5 pedidos e como controlar o Skydive."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Quem pode usar
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {REQUISITOS.map((t, i) => (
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
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Como ativar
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
              5 pedidos para fazer falando
            </h2>
            <p className="text-sm text-[#999]">Fale ou digite. Dá para corrigir no meio do caminho, dizendo o que mudar.</p>
            {PEDIDOS.map((p) => (
              <Comando key={p.t} titulo={p.t} nota={p.n} code={p.c} />
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldCheck className="h-6 w-6" style={{ color: ACCENT }} />
              Controle, privacidade e limites
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {CONTROLE.map((t, i) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <span className="font-mono" style={{ color: ACCENT }}>
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ArrowUpRight className="h-6 w-6" style={{ color: ACCENT }} />
              Fonte oficial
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
        </div>
      )}

      <SalesCta utmContent="skydive" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
