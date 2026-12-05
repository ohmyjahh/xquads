"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Users,
  ArrowUpRight,
  ListChecks,
  Scale,
  AlertTriangle,
  Newspaper,
  Clapperboard,
  LayoutTemplate,
  Workflow,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#22D3EE";

const LINKS = [
  { nome: "Site oficial do OpenBot", url: "https://openbot.run/", d: "Apresentação e novidades." },
  { nome: "Baixar o OpenBot", url: "https://openbot.run/download", d: "Mac, Windows e Linux, com apps para iPhone e Android." },
  { nome: "Preços e licença", url: "https://openbot.run/pricing", d: "Uso pessoal e uso no trabalho: veja os valores aqui." },
  { nome: "Guia da licença", url: "https://openbot.run/guides/is-openbot-open-source", d: "O que dá para usar de graça e quando precisa de licença comercial." },
];

const PASSOS = [
  {
    t: "Baixe o OpenBot",
    d: "No site oficial, na página de download. Há versão para macOS 13 ou mais novo, Windows 10 ou 11 e Linux. O iPhone e o Android só conectam ao computador onde o OpenBot está instalado.",
  },
  {
    t: "Conecte a assinatura de IA que você já paga",
    d: "O OpenBot roda em cima do plano que você já tem. Entre as opções do site estão o Codex e o Claude Code (da OpenAI e da Anthropic), além de Gemini, Grok, OpenCode e modelos locais com Ollama ou LM Studio. Instale e entre na conta desse programa, como você já faz hoje: o OpenBot usa o plano que você já paga.",
  },
  {
    t: "Crie os agentes, cada um com uma função",
    d: "Cada agente tem nome, instruções e espaço de trabalho próprios. Comece com 3 ou 4 papéis bem claros (veja o exemplo abaixo) e escreva, em poucas linhas, o que cada um faz e o que não deve fazer.",
  },
  {
    t: "Deixe o time trabalhar junto",
    d: "Os agentes mandam mensagens uns aos outros, passam tarefas, compartilham arquivos e revisam o resultado. Você pode pedir a um agente, e ele pode passar partes do trabalho para os outros.",
  },
  {
    t: "Automatize e mantenha a sua aprovação",
    d: "Dá para montar fluxos com gatilho (por exemplo, toda segunda-feira às 9h) e etapas de aprovação. No começo, deixe a aprovação ligada antes de qualquer ação importante, como publicar ou enviar.",
  },
];

const PAPEIS = [
  {
    icone: Newspaper,
    nome: "Garimpar conteúdo",
    funcao: "Procura referências, notícias e ideias todos os dias e entrega uma lista organizada.",
    instrucao: `Você é o agente que garimpa conteúdo. Todos os dias, pesquise [TEMA] nas últimas 24 horas e entregue uma lista com no máximo 10 itens: título, fonte, link, data e uma linha explicando por que vale usar. Só inclua o que você conseguiu abrir e confirmar. Não invente número nem fonte. Entregue a lista ao agente que cria páginas e ao que edita vídeo, e me avise se algo estiver incerto.`,
  },
  {
    icone: Clapperboard,
    nome: "Editar vídeo",
    funcao: "Recebe o roteiro e o material, corta, coloca legenda e devolve a versão para aprovação.",
    instrucao: `Você é o agente que edita vídeo. Receba o roteiro e o vídeo bruto, corte os silêncios, coloque legendas em português e exporte na vertical (1080x1920). Salve a versão final na sua pasta de trabalho e me mostre o resultado para aprovação. Nunca publique nada. Se faltar material ou o áudio estiver ruim, me avise antes de continuar.`,
  },
  {
    icone: LayoutTemplate,
    nome: "Criar página",
    funcao: "Pega o conteúdo aprovado e monta a página de captura com o formulário.",
    instrucao: `Você é o agente que cria páginas. Receba o conteúdo aprovado e monte a página de captura: título claro, o que a pessoa leva, formulário com nome, e-mail e telefone, e o conteúdo liberado depois do envio. Teste a página antes de entregar. Não publique sem a minha aprovação e não altere páginas que já estão no ar.`,
  },
  {
    icone: Workflow,
    nome: "Cuidar do funil",
    funcao: "Monta e testa a automação de resposta que entrega o conteúdo a quem comenta.",
    instrucao: `Você é o agente que cuida do funil. A partir do link da página pronta, monte a automação que responde a quem comentar a palavra-chave e entrega o link. Teste o caminho completo com uma conta de teste, anote o que funcionou e o que falhou e me envie um relatório curto. Não ative nada para o público sem a minha aprovação.`,
  },
];

