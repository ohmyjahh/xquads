"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Rocket,
  ListChecks,
  Terminal,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#A78BFA";

const APPS = [
  {
    t: "1. Painel de inscrições da semana",
    n: "Prompt oficial da Grok Bot, traduzido.",
    c: "Crie um app que mostre as inscrições da semana num painel, com um gráfico e uma tabela que eu possa filtrar por plano.",
  },
  {
    t: "2. Microsite de lançamento com formulário de e-mail",
    n: "Prompt oficial da Grok Bot, traduzido.",
    c: "Crie um microsite para o lançamento do meu produto, com um formulário de inscrição que colete e-mails.",
  },
  {
    t: "3. App interno para a equipe",
    n: "Prompt oficial da Grok Bot, traduzido.",
    c: "Crie um app interno onde a minha equipe possa enviar relatos de bugs e acompanhar o status de cada um.",
  },
  {
    t: "4. Controle de gastos",
    n: "Ideia nossa, para testar.",
    c: "Crie um app de controle de gastos do mês: eu lanço cada gasto com valor, categoria e data, e vejo um gráfico por categoria e o total do mês. Não peça nem use dados de cartão ou de banco.",
  },
  {
    t: "5. Página de captura",
    n: "Ideia nossa, para testar.",
    c: "Crie uma página de captura para [o meu material gratuito], com título, 3 benefícios, formulário de nome e e-mail e uma mensagem de agradecimento depois do envio.",
  },
];

const PASSOS = [
  "Peça com clareza que você quer um app. Use as palavras: crie um app que...",
  "O Grok Bot passa a construção para um Cloud Agent do Grok Build, que pode começar do zero ou usar um repositório do GitHub (por exemplo: faça o deploy deste repositório como um app).",
  "Quando o app ficar pronto, você recebe uma bandeja para pré-visualizar e publicar. Teste tudo ali antes.",
  "Ao publicar, escolha o endereço (URL) do app. O Grok Build roda as verificações de segurança.",
  "Se passar, sai o link ao vivo. Se não passar, ele lista o que precisa ser corrigido: peça para corrigir e publique de novo.",
  "Nada vai ao ar antes de você escolher publicar.",
];

const SEGURANCA = [
  "Nunca cole chaves de API, tokens ou senhas no chat. Quando o app precisar de um segredo, o Grok Bot pede o valor em um campo próprio e o agente nunca vê o valor.",
  "Chaves também podem ser adicionadas depois, na seção Secrets do app, no painel Apps.",
  "As verificações de segurança bloqueiam chaves e tokens escritos nos arquivos, e arquivos .env e source maps nunca são publicados.",
  "Escolha quem abre o app: só você ou pessoas convidadas, a sua equipe inteira (com login do Grok Build) ou qualquer pessoa com o link. Para um teste, comece pelo mais restrito.",
  "Apps feitos por IA devem ser revisados por você antes de abrir ao público. Teste o formulário, o login e o que acontece com os dados enviados.",
];

const REQUISITOS = [
  "É o Grok Bot, o agente da SpaceXSI, e não o app de chat Grok. São dois apps diferentes.",
  "Apps está disponível nos planos pagos com acesso a Cloud Agents no Grok Build.",
  "O Grok Bot vem nos planos Premium, Super e Ultra da Assinatura X e nos planos Grok Build Pro, Pro+, Ultra e Teams. Confira o seu plano na página oficial antes de assinar.",
];

const LINKS = [
  { nome: "Apps no Grok Bot (documentação oficial)", url: "https://docs.grok.com/grok-bot/apps", d: "Como pedir, publicar, compartilhar e proteger um app." },
  { nome: "Perguntas frequentes do Grok Bot", url: "https://docs.grok.com/grok-bot/faq", d: "Planos, plataformas e requisitos." },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#A78BFA]/50"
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

export default function GrokBotPage() {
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
          <Rocket className="h-4 w-4" />
          Grok Bot · apps no ar
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          5 apps para pedir ao <span style={{ color: ACCENT }}>Grok Bot</span> hoje
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O Grok Bot constrói e publica apps com hospedagem, banco de dados e login de usuário já incluídos. Aqui estão 5 pedidos prontos e o passo a passo para publicar com segurança.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              5 pedidos prontos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Painel, microsite, app de equipe, gastos e captura.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Passo a passo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do pedido ao link ao vivo.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-4 w-4" style={{ color: ACCENT }} />
              Publicar com segurança
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Sem colar chaves no chat.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="grok-page"
          accent={ACCENT}
          buttonTextColor="#1a0f3a"
          title="Receba o guia do Grok Bot"
          description="Preencha seus dados para liberar os 5 pedidos, o passo a passo e as dicas de segurança."
          contentNote="Você vai liberar: os 5 pedidos, o passo a passo de publicação e as dicas de segurança."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Antes de começar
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
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Os 5 apps para pedir
            </h2>
            <p className="text-sm text-[#999]">Copie, troque o que está entre colchetes e envie no chat do Grok Bot.</p>
            {APPS.map((p) => (
              <Comando key={p.t} titulo={p.t} nota={p.n} code={p.c} />
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Rocket className="h-6 w-6" style={{ color: ACCENT }} />
              Do pedido ao link ao vivo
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
              <ShieldCheck className="h-6 w-6" style={{ color: ACCENT }} />
              Publicar com segurança
            </h2>
            <ol className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {SEGURANCA.map((t, i) => (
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
              Fontes oficiais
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

      <SalesCta utmContent="grok" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
