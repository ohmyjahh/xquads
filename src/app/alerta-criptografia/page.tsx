"use client";

import { useState, useSyncExternalStore } from "react";
import { ShieldAlert, Landmark, Bitcoin, Eye, CheckCircle2, XCircle, ArrowUpRight, Building2, User } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F59E0B";

const LINHA_DO_TEMPO = [
  {
    quando: "02/12, NSA",
    texto:
      "A NSA, agência de segurança dos EUA, publicou um comunicado pedindo que donos, operadores e fornecedores de sistemas de segurança nacional \"acelerem imediatamente\" a transição para a criptografia pós-quântica.",
  },
  {
    quando: "02/12, governo dos EUA",
    texto:
      "Em declaração conjunta, NSA, CISA e a Casa Branca (ONCD) disseram que os avanços recentes \"não representam uma ameaça imediata e generalizada\" à criptografia em uso, mas pediram que a indústria atualize rápido. Segundo a imprensa, a declaração não cria obrigações novas.",
  },
  {
    quando: "Noite de 02/12, big techs",
    texto:
      "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle assinaram uma carta conjunta apoiando a orientação do governo e pedindo que as organizações migrem para os padrões pós-quânticos do NIST \"o quanto antes\".",
  },
  {
    quando: "03/12, Cloudflare",
    texto:
      "O CEO da Cloudflare, Matthew Prince, escreveu no X que a empresa foi informada de algo, que é grave e que ainda não pode dar todos os detalhes. Horas depois, disse que \"não estamos condenados\" e que \"isto não é mais um treino\".",
  },
];

const RISCO_SIM = [
  "A NSA diz que empresas de inteligência artificial de ponta procuraram o governo para revelar \"descobertas recentes\" que afetam a segurança de alguns sistemas criptográficos em uso.",
  "Perguntado sobre o que está afetado, Prince respondeu, segundo a imprensa, \"assuma que é qualquer coisa que use RSA ou curva elíptica\". São tipos de criptografia usados em muita coisa da internet.",
  "A NSA alerta para o \"colher agora, decifrar depois\": adversários já podem estar coletando informação cifrada para decifrar quando tiverem capacidade.",
];

const RISCO_NAO = [
  "Nenhum documento oficial diz qual laboratório achou o quê, nem quais algoritmos ou tamanhos de chave foram afetados.",
  "Ninguém demonstrou um ataque prático. A Reuters registra que ninguém revelou publicamente o que os laboratórios de IA acharam.",
  "O governo dos EUA diz que não é uma ameaça imediata e generalizada.",
  "Boato: \"o RSA-2048 foi quebrado\" ou \"a IA quebrou toda a criptografia\". Só circulou em posts de influenciadores, sem confirmação. Prince, perguntado se o RSA-2048 caiu, não afirmou que caiu.",
  "Os quatro papers teóricos da Anthropic de 30/11 sobre reticulados não têm, segundo a Anthropic e um painel independente, impacto prático. Prince diz que o alerta de agora é outra coisa, sem ligação com eles.",
];

const PESSOAS = [
  "Não entre em pânico: o governo diz que não é uma ameaça imediata e nenhum ataque foi demonstrado.",
  "Mantenha navegador, celular, computador e aplicativos atualizados. As atualizações são o jeito de a proteção chegar até você.",
  "Desconfie de golpes. Devem aparecer ofertas de \"migre sua carteira de criptomoedas para a versão pós-quântica\" e mensagens com link falso. Ninguém sério pede suas chaves ou a frase de recuperação.",
  "Se você tem criptomoedas: nenhuma carteira foi invadida por causa desse alerta. Acompanhe o que a sua corretora e a rede que você usa vão comunicar. Isto não é recomendação de investimento.",
];

const EMPRESAS = [
  "Faça um inventário de onde a sua empresa usa criptografia: site e certificados, VPN, SSH, APIs, assinatura de sistemas e firmware.",
  "Monte um plano com a TI e peça aos fornecedores o plano deles para a criptografia pós-quântica.",
  "Atualize navegadores, servidores e VPN. Não é preciso trocar tudo hoje, mas o prazo encurtou: dados que vazarem cifrados hoje podem ser lidos depois.",
  "A NSA recomenda inventariar a criptografia, priorizar assinaturas de firmware e raízes de confiança em hardware e planejar a troca de equipamentos com \"agilidade criptográfica\".",
];

