"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Users,
  ShieldAlert,
  Terminal,
  ListChecks,
  ArrowUpRight,
  AlertTriangle,
  Scale,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#A78BFA";

const GUIADO = `npx ecc-universal@2.2.3 setup`;

const PLUGIN = `/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc`;

const MINIMO = `npx ecc-universal@2.2.3 install --profile minimal --target claude`;

const VERIFICAR = `claude --version
/plugin list`;

const REMOVER = `npx ecc-universal@2.2.3 list-installed
npx ecc-universal@2.2.3 doctor
npx ecc-universal@2.2.3 uninstall --dry-run
npx ecc-universal@2.2.3 uninstall`;

const PRIMEIRO_TESTE = `/ecc:plan "Adicionar login com e-mail e senha neste projeto"
# o agente planner devolve um plano de implementação para você aprovar

/code-review
# o agente code-reviewer revisa o que você acabou de alterar`;

const LINKS = [
  { nome: "Repositório oficial (affaan-m/ECC)", url: "https://github.com/affaan-m/ECC", d: "Código, README e guias. Licença MIT." },
  { nome: "Pacote npm oficial (ecc-universal)", url: "https://www.npmjs.com/package/ecc-universal", d: "O instalador guiado, versão 2.2.3." },
  { nome: "Guia de instalação (README)", url: "https://github.com/affaan-m/ECC#install-ecc", d: "Passos para Claude Code, Codex e outros." },
];

const CONFERE = [
  {
    video: "\"Passou o Claude Code oficial no GitHub, com mais de 300 mil estrelas, e o oficial tem a metade\"",
    real: "Confere. Em 02/12/2026 o ECC tinha 314.970 estrelas e o repositório oficial do Claude Code (anthropics/claude-code) tinha 157.864, cerca de metade. Estrelas medem popularidade, não qualidade.",
  },
  {
    video: "\"72 agentes, 328 skills e quase 100 comandos\"",
    real: "Confere: 72 agentes, 328 skills e 99 comandos. O README chama os comandos de atalhos de compatibilidade: as skills são a parte principal.",
  },
  {
    video: "\"O criador já ganhou um hackathon da Anthropic\"",
    real: "O README, escrito pelo próprio autor, diz que ele venceu o hackathon Anthropic x Forum Ventures (set/2025), em dupla, com o app zenith.chat. O ECC não foi o projeto premiado, e eu não verifiquei o prêmio com a Anthropic.",
  },
  {
    video: "\"Instala tudo com um único comando\"",
    real: "Parcial. É um comando, mas abre um assistente que faz perguntas (onde instalar e quais hooks ligar). A alternativa são dois comandos do Claude Code.",
  },
  {
    video: "\"Tem skills de SEO, de marketing e de edição de vídeo\"",
    real: "Confere. Há skills como seo, marketing-campaign, video-editing e remotion-video-creation, e os agentes seo-specialist e marketing-agent.",
  },
  {
    video: "\"Você não paga nada\"",
    real: "Confere para o código: é MIT. Existe um plano pago (ECC Pro) só para repositórios privados no app do GitHub, e você não precisa dele.",
  },
  {
    video: "\"O Claude vira uma equipe completa\"",
    real: "Exagero. Os agentes são instruções em texto que o Claude Code usa para tarefas específicas (planejar, revisar, achar falhas). O resultado depende do seu projeto e de você revisar.",
  },
];

const USOS = [
  { quero: "Planejar uma funcionalidade", comando: "/ecc:plan \"descreva a funcionalidade\"", agente: "planner" },
  { quero: "Escrever código começando pelos testes", comando: "skill tdd-workflow", agente: "tdd-guide" },
  { quero: "Revisar o código que acabei de escrever", comando: "/code-review", agente: "code-reviewer" },
  { quero: "Consertar um build quebrado", comando: "/build-fix", agente: "build-error-resolver" },
  { quero: "Procurar falhas de segurança", comando: "/security-scan", agente: "security-reviewer" },
  { quero: "Limpar código morto", comando: "/refactor-clean", agente: "refactor-cleaner" },
  { quero: "Atualizar a documentação", comando: "/update-docs", agente: "doc-updater" },
  { quero: "Rodar testes ponta a ponta", comando: "skill e2e-testing", agente: "e2e-runner" },
  { quero: "Revisar código em Python ou Go", comando: "/python-review ou /go-review", agente: "python-reviewer ou go-reviewer" },
  { quero: "Retomar uma sessão longa depois", comando: "/save-session e /resume-session", agente: "skills de sessão" },
];

