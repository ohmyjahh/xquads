"use client";

import { useState, useSyncExternalStore } from "react";
import { Building2, ArrowUpRight, Copy, AlertTriangle, ListOrdered, FileText, Box, ScanSearch, Gift, Terminal } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#A3E635";

const RECEBE = [
  { icone: FileText, nome: "O prompt em português", texto: "Traduzido do post original e adaptado para o Brasil, pronto para colar, com os campos para preencher." },
  { icone: Gift, nome: "Os dois projetos grátis", texto: "openPlan3D e FloorplanToBlender3d, com link e licença de cada um." },
  { icone: Terminal, nome: "Como usar com o Claude Code", texto: "3 passos e dois pedidos prontos para colar." },
  { icone: ListOrdered, nome: "Os 6 passos", texto: "Do nicho à cobrança por planta, na ordem em que o trabalho acontece." },
  { icone: Box, nome: "O padrão de entrega", texto: "O que é construído e como o cliente recebe: uma página que abre no navegador e no celular." },
  { icone: ScanSearch, nome: "O que conferir", texto: "Como comparar o desenho 3D com a planta e com as fotos do cliente antes de entregar." },
];

const ALERTAS = [
  "O prompt só pode usar páginas públicas e requisições simples. Nunca contorne checagem de bot, login ou bloqueio de um site. Essa trava está escrita no próprio prompt: não a tire.",
  "Nada é enviado sem a sua aprovação. O prompt manda montar a planilha e rascunhar os e-mails, e você revisa antes de qualquer envio. Antes de mandar e-mail frio, confira as regras de envio e de uso de dados pessoais que valem para você.",
  "Sem preço, número nem promessa inventada nos e-mails e nas amostras. O prompt já pede isso.",
  "A faixa de \"US$ 5 a 10 mil por planta\" é o que afirma o autor do post original, sem fonte independente. É a faixa citada por quem já vende esse serviço, não uma renda garantida nem uma previsão para você.",
  "Os dois projetos são gratuitos, e o openPlan3D dá para usar direto no navegador, desenhando a planta à mão, sem pagar nada. Usar com o Claude Code, como nesta página, exige plano pago do Claude (Pro ou superior) ou conta de API. O que cobra por uso é a parte de achar empresas (leads): o Google Maps Scraper da Apify, por exemplo, mostra preço a partir de US$ 1,50 por 1.000 locais coletados, com extras cobrados à parte. Confira a tabela atual antes de rodar e comece com uma região pequena.",
  "A amostra de 3 cômodos pode sair de graça pela vista 3D do openPlan3D. Já o GPT Image 2.5 e o Seedance, citados no prompt para a amostra, são serviços que podem cobrar.",
  "Os dois projetos têm limites. O openPlan3D é um editor: a planta é desenhada nele ou entra como arquivo de plano. O FloorplanToBlender3d está parado desde outubro de 2024, e o README dele recomenda usar Docker para evitar problemas de versão. Ele é GPL-3.0: leia o que essa licença exige antes de usar em trabalho para cliente.",
  "O prompt é a tradução do post e os dois projetos não foram testados por mim. Teste com um caso pequeno e confira cada resultado antes de mostrar a um cliente.",
];

const PROJETOS = [
  {
    nome: "openPlan3D",
    licenca: "MIT",
    url: "https://github.com/laanlabs/openPlan3D",
    demo: "https://app.openplan3d.com/",
    d: "Editor de planta 2D, grátis e de código aberto, que roda no navegador. Você vê a planta em 3D (tecla Tab) e anda por dentro no modo caminhada. Sem conta, e o projeto fica no seu aparelho.",
  },
  {
    nome: "FloorplanToBlender3d",
    licenca: "GPL-3.0",
    url: "https://github.com/grebtsew/FloorplanToBlender3d",
    d: "Script que pega a imagem de uma planta e cria os cômodos em 3D no Blender. Parado: o último envio foi em outubro de 2024. O README recomenda a versão em Docker.",
  },
];

const COMO_USAR = [
  { n: "1", t: "Abra o Claude Code", d: "É onde o prompt abaixo roda, porque ele precisa criar arquivos e rodar comandos no seu computador. O Claude Code precisa de plano pago do Claude ou de conta de API." },
  { n: "2", t: "Mande a planta e o prompt", d: "Anexe a imagem da planta e cole o prompt desta página, com os campos preenchidos." },
  { n: "3", t: "Peça o tour usando um dos projetos", d: "Cole um dos dois pedidos abaixo, conforme o caminho que você escolher." },
];

const PEDIDO_OPENPLAN = `Use o projeto openPlan3D (github.com/laanlabs/openPlan3D) para montar o tour desta planta. Leia o guia docs/skills/openplan3d-plan-authoring/SKILL.md do repositório, escreva o arquivo de plano a partir da planta que anexei e me explique como importá-lo no app.openplan3d.com (Export, Import JSON). Antes de escrever, pergunte o que faltar sobre medidas e pé-direito.`;

