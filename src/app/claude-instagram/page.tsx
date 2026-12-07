"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Instagram,
  ListChecks,
  ShieldAlert,
  CreditCard,
  ArrowUpRight,
  UserSearch,
  Users,
  BarChart3,
  Repeat2,
  CalendarDays,
  TrendingUp,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#E1306C";

const PROMPTS = [
  {
    n: "1",
    icone: UserSearch,
    titulo: "Análise do meu perfil",
    quando: "Faça primeiro: é a base de todos os outros",
    texto: `Você é meu estrategista de conteúdo para Instagram. Vou te dar acesso ao meu perfil já aberto no navegador. Seu trabalho agora é só ler e analisar: não curta, não comente, não siga ninguém, não envie mensagem e não publique nada.

CONTEXTO
- Meu nicho: [NICHO]
- Quem eu quero atingir: [PÚBLICO]
- O que eu vendo ou quero conquistar com o perfil: [OBJETIVO, ex.: leads, alunos, clientes]
- Meu tom de voz: [TOM, ex.: direto, didático, bem-humorado]

O QUE FAZER
1. Abra o meu perfil e leia: foto, nome, bio, link, destaques e os últimos 12 posts (formato, tema, gancho, legenda, chamada para ação).
2. Avalie a bio em 4 pontos: quem eu sou, o que entrego, para quem, e qual é o próximo passo. Diga o que está claro e o que está confuso.
3. Aponte o que está funcionando (padrões que se repetem nos posts melhores) e o que está sobrando.
4. Dê uma nota de 0 a 10 para: clareza do perfil, consistência de conteúdo, chamada para ação e identidade visual. Justifique cada nota em uma frase.
5. Reescreva a bio em 3 versões (até 150 caracteres cada) e sugira um link e um destaque que faltam.
6. Liste as 5 melhorias de maior impacto, da mais fácil para a mais difícil.

FORMATO DA RESPOSTA
Use títulos curtos, listas e uma tabela para as notas. No fim, entregue um resumo de 5 linhas que eu possa ler em um minuto.

REGRAS
- Use só o que você viu de verdade na tela. Se não conseguir ver algo, diga que não viu em vez de supor.
- Não invente número.
- Se aparecer pedido de login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "2",
    icone: Users,
    titulo: "Análise de concorrente",
    quando: "1 ou 2 perfis por vez, com o perfil público aberto",
    texto: `Você é meu estrategista de conteúdo. Analise o perfil público de um concorrente e me diga o que eu posso aprender e onde posso me diferenciar. Só leia: não curta, não comente, não siga e não envie mensagem.

CONTEXTO
- Meu nicho e público: [NICHO] / [PÚBLICO]
- Concorrente a analisar: [@PERFIL]
- O que eu quero descobrir: [ex.: que temas ele usa, como ele vende, por que ele cresce]

O QUE FAZER
1. Abra o perfil do concorrente e leia: bio, destaques e os últimos 15 posts (formato, tema, gancho, chamada para ação, frequência).
2. Monte uma tabela com os 15 posts: tema, formato, gancho (a primeira frase ou tela), chamada para ação, curtidas e comentários visíveis.
3. Descubra os padrões: quais 3 temas e quais 2 formatos aparecem mais, qual tipo de gancho se repete e qual chamada para ação ele usa.
4. Separe os 3 posts que mais se destacam pelo engajamento visível e explique, com base no que você viu, por que podem ter funcionado.
5. Compare com o meu perfil: o que ele faz que eu não faço, e o que eu posso fazer que ele não faz (meus diferenciais).
6. Sugira 5 ideias de conteúdo para mim que usem o que funciona nele, mas com o meu ponto de vista e sem copiar texto, imagem ou roteiro.

FORMATO DA RESPOSTA
Tabela dos posts, depois os padrões em tópicos, depois as 5 ideias numeradas (título, formato e gancho em uma linha).

REGRAS
- Só dados públicos que estejam visíveis. Não use número que você não viu.
- Não copie o conteúdo dele: aprenda a estrutura e crie algo meu.
- Se aparecer login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "3",
    icone: BarChart3,
    titulo: "Análise de métricas (insights e desempenho dos posts)",
    quando: "Com a conta profissional e a aba de insights abertas",
    texto: `Você é meu analista de dados de Instagram. Leia as métricas do meu perfil (insights) e dos meus últimos posts e me diga o que está funcionando, o que não está e o que eu devo fazer. Só leia: não altere configuração, não publique e não interaja com ninguém.

CONTEXTO
- Meu nicho e objetivo: [NICHO] / [OBJETIVO]
- Período a analisar: [ex.: últimos 30 dias]
- Minha dúvida principal: [ex.: por que o alcance caiu, qual formato devo repetir]

O QUE FAZER
1. Abra os insights do perfil e leia: contas alcançadas, interações, seguidores novos, perfil mais visitado, melhores horários e público (idade, local, gênero) do período.
2. Abra os 12 posts mais recentes e anote, para cada um: formato, tema, alcance, curtidas, comentários, compartilhamentos, salvamentos e visualizações (quando aparecerem).
3. Monte uma tabela e ordene do melhor para o pior pelo que mais importa para o meu objetivo (por exemplo, salvamentos e compartilhamentos para alcance, comentários para relacionamento).
4. Explique, com base nos números que você viu, os 3 padrões dos melhores posts e os 3 padrões dos piores.
5. Responda à minha dúvida principal e diga o que ainda não dá para concluir com os dados que existem.
6. Entregue um plano de 7 dias com 5 ações (o que repetir, o que testar, o que cortar), cada uma com a métrica que mostra se funcionou.

FORMATO DA RESPOSTA
Resumo de 5 linhas, tabela dos posts, padrões, plano. Marque com [NÃO VI] qualquer número que você não conseguiu ler.

REGRAS
- Não invente número nem compare com a média de outros perfis: use só os meus dados.
- Não tire conclusão forte com poucos posts: diga quando a amostra é pequena.
- Se aparecer login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "4",
    icone: Repeat2,
    titulo: "Modelagem de conteúdo: pegar um post viral e adaptar para o meu nicho",
    quando: "Quando você achar um post de referência (de qualquer nicho)",
    texto: `Você é meu roteirista de Instagram. Vou te passar o link de um post que viralizou. Quero entender por que funcionou e criar uma versão ORIGINAL minha, para o meu nicho. Só leia o post: não curta, não comente, não salve e não publique.

CONTEXTO
- Post de referência: [LINK]
- Meu nicho e público: [NICHO] / [PÚBLICO]
- Meu tom de voz: [TOM]
- Formato que eu quero: [Reel / carrossel / post estático]

O QUE FAZER
1. Abra o post e descreva a estrutura, em ordem: gancho (primeiros 3 segundos ou primeira tela), desenvolvimento, virada, chamada para ação, ritmo, texto na tela e legenda.
2. Explique por que isso prende a atenção, com base no que dá para observar: promessa, curiosidade, prova, ritmo, formato.
3. Separe o que é ESTRUTURA (pode ser aprendida) do que é CONTEÚDO (pertence ao criador e não pode ser copiado).
4. Crie 3 versões originais para o meu nicho, mantendo só a estrutura. Para cada uma: gancho, roteiro cena a cena (ou slide a slide), texto na tela, legenda e chamada para ação.
5. Indique qual das 3 você escolheria e por quê, e o que eu preciso gravar ou preparar.

FORMATO DA RESPOSTA
Análise do post em tópicos; depois as 3 versões, cada uma com título, gancho, roteiro, legenda e chamada para ação; no fim, a recomendação.

REGRAS
- Não copie frases, imagens, música nem o roteiro do criador original. Adapte a ideia, não o conteúdo.
- Não invente dado nem resultado que eu tenha tido: onde precisar de um exemplo meu, escreva [COMPLETAR COM O MEU CASO].
- Se aparecer login, CAPTCHA ou verificação, pare e me avise.`,
  },
  {
    n: "5",
    icone: CalendarDays,
    titulo: "Plano de conteúdo da semana, com roteiro de Reel",
    quando: "Toda segunda, depois de rodar o 1 e o 3",
    texto: `Você é meu estrategista e roteirista de conteúdo de Instagram. Monte o meu plano da semana e escreva o roteiro do Reel principal. Não publique nem agende nada: entregue tudo para eu revisar.

CONTEXTO
- Nicho e público: [NICHO] / [PÚBLICO]
- Objetivo desta semana: [ex.: gerar leads para X, divulgar Y]
- Tom de voz: [TOM]
- Tempo que eu tenho para produzir: [ex.: 3 horas na semana]
- Use o que você aprendeu na análise do meu perfil e das minhas métricas nesta conversa.

O QUE FAZER
1. Monte um calendário de 7 dias com, no máximo, 5 postagens: dia, formato (Reel, carrossel, Stories), tema, gancho e objetivo de cada uma (atrair, engajar ou converter).
2. Equilibre a semana: pelo menos 1 conteúdo para atrair gente nova, 1 para aprofundar e 1 para converter.
3. Para o Reel principal, escreva o roteiro completo: 3 opções de gancho (primeiros 3 segundos), roteiro cena a cena com o texto falado e o texto na tela, duração de 30 a 45 segundos, legenda e chamada para ação (inclua uma palavra-chave para comentar, se fizer sentido).
4. Liste o que eu preciso preparar para gravar (cenário, material, tempo).
5. Sugira 3 ideias de Stories para apoiar a semana e 1 pergunta para eu fazer à audiência.
6. No fim, dê um checklist de revisão antes de publicar.

FORMATO DA RESPOSTA
Tabela do calendário, depois o roteiro do Reel, depois Stories e checklist.

REGRAS
- Não prometa resultado nem número de seguidores.
- Onde faltar um exemplo ou dado meu, escreva [COMPLETAR] em vez de inventar.
- Entregue só o plano: quem publica, comenta e responde sou eu.`,
  },
];

const PASSOS = [
  {
    t: "Tenha um plano pago do Claude",
    d: "O recurso de navegador do Claude (Claude in Chrome) está nos planos pagos: Pro, Max, Ultra, Team e Enterprise. No plano gratuito ele não existe. No Enterprise, o administrador precisa liberar.",
  },
  {
    t: "Instale o Claude in Chrome",
    d: "Abra o Google Chrome no computador (ele não funciona em outros navegadores nem no celular), procure Claude in Chrome na Chrome Web Store, clique em Adicionar ao Chrome, entre com a sua conta do Claude e fixe a extensão na barra do navegador.",
  },
  {
    t: "Ou use pelo app do Claude no computador",
    d: "No app, abra Configurações, depois Customize, depois Conectores, ache Claude in Chrome, clique em Configurar e ligue. O conector vem desativado em cada conversa: ative na conversa em que for usar. Se o seu app já tiver o navegador embutido do Cowork (liberado aos poucos), dá para usar sem instalar a extensão.",
  },
  {
    t: "Entre no Instagram você mesmo",
    d: "Abra o instagram.com no Chrome e faça o login por conta própria, com a verificação em duas etapas ligada. Nunca digite ou cole a sua senha numa conversa com a IA. Se o Claude encontrar tela de login ou CAPTCHA, ele pausa e espera você resolver.",
  },
  {
    t: "Escolha o modo de permissão e comece",
    d: "No campo da conversa, escolha o modo: prefira Manually approve, em que o Claude pede antes de cada ação. Depois cole o prompt 1 e deixe ele analisar o seu perfil. Siga para os outros na ordem que fizer sentido.",
  },
];

const BOAS_PRATICAS = [
  { t: "Seja claro nos 3 primeiros segundos", d: "O gancho decide se a pessoa fica. Promessa, pergunta ou resultado logo na primeira frase e na primeira tela." },
  { t: "Um vídeo, uma ideia", d: "Reels que tentam explicar tudo confundem. Escolha um ponto e entregue bem." },
  { t: "Fale com uma pessoa só", d: "Escreva e fale como se fosse para um único seguidor ideal, com o problema dele." },
  { t: "Use o que a sua audiência já salvou e compartilhou", d: "Salvamentos e compartilhamentos costumam mostrar o que é útil. Repita o formato dos posts que mais se destacam nos seus insights." },
  { t: "Tenha uma chamada para ação por post", d: "Peça uma coisa: comentar uma palavra, salvar, seguir ou clicar. Pedir tudo ao mesmo tempo dilui." },
  { t: "Consistência vale mais do que volume", d: "Poucos posts por semana, em horário e formato que você consegue manter, ganham de uma explosão de posts seguida de semanas sem postar." },
  { t: "Responda e converse", d: "Comentários e mensagens são onde nasce a relação. Faça isso você mesmo, com a sua voz." },
  { t: "Teste e meça", d: "Mude uma coisa por vez (gancho, formato ou horário) e compare nos insights. Decida pelos seus números, não pelo achismo." },
];

const SEGURANCA = [
  "Prefira o modo Manually approve e acompanhe o que o Claude faz na tela.",
  "Use só leitura: os prompts desta página mandam analisar e sugerir, sem publicar, curtir, comentar, seguir ou mandar mensagem.",
  "Ative a verificação em duas etapas no Instagram e entre você mesmo: nunca compartilhe a senha em prompt.",
  "Se puder, use um perfil separado do Chrome, só para isso, sem outras contas logadas (a Anthropic recomenda não usar o Claude in Chrome em sites sensíveis).",
  "Cuidado com injeção de prompt: uma página ou mensagem pode conter instruções escondidas que tentam enganar a IA. Desconfie de comportamento inesperado e pare a tarefa.",
  "Quem publica, comenta e responde é você. Revise tudo o que a IA escrever antes de usar.",
];

const LINKS = [
  { nome: "Claude in Chrome: primeiros passos (Anthropic)", url: "https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome" },
  { nome: "Claude in Chrome: guia de permissões (Anthropic)", url: "https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide" },
  { nome: "Usar o Claude in Chrome com segurança (Anthropic)", url: "https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely" },
  { nome: "Claude in Chrome (página do produto)", url: "https://claude.com/chrome" },
  { nome: "Termos de Uso do Instagram", url: "https://help.instagram.com/581066165581870" },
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#E1306C]/60"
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

export default function ClaudeInstagramPage() {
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
          <Instagram className="h-4 w-4" />
          Claude × Instagram
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Conecte o Claude ao seu Instagram e deixe ele{" "}
          <span style={{ color: ACCENT }}>ser o seu estrategista de conteúdo</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Abra o Instagram no navegador do Claude e peça análise do perfil, dos concorrentes e das métricas, ideias, roteiros
          e um plano da semana. Aqui está o passo a passo e 5 prompts prontos para copiar.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Antes de começar: 2 avisos</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <CreditCard className="h-4 w-4" style={{ color: ACCENT }} />É um recurso de plano pago
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">
              O navegador do Claude (Claude in Chrome) está nos planos pagos: Pro, Max, Ultra, Team e Enterprise. No plano
              gratuito não existe.
            </p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <ShieldAlert className="h-4 w-4" style={{ color: ACCENT }} />
              Cuidado com os termos do Instagram
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">
              Os Termos de Uso do Instagram proíbem acessar ou coletar informações de forma automatizada sem a permissão
              deles, mesmo logado, e proíbem compartilhar credenciais de login. Dar acesso a uma IA pode violar isso e a
              conta pode ser restringida. Use com cuidado: só leitura, verificação em duas etapas e nunca a senha em prompt.
            </p>
          </article>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Passo a passo curto</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do plano ao primeiro prompt, sem enrolação.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">5 prompts detalhados</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Perfil, concorrente, métricas, modelagem de conteúdo e plano da semana.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="font-semibold">Boas práticas</h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">O que fazer para crescer, mais um checklist de segurança.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="claude-instagram-page"
          accent={ACCENT}
          buttonTextColor="#ffffff"
          title="Receba o passo a passo e os 5 prompts"
          description="Preencha seus dados para liberar o guia gratuito."
          contentNote="Você vai liberar: o passo a passo para conectar o Claude ao navegador, os 5 prompts de estrategista com botão de copiar, as boas práticas e o checklist de segurança."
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

          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Os 5 prompts</h2>
            {PROMPTS.map((p) => (
              <div key={p.n} className="space-y-3 rounded-2xl border border-[#2a2a2e] bg-[#141417] p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold">
                      <p.icone className="h-5 w-5" style={{ color: ACCENT }} />
                      {p.n}. {p.titulo}
                    </h3>
                    <p className="text-sm" style={{ color: ACCENT }}>
                      {p.quando}
                    </p>
                  </div>
                  <CopyButton text={p.texto} />
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
                  <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{p.texto}</pre>
                </div>
              </div>
            ))}
            <p className="text-sm text-[#999] leading-relaxed">
              Troque tudo o que estiver entre colchetes pelas suas informações. A IA pode errar: confira o que ela leu na tela e
              revise o que escrever antes de usar.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <TrendingUp className="h-6 w-6" style={{ color: ACCENT }} />
              Boas práticas para crescer no Instagram
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {BOAS_PRATICAS.map((b) => (
                <article key={b.t} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <h3 className="font-semibold">{b.t}</h3>
                  <p className="mt-1 text-sm text-[#999] leading-relaxed">{b.d}</p>
                </article>
              ))}
            </div>
            <p className="text-xs text-[#777]">São orientações gerais, sem promessa de resultado: cada perfil responde de um jeito.</p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldAlert className="h-6 w-6" style={{ color: ACCENT }} />
              Checklist de segurança
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {SEGURANCA.map((s) => (
                <li key={s} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Fontes oficiais</h2>
            <div className="grid gap-2">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-3 text-sm transition-colors hover:border-[#E1306C]/60"
                >
                  <span className="text-[#ccc]">{l.nome}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
            <p className="text-xs text-[#777] leading-relaxed">
              Informações conferidas nas páginas da Anthropic e do Instagram em 07/12/2026. Recursos, nomes de botões e planos
              podem mudar.
            </p>
          </section>
        </div>
      )}

      <SalesCta utmContent="claude-instagram" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