const AVISOS = [
  "Instale só do repositório oficial (github.com/affaan-m/ECC) ou do pacote ecc-universal. Existem muitos forks com o mesmo nome, e o próprio README avisa para usar só canais oficiais. Não instale por link recebido em DM ou comentário.",
  "Os hooks rodam comandos no seu computador quando o Claude Code usa ferramentas. Leia o que o assistente mostra antes de ligar, e comece pelo perfil mínimo, sem hooks.",
  "Escolha um caminho de instalação só. O README manda não empilhar o assistente, os comandos de plugin e a instalação manual.",
  "Mais agentes e skills significam mais contexto para o Claude carregar. Instale só o que você usa, e adicione o resto depois.",
  "Requisitos: Node.js 18 ou mais novo, Git e Claude Code 2.1 ou mais novo.",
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
        <h3 className="font-semibold">{titulo}</h3>
        <CopyButton text={code} />
      </div>
      {nota && <p className="text-sm text-[#999] leading-relaxed">{nota}</p>}
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{code}</pre>
      </div>
    </div>
  );
}

export default function EquipeClaudePage() {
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
          <Users className="h-4 w-4" />
          72 agentes · 328 skills
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          A equipe de agentes para o Claude Code,{" "}
          <span style={{ color: ACCENT }}>grátis e com um comando</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O ECC é uma coleção open source de agentes, skills e comandos que ensina o Claude Code a planejar, revisar código,
          procurar falhas de segurança e mais. Aqui está o repositório oficial, a instalação e como usar os agentes
          principais.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          Instale só do repositório oficial: existem muitos forks com o mesmo nome. E o ECC é um conjunto de configurações
          em texto, não uma equipe que faz tudo sozinha.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Scale className="h-4 w-4" style={{ color: ACCENT }} />
              O que é verdade
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Estrelas, agentes, skills e hackathon, conferidos no repositório.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              Instalação real
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O comando oficial, o caminho sem hooks e como desinstalar.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Como usar os agentes
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O que você quer fazer, o comando e o agente que entra.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="equipeclaude-page"
          accent={ACCENT}
          buttonTextColor="#1b0f3a"
          title="Receba o guia do ECC"
          description="Preencha seus dados para liberar os links oficiais e o passo a passo."
          contentNote="Você vai liberar: os links oficiais, a conferência dos números do vídeo, os comandos de instalação e a tabela de uso dos agentes."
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
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#A78BFA]/50"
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
            <h2 className="text-2xl font-bold tracking-tight">O que o vídeo diz e o que o repositório diz</h2>
            <div className="space-y-2">
              {CONFERE.map((c) => (
                <div key={c.video} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <p className="text-[#999]">
                    <span className="font-semibold text-[#ccc]">Vídeo: </span>
                    {c.video}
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
            <p className="text-xs text-[#777]">Números conferidos no GitHub em 02/12/2026. Estrelas e versões mudam.</p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Instalar
            </h2>
            <Comando
              titulo="Opção 1: assistente guiado (recomendada)"
              nota="Abre um assistente que pergunta onde instalar e quais hooks ligar. Para uso pessoal, o README sugere escopo global e hooks Standard."
              code={GUIADO}
            />
            <Comando
              titulo="Opção 2: comandos nativos do Claude Code"
              nota="Rode dentro do Claude Code. Use esta opção ou a primeira, nunca as duas."
              code={PLUGIN}
            />
            <Comando
              titulo="Para começar mais leve: sem hooks"
              nota="Instala agentes, comandos e regras, mas deixa de fora os hooks que rodam comandos automaticamente."
              code={MINIMO}
            />
            <Comando titulo="Conferir se instalou" nota="Em uma nova sessão do Claude Code, deve aparecer ecc@ecc." code={VERIFICAR} />
            <Comando titulo="Desinstalar" nota="Rode da mesma pasta onde instalou. O --dry-run mostra o que seria removido, sem apagar." code={REMOVER} />
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Como usar os agentes principais
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#2a2a2e]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1a1a1d] text-[#999]">
                  <tr>
                    <th className="p-3 font-medium">Quero</th>
                    <th className="p-3 font-medium">Use</th>
                    <th className="p-3 font-medium">Agente</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2e] text-[#ccc]">
                  {USOS.map((u) => (
                    <tr key={u.quero}>
                      <td className="p-3">{u.quero}</td>
                      <td className="p-3 font-mono text-[12px]" style={{ color: ACCENT }}>
                        {u.comando}
                      </td>
                      <td className="p-3 font-mono text-[12px]">{u.agente}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#999] leading-relaxed">
              Quando o ECC é instalado como plugin, os comandos levam o prefixo ecc: (por exemplo /ecc:plan). Em instalações
              manuais, a forma curta (/plan) pode estar disponível.
            </p>
            <Comando titulo="Seu primeiro teste" nota="Numa pasta de projeto, com o Claude Code aberto." code={PRIMEIRO_TESTE} />
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldAlert className="h-6 w-6" style={{ color: ACCENT }} />
              Cuidados antes de instalar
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
              Eu li o repositório e o README oficiais, mas não instalei nem testei o ECC. O resultado depende do seu
              projeto, e não há promessa de produtividade ou de ganho. Dados conferidos em 02/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="equipeclaude" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