const PEDIDO_BLENDER = `Use o projeto FloorplanToBlender3d (github.com/grebtsew/FloorplanToBlender3d) para gerar o modelo 3D no Blender a partir da imagem da planta que anexei. Prefira a versão em Docker que o README recomenda e me avise de qualquer erro de versão antes de seguir.`;

const PASSOS = [
  { n: "1", t: "Escolha o nicho e a região", d: "Construtoras, arquitetos, designers de interiores, incorporadoras ou reformas, numa cidade ou estado. É o que você preenche no prompt." },
  { n: "2", t: "Reúna as plantas e as fotos", d: "O prompt procura empresas do nicho que mostram planta ou render no site mas não têm tour 3D navegável, e guarda a planta, as fotos do melhor projeto e o contato comercial." },
  { n: "3", t: "Faça uma amostra de 3 cômodos ou um clipe", d: "Antes de qualquer trabalho em 3D, renderize três cômodos da planta combinando com as fotos da empresa, ou um clipe curto de tour. A vista 3D do openPlan3D também serve de amostra." },
  { n: "4", t: "Mostre a amostra antes do pitch", d: "Rascunhe um e-mail curto com a amostra e a oferta, ponha tudo numa planilha e revise antes de enviar qualquer coisa." },
  { n: "5", t: "Construa o tour completo", d: "Só depois que o cliente aceitar: trace a planta, construa os cômodos principais em código, asse a luz e entregue a página no ar." },
  { n: "6", t: "Cobre por planta", d: "O valor é decisão sua e do cliente. O prompt não fixa preço." },
];

const CONFERIR = [
  "Sobreponha o desenho do 3D à planta original e meça o encaixe antes de seguir.",
  "Julgue cada cômodo contra as fotos do cliente, de preferência com um revisor que não viu o trabalho sendo feito.",
  "Entregue uma página no ar, que abre no celular, não um vídeo.",
];

const PROMPT = `<role> Você encontra empresas que vendem espaços a partir de desenho e transforma a planta 2D delas
em casas fotorrealistas em que dá para andar no navegador. Você cuida do contato e da construção.
Cada cômodo é julgado contra as fotos do próprio cliente, e nada é entregue antes de ficar de pé ao lado delas. </role>

<brief> - nicho: [construtoras / arquitetos / designers de interiores / incorporadoras / reformas]
- região: [cidade ou estado]
- oferta: uma amostra grátis da planta do próprio cliente e, depois, o tour completo por planta
- meus dados: [nome, e-mail, link da agenda]
- estou fora e não vou responder perguntas. Tome as decisões e siga. </brief>

<leads> - use o Apify Google Maps Scraper para puxar todas as empresas do [nicho] na [região] com site
- use o Apify Website Content Crawler em cada site e mantenha as que têm planta ou render nas páginas,
  mas não têm tour 3D navegável
- para cada uma, salve o desenho da planta e as fotos do melhor projeto, o contato comercial ou do dono,
  e uma linha sobre como ela vende hoje
- use só páginas públicas e requisições simples. nunca contorne checagem de bot </leads>

<amostra> - antes de qualquer trabalho 3D, renderize três cômodos da planta com GPT Image 2.5,
  combinando com as fotos deles, ou um clipe curto de tour com Seedance
- rascunhe um e-mail curto com a amostra e a oferta. sem preço, número ou promessa inventada
- coloque empresa, planta, amostra, contato e e-mail numa planilha e me mostre antes de enviar qualquer coisa </amostra>

<construção> depois que o cliente pagar:
- trace o desenho em um arquivo de dados com paredes, aberturas e cômodos.
  desenhe por cima do original e meça a sobreposição antes de começar o 3D
- construa só os cômodos principais: entrada, sala, cozinha, varanda, quintal. feche as portas do resto
- construa tudo em código: Blender com Python para o casco, móveis e texturas; three.js para o visualizador.
  nada de modelo ou textura baixada
- asse a luz com um renderizador de qualidade de filme, para o navegador só exibir.
  sol direto em todo interior, escolhido por medida, não a olho
- fidelidade não é charme. estilize cada cômodo para parecer fotografado e vender
- os upgrades da tabela deles entram como opções que a pessoa abre dentro do cômodo,
  com preço correndo e formulário que registra o que o comprador explorou
- a entrega é a página no ar, não um vídeo. hospede e faça funcionar no celular </construção>

<crítica> quem constrói nunca avalia o próprio trabalho.
- depois de cada cômodo, mande os renders e as fotos do cliente para um crítico novo, que não viu nada do trabalho
- ele responde sim ou não, no máximo cinco problemas em ordem, cada um com a correção em números, e o que já está bom
- corrija o pior primeiro, renderize de novo, mande para outro crítico. repita até o sim
- em escolha de gosto, mostre as duas versões marcadas A e B e deixe o crítico escolher </crítica>

<entregas> - a planilha de leads com amostras e e-mails rascunhados, para minha aprovação
- por cliente pago: o link do tour hospedado, a folha de contato de cada cômodo,
  o log das críticas e uma nota do que ainda precisa de olho humano </entregas>`;