const COMPARACAO = [
  {
    ponto: "Para que serve",
    muse: "Agente de IA pessoal. O comunicado do Brasil não fala de uso por equipe. A Meta lançou nos EUA uma versão para pequenas empresas (Muse for Small Business); eu não confirmei que ela esteja disponível no Brasil.",
    openbot: "Um time de agentes de IA, cada um com a sua função, que trabalham juntos no mesmo espaço (e também com colegas de equipe).",
  },
  {
    ponto: "Treino de IA com as suas conversas",
    muse: "Ligado por padrão no primeiro uso, segundo a política do Muse. Dá para desligar em Configurações > Controles de dados.",
    openbot: "Quem recebe os pedidos é o provedor de IA que você conecta (por exemplo, o seu plano do ChatGPT ou do Claude); vale a configuração de privacidade dele.",
  },
  {
    ponto: "Onde ficam os dados",
    muse: "Numa máquina virtual na nuvem da Meta, com conta Meta obrigatória (maiores de 18 anos).",
    openbot: "Espaços de trabalho, conversas, arquivos e dados do navegador ficam no computador que roda o OpenBot, não nos servidores do OpenBot, segundo o site oficial.",
  },
  {
    ponto: "Apagar",
    muse: "Depois de apagar, a política diz que o Muse ainda poderá lembrar de informações que aprendeu.",
    openbot: "Os arquivos estão no seu computador; a retenção do provedor de IA segue as regras dele.",
  },
  {
    ponto: "Custo",
    muse: "Grátis com um limite de uso que não é publicado; planos pagos em dólar, em fase de testes limitados.",
    openbot: "Grátis para uso pessoal. Para usar no trabalho ou na empresa, há licença comercial, por pessoa: veja os valores no site oficial.",
  },
];

