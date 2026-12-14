"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Swords,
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

const ACCENT = "#F59E0B";

const GSTACK = `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`;

const GSTACK_PLUGIN = `/plugin marketplace add garrytan/gstack
/plugin install gstack@gstack
/gstack:gstack-setup`;

const GSTACK_TESTE = `/review
# lê as mudanças locais da sua branch e procura bugs, sem enviar nada`;

const PSTACK = `/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins`;

const PSTACK_USO = `/pstack:setup-pstack
/pstack:poteto-mode descreva a tarefa aqui`;

const MATT = `claude plugin install mattpocock-skills@claude-plugins-official`;

const MATT_USO = `/setup-matt-pocock-skills
/grill-me`;

const WIKI_PROMPT = `Leia a ideia "LLM Wiki" deste arquivo: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f

Monte e mantenha, nesta pasta do projeto, um wiki em markdown (pasta wiki/ com um index.md e um log.md) seguindo essa ideia.
Regras: nunca altere as fontes originais, registre no log cada fonte nova que eu pedir para processar, e antes de criar a estrutura me mostre o plano para eu aprovar.`;

type Repo = {
  n: string;
  nome: string;
  url: string;
  autor: string;
  oQueFaz: string;
  nota: string;
};

const REPOS: Repo[] = [
  {
    n: "1",
    nome: "gstack",
    url: "https://github.com/garrytan/gstack",
    autor: "Garry Tan · MIT · mais de 140 mil estrelas",
    oQueFaz:
      "Dá ao Claude Code papéis como uma equipe de engenharia: /office-hours questiona a sua ideia, /review procura bugs no que você mudou, /qa testa, e /gstack-ship roda os testes, o painel de revisão e abre o pull request mostrando o que foi checado.",
    nota: "O README diz para começar pelo /review numa branch com mudanças que você já tem.",
  },
  {
    n: "2",
    nome: "pstack (dentro de cursor/plugins)",
    url: "https://github.com/cursor/plugins/tree/main/pstack",
    autor: "Lauren Tan · MIT · parte do repositório cursor/plugins",
    oQueFaz:
      "Conjunto de skills para escrever menos código e de mais qualidade, contra o código genérico de IA. O principal é o /poteto-mode, que escolhe um roteiro de trabalho e roda as outras skills conforme precisa.",
    nota: "Foi feito para o Cursor; no Claude Code os comandos ganham o prefixo /pstack: e os passos que dependem de recursos só do Cursor são pulados.",
  },
  {
    n: "3",
    nome: "mattpocock/skills",
    url: "https://github.com/mattpocock/skills",
    autor: "Matt Pocock · MIT · mais de 340 mil estrelas",
    oQueFaz:
      "Biblioteca de skills pequenas e editáveis para engenharia de verdade. As mais populares são /grill-me e /grill-with-docs: o agente faz perguntas detalhadas sobre o que você quer antes de construir.",
    nota: "O autor diz que são skills para engenheiros e não para 'vibe coding' puro. Funcionam com vários agentes.",
  },
  {
    n: "4",
    nome: "LLM Wiki (gist do Andrej Karpathy)",
    url: "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
    autor: "Andrej Karpathy · um arquivo de ideia, não um repositório de código",
    oQueFaz:
      "Um padrão para o agente montar e manter um wiki em markdown que se acumula, em vez de reler os documentos do zero a cada pergunta. Você cola a ideia no seu agente e ele constrói os detalhes com você.",
    nota: "Não há nada para instalar: é um texto para dar ao Claude Code. O prompt abaixo é meu, escrito a partir dele.",
  },
];

const LINKS = REPOS.map((r) => ({ nome: r.nome, url: r.url, d: r.autor }));

const CONFERE = [
  {
    video: "\"Os quatro repositórios juntos têm quase um milhão de estrelas\"",
    real: "Mais de meio milhão. Em 14/12/2026: gstack ~144 mil, mattpocock/skills ~346 mil e cursor/plugins ~24 mil, cerca de 514 mil no total. O gist do Karpathy não entra nessa conta.",
  },
  {
    video: "\"GStack, PStack, MStack e AStack\"",
    real: "Os nomes reais são gstack, pstack (uma pasta dentro de cursor/plugins), mattpocock/skills e o gist 'LLM Wiki'. 'MStack' e 'AStack' são apelidos do vídeo.",
  },
  {
    video: "\"Os melhores engenheiros do mundo usam para construir seus softwares\"",
    real: "Propaganda do vídeo. Os repositórios são populares, mas isso é popularidade, não prova de resultado no seu projeto.",
  },
  {
    video: "\"Use os quatro juntos, como um Megazord\"",
    real: "Cada um tem seu próprio jeito de trabalhar e instala coisas diferentes. Comece por um só e adicione os outros depois, vendo o que de fato ajuda.",
  },
];

