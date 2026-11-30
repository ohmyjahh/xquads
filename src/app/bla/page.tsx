"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  EyeOff,
  FlaskConical,
  Github,
  Info,
  Lightbulb,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#E11D48";
const ACCENT_TEXT = "#ffffff";
const LINK = "https://github.com/qybaihe/bla";

const PASSOS = [
  {
    nome: "Poison",
    traducao: "envenenar",
    texto:
      "O BLA espalha iscas pelo build, como source maps e dados falsos. O agente que tenta entender o seu app passa a estudar pistas que não levam a lugar nenhum.",
  },
  {
    nome: "Exhaust",
    traducao: "esgotar",
    texto:
      "Ele faz a análise ficar cara demais: o agente estoura os próprios limites de tempo, de arquivos e de contexto antes de chegar na lógica que importa.",
  },
  {
    nome: "Hallucinate",
    traducao: "fazer alucinar",
    texto:
      "Ele engana as ferramentas que inspecionam o app enquanto ele roda, para o agente tirar conclusões erradas. Para quem usa o app, nada muda.",
  },
];

const FORMATOS = [
  "JavaScript e TypeScript",
  "Apps Electron (.asar)",
  "WebAssembly",
  "Python",
  "Binários nativos",
  "Bancos SQLite",
  "Modelos GGUF e Safetensors",
  "Android (DEX)",
];

const AGENTES = [
  "Claude Code",
  "Cursor",
  "Codex",
  "Windsurf",
  "Gemini CLI",
  "Copilot CLI",
  "VS Code",
  "OpenCode",
  "Antigravity",
];

const SETUP = "npx bla-agents setup";
const PEDIDO = "Harden my software against REA";
const FLUXO = `# 1. Gere o build do app primeiro (ex.: npm run build)

# 2. Gera uma cópia protegida em .bla-hardened/ (nada é substituído)
npx bla-agents harden .

# 3. Rode os testes do seu app em cima da cópia protegida

# 4. Se tudo passou, troca o build pela versão protegida
npx bla-agents harden . --apply

# Para desfazer e voltar ao build original
npx bla-agents harden . --restore`;

const AVISO =
  "Use só no seu próprio software e instale apenas das fontes oficiais: o repositório qybaihe/bla no GitHub ou o pacote bla-agents no npm.";

function CopyButton({ text, label }: { text: string; label: string }) {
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
        style={{ backgroundColor: ACCENT, color: ACCENT_TEXT }}
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            {label}
          </>
        )}
      </button>
      {estado === "erro" && (
        <span className="text-right text-xs text-[#FCA5A5]">
          Seu navegador bloqueou a cópia. Selecione o texto abaixo e copie na mão.
        </span>
      )}
    </div>
  );
}

function BlocoCopiavel({
  numero,
  titulo,
  explicacao,
  texto,
  label,
}: {
  numero: number;
  titulo: string;
  explicacao: React.ReactNode;
  texto: string;
  label: string;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
        >
          {numero}
        </span>
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-semibold text-white">{titulo}</p>
          <p className="text-sm leading-relaxed text-[#999]">{explicacao}</p>
        </div>
      </div>
      <CopyButton text={texto} label={label} />
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
        <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#ccc]">
          {texto}
        </pre>
      </div>
    </div>
  );
}

