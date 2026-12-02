"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Briefcase,
  CalendarClock,
  ListChecks,
  ArrowUpRight,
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
    titulo: "Pesquisa às 9h e 3 artigos por dia",
    quando: "Todos os dias, às 9h, com 3 publicações em horários alternados",
    nota: "Se preferir revisar antes de publicar, troque \"publique\" por \"salve como rascunho e me avise\" no passo 3.",
    texto: `Você é meu assistente de conteúdo no LinkedIn.

MEU CONTEXTO
- Nicho: [NICHO]
- Público que quero atingir: [PÚBLICO]
- Objetivo do meu perfil: [OBJETIVO, ex.: ser referência em X]
- Meu tom: [TOM, ex.: direto, didático, sem jargão]
- Idioma: português do Brasil

TODOS OS DIAS, ÀS 9H
1. Pesquise na internet os temas e as notícias mais relevantes das últimas 24 horas sobre [NICHO], no Brasil e no mundo. Priorize fontes confiáveis e registre título, fonte, link e data de cada item. Só use o que você conseguiu abrir e confirmar.
2. Escolha os 3 melhores temas para o meu público e escreva 1 artigo para cada um: título de até 80 caracteres, abertura de 2 linhas que prende, 3 a 5 seções curtas, 1 exemplo prático, a minha opinião de especialista e uma pergunta final para gerar conversa. Entre 500 e 700 palavras, no meu tom. Cite as fontes no fim.
3. Com o LinkedIn aberto no navegador interno, publique um artigo por vez, em horários alternados ao longo do dia: o primeiro às [9h30], o segundo às [13h] e o terceiro às [17h30], variando alguns minutos a cada dia para não ficar sempre igual.
4. No fim do dia, me mande um resumo com o título e o link de cada artigo publicado.

BOAS PRÁTICAS
- Não invente número, citação nem fonte. Não repita um tema dos últimos 7 dias.
- Se aparecer CAPTCHA, verificação ou pedido de login, pare e me avise.`,
  },
  {
    n: "2",
    icone: Briefcase,
    titulo: "Vagas do seu nicho, 2 vezes por dia",
    quando: "2 vezes por dia, por exemplo às 8h e às 17h",
    nota: "O relatório traz as vagas com os links, e você decide em quais se candidatar.",
    texto: `Você é meu assistente de busca de vagas no LinkedIn.

MEU PERFIL
- Resumo: [cargo atual, anos de experiência, 5 principais habilidades, 3 conquistas com números reais]
- Procuro: [CARGO OU ÁREA] em [LOCAL ou REMOTO], nível [NÍVEL]
- Não quero: [EXCLUSÕES, ex.: vagas presenciais fora da minha cidade, estágio]

2 VEZES POR DIA (8h e 17h)
1. No LinkedIn aberto no navegador interno, procure as vagas publicadas nas últimas 24 horas que combinam com o que procuro. Abra no máximo 3 páginas de resultados.
2. Compare com o arquivo vagas-vistas.md e ignore as vagas que já apareceram antes.
3. Monte um relatório com até 10 vagas, da mais aderente para a menos. Para cada uma: cargo, empresa, local e modalidade, data, link, 3 requisitos principais, por que combina com o meu perfil, o que falta e um sinal de alerta, se houver (vaga repetida, empresa sem site, pedido de pagamento ou de documento sensível).
4. Para as 3 melhores, escreva um rascunho curto de mensagem de candidatura e liste 3 palavras-chave para eu ajustar o meu currículo.
5. Atualize o arquivo vagas-vistas.md e me envie o relatório.

BOAS PRÁTICAS
- Nunca invente vaga. Se não houver nada bom, diga "nenhuma vaga nova".
- Eu decido em quais vagas me candidatar: traga só o relatório.
- Se aparecer CAPTCHA, verificação ou pedido de login, pare e me avise.`,
  },
  {
    n: "3",
    icone: MessagesSquare,
    titulo: "Engajamento diário com os principais perfis do tema",
    quando: "1 vez por dia, por exemplo às 10h",
    nota: "Comentários, curtidas e compartilhamentos para aparecer para as pessoas certas e abrir conexões.",
    texto: `Você é meu assistente de networking no LinkedIn.

MEU CONTEXTO
- Nicho: [NICHO]
- Minha voz: [TOM]
- Perfis do meu tema (5 a 10): [NOME E LINK DE CADA PERFIL]. Se eu não listar nenhum, comece mapeando os 10 perfis mais relevantes do tema: quem publica com frequência, gera discussão de verdade nos comentários e é citado por outros do setor. Salve a lista em perfis-referencia.md e use ela nos próximos dias.

1 VEZ POR DIA
1. Com o LinkedIn aberto no navegador interno, entre nos perfis da lista e leia os posts das últimas 24 horas.
2. Escolha os posts em que eu posso agregar e engaje:
   - Curta os posts relevantes.
   - Comente com algo de valor: 2 a 4 frases, com ponto de vista, exemplo ou pergunta específica sobre o que o post disse. Nada de elogio genérico como "ótimo post!", nada de vender e nenhum comentário repetido.
   - Compartilhe com um comentário meu quando o post combinar com o que eu publico.
3. Anote tudo em engajamento-AAAA-MM-DD.md: post, link, o que você fez e o texto do comentário.
4. Me mande um resumo do dia e sugira 1 tema de post meu que converse com o que você leu.

BOAS PRÁTICAS
- Até 10 interações por dia, com intervalo de alguns minutos entre elas, em ordem variada.
- Não comente posts sobre política ou assuntos polêmicos, e não se meta em discussões.
- Não invente casos meus: onde faltar experiência pessoal, mantenha o comentário neutro e curto.
- Se aparecer CAPTCHA, verificação ou pedido de login, pare e me avise.`,
  },
];