const AVISOS = [
  "Instale só pelos links oficiais desta página. Existem muitos forks e cópias com o mesmo nome, e não vale instalar por link recebido em DM ou comentário.",
  "O gstack, ao rodar o ./setup, grava arquivos em ~/.claude/skills e registra 2 hooks no seu ~/.claude/settings.json (uma guarda contra comandos destrutivos e uma limpeza de sessão). Leia o que o instalador mostra e use a desinstalação do repositório se mudar de ideia.",
  "O gstack precisa de Git e Bun, e pode usar um segundo modelo para revisar o seu código. Isso envia código ao Codex ou ao Claude sob o seu login e vem ligado por padrão: veja a página de privacidade do repositório antes de usar em código sigiloso.",
  "Comece por um só. O pstack e o gstack fazem papéis parecidos, e empilhar vários enche o contexto do Claude. Instale um, use por alguns dias e então decida.",
  "O resultado depende do seu projeto. Os números de testes citados nos READMEs são dos próprios autores.",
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#F59E0B]/50"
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

export default function CavaleirosPage() {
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
          <Swords className="h-4 w-4" />4 repositórios · mais de meio milhão de estrelas
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Os 4 cavaleiros do vibe coding,{" "}
          <span style={{ color: ACCENT }}>para o Claude Code</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Os links oficiais dos quatro projetos do carrossel, o que cada um faz, os comandos para instalar no Claude Code e os
          cuidados antes de começar.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          São projetos de terceiros e gratuitos. Instale só pelos links desta página e comece por um de cada vez.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ArrowUpRight className="h-4 w-4" style={{ color: ACCENT }} />
              Os 4 links oficiais
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Direto no GitHub, sem cópia nem intermediário.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              Comandos para copiar
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">A instalação de cada um no Claude Code e um primeiro teste.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Scale className="h-4 w-4" style={{ color: ACCENT }} />
              O que o vídeo exagera
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Estrelas, nomes e promessas conferidos nos repositórios.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="cavaleiros-page"
          accent={ACCENT}
          buttonTextColor="#1f1300"
          title="Receba os 4 repositórios"
          description="Preencha seus dados para liberar os links oficiais e os comandos de instalação."
          contentNote="Você vai liberar: os 4 links oficiais, o que cada um faz, os comandos para o Claude Code e os cuidados."
          buttonLabel="Liberar os 4 repositórios"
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
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#F59E0B]/50"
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

          <section className="space-y-6">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              O que cada um faz e como instalar
            </h2>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">
                {REPOS[0].n}. {REPOS[0].nome}
              </h3>
              <p className="text-sm text-[#ccc] leading-relaxed">{REPOS[0].oQueFaz}</p>
              <p className="text-sm text-[#999] leading-relaxed">{REPOS[0].nota}</p>
              <Comando
                titulo="Instalar (comando do README)"
                nota="Precisa de Git e Bun. Abre o instalador no seu terminal, fora do Claude Code."
                code={GSTACK}
              />
              <Comando
                titulo="Ou como plugin, dentro do Claude Code"
                nota="Depois do último comando, o gstack baixa e compila as ferramentas dele."
                code={GSTACK_PLUGIN}
              />
              <Comando titulo="Primeiro teste" nota="Numa branch com mudanças que você ainda não enviou." code={GSTACK_TESTE} />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">
                {REPOS[1].n}. {REPOS[1].nome}
              </h3>
              <p className="text-sm text-[#ccc] leading-relaxed">{REPOS[1].oQueFaz}</p>
              <p className="text-sm text-[#999] leading-relaxed">{REPOS[1].nota}</p>
              <Comando titulo="Instalar (dentro do Claude Code)" code={PSTACK} />
              <Comando
                titulo="Configurar e usar"
                nota="O primeiro comando pergunta quais modelos você quer usar e guarda a escolha. O segundo começa uma tarefa."
                code={PSTACK_USO}
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">
                {REPOS[2].n}. {REPOS[2].nome}
              </h3>
              <p className="text-sm text-[#ccc] leading-relaxed">{REPOS[2].oQueFaz}</p>
              <p className="text-sm text-[#999] leading-relaxed">{REPOS[2].nota}</p>
              <Comando titulo="Instalar (comando do README)" code={MATT} />
              <Comando
                titulo="Configurar uma vez por repositório e testar"
                nota="O /setup-matt-pocock-skills pergunta onde você guarda tarefas e documentos. O /grill-me faz o agente te entrevistar antes de construir."
                code={MATT_USO}
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">
                {REPOS[3].n}. {REPOS[3].nome}
              </h3>
              <p className="text-sm text-[#ccc] leading-relaxed">{REPOS[3].oQueFaz}</p>
              <p className="text-sm text-[#999] leading-relaxed">{REPOS[3].nota}</p>
              <Comando
                titulo="Prompt para colar no Claude Code"
                nota="Rode numa pasta de projeto. O Claude lê a ideia, propõe a estrutura e espera a sua aprovação."
                code={WIKI_PROMPT}
              />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />O que o vídeo diz e o que os repositórios dizem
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
            <p className="text-xs text-[#777]">Números conferidos no GitHub em 14/12/2026. Estrelas e versões mudam.</p>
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
              Eu li os READMEs oficiais e copiei os comandos deles, mas não instalei nem testei os quatro. O resultado depende do
              seu projeto, e não há promessa de produtividade. Dados conferidos em 14/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="cavaleiros" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
