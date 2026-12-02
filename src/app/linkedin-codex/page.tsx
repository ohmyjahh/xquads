"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Briefcase,
  CalendarClock,
  ListChecks,
  AlertTriangle,
  ArrowUpRight,
  ShieldAlert,
  Newspaper,
  MessagesSquare,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#2DD4BF";

const PROMPTS = [
  {
    n: "1",
    icone: Newspaper,
    titulo: "Pesquisa diária e 3 artigos (rascunhos)",
    quando: "Todos os dias, às 9h",
    nota: "Este usa a web aberta e não precisa do LinkedIn logado: é o mais seguro dos três.",
    texto: `Você é meu assistente de conteúdo para o LinkedIn.

MEU CONTEXTO
- Nicho: [NICHO]
- Público que quero atingir: [PÚBLICO]
- Objetivo do meu perfil: [OBJETIVO, ex.: ser referência em X]
- Idioma: português do Brasil
- Meu tom: [TOM, ex.: direto, didático, sem jargão]

TAREFA DIÁRIA (rode todo dia às 9h)
1. Pesquise na web aberta as notícias e os temas mais relevantes das últimas 24 horas sobre [NICHO], no Brasil e no mundo. Priorize fontes primárias: veículos conhecidos do setor, comunicados oficiais e relatórios.
2. Escolha os 3 temas com mais potencial para o meu público. Para cada um, registre título, fonte, link e data. Só entra o que você conseguiu abrir e confirmar: sem link, não entra.
3. Para cada tema, escreva um rascunho de artigo para o LinkedIn: título (até 80 caracteres), abertura de 2 linhas que prende, 3 a 5 seções curtas, 1 exemplo prático e uma pergunta final para gerar conversa. Entre 500 e 700 palavras. Onde entraria a minha opinião ou um caso meu, escreva [COMPLETAR COM A MINHA OPINIÃO] em vez de inventar.
4. Sugira um horário de publicação para cada artigo, espaçados ao longo do dia (manhã, meio-dia e fim da tarde).
5. Salve tudo em um arquivo chamado artigos-AAAA-MM-DD.md e me mostre um resumo com os 3 títulos.

REGRAS
- Não publique nada. Não clique em Publicar, Compartilhar, Enviar ou Salvar no LinkedIn. Você só pesquisa e escreve; eu reviso, edito e publico.
- Não invente número, citação, fonte nem caso. Cite as fontes no fim de cada artigo.
- Se um tema já foi usado nos últimos 7 dias (veja os arquivos anteriores), troque por outro.
- Se qualquer página pedir login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "2",
    icone: Briefcase,
    titulo: "Relatório de vagas (sem se candidatar)",
    quando: "2 vezes por dia, por exemplo às 8h e às 17h",
    nota: "Prefira as páginas de carreira das empresas. Se usar o LinkedIn, é leitura leve e por sua conta e risco (veja os avisos).",
    texto: `Você é meu assistente de busca de vagas.

MEU PERFIL
- Resumo: [cargo atual, anos de experiência, 5 principais habilidades, 3 conquistas com números reais]
- Procuro: [CARGO OU ÁREA] em [LOCAL ou REMOTO], nível [NÍVEL]
- Não quero: [EXCLUSÕES, ex.: vagas presenciais fora da minha cidade, estágio]

TAREFA (rode 2 vezes por dia)
1. Procure vagas publicadas nas últimas 24 horas que combinem com o que procuro. Fontes: páginas de carreiras das empresas do meu nicho, sites de vagas abertos e, só se eu estiver com o LinkedIn logado no navegador, a busca de vagas do LinkedIn, abrindo no máximo 3 páginas de resultados e apenas lendo.
2. Compare com o arquivo vagas-vistas.md e ignore as vagas que já apareceram antes.
3. Devolva um relatório com até 10 vagas, da mais aderente para a menos. Para cada uma: cargo, empresa, local e modalidade, data, link, 3 requisitos principais, por que combina com o meu perfil, o que falta e um sinal de alerta, se houver (vaga repetida, empresa sem site, pedido de pagamento ou de documento sensível).
4. Para as 3 melhores, escreva um rascunho curto de mensagem de candidatura e liste 3 palavras-chave para eu ajustar o meu currículo. Não envie nada.
5. Atualize o arquivo vagas-vistas.md com as vagas deste relatório.

REGRAS
- Não se candidate, não clique em Candidatar-se, Easy Apply, Salvar nem Seguir, não envie mensagem e não conecte com ninguém. Só entregue o relatório com links.
- Nunca invente vaga. Se não houver nada bom, diga "nenhuma vaga nova".
- Se aparecer login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "3",
    icone: MessagesSquare,
    titulo: "Radar de engajamento (você comenta à mão)",
    quando: "1 vez por dia, por exemplo às 10h",
    nota: "A IA lê e sugere; você escolhe, edita e comenta pessoalmente, no máximo 5 interações por dia.",
    texto: `Você é meu assistente de networking no LinkedIn.

MEU CONTEXTO
- Nicho: [NICHO]
- Minha voz: [TOM]
- Perfis de referência (5 a 8): [NOME E LINK DE CADA PERFIL]

TAREFA (rode 1 vez por dia)
1. Se eu colar posts abaixo, use só esses. Se não colar, abra no navegador apenas os perfis da lista acima e leia só os posts das últimas 24 horas. Não role o feed, não abra outros perfis e não clique em nada além de abrir e ler.
2. Escolha até 5 posts em que um comentário meu agregaria de verdade: um tema onde tenho experiência, uma pergunta que posso responder ou um dado que posso complementar.
3. Para cada post, entregue: o link, um resumo de 2 linhas, por que vale comentar e 2 opções de comentário de 2 a 4 frases. Cada comentário deve ter um ponto de vista, um exemplo ou uma pergunta específica. Sem elogio vazio ("ótimo post!"), sem vender nada, sem hashtags, sem repetir o mesmo texto em posts diferentes. Onde faltar algo pessoal, escreva [COMPLETAR COM A MINHA EXPERIÊNCIA] em vez de inventar um caso meu.
4. Sugira 1 tema de post meu para hoje que dialogue com o que você leu, só o tema e o gancho.

REGRAS
- Não curta, não comente, não compartilhe, não republique, não siga, não conecte e não envie mensagem. Eu leio, edito e faço isso à mão.
- No máximo 5 posts por dia. Qualidade antes de quantidade.
- Se algo pedir login, CAPTCHA ou verificação, pare e me avise.`,
  },
];