const FONTES = [
  { nome: "Muse: política de privacidade", url: "https://muse.ai/privacy" },
  { nome: "Meta: o que é o Muse", url: "https://about.fb.com/br/news/2026/09/conheca-o-muse-o-primeiro-agente-de-ia-pessoal-do-mundo-feito-para-todos/" },
  { nome: "Meta: o Muse chega ao Brasil", url: "https://about.fb.com/br/news/2026/12/muse-o-agente-pessoal-de-ia-da-meta-chega-ao-brasil/" },
  { nome: "Meta: Muse for Small Business (EUA)", url: "https://about.fb.com/news/2026/09/introducing-muse-small-business/" },
  { nome: "Muse: central de ajuda, planos", url: "https://www.meta.com/help/subscriptions/1021145227643680/" },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#22D3EE]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copiar instruções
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

export default function MuseOpenbotPage() {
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
          Muse × OpenBot
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Por que não usar o Muse na sua empresa,{" "}
          <span style={{ color: ACCENT }}>e a alternativa: um time de agentes seu</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          O Muse, a IA da Meta, foi feito como assistente pessoal. Para a empresa, você pode montar um time de agentes, cada
          um com a sua função, trabalhando junto com a assinatura de IA que você já paga. Aqui está o link oficial e o
          passo a passo.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ArrowUpRight className="h-4 w-4" style={{ color: ACCENT }} />O link oficial
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Site, download, preços e o guia da licença do OpenBot.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ListChecks className="h-4 w-4" style={{ color: ACCENT }} />
              Como montar o seu time
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do download ao primeiro time, com 4 funções de exemplo e instruções prontas.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Scale className="h-4 w-4" style={{ color: ACCENT }} />
              Muse × OpenBot
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Uma comparação só com fatos das fontes oficiais.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="muse-openbot-page"
          accent={ACCENT}
          buttonTextColor="#04262d"
          title="Receba o link e o passo a passo"
          description="Preencha seus dados para liberar o link do OpenBot e como montar o seu time."
          contentNote="Você vai liberar: o link oficial, o passo a passo, o time de exemplo com instruções prontas e a comparação Muse × OpenBot."
          buttonLabel="Liberar o acesso"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Links oficiais do OpenBot</h2>
            <div className="grid gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#22D3EE]/50"
                >
                  <span>
                    <span className="block font-semibold">{l.nome}</span>
                    <span className="block text-sm text-[#999]">{l.d}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
            <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed text-[#ccc]">
              <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              <p>
                <span className="font-semibold text-white">Antes de baixar: </span>o OpenBot é grátis para uso pessoal. Para usar
                no trabalho, na empresa ou para clientes, o site oficial exige uma licença comercial, por pessoa. Os valores
                estão na página de preços. O aplicativo não inclui a IA: você usa o plano que já paga.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Passo a passo: monte o seu time
            </h2>
            <ol className="space-y-2">
              {PASSOS.map((p, i) => (
                <li key={p.t} className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <span className="font-mono font-bold" style={{ color: ACCENT }}>
                    {i + 1}
                  </span>
                  <span className="leading-relaxed text-[#ccc]">
                    <span className="font-semibold text-white">{p.t}. </span>
                    {p.d}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Um time de exemplo: 4 funções</h2>
            <p className="text-sm text-[#999] leading-relaxed">
              Este é o desenho de um time de conteúdo. Copie as instruções, troque o que estiver entre colchetes e ajuste ao
              seu negócio.
            </p>
            {PAPEIS.map((p) => (
              <div key={p.nome} className="space-y-3 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold">
                      <p.icone className="h-5 w-5" style={{ color: ACCENT }} />
                      {p.nome}
                    </h3>
                    <p className="mt-1 text-sm text-[#999] leading-relaxed">{p.funcao}</p>
                  </div>
                  <CopyButton text={p.instrucao} />
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                  <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{p.instrucao}</pre>
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Muse × OpenBot, só com fatos</h2>
            <div className="space-y-2">
              {COMPARACAO.map((c) => (
                <div key={c.ponto} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <h3 className="font-semibold text-white">{c.ponto}</h3>
                  <p className="mt-2 text-[#ccc]">
                    <span className="font-semibold text-[#9ca3af]">Muse: </span>
                    {c.muse}
                  </p>
                  <p className="mt-1 text-[#ccc]">
                    <span className="font-semibold" style={{ color: ACCENT }}>
                      OpenBot:{" "}
                    </span>
                    {c.openbot}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed text-[#ccc]">
              <p>
                <span className="font-semibold text-white">O que a Meta diz a favor do Muse: </span>
                que ele não compartilha as suas conversas nem os dados da máquina virtual com os sistemas de anúncios da Meta,
                que por padrão pede aprovação antes de ações importantes (como enviar um e-mail), que você escolhe o acesso
                de cada conexão (só ler ou também agir) e que o treino com as suas conversas pode ser desligado. A Meta também
                diz que está desenvolvendo uma versão confidencial, ainda não disponível.
              </p>
            </div>
            <div className="grid gap-2">
              {FONTES.map((f) => (
                <a
                  key={f.url}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-3 text-sm transition-colors hover:border-[#22D3EE]/50"
                >
                  <span className="text-[#ccc]">{f.nome}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999] leading-relaxed">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Agentes de IA podem abrir arquivos, usar o navegador e rodar comandos no computador. Comece com poucas
              permissões e com a sua aprovação antes de qualquer ação importante. As informações foram conferidas nos sites
              oficiais do OpenBot e da Meta em 05/12/2026 e podem mudar.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="muse-openbot" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
