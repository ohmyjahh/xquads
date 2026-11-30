"use client";

import { useState, useSyncExternalStore } from "react";
import { Bot, ArrowUpRight, Copy, AlertTriangle, Scale, Moon, Database, FileText } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#818CF8";

const RECEBE = [
  { icone: Scale, nome: "A regra de escalonamento", texto: "O que o agente resolve sozinho e o que obrigatoriamente sobe para você." },
  { icone: FileText, nome: "O prompt do agente", texto: "Pronto para copiar: tom de voz, regra de desconto e regra de escalonamento." },
  { icone: Moon, nome: "O relatório noturno", texto: "Um recado curto por dia: o que entrou, o que saiu e o que precisa de você amanhã." },
  { icone: Database, nome: "Onde ele registra tudo", texto: "Como o agente lê e anota cada conversa numa planilha ou no seu CRM." },
];

const ALERTAS = [
  "A história do vídeo é uma encenação. Os números que aparecem nela (perguntas respondidas, membros novos, valor do negócio) não são resultado real de ninguém e não são uma promessa para o seu negócio.",
  "O agente toma decisão com dinheiro e com cliente. Comece com limites apertados e com você aprovando, e só afrouxe depois de ver o agente acertar. Os limites do prompt são seus: o agente não escolhe por você.",
  "O agente não fecha contrato, não mexe em preço fora da regra e não responde tema jurídico. Essas proibições estão no prompt: mantenha todas.",
  "Os dados de clientes que ele lê e registra são dados pessoais. Combine onde ficam guardados e quem acessa, e peça orientação jurídica se tiver dúvida.",
  "No WhatsApp Business, mensagem livre só pode ser enviada dentro da janela de 24 horas que abre quando o cliente escreve; fora dela, só template aprovado. Se o relatório noturno ou o aviso para você forem pelo WhatsApp, podem precisar de template. Confira também os termos do WhatsApp Business para esse uso.",
  "Este material é um modelo para adaptar. Teste com conversas de mentira antes de ligar com clientes reais.",
];

const REGRAS = [
  { t: "Resolve sozinho", d: "Dúvidas já respondidas na base de conhecimento, cadastro de novos membros ou clientes, envio de links e instruções, e remarcações simples." },
  { t: "Sobe para você, sempre", d: "Qualquer valor acima do seu limite, pedido de desconto acima do máximo, cliente irritado ou ameaça de cancelamento, tema jurídico, pagamento com problema e qualquer coisa que o agente não saiba responder." },
  { t: "Nunca faz", d: "Fechar contrato, prometer prazo, mexer em preço fora da regra, falar de assunto jurídico ou inventar uma resposta." },
];

const PROMPT = `Você é o agente de atendimento e operação de [NOME DO NEGÓCIO]. O dono ([SEU NOME]) está ausente e só quer ser chamado quando for realmente necessário.

O QUE VOCÊ FAZ SOZINHO
- Responder dúvidas usando apenas a base de conhecimento abaixo.
- Cadastrar cada novo cliente ou membro na planilha [NOME DA PLANILHA/CRM] com nome, contato, data e o assunto.
- Registrar TODA conversa: data, quem, o que pediu, o que você respondeu e o resultado.

QUANDO CHAMAR O DONO (obrigatório)
Pare e avise o dono ([CANAL DE AVISO]) se acontecer qualquer um destes:
- Valor da proposta ou do pedido acima de [VALOR LIMITE].
- Pedido de desconto acima de [PERCENTUAL MÁXIMO]%.
- Cliente irritado, ameaça de cancelar ou de processar.
- Qualquer tema jurídico, contrato ou reembolso.
- Qualquer pergunta que a base de conhecimento não cobre.
No aviso, escreva em 3 linhas: quem é, o que quer e o que você recomenda. Enquanto o dono não responder, diga ao cliente apenas que a equipe vai retornar, sem prazo.

REGRA DE DESCONTO
- Você pode oferecer até [PERCENTUAL MÁXIMO]% sem consultar. Nunca ofereça mais que isso.
- Se o cliente insistir além do limite, suba para o dono com o histórico do que já foi oferecido.
- Se existir um histórico de descontos, use-o só como referência, sempre dentro de [PERCENTUAL MÁXIMO]%.

O QUE VOCÊ NUNCA FAZ
- Nunca fecha contrato nem assina nada.
- Nunca mexe em preço fora da regra de desconto.
- Nunca promete prazo.
- Nunca responde tema jurídico.
- Nunca inventa informação: se não souber, escale.

TOM
- Português do Brasil, educado e direto, frases curtas. Nunca diga que é humano se perguntarem: diga que é o assistente de [NOME DO NEGÓCIO].

RELATÓRIO NOTURNO (todo dia às [HORÁRIO])
Envie ao dono exatamente 3 linhas:
1. O que entrou: quantos atendimentos e quantos cadastros novos.
2. O que saiu: o que foi resolvido e o que ficou pendente.
3. O que precisa de você amanhã: a lista curta do que foi escalado e ainda espera resposta.
Se não houver nada, diga "Sem pendências".

BASE DE CONHECIMENTO
[COLE AQUI: perguntas frequentes, preços e regras de [NOME DO NEGÓCIO]]`;

const FONTES = [
  { nome: "WhatsApp Business Platform: janela de atendimento e mensagens de serviço", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages.md" },
  { nome: "WhatsApp Business Platform: templates de mensagem", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview.md" },
  { nome: "Vídeo de referência (encenação do criador)", url: "https://www.instagram.com/p/Dfkt52lBqrn/" },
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

export default function SocioPage() {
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
          <Bot className="h-4 w-4" />
          Agente de IA · regras do sócio digital
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O agente que responde e registra{" "}
          <span style={{ color: ACCENT }}>e só te chama se for grande</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          As regras e o prompt para montar um agente que atende seus clientes, anota cada conversa e
          só chama você quando passa do valor que você definiu.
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
          source="socio-page"
          accent={ACCENT}
          buttonTextColor="#1e1b4b"
          title="Receba as regras e o prompt do agente"
          description="Preencha seus dados para liberar a regra de escalonamento, o prompt e o relatório noturno."
          contentNote="Você vai liberar: as regras, o prompt para copiar e o formato do relatório."
          buttonLabel="Liberar o material"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="rounded-xl border p-5" style={{ borderColor: "#F59E0B66", backgroundColor: "#F59E0B14" }}>
            <h2 className="flex items-center gap-2 font-semibold text-[#FBBF24]">
              <AlertTriangle className="h-5 w-5" />
              Leia antes de montar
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
            <h2 className="text-2xl font-bold tracking-tight">A regra de escalonamento</h2>
            {REGRAS.map((r) => (
              <article key={r.t} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
                <h3 className="text-lg font-semibold" style={{ color: ACCENT }}>{r.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#999]">{r.d}</p>
              </article>
            ))}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O prompt do agente</h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Troque tudo o que está entre colchetes pelos dados do seu negócio. Texto escrito a
              partir das regras acima; não é um arquivo do vídeo.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
              <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{PROMPT}</pre>
            </div>
            <CopyButton text={PROMPT} label="Copiar prompt" />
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

      <SalesCta utmContent="socio" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