export default function BlaPage() {
  const [formUnlocked, setFormUnlocked] = useState(false);

  const storedLead = useSyncExternalStore(() => () => {}, () => hasCapturedLead(), () => false);
  const review = useSyncExternalStore(
    () => () => {},
    () => ["localhost", "127.0.0.1"].includes(window.location.hostname),
    () => false
  );
  const unlocked = review || storedLead || formUnlocked;

  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 pb-16 text-white">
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
          <EyeOff className="h-4 w-4" />
          Defesa open source contra clonagem por IA
        </span>
        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          A IA consegue clonar o seu app.{" "}
          <span style={{ color: ACCENT }}>O BLA cega esses agentes.</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#999]">
          Já existem agentes de IA que abrem o build de um app e reconstroem a lógica dele. O BLA
          é uma ferramenta gratuita que deixa esse trabalho muito mais difícil no seu produto, sem
          mudar o que o usuário vê.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <Sparkles className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          O que é o BLA
        </h2>
        <div className="space-y-4 text-[15px] leading-relaxed text-[#aaa]">
          <p>
            BLA significa Blind LLM Agents, ou seja, &quot;agentes de IA cegos&quot;. É um
            servidor MCP e uma linha de comando, open source, feitos para{" "}
            <span className="font-semibold text-white">defender</span> o build do seu próprio app
            contra agentes que fazem engenharia reversa, como o REA e afins. A ideia é impedir que
            alguém aponte uma IA para o seu produto e saia com a lógica dele pronta para copiar.
          </p>
          <p>
            Se você já viu a página de engenharia reversa aqui do Xquads, que ensina a usar o REA
            para estudar como outros apps funcionam, o BLA é o outro lado da moeda: como se
            defender disso no seu próprio produto.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <EyeOff className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          Como funciona, em 3 passos
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {PASSOS.map((p, i) => (
            <article
              key={p.nome}
              className="min-w-0 space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{p.nome}</p>
                  <p className="text-xs" style={{ color: ACCENT }}>
                    {p.traducao}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#aaa]">{p.texto}</p>
            </article>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed text-[#777]">
          Segundo o projeto, o app continua respondendo igual: a mesma entrada gera a mesma saída
          nos 16 alvos de teste dele.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <ShieldCheck className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          O que ele protege
        </h2>
        <p className="text-[15px] leading-relaxed text-[#aaa]">
          São 26 formatos no total. Os principais:
        </p>
        <ul className="flex flex-wrap gap-2">
          {FORMATOS.map((f) => (
            <li
              key={f}
              className="rounded-full border border-[#2a2a2e] bg-[#1a1a1d] px-3 py-1.5 text-sm text-[#ccc]"
            >
              {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <Info className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          O que ele não faz
        </h2>
        <div className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-sm leading-relaxed text-[#aaa]">
          <p>
            O BLA não deixa o seu app imune. Ele ofusca e encarece a engenharia reversa do que vai
            no build, ou seja, do código que chega na mão do usuário. Quem insistir pode tentar de
            novo: o próprio projeto admite que vários limites do passo Exhaust podem ser elevados
            por quem ataca. Isso custa uma nova tentativa, não bloqueia de vez.
          </p>
          <p>
            Por isso, segredo e regra de negócio sensível continuam no lugar certo: no servidor.
            Chave de API, cálculo de preço e regra de acesso não devem ir para o build, protegido
            ou não.
          </p>
          <p>
            E antes de publicar a versão protegida, rode os testes do seu app em cima dela.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#999]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
          {AVISO}
        </p>
      </section>

      {!unlocked ? (
        <LeadGate
          source="bla-page"
          accent={ACCENT}
          buttonTextColor={ACCENT_TEXT}
          title="Libere o acesso ao BLA"
          description="Preencha seus dados para liberar o link do repositório e o passo a passo de uso."
          contentNote="Você vai liberar: o link oficial do BLA no GitHub e os comandos prontos para copiar, do setup no seu agente até o fluxo de proteger, testar e aplicar."
          buttonLabel="Liberar o acesso"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-sm" style={{ color: ACCENT }}>
              <Sparkles className="h-4 w-4 shrink-0" />
              Acesso liberado. Abra o repositório e siga o passo a passo.
            </div>
            <a
              href={LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-base font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: ACCENT,
                color: ACCENT_TEXT,
                boxShadow: `0 10px 30px -8px ${ACCENT}80`,
              }}
            >
              <Github className="h-5 w-5 shrink-0" />
              Abrir o BLA no GitHub
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              Como usar
            </h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Funciona com {AGENTES.join(", ")}. Tudo roda 100% local, na sua máquina.
            </p>

            <BlocoCopiavel
              numero={1}
              titulo="Registre o BLA no seu agente"
              explicacao="Com o Node.js instalado, rode no terminal, na pasta do seu projeto. O comando conecta o BLA ao agente que você usa."
              texto={SETUP}
              label="Copiar o comando"
            />

            <BlocoCopiavel
              numero={2}
              titulo="Peça a proteção ao agente"
              explicacao="Abra o seu projeto no agente e mande este pedido no chat. Ele usa o BLA para proteger o seu software."
              texto={PEDIDO}
              label="Copiar o pedido"
            />

            <BlocoCopiavel
              numero={3}
              titulo="Ou faça pela linha de comando"
              explicacao={
                <>
                  Gere o build do app antes: o BLA protege o que o build gerou. O{" "}
                  <code className="font-mono text-[#ccc]">harden</code> gera uma cópia protegida
                  em <code className="font-mono text-[#ccc]">.bla-hardened/</code> e nada é
                  substituído até você usar o{" "}
                  <code className="font-mono text-[#ccc]">--apply</code>. Teste o app em cima da
                  cópia antes de aplicar. Se algo der errado, o{" "}
                  <code className="font-mono text-[#ccc]">--restore</code> desfaz.
                </>
              }
              texto={FLUXO}
              label="Copiar o fluxo"
            />

            <div className="flex items-start gap-2.5 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4 text-sm leading-relaxed text-[#999]">
              <Package className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
              <p>
                Prefere proteger direto no build? O BLA também tem plugin de bundler para Vite,
                Rollup, Webpack e esbuild. As instruções estão no repositório.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4 text-sm leading-relaxed text-[#999]">
              <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
              <p>
                Antes de publicar a versão protegida, rode todos os testes do seu app e confira as
                telas principais. Se algo quebrar, volte ao build original com o{" "}
                <code className="font-mono text-[#ccc]">--restore</code>.
              </p>
            </div>
          </section>
        </div>
      )}

      <p className="text-center text-[13px] leading-relaxed text-[#777]">
        O BLA é um projeto open source de terceiros, criado por{" "}
        <span className="text-[#ccc]">qybaihe</span> e distribuído sob a licença MIT. Os créditos
        são todos do autor.
      </p>

      <SalesCta utmContent="bla" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
