"use client";

import { useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#F97316";
const ACCENT_TEXT = "#1f0d00";

const PONTOS = [
  {
    frase: "Digitar /admin",
    nome: "Rota de admin exposta",
    oQueE: "A área de administração abre para quem digita o endereço, porque o app só esconde o botão em vez de conferir o papel do usuário no servidor.",
    perigo: "Qualquer pessoa logada, ou até sem login, pode ver e mexer no que só você deveria.",
  },
  {
    frase: "Mudar o ID na URL",
    nome: "IDOR (falha de autorização por objeto)",
    oQueE: "O servidor entrega o pedido, o perfil ou o arquivo pelo número que veio na URL, sem conferir se aquilo pertence a quem pediu.",
    perigo: "Os dados de um cliente aparecem para outro. É um dos vazamentos mais comuns em app feito com IA.",
  },
  {
    frase: "Encontrar sua chave de API no navegador",
    nome: "Segredo exposto no front-end",
    oQueE: "Uma chave privada (de IA, de pagamento, de e-mail ou do banco) foi parar no código que roda no navegador.",
    perigo: "Tudo que vai para o navegador pode ser lido. Com a chave, alguém gasta os seus créditos ou acessa os seus serviços no seu nome.",
  },
  {
    frase: "Forçar uma alteração de preço",
    nome: "Preço confiado ao cliente",
    oQueE: "O valor da compra vem do navegador e o servidor aceita sem recalcular a partir do catálogo.",
    perigo: "Produto vendido por centavos e prejuízo direto no caixa, sem nenhum alerta.",
  },
  {
    frase: "Criar um pedido totalmente falso",
    nome: "Pedido sem validação no servidor",
    oQueE: "O pedido é gravado sem o servidor conferir quem é o dono, quais são os itens, se há estoque e em que etapa ele está.",
    perigo: "Pedidos fantasmas bagunçam estoque, entrega e financeiro, e podem liberar produto sem pagamento.",
  },
  {
    frase: "Simular um pagamento fake",
    nome: "Pagamento confirmado sem prova",
    oQueE: "O app marca o pedido como pago por um aviso do navegador ou por um webhook cuja assinatura não é verificada.",
    perigo: "Acesso e produto liberados sem um real ter entrado na conta.",
  },
  {
    frase: "Usar o mesmo cupom 100 vezes",
    nome: "Cupom sem limite de uso",
    oQueE: "Falta limite por cupom e por pessoa, e a baixa do uso não é feita de forma atômica (vários pedidos ao mesmo tempo passam juntos).",
    perigo: "Um desconto pensado para uma compra vira desconto infinito, e a margem some.",
  },
  {
    frase: "Ganhar acesso ao admin pela tela de login",
    nome: "Bypass de login",
    oQueE: "O login ou o cadastro aceita o papel do usuário vindo do navegador, ou monta a consulta de forma que dá para contornar a senha.",
    perigo: "Alguém vira administrador do seu app sem ter credencial nenhuma.",
  },
  {
    frase: "Descobrir o código de autenticação do admin",
    nome: "Credencial fraca e sem limite de tentativas",
    oQueE: "Senha ou código de acesso previsível, sem limite de tentativas e sem segundo fator (2FA).",
    perigo: "Com tentativas ilimitadas, adivinhar é questão de tempo. Uma conta de admin caída entrega o app inteiro.",
  },
  {
    frase: "Pedir para a IA ignorar as instruções de segurança",
    nome: "Prompt injection",
    oQueE: "A feature de IA mistura a instrução do sistema com o texto do usuário e pode fazer mais coisas do que deveria.",
    perigo: "A IA do seu app pode vazar dados, executar ação indevida ou responder o que você nunca autorizaria.",
  },
  {
    frase: "Colocar um script no nome de usuário",
    nome: "XSS armazenado",
    oQueE: "Um texto digitado pelo usuário é salvo e depois exibido na tela sem tratamento, como se fosse código da página.",
    perigo: "O código roda no navegador de quem vê aquele nome, inclusive o seu, e pode roubar sessões.",
  },
  {
    frase: "Enviar um arquivo que não é foto",
    nome: "Upload sem validação",
    oQueE: "O app confia no nome ou na extensão do arquivo e não confere tipo, tamanho e conteúdo no servidor.",
    perigo: "Seu armazenamento passa a hospedar arquivo malicioso servido com o endereço do seu app.",
  },
  {
    frase: "Encontrar o seu .env no git",
    nome: "Segredo versionado",
    oQueE: "O arquivo com as chaves foi para o repositório, ou ainda está no histórico mesmo depois de apagado.",
    perigo: "Quem tem acesso ao repositório tem acesso às suas chaves. Apagar o arquivo não basta: a chave precisa ser trocada.",
  },
  {
    frase: "Mandar uma consulta direto no seu banco",
    nome: "Banco de dados exposto",
    oQueE: "Tabelas sem regra de acesso (RLS no Supabase, regras no Firebase), chave de administrador no cliente ou consulta montada colando texto do usuário.",
    perigo: "Ler, alterar ou apagar a base inteira, de todos os usuários, de uma vez.",
  },
];

const PROMPT = `Você vai fazer uma auditoria de segurança DEFENSIVA do MEU aplicativo, que está aberto aqui no projeto. O objetivo é achar e corrigir falhas no meu próprio código antes que alguém de má-fé encontre. Você não vai atacar nenhum sistema, não vai testar nada em produção e não vai mexer em app de terceiros.

COMO VOCÊ TRABALHA
- Trabalhe a partir do código real deste projeto. Leia os arquivos antes de concluir qualquer coisa.
- Se faltar contexto para confirmar um ponto (um arquivo, a configuração do banco, as regras de acesso, o painel do provedor de pagamento), me diga exatamente qual arquivo ou informação precisa, em vez de chutar.
- Não invente achado. Só aponte um problema se conseguir mostrar no código onde ele está. Se um ponto parecer arriscado mas você não tiver como provar, marque como "a confirmar" e diga o que falta para confirmar.
- Funciona em qualquer stack. Primeiro identifique o que o projeto usa (por exemplo: Next.js, React, Vue, Node, Python, Supabase, Firebase, PostgreSQL, Stripe, Mercado Pago) e adapte cada verificação a essa tecnologia.
- Explique tudo em linguagem simples, como se eu não fosse especialista em segurança.

SEGREDOS
- Nunca me peça para colar uma chave, senha ou token real aqui no chat. Você não precisa do valor para auditar.
- Se encontrar uma chave exposta, NÃO repita o valor no relatório. Cite só o nome da variável, o arquivo e a linha, e me oriente a trocar (rotacionar) essa chave no painel do serviço, porque uma chave que já vazou continua valendo até ser trocada.

O QUE VERIFICAR (um bloco por vez, na ordem)

1. ROTA DE ADMIN EXPOSTA
- Toda página e toda rota de API de administração confere, NO SERVIDOR, se quem pediu está logado e tem papel de admin?
- Esconder o botão ou o link não conta como proteção. Procure checagem feita só no front-end.
- Exemplos: middleware ou rotas de API do Next.js, guards de rota no back-end, regras de acesso do banco.

2. TROCA DE ID NA URL (IDOR)
- Em cada rota que recebe um id (pedido, perfil, arquivo, fatura, mensagem), o servidor confere se aquele registro pertence ao usuário logado, ou se ele tem permissão para ver?
- Procure consultas que buscam só pelo id, sem filtrar pelo dono.

3. CHAVE DE API NO FRONT-END
- Existe chave privada (IA, pagamento, e-mail, chave de administrador do banco) no código que vai para o navegador?
- Confira variáveis com prefixo público (como NEXT_PUBLIC_, VITE_, REACT_APP_, EXPO_PUBLIC_), arquivos de configuração do cliente e chamadas a APIs pagas feitas direto do navegador.
- Chave pública feita para o navegador (como a anon key do Supabase ou a config web do Firebase) pode ficar no cliente, desde que as regras de acesso do banco estejam corretas. Chave privada nunca.

4. PREÇO CONFIADO AO CLIENTE
- O valor cobrado é recalculado no servidor a partir do catálogo (produto, quantidade, frete, desconto)?
- Procure preço, total ou desconto que chegam do navegador e são usados direto na cobrança.

5. PEDIDO FALSO
- Ao criar um pedido, o servidor valida quem é o dono, se os itens existem, se há estoque e em que estado o pedido está?
- O status do pedido só muda por fluxo autorizado (por exemplo, "pago" só depois da confirmação do provedor)?
- Procure campos que o usuário não deveria enviar sendo aceitos no corpo da requisição (status, dono, valor, papel).

6. PAGAMENTO FAKE
- O app só considera o pagamento aprovado quando a confirmação vem do provedor de pagamento, nunca por um aviso do navegador ou por uma página de "obrigado"?
- O webhook do provedor (Stripe, Mercado Pago, Asaas, Hotmart, Kiwify ou outro) tem a assinatura verificada com o segredo do webhook?
- O processamento é idempotente, ou seja, o mesmo aviso recebido duas vezes não libera o produto duas vezes?

7. CUPOM USADO VÁRIAS VEZES
- Existe limite de uso por cupom e por pessoa, além de validade?
- A baixa do uso é atômica (feita numa única operação no banco ou numa transação), de modo que vários pedidos ao mesmo tempo não passam juntos?
- O desconto é calculado no servidor, e não aceito do navegador?

8. ACESSO AO ADMIN PELA TELA DE LOGIN
- O login usa a biblioteca ou o serviço de autenticação corretamente, sem consulta montada colando texto do usuário?
- No cadastro, dá para o próprio usuário se dar papel de admin enviando um campo extra?
- O papel do usuário vem do servidor ou do banco, nunca de algo que o navegador manda ou guarda (localStorage, cookie sem assinatura, parâmetro da URL)?

9. CREDENCIAL FRACA DO ADMIN
- Existe limite de tentativas de login e de código (rate limit ou bloqueio temporário)?
- O admin tem segundo fator (2FA) disponível ou exigido?
- Há senha, PIN ou código de acesso fixo no código, previsível ou padrão?
- Senhas são guardadas com hash forte (bcrypt, argon2, ou o serviço de autenticação do provedor), nunca em texto puro?

10. PROMPT INJECTION NA FEATURE DE IA
- Se o app tem IA, a instrução do sistema fica separada do texto do usuário?
- O que a IA consegue fazer está limitado ao mínimo? Ela não deve conseguir ler dado de outro usuário nem executar ação sensível (apagar, pagar, enviar, mudar permissão) sem confirmação de uma pessoa e sem checagem de permissão no servidor.
- A resposta da IA é exibida com segurança (sem virar código na página)?
- Há limite de uso e de custo por usuário, para ninguém drenar os créditos?

11. SCRIPT NO NOME DE USUÁRIO (XSS)
- Todo texto vindo do usuário (nome, bio, comentário, mensagem) é exibido de forma escapada?
- Procure renderização de HTML cru (como dangerouslySetInnerHTML no React, v-html no Vue, innerHTML no JavaScript puro) com dado do usuário.
- Se precisar exibir HTML, ele passa por um sanitizador confiável? Existe política de conteúdo (Content-Security-Policy) configurada?

12. UPLOAD SEM VALIDAÇÃO
- O servidor confere tipo real, tamanho máximo e conteúdo do arquivo, e não só a extensão ou o tipo que o navegador informou?
- Os arquivos ficam num armazenamento com regra de acesso (por exemplo, políticas do Supabase Storage ou regras do Firebase Storage) e são servidos de forma que não rodem como página?
- O nome do arquivo é gerado pelo servidor, e não usado como veio?

13. .ENV NO GIT
- O .gitignore inclui .env e variações (.env.local, .env.production)?
- Algum arquivo com segredo já foi versionado? Confira também o histórico do repositório (por exemplo, com git log), porque apagar o arquivo hoje não apaga o que já foi commitado.
- Para cada segredo que já esteve no repositório: oriente a trocar a chave no serviço. Não mostre o valor.

14. CONSULTA DIRETO NO BANCO
- Toda tabela acessível pelo cliente tem regra de acesso ativa (RLS com políticas no Supabase, regras de segurança no Firebase, ou acesso apenas pelo back-end)?
- Existe política que libera tudo (por exemplo, "true" para qualquer pessoa) ou regra aberta por padrão?
- A chave de administrador do banco (como a service_role do Supabase ou a conta de serviço do Firebase) aparece em algum código do cliente?
- Alguma consulta é montada colando texto do usuário (risco de SQL injection) em vez de usar parâmetros ou o ORM?

O RELATÓRIO
Antes de qualquer correção, me entregue um relatório com:
- Um resumo com a contagem de achados por severidade.
- Para CADA achado:
  - Severidade: CRÍTICO, ALTO, MÉDIO ou BAIXO
  - Ponto (o número e o nome do bloco acima)
  - Onde está: arquivo e linha
  - O que acontece, explicado em linguagem simples
  - A correção proposta, com o trecho de código quando fizer sentido
- Os pontos que você conferiu e estão corretos, em uma linha cada.
- Os pontos "a confirmar", com o arquivo ou a informação que falta.

AS CORREÇÕES
- NÃO altere nenhum arquivo sem a minha aprovação. Primeiro o relatório, depois a minha resposta.
- Corrija UM item por vez, começando pelos CRÍTICOS, depois ALTOS, MÉDIOS e BAIXOS.
- Para cada item, mostre o que vai mudar, espere o meu OK, aplique e só então passe para o próximo.
- Se uma correção depender de algo fora do código (trocar chave, ativar regra no painel do banco, configurar o segredo do webhook), me explique o passo a passo para eu fazer no painel.

COMO TESTAR
Ao final, para cada correção aplicada, me diga como testar no meu próprio app, em ambiente local ou de teste, nunca em produção. Exemplo do formato: "entre com um usuário comum e tente abrir a página de admin; o esperado é ser bloqueado".

CHECKLIST PARA ANTES DE PUBLICAR
Por último, me entregue um checklist curto, um item por ponto (os 14), em forma de pergunta de sim ou não, para eu rodar de novo antes de cada publicação.

Esta auditoria ajuda a achar e corrigir falhas comuns. Ela não garante segurança total e não substitui uma revisão profissional quando o app guarda dados sensíveis ou processa pagamentos.`;

const COMO_USAR = [
  "Abra o projeto do seu app no Claude Code, no Cursor ou em outra IA que enxergue os arquivos.",
  "Copie o prompt abaixo e cole no chat.",
  "Leia o relatório com calma, começando pelos itens críticos.",
  "Aprove as correções uma a uma, testando o app depois de cada uma.",
  "Rode o prompt de novo antes de cada publicação.",
];

const AVISO =
  "Use o prompt só no seu próprio projeto e, de preferência, em ambiente local ou de teste.";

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
            Copiar o prompt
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

export default function SegurancaPage() {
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
          <ShieldAlert className="h-4 w-4" />
          Segurança pra quem cria com IA
        </span>
        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          Criou um app com vibe code?{" "}
          <span style={{ color: ACCENT }}>Alguém vai testar estes 14 pontos.</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#999]">
          A IA entrega um app que funciona, mas quase nunca avisa onde ele está aberto. Abaixo
          estão as 14 falhas do vídeo, o que cada uma é e por que é perigosa. Depois, um prompt
          para a sua IA auditar o seu código, ponto por ponto, e te ajudar a corrigir.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
          <ShieldAlert className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
          Os 14 pontos do vídeo
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {PONTOS.map((p, i) => (
            <article
              key={p.nome}
              className="min-w-0 space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-white">
                    &quot;{p.frase}&quot;
                  </p>
                  <p className="text-xs font-medium" style={{ color: ACCENT }}>
                    {p.nome}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#aaa]">{p.oQueE}</p>
              <p className="text-sm leading-relaxed text-[#888]">
                <span className="font-semibold text-[#ccc]">Por que é perigoso: </span>
                {p.perigo}
              </p>
            </article>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed text-[#777]">
          A auditoria ajuda a achar e corrigir as falhas mais comuns. Ela não garante segurança
          total e não substitui uma revisão profissional em app que guarda dados sensíveis ou
          processa pagamentos.
        </p>
      </section>

      <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] px-5 py-4">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[#999]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
          {AVISO}
        </p>
      </section>

      {!unlocked ? (
        <LeadGate
          source="seguranca-page"
          accent={ACCENT}
          buttonTextColor={ACCENT_TEXT}
          title="Receba o prompt de segurança"
          description="Preencha seus dados para liberar o prompt que audita os 14 pontos no seu app."
          contentNote="Você vai liberar: o prompt geral de segurança pronto para copiar, que revisa os 14 pontos no seu código, devolve um relatório por gravidade e te guia nas correções uma por vez."
          buttonLabel="Liberar o prompt"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <Lightbulb className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              Como usar
            </h2>
            <ol className="space-y-3">
              {COMO_USAR.map((passo, i) => (
                <li
                  key={passo}
                  className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                    style={{ backgroundColor: `${ACCENT}26`, color: ACCENT }}
                  >
                    {i + 1}
                  </span>
                  <p className="min-w-0 text-sm leading-relaxed text-[#bbb]">{passo}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
              <ShieldCheck className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
              O prompt geral de segurança
            </h2>
            <p className="text-sm leading-relaxed text-[#999]">
              Ele audita os 14 pontos no seu código, devolve um relatório com gravidade, arquivo e
              linha, e só corrige o que você aprovar, um item por vez. No fim, te diz como testar
              cada correção e entrega um checklist para rodar antes de publicar.
            </p>
            <div className="space-y-2">
              <CopyButton text={PROMPT} />
              <div className="overflow-x-auto rounded-xl border border-[#2a2a2e] bg-[#0e0e10] p-4">
                <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-[#ccc]">
                  {PROMPT}
                </pre>
              </div>
            </div>
          </section>
        </div>
      )}

      <SalesCta utmContent="seguranca" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