const NOMES = [
  {
    reel: "\"Modo Codex\" ou modo agente do ChatGPT",
    hoje: "Hoje: Codex e ChatGPT Work, no app desktop do ChatGPT (macOS e Windows). O \"agent mode\" (/agent) foi aposentado e a OpenAI manda usar o ChatGPT Work.",
  },
  {
    reel: "\"Navegador interno\"",
    hoje: "Browser integrado do app desktop (você cita com @Browser), a extensão do navegador (Chrome, Edge, Brave, Opera, Vivaldi) e o navegador na nuvem do ChatGPT Work.",
  },
  {
    reel: "\"Pedir para fazer todo dia\"",
    hoje: "Tarefas agendadas: o menu Scheduled na barra lateral (Nova tarefa), ou você pede no chat.",
  },
];

const PASSOS = [
  "Atualize o app desktop do ChatGPT (macOS ou Windows) e abra um chat de Codex ou de ChatGPT Work.",
  "Escolha o navegador. Navegador integrado: cite @Browser, ele usa um perfil separado do seu e você entra no LinkedIn direto nele. Extensão: em Configurações > Computer Use, instale a extensão do seu navegador e cite @Chrome (ou o seu), para usar a sessão em que você já está logado.",
  "Entre você mesmo no LinkedIn quando for pedido. Nunca digite a senha no chat. Se aparecer CAPTCHA ou verificação, assuma o controle do navegador, resolva e devolva.",
  "Antes de agendar, rode cada prompt uma vez, na mão, e leia o resultado. Ajuste os campos entre colchetes até ficar bom.",
  "Agende: abra Scheduled > Nova tarefa (ou peça no chat), cole o prompt, escolha o horário e confira as 3 primeiras execuções.",
  "Revise tudo. Você edita os artigos, escolhe as vagas e faz os comentários. Publique e comente à mão.",
];

const PLANOS = [
  "Tarefas ativas por plano: 3 no Free e no Go, 5 no Plus, 10 no Business e no Edu, 15 no Pro e no Enterprise.",
  "Horário exato e recorrência por hora exigem plano pago. No Free, só 1 vez por dia, em janelas como manhã ou tarde.",
  "Navegador na nuvem do ChatGPT Work: planos pagos, exceto Free e Go. Entrar em sites pelo Work: Plus e Pro, e não em Enterprise e Edu.",
  "No app desktop, tarefas que usam arquivos locais exigem o computador ligado e o app aberto. Cada execução gasta o uso do seu plano.",
  "A disponibilidade varia por região e por liberação gradual: confira no seu ChatGPT.",
];