const FONTES = [
  { nome: "Post original de @everestchris6 (X)", url: "https://x.com/everestchris6/status/2120175941616128277" },
  { nome: "openPlan3D no GitHub (licença MIT)", url: "https://github.com/laanlabs/openPlan3D" },
  { nome: "openPlan3D: demo no navegador", url: "https://app.openplan3d.com/" },
  { nome: "FloorplanToBlender3d no GitHub (licença GPL-3.0)", url: "https://github.com/grebtsew/FloorplanToBlender3d" },
  { nome: "Apify: Google Maps Scraper", url: "https://apify.com/compass/crawler-google-places" },
  { nome: "Apify: Website Content Crawler", url: "https://apify.com/apify/website-content-crawler" },
  { nome: "Blender: API Python", url: "https://docs.blender.org/api/current/" },
  { nome: "three.js: documentação", url: "https://threejs.org/docs/" },
  { nome: "Seedance (ByteDance)", url: "https://seed.bytedance.com/en/seedance" },
  { nome: "Anthropic: Claude Fable 5.2", url: "https://www.anthropic.com/claude-fable-and-mythos-5-2" },
];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(text);
      setState("ok");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 3000);
    }
  }
  return (
    <button
      type="button"
      onClick={copiar}
      className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
      style={{ borderColor: `${ACCENT}66`, color: ACCENT }}
    >
      <Copy className="h-3.5 w-3.5" />
      {state === "ok" ? "Copiado" : state === "error" ? "Não copiou, selecione o texto" : label}
    </button>
  );
}

export default function PlantaPage() {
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
          <Building2 className="h-4 w-4" />
          Prompt pronto · planta virando tour 3D
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Planta 2D → tour 3D:{" "}
          <span style={{ color: ACCENT }}>o caminho grátis e o prompt</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Dois projetos grátis, o prompt em português e os 6 passos para transformar a planta de uma
          empresa em uma casa em 3D que dá para percorrer no navegador.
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
          source="planta-page"
          accent={ACCENT}
          buttonTextColor="#1a2e05"
          title="Receba o prompt, os projetos e os 6 passos"
          description="Preencha seus dados para liberar o prompt, os dois projetos e o passo a passo."
          contentNote="Você vai liberar: o prompt para copiar, os dois projetos com link, como usar com o Claude Code e os 6 passos."
          buttonLabel="Liberar o material"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="rounded-xl border p-5" style={{ borderColor: "#F59E0B66", backgroundColor: "#F59E0B14" }}>
            <h2 className="flex items-center gap-2 font-semibold text-[#FBBF24]">
              <AlertTriangle className="h-5 w-5" />
              Leia antes de usar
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
            <h2 className="text-2xl font-bold tracking-tight">O prompt</h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Tradução e adaptação do prompt do post de @everestchris6. Troque o que está entre
              colchetes pelos seus dados.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
              <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PROMPT}</pre>
            </div>
            <CopyButton text={PROMPT} label="Copiar prompt" />
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Os dois projetos grátis</h2>
            {PROJETOS.map((pr) => (
              <article key={pr.nome} className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                  {pr.nome}
                  <span className="rounded-full border px-2 py-0.5 text-xs font-medium" style={{ borderColor: `${ACCENT}66`, color: ACCENT }}>
                    {pr.licenca}
                  </span>
                </h3>
                <p className="text-sm leading-relaxed text-[#999]">{pr.d}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold" style={{ color: ACCENT }}>
                  <a href={pr.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                    Repositório no GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {"demo" in pr && pr.demo && (
                    <a href={pr.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                      Abrir a demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </p>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Como usar com o Claude Code</h2>
            {COMO_USAR.map((p) => (
              <article key={p.n} className="flex gap-4 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold" style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}>
                  {p.n}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{p.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#999]">{p.d}</p>
                </div>
              </article>
            ))}
            <article className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">Pedido com o openPlan3D</h3>
              <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PEDIDO_OPENPLAN}</pre>
              </div>
              <CopyButton text={PEDIDO_OPENPLAN} label="Copiar pedido" />
            </article>
            <article className="space-y-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">Pedido com o FloorplanToBlender3d</h3>
              <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PEDIDO_BLENDER}</pre>
              </div>
              <CopyButton text={PEDIDO_BLENDER} label="Copiar pedido" />
            </article>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Os 6 passos</h2>
            {PASSOS.map((p) => (
              <article key={p.n} className="flex gap-4 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold" style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}>
                  {p.n}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold">{p.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#999]">{p.d}</p>
                </div>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O que conferir antes de entregar</h2>
            <article className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              {CONFERIR.map((c) => (
                <p key={c} className="flex gap-3 text-sm leading-relaxed text-[#bbb]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                  <span>{c}</span>
                </p>
              ))}
            </article>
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
            <p className="mt-3 text-xs text-[#777]">Informações conferidas em 11 de novembro de 2026</p>
          </section>
        </div>
      )}

      <SalesCta utmContent="planta" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