const ACOMPANHAR = [
  "Quando e como os laboratórios vão publicar os detalhes. Prince diz que há tempo antes de qualquer técnica ser divulgada, mas não há data pública.",
  "Se sai um anúncio oficial dizendo quais algoritmos foram afetados. É isso que define o tamanho do problema.",
  "O que dizem o NIST, a CISA e governos de fora dos EUA.",
  "Atualizações de navegadores, sistemas, VPN e SSH. O OpenSSH usa troca de chaves pós-quântica por padrão desde a versão 10.0, e o WireGuard anunciou uma segunda versão por causa dos avanços matemáticos com IA.",
  "No mundo cripto: os planos do Bitcoin para assinaturas pós-quânticas e o anúncio da Solana de proteção pós-quântica até 31/03/2027.",
  "Análises de especialistas independentes, como a do criptógrafo Filippo Valsorda. São interpretações dos comunicados, não confirmação oficial.",
];

const FONTES = [
  {
    nome: "NSA: comunicado de 02/12",
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
  },
  { nome: "Carta conjunta das big techs", url: "https://openai.com/index/joint-statement-post-quantum-cryptography/" },
  { nome: "CyberScoop: declaração NSA, CISA e ONCD", url: "https://cyberscoop.com/nsa-post-quantum-cryptography-advisory/" },
  {
    nome: "Reuters: queda das criptomoedas (via KFGO)",
    url: "https://kfgo.com/2026/12/03/crypto-prices-sink-as-us-tech-companies-sound-quantum-security-alarm/",
  },
  { nome: "Matthew Prince, post de 03/12 (00h25)", url: "https://x.com/eastdakota/status/2128329678633287903" },
  { nome: "Matthew Prince, post de 03/12 (03h52)", url: "https://x.com/eastdakota/status/2128381823898337691" },
  {
    nome: "Notebookcheck: \"assuma que é qualquer coisa que use RSA ou curva elíptica\"",
    url: "https://www.notebookcheck.net/Do-not-ignore-this-Cloudflare-CEO-urges-move-off-RSA-and-elliptic-curve-encryption-now.1466377.0.html",
  },
  { nome: "CIRG: declaração sobre os papers da Anthropic", url: "https://cirg.org/statements/1/" },
  { nome: "Filippo Valsorda: análise do comunicado da NSA", url: "https://words.filippo.io/nsa-advisory/" },
  { nome: "OpenSSH: criptografia pós-quântica", url: "https://www.openssh.org/pq.html" },
];

