"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Wrench,
  ListChecks,
  Terminal,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#34D399";

const CLAUDE_CODE = `claude mcp add --transport http whatsapp_business_tools https://mcp.facebook.com/whatsapp_business_tools`;

const CLAUDE_CODE_LOGIN = `/mcp
# escolha whatsapp_business_tools e faça o login com a sua conta de desenvolvedor da Meta`;

const PLUGIN = `claude plugin marketplace add facebook/agentic-tools
claude plugin install devtools@facebook`;

const SKILL = `npx skills add facebook/agentic-tools --skill whatsapp-business-integration`;

const REQUISITOS = [
  "Um cliente compatível, atualizado: Claude Code, Claude Desktop, ChatGPT, Codex CLI ou app do Codex.",
  "Acesso de administrador (papel MANAGE) ao negócio que você quer gerenciar.",
  "Um app com WhatsApp (caso de uso WhatsApp Business Messaging) do qual você é administrador, ligado a esse negócio.",
  "Os Termos de Serviço da Cloud API do WhatsApp Business aceitos por um administrador desse negócio.",
];

const PASSOS = [
  "Conecte o servidor no seu cliente (comando abaixo para o Claude Code; no Claude Desktop, Configurações > Conectores > Adicionar conector personalizado, com o endereço do servidor).",
  "Entre com a sua conta de desenvolvedor da Meta e autorize o negócio que quer gerenciar.",
  "Peça para a IA listar as ferramentas do servidor e rode uma consulta de leitura: listar os negócios que você administra.",
  "Dali em diante é só conversar: números, modelos de mensagem, webhooks e testes.",
];

const FAZ = [
  { nome: "Descobrir", desc: "Lista os negócios, as contas de WhatsApp e os números que você administra." },
  { nome: "Configurar números", desc: "Adicionar, enviar o código de verificação, verificar e registrar um número." },
  { nome: "Modelos de mensagem", desc: "Listar, criar, atualizar e apagar templates." },
  { nome: "Webhooks", desc: "Definir o endereço de retorno e o token de verificação, e inscrever a conta." },
  { nome: "Pagamento e verificação", desc: "Configurar a forma de pagamento e ver ou iniciar a verificação do negócio." },
  { nome: "Mensagem de teste", desc: "Enviar um texto ou um template aprovado a partir de um número registrado. A IA confirma o destino com você antes de enviar." },
];

const PROMPTS = [
  { t: "Ver o que eu tenho", c: "Liste os negócios que eu administro no WhatsApp, as contas de cada um e os números com o status de cada um." },
  { t: "Configurar um número novo", c: "Quero adicionar o número [+55 DDD número] à minha conta de WhatsApp. Me guie: envie o código de verificação por SMS, eu te passo o código, verifique e registre o número." },
  { t: "Criar um modelo de mensagem", c: "Crie um template de utilidade chamado confirmacao_pedido, em pt_BR, com o texto: 'Olá {{1}}, recebemos o seu pedido {{2}}.' Me mostre antes de criar e depois confira o status de aprovação." },
  { t: "Configurar webhooks", c: "Configure os webhooks do meu app com o endereço [https://seu-site.com/webhook] e me diga qual token de verificação usar." },
  { t: "Mandar uma mensagem de teste", c: "Envie o template aprovado [nome do template] para o meu próprio número [+55 DDD número], a partir do número registrado. Confirme comigo o destino antes de enviar." },
  { t: "Ver o que falta", c: "Verifique o que ainda falta para eu poder enviar mensagens: pagamento, verificação do negócio, termos e registro dos números." },
];

const LINKS = [
  { nome: "Documentação oficial do servidor (Meta)", url: "https://developers.facebook.com/documentation/mcp/whatsapp-business-tools-mcp", d: "Requisitos, ferramentas e permissões." },
  { nome: "Como conectar um cliente MCP à Meta", url: "https://developers.facebook.com/documentation/mcp/connect-an-mcp-client", d: "Claude Code, Claude Desktop, ChatGPT e Codex." },
  { nome: "Repositório Agentic Tools (Meta)", url: "https://github.com/meta/agentic-tools", d: "Plugin e skills para o Claude Code. MIT." },
  { nome: "Documentação do WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp", d: "A API por trás de tudo isso." },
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

export default function WhatsappPage() {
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
          <MessageCircle className="h-4 w-4" />
          MCP oficial da Meta · beta
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Configure e teste a API do WhatsApp Business{" "}
          <span style={{ color: ACCENT }}>conversando com a IA</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">O servidor oficial da Meta liga o Claude (ou o ChatGPT e o Codex) à API do WhatsApp Business: números, modelos de mensagem, webhooks e testes, tudo por conversa.</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ArrowUpRight className="h-4 w-4" style={{ color: ACCENT }} />
              Links oficiais
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Servidor, documentação e plugin da Meta.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Passo a passo
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Requisitos, conexão e primeiro teste.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4" style={{ color: ACCENT }} />
              6 prompts prontos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do número novo ao template e ao webhook.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="whatsapp-page"
          accent={ACCENT}
          buttonTextColor="#03231a"
          title="Receba o passo a passo do WhatsApp"
          description="Preencha seus dados para liberar os links, os requisitos e os prompts."
          contentNote="Você vai liberar: os links oficiais, os requisitos, o passo a passo e 6 prompts."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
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

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              O que você precisa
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
            <Comando titulo="Conectar no Claude Code" nota="Use --scope user depois de --transport http para valer em todos os projetos." code={CLAUDE_CODE} />
            <Comando titulo="Entrar com a sua conta Meta" code={CLAUDE_CODE_LOGIN} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Já tem o plugin pronto do Claude Code
            </h2>
            <Comando titulo="Instalar o plugin da Meta" nota="Traz a skill de configuração do WhatsApp Business e os dois servidores. Conecte cada um em /mcp quando precisar." code={PLUGIN} />
            <Comando titulo="Ou só a skill" code={SKILL} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Wrench className="h-6 w-6" style={{ color: ACCENT }} />
              O que a IA faz por você
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {FAZ.map((f) => (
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
              <Lightbulb className="h-6 w-6" style={{ color: ACCENT }} />
              Prompts para começar
            </h2>
            {PROMPTS.map((u) => (
              <Comando key={u.t} titulo={u.t} code={u.c} />
            ))}
          </section>

          <p className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">O servidor está em beta e a Meta está liberando aos poucos: se ainda não aparecer para a sua conta, tente de novo nos próximos dias. Você revê e revoga as permissões em Configurações &gt; Sua atividade &gt; Integrações de negócios, no Facebook.</p>
        </div>
      )}

      <SalesCta utmContent="whatsapp" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