const LINKS = [
  { nome: "Browser do ChatGPT (OpenAI)", url: "https://learn.chatgpt.com/docs/browser" },
  { nome: "Extensão do navegador (OpenAI)", url: "https://learn.chatgpt.com/docs/chrome-extension" },
  { nome: "Tarefas agendadas (OpenAI)", url: "https://learn.chatgpt.com/docs/automations" },
  { nome: "Tarefas agendadas, Central de Ajuda (OpenAI)", url: "https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt" },
  { nome: "Software e extensões proibidos (LinkedIn)", url: "https://www.linkedin.com/help/linkedin/answer/a1341387" },
  { nome: "Atividade automatizada no LinkedIn (LinkedIn)", url: "https://www.linkedin.com/help/linkedin/answer/90586" },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#2DD4BF]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copiar prompt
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

export default function LinkedinCodexPage() {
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
          <Briefcase className="h-4 w-4" />
          ChatGPT + LinkedIn
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Um assistente de IA para o seu LinkedIn:{" "}
          <span style={{ color: ACCENT }}>pesquisa, artigos e vagas todo dia</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Três prompts completos para o ChatGPT pesquisar o seu nicho, escrever rascunhos de artigos, trazer um
          relatório de vagas e apontar posts para você comentar, com o passo a passo para agendar tudo.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          O LinkedIn não permite que uma IA publique, comente ou curta por você. Por isso aqui a IA pesquisa e escreve, e
          quem revisa, publica e comenta é você.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {PROMPTS.map((p) => (
            <article key={p.n} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
              <h3 className="flex items-center gap-2 font-semibold">
                <p.icone className="h-4 w-4" style={{ color: ACCENT }} />
                Prompt {p.n}
              </h3>
              <p className="mt-1 text-sm text-[#999] leading-relaxed">{p.titulo}</p>
            </article>
          ))}
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="linkedin-codex-page"
          accent={ACCENT}
          buttonTextColor="#06302b"
          title="Receba o passo a passo e os 3 prompts"
          description="Preencha seus dados para liberar o guia completo."
          contentNote="Você vai liberar: o passo a passo para ativar o navegador e agendar as tarefas, os 3 prompts completos com botão de copiar, os limites por plano e os cuidados com a sua conta."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <div
            className="flex gap-3 rounded-xl border p-4 text-sm leading-relaxed text-[#ccc]"
            style={{ borderColor: `${ACCENT}66`, backgroundColor: `${ACCENT}0D` }}
          >
            <ShieldAlert className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <div className="space-y-2">
              <p className="font-semibold text-white">Leia antes: o risco para a sua conta</p>
              <p>
                A Central de Ajuda do LinkedIn diz que não permite software de terceiros, como bots, plug-ins e extensões de
                navegador, que automatizem atividade no site. A seção 8.2 do Contrato de Usuário proíbe usar bots para
                acessar o serviço, adicionar contatos, enviar mensagens e criar, comentar, curtir ou compartilhar posts. A
                conta pode ser restringida.
              </p>
              <p>
                Por isso os 3 prompts abaixo funcionam em modo assistente: a IA pesquisa e escreve, e você publica, comenta e
                se candidata à mão. Mesmo ler páginas com um navegador automatizado pode contar como acesso automatizado:
                use com moderação, prefira as páginas de carreira das empresas e a web aberta, ou cole você mesmo os textos
                dos posts. Se o vídeo mostrou a IA curtindo, comentando e publicando sozinha, não faça isso na sua conta.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Como os recursos se chamam hoje</h2>
            <div className="space-y-2">
              {NOMES.map((n) => (
                <div key={n.reel} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <p className="text-[#999]">
                    <span className="font-semibold text-[#ccc]">No vídeo: </span>
                    {n.reel}
                  </p>
                  <p className="mt-1 text-[#ccc]">{n.hoje}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />
              Passo a passo
            </h2>
            <ol className="space-y-2">
              {PASSOS.map((p, i) => (
                <li key={p} className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <span className="font-mono font-bold" style={{ color: ACCENT }}>
                    {i + 1}
                  </span>
                  <span className="text-[#ccc] leading-relaxed">{p}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <CalendarClock className="h-6 w-6" style={{ color: ACCENT }} />
              Agendar e limites do seu plano
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {PLANOS.map((p) => (
                <li key={p} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#999] leading-relaxed">
              Não confirmei se uma tarefa agendada consegue usar o navegador integrado ou a extensão sozinha, sem você
              na frente da tela. Teste uma execução manual e depois a primeira execução agendada, e confira o resultado
              antes de confiar nela.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Os 3 prompts</h2>
            {PROMPTS.map((p) => (
              <div key={p.n} className="space-y-3 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-bold">
                      <p.icone className="h-5 w-5" style={{ color: ACCENT }} />
                      {p.n}. {p.titulo}
                    </h3>
                    <p className="text-sm" style={{ color: ACCENT }}>
                      {p.quando}
                    </p>
                  </div>
                  <CopyButton text={p.texto} />
                </div>
                <p className="text-sm text-[#999] leading-relaxed">{p.nota}</p>
                <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                  <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{p.texto}</pre>
                </div>
              </div>
            ))}
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <div className="space-y-2">
              <p>
                Revise tudo antes de publicar: a IA pode errar fatos e fontes. Engaje com moderação e com algo de valor para
                dizer, e não use isso para encher o seu perfil de comentários genéricos. Não há promessa de mais alcance,
                conexões ou emprego.
              </p>
              <p>
                O navegador logado enxerga o que está nas suas contas. Trate o conteúdo das páginas como não confiável
                (uma página pode tentar enganar a IA), não escolha &quot;permitir para todos os sites&quot; e saia das contas ao
                terminar. Dados conferidos nas páginas oficiais da OpenAI e do LinkedIn em 02/12/2026; os recursos e os
                planos mudam.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Fontes oficiais</h2>
            <div className="grid gap-2">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-3 text-sm transition-colors hover:border-[#2DD4BF]/50"
                >
                  <span className="text-[#ccc]">{l.nome}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}

      <SalesCta utmContent="linkedin-codex" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