function Lista({ itens, icone }: { itens: string[]; icone: "ok" | "nao" | "ponto" }) {
  return (
    <ul className="space-y-2">
      {itens.map((i) => (
        <li key={i} className="flex gap-2.5 text-[#ccc] leading-relaxed">
          {icone === "ok" && <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: ACCENT }} />}
          {icone === "nao" && <XCircle className="mt-1 h-4 w-4 shrink-0 text-[#9ca3af]" />}
          {icone === "ponto" && (
            <span className="mt-0.5" style={{ color: ACCENT }}>
              •
            </span>
          )}
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AlertaCriptografiaPage() {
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
          <ShieldAlert className="h-4 w-4" />
          Alerta global · 02 e 03/12/2026
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          O alerta global de criptografia da NSA, apoiado por{" "}
          <span style={{ color: ACCENT }}>Google, Apple e OpenAI</span>: o que é fato e o que é boato
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Um artigo em linguagem simples sobre o que aconteceu, o que está em risco, o que não está e o que fazer, com as
          fontes no fim.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Em 3 linhas</h2>
        <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5 text-[#ccc] leading-relaxed">
          <p>
            <span className="font-mono font-bold" style={{ color: ACCENT }}>
              1
            </span>{" "}
            A NSA pediu que sistemas de segurança nacional dos EUA migrem &quot;imediatamente&quot; para a criptografia
            pós-quântica.
          </p>
          <p>
            <span className="font-mono font-bold" style={{ color: ACCENT }}>
              2
            </span>{" "}
            O governo dos EUA diz que não é uma ameaça imediata e generalizada, e ninguém revelou publicamente o que foi
            encontrado.
          </p>
          <p>
            <span className="font-mono font-bold" style={{ color: ACCENT }}>
              3
            </span>{" "}
            Oito gigantes da tecnologia assinaram uma carta pedindo a migração &quot;o quanto antes&quot;, e o Bitcoin caiu
            mais de 5% no dia.
          </p>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="alerta-criptografia-page"
          accent={ACCENT}
          buttonTextColor="#2e1d03"
          title="Receba o artigo completo"
          description="Preencha seus dados para liberar o artigo e as fontes."
          contentNote="Você vai liberar: o que aconteceu, o que é fato e o que é boato, o caso do Bitcoin, o que fazer (pessoas e empresas), o que acompanhar e as fontes."
          buttonLabel="Liberar o artigo"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <article className="space-y-12">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Landmark className="h-6 w-6" style={{ color: ACCENT }} />O que aconteceu
            </h2>
            <ol className="space-y-3">
              {LINHA_DO_TEMPO.map((l) => (
                <li key={l.quando} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
                  <p className="text-xs font-mono font-bold uppercase tracking-wide" style={{ color: ACCENT }}>
                    {l.quando}
                  </p>
                  <p className="mt-1 text-[#ccc] leading-relaxed">{l.texto}</p>
                </li>
              ))}
            </ol>
            <p className="text-xs text-[#777]">
              As frases entre aspas são traduções livres do inglês. Segundo a NSA, o motivo é que empresas de IA de
              fronteira procuraram o governo para revelar &quot;descobertas recentes&quot; que afetam alguns sistemas
              criptográficos em uso, sem dizer quais.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O que é criptografia, em 1 minuto</h2>
            <div className="space-y-3 text-[#ccc] leading-relaxed">
              <p>
                Criptografia é o que embaralha uma informação para que só quem tem a &quot;chave&quot; consiga ler. Ela está
                por trás do cadeado do navegador, das mensagens do WhatsApp, do banco no celular, da VPN da empresa e das
                transações de criptomoedas.
              </p>
              <p>
                Essa proteção funciona com problemas matemáticos muito difíceis de resolver. A preocupação com os
                computadores quânticos é que eles poderiam resolver alguns desses problemas depressa demais.
              </p>
              <p>
                A criptografia pós-quântica é um conjunto de novos métodos desenhados para resistir a esse tipo de
                computador. Os padrões dos EUA são definidos pelo NIST, e os principais são o ML-KEM e o ML-DSA. É para
                eles que o governo e as empresas estão pedindo a migração.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Eye className="h-6 w-6" style={{ color: ACCENT }} />O que está em risco e o que não está
            </h2>
            <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">O que se sabe</h3>
              <Lista itens={RISCO_SIM} icone="ok" />
            </div>
            <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">O que NÃO se sabe, ou não é verdade</h3>
              <Lista itens={RISCO_NAO} icone="nao" />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Bitcoin className="h-6 w-6" style={{ color: ACCENT }} />E o Bitcoin?
            </h2>
            <div className="space-y-3 text-[#ccc] leading-relaxed">
              <p>
                Segundo a Reuters, em 03/12 o Bitcoin caiu mais de 5%, para cerca de US$ 56 mil, perto da mínima de dois
                anos (US$ 55.251, registrada em novembro). O Ether caiu em proporção parecida, para US$ 1.568.
              </p>
              <p>
                A Reuters liga a queda diretamente à carta das big techs e ao alerta da NSA. O motivo do vínculo é que o
                Bitcoin assina as transações com uma curva elíptica de 256 bits, e uma transação em blockchain não pode
                ser desfeita.
              </p>
              <p>
                Mas o mercado já estava fraco: o Bitcoin tinha feito a mínima de dois anos em novembro, e houve uma série de
                grandes hacks e roubos no setor. O alerta foi o gatilho de um mercado já frágil. A NSA não citou a curva usada
                pelo Bitcoin (a secp256k1), e nada foi demonstrado.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">O que fazer</h2>
            <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <User className="h-4 w-4" style={{ color: ACCENT }} />
                Para pessoas
              </h3>
              <Lista itens={PESSOAS} icone="ok" />
            </div>
            <div className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <Building2 className="h-4 w-4" style={{ color: ACCENT }} />
                Para empresas
              </h3>
              <Lista itens={EMPRESAS} icone="ok" />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">O que acompanhar nos próximos dias</h2>
            <div className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
              <Lista itens={ACOMPANHAR} icone="ponto" />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Fontes</h2>
            <div className="grid gap-2">
              {FONTES.map((f) => (
                <a
                  key={f.url}
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-3 text-sm transition-colors hover:border-[#F59E0B]/50"
                >
                  <span className="text-[#ccc]">{f.nome}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
            <p className="text-xs text-[#777] leading-relaxed">
              Informações conferidas nas fontes acima até a manhã de 03/12/2026. O assunto muda rápido: confira as fontes
              antes de decidir algo. Este artigo é informativo e não é recomendação de investimento nem consultoria de
              segurança.
            </p>
          </section>
        </article>
      )}

      <SalesCta utmContent="alerta-criptografia" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