const PASSOS = [
  "Abra o app do ChatGPT (macOS ou Windows) e troque para o modo Codex.",
  "Abra o navegador interno do app (cite @Browser no chat) e entre no LinkedIn com o seu login. Faça o login você mesmo: nunca digite a senha no chat.",
  "Cole um dos prompts abaixo e troque os campos entre colchetes pelas suas informações (nicho, tom, perfis, cargo).",
  "Rode uma vez na hora, para ver como fica, e ajuste o que precisar.",
  "Agende: abra Scheduled na barra lateral, escolha Nova tarefa, cole o prompt e defina o horário (por exemplo, 9h para o prompt 1).",
  "Acompanhe os resumos e os relatórios que o ChatGPT trouxer e ajuste os prompts com o tempo.",
];

const BOM_SABER = [
  "O \"modo agente\" antigo (/agent) foi substituído pelo ChatGPT Work. Este guia usa o modo Codex no app do ChatGPT.",
  "Tarefas agendadas ativas por plano: 3 no Free e no Go, 5 no Plus, 10 no Business e no Edu, 15 no Pro e no Enterprise. Horário exato exige plano pago.",
  "No app, para a tarefa rodar no horário, o computador precisa estar ligado e o app aberto. Cada execução gasta o uso do seu plano.",
];

const LINKS = [
  { nome: "Browser do ChatGPT (documentação da OpenAI)", url: "https://learn.chatgpt.com/docs/browser" },
  { nome: "Tarefas agendadas (documentação da OpenAI)", url: "https://learn.chatgpt.com/docs/automations" },
  { nome: "Extensão do navegador, para usar o seu Chrome já logado (documentação da OpenAI)", url: "https://learn.chatgpt.com/docs/chrome-extension" },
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
          O modo Codex do ChatGPT trabalhando no seu{" "}
          <span style={{ color: ACCENT }}>LinkedIn todo dia</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Abra o modo Codex no app do ChatGPT, entre no LinkedIn pelo navegador interno e agende 3 tarefas: pesquisar o seu
          nicho e escrever 3 artigos por dia, trazer as vagas do seu nicho 2 vezes por dia e engajar todo dia com os
          principais perfis do seu tema.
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
          contentNote="Você vai liberar: o passo a passo para abrir o modo Codex, entrar no LinkedIn e agendar as tarefas, mais os 3 prompts completos com botão de copiar."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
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

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <CalendarClock className="h-6 w-6" style={{ color: ACCENT }} />
              Bom saber
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {BOM_SABER.map((b) => (
                <li key={b} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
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
      <p className="text-center text-xs text-[#666] leading-relaxed">
        O LinkedIn não permite o uso de bots e automações na plataforma. Use com sabedoria: revise o que a IA escreve e não
        exagere no volume.
      </p>
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
