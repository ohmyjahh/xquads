"use client";

import { useState, useSyncExternalStore } from "react";
import { Blocks, ArrowUpRight, AlertTriangle, Plug, Layers, Palette, Video, BellRing } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#60A5FA";
const INSCRICAO = "https://survey.adobe.com/jfe/form/SV_e9ch9LUoFApKrum";

const RECEBE = [
  { icone: Plug, nome: "O que é MCP, em uma frase", texto: "O padrão aberto que liga um agente de IA a programas e dados, explicado sem jargão." },
  { icone: Layers, nome: "O que a Adobe mostrou", texto: "Photoshop, Illustrator, Premiere e After Effects dirigidos por um agente de IA, na Adobe MAX 2026." },
  { icone: Palette, nome: "As três demos", texto: "Pôster, serigrafia e timeline: o que cada exemplo fez." },
  { icone: BellRing, nome: "Como acompanhar", texto: "O link oficial da Adobe para receber atualizações." },
];

const ALERTAS = [
  "A integração da Adobe é uma prévia, não um produto que dá para instalar hoje. A Adobe diz que as integrações de MCP chegam aos clientes do Creative Cloud no início de 2027.",
  "Não encontrei no anúncio da Adobe a lista de tudo o que o agente vai poder fazer em cada programa. Não tome as demos como a lista completa de funções.",
  "As três demos descritas abaixo vêm da narração do vídeo de referência da keynote (@heyhellorecruiter), não de um texto da Adobe. Os nomes dos modelos que aparecem na demo não foram confirmados por mim.",
  "A Adobe já tem conectores lançados em parceria com a Anthropic e a OpenAI, segundo o release de 10/11/2026. Eu não conferi o que cada conector faz, como ativar nem se exige plano pago da Adobe ou da IA: veja direto nas páginas da Adobe antes de contar com eles.",
];

const FATOS = [
  "É uma integração local: a Adobe diz que, por rodar no seu computador, o agente trabalha direto nos arquivos nativos do projeto, e camadas, vetores, sequências e composições continuam editáveis.",
  "Funciona com o agente de terceiros que você já usa: você continua no seu agente, e ele aciona Photoshop, Illustrator, Premiere e After Effects quando a tarefa precisa.",
  "Se o agente também estiver ligado a outras ferramentas MCP, como Google Drive ou Slack, o exemplo da Adobe é puxar um briefing do Google Docs, trabalhar nele nas ferramentas da Adobe e mandar o resultado para o time pelo Slack.",
];

const DEMOS = [
  { icone: Palette, app: "Photoshop", d: "Pega um pôster e adapta para vários tamanhos e plataformas, atualiza as imagens e traduz para vários idiomas." },
  { icone: Layers, app: "Illustrator", d: "Prepara um design para serigrafia: reduz as cores e separa cada cor em um painel." },
  { icone: Video, app: "Premiere", d: "Mesma ideia, dentro da timeline." },
];

const FONTES = [
  { nome: "Adobe Blog: anúncio das integrações de MCP (10/11/2026)", url: "https://blog.adobe.com/en/publish/2026/11/10/explore-new-ways-create-across-creative-cloud-adobe-firefly-while-advancing-craft-precision-choice-control" },
  { nome: "Adobe: release da MAX 2026 (PDF)", url: "https://news.adobe.com/news/downloads/pdfs/2026/11/umbrella-release-max-2026.pdf" },
  { nome: "Model Context Protocol: site oficial", url: "https://modelcontextprotocol.io" },
  { nome: "Vídeo de referência da keynote (narração das demos)", url: "https://www.instagram.com/p/Dfkbds2hKyi/" },
];

export default function McpPage() {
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
          <Blocks className="h-4 w-4" />
          Adobe MAX 2026 · MCP
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O que a Adobe mostrou:{" "}
          <span style={{ color: ACCENT }}>agentes de IA dentro do Photoshop, Illustrator e Premiere</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O que é o MCP, o que a Adobe apresentou na MAX, o que as três demos fizeram e onde
          acompanhar as novidades.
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
          source="mcp-page"
          accent={ACCENT}
          buttonTextColor="#0b2545"
          title="Receba o resumo do que a Adobe mostrou"
          description="Preencha seus dados para liberar a explicação do MCP, o que a Adobe anunciou e o link oficial para acompanhar."
          contentNote="Você vai liberar: o que é MCP, o que a Adobe mostrou, as três demos e o link oficial."
          buttonLabel="Liberar o resumo"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="rounded-xl border p-5" style={{ borderColor: "#F59E0B66", backgroundColor: "#F59E0B14" }}>
            <h2 className="flex items-center gap-2 font-semibold text-[#FBBF24]">
              <AlertTriangle className="h-5 w-5" />
              Leia antes de se animar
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
            <h2 className="text-2xl font-bold tracking-tight">O que é MCP</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-sm leading-relaxed text-[#999]">
              <p>
                MCP (Model Context Protocol) é um padrão aberto para conectar aplicativos de IA a
                sistemas externos: arquivos, bancos de dados, ferramentas. O site oficial compara
                com uma porta USB-C para IA: um jeito padronizado de ligar o agente a coisas
                diferentes.
              </p>
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O que a Adobe anunciou</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <p className="text-sm leading-relaxed text-[#999]">
                Na Adobe MAX (10/11/2026), a Adobe apresentou integrações de MCP para Photoshop,
                Illustrator, Premiere e After Effects.
              </p>
              {FATOS.map((f) => (
                <p key={f} className="flex gap-3 text-sm leading-relaxed text-[#bbb]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                  <span>{f}</span>
                </p>
              ))}
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">As três demos</h2>
            {DEMOS.map((d) => (
              <article key={d.app} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <h3 className="flex items-center gap-2 font-semibold">
                  <d.icone className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  {d.app}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#999]">{d.d}</p>
              </article>
            ))}
            <p className="text-xs text-[#777]">Descrição segundo a narração do vídeo de referência.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Como acompanhar</h2>
            <a
              href={INSCRICAO}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: ACCENT, color: "#0b2545" }}
            >
              Receber atualizações da Adobe
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
            <p className="text-center text-xs text-[#777]">Formulário oficial de &quot;stay updated&quot; da Adobe, citado no anúncio.</p>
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
            <p className="mt-3 text-xs text-[#777]">Informações conferidas em 12 de novembro de 2026</p>
          </section>
        </div>
      )}

      <SalesCta utmContent="mcp" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
