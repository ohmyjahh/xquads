"use client";

import { useState, useSyncExternalStore } from "react";
import {
  Check,
  Copy,
  Clapperboard,
  ShieldAlert,
  Terminal,
  ListChecks,
  ArrowUpRight,
  AlertTriangle,
  Cpu,
} from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#38BDF8";

const INSTALAR = `git clone https://github.com/Wan-Video/Wan2.2.git
cd Wan2.2
# torch 2.4 ou mais novo. Se o flash_attn falhar, instale os outros pacotes primeiro e ele por último.
pip install -r requirements.txt`;

const BAIXAR = `pip install "huggingface_hub[cli]"
huggingface-cli download Wan-AI/Wan2.2-TI2V-5B --local-dir ./Wan2.2-TI2V-5B`;

const GERAR_5B = `python generate.py --task ti2v-5B --size 1280*704 --ckpt_dir ./Wan2.2-TI2V-5B --offload_model True --convert_model_dtype --t5_cpu --prompt "Um gato de óculos escuros em cima de uma prancha de surfe, câmera lenta, luz dourada do fim de tarde"`;

const GERAR_IMG = `python generate.py --task ti2v-5B --size 1280*704 --ckpt_dir ./Wan2.2-TI2V-5B --offload_model True --convert_model_dtype --t5_cpu --image caminho/da/sua-imagem.jpg --prompt "Descreva o movimento: a câmera se aproxima devagar, o vento move o cabelo"`;

const PROMPT_DIRETOR = `Você é meu diretor de cinema para o modelo de vídeo Wan 2.2. Quero um vídeo de [descreva a ideia em 1 frase] com cerca de 15 segundos.

1. Divida em 3 a 5 cenas curtas (cada uma vira um clipe de poucos segundos).
2. Para cada cena, escreva um prompt em inglês no formato: sujeito + ação, ambiente, ângulo e movimento de câmera, iluminação, estilo visual. Uma ação principal por cena.
3. Mantenha o mesmo personagem, roupa e paleta de cores em todas as cenas (repita essas descrições em cada prompt).
4. Devolva uma tabela: número, prompt, o que deve aparecer no primeiro quadro, e como a cena emenda na seguinte.
Não gere nada ainda: me mostre a tabela para eu aprovar.`;

const PROMPT_EXECUTAR = `Estou na pasta Wan2.2, com o modelo Wan2.2-TI2V-5B já baixado em ./Wan2.2-TI2V-5B.
Pegue os prompts aprovados da tabela e rode, um por vez, o comando:
python generate.py --task ti2v-5B --size 1280*704 --ckpt_dir ./Wan2.2-TI2V-5B --offload_model True --convert_model_dtype --t5_cpu --prompt "<prompt da cena>"
Salve cada saída numa pasta cenas/ com o número da cena. Se der erro de memória (OOM), me mostre o erro e sugira reduzir o --size. Não instale nada nem apague arquivos sem me perguntar.`;

const PROMPT_AJUSTE = `Veja o vídeo da cena [N] (descrevo o resultado: [o que ficou errado]). Reescreva só o prompt dessa cena corrigindo o problema, mantendo personagem, estilo e luz das outras cenas. Dê duas variações.`;

const LINKS = [
  { nome: "Repositório oficial (Wan-Video/Wan2.2)", url: "https://github.com/Wan-Video/Wan2.2", d: "Código, instruções e licença Apache 2.0. Alibaba." },
  { nome: "Modelo TI2V-5B (Hugging Face)", url: "https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B", d: "O modelo menor, texto e imagem para vídeo em 720p, 24 quadros por segundo." },
  { nome: "Modelo T2V-A14B (Hugging Face)", url: "https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B", d: "O modelo grande, texto para vídeo em 480p e 720p." },
  { nome: "Guia oficial do ComfyUI para o Wan 2.2", url: "https://docs.comfy.org/tutorials/video/wan/wan2_2", d: "O jeito visual de rodar, com fluxos prontos." },
];

const HARDWARE = [
  { modelo: "TI2V-5B (o mais leve)", req: "GPU NVIDIA com pelo menos 24 GB de VRAM, como a RTX 4090 (comando do README com offload)", nota: "Texto ou imagem para vídeo, 720p a 24 fps." },
  { modelo: "T2V-A14B e I2V-A14B", req: "GPU única com pelo menos 80 GB de VRAM (README); sem isso, só com técnicas de memória da comunidade", nota: "Mais qualidade, mas fora do alcance de computador comum." },
  { modelo: "Sem placa NVIDIA forte", req: "Nuvem com GPU alugada, Hugging Face Space do 5B (se estiver no ar) ou ferramentas pagas", nota: "O código do README é feito para CUDA (placa NVIDIA)." },
];

const CONFERE = [
  {
    video: "\"A China acabou de matar o Higgsfield\"",
    real: "Opinião. O Wan 2.2 é de julho de 2025, não é lançamento novo, e não há comparação oficial com o Higgsfield. O Higgsfield tem plano Ultra a partir de US$ 129 por mês (blog oficial; muda por país e por cobrança anual).",
  },
  {
    video: "\"Totalmente de graça, direto no seu computador\"",
    real: "O software é grátis (Apache 2.0). Mas rodar bem exige uma placa NVIDIA com 24 GB de memória para o modelo pequeno, e 80 GB para os grandes. Quem não tem isso paga nuvem ou usa versões simplificadas da comunidade.",
  },
  {
    video: "\"Sem créditos, sem limites\"",
    real: "Sem créditos, sim. Sem limites, não: o limite é o seu hardware. Cada clipe leva minutos e os vídeos são curtos (a ordem de poucos segundos por geração).",
  },
  {
    video: "\"Dá para conectar ao Claude e ele vira o seu diretor de cinema\"",
    real: "Não existe conector oficial do Wan para o Claude. O que funciona de verdade: o Claude escreve e organiza as cenas e os prompts e, no Claude Code, roda o comando de geração no seu computador. Os MCPs de terceiros que achei são projetos minúsculos e não testados, por isso não recomendo.",
  },
  {
    video: "\"Mais de 19 mil estrelas no GitHub\"",
    real: "Confere: cerca de 19,8 mil em 14/12/2026. Estrelas medem popularidade, não qualidade.",
  },
];

const AVISOS = [
  "Baixe só dos links oficiais desta página. Existem muitos forks, apps e sites com o nome Wan que não são da Alibaba.",
  "Os pesos dos modelos são grandes (dezenas de gigabytes). Confira o espaço em disco antes de baixar.",
  "Vídeos com rosto ou voz de pessoas reais, sem autorização, podem causar problema legal e de plataforma. Use com cuidado e identifique conteúdo gerado por IA quando a plataforma pedir.",
  "O Claude no Claude Code roda comandos no seu computador. Deixe o modo de aprovação ligado e leia cada comando antes de aceitar.",
  "A qualidade varia: movimentos complexos e mãos podem sair errados, e você vai precisar gerar mais de uma vez.",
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
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2a2a2e] bg-[#1a1a1e] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#38BDF8]/50"
      >
        {estado === "copiado" ? (
          <>
            <Check className="h-3.5 w-3.5" style={{ color: ACCENT }} />
            Copiado!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copiar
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

function Comando({ titulo, nota, code }: { titulo: string; nota?: string; code: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-semibold">{titulo}</h4>
        <CopyButton text={code} />
      </div>
      {nota && <p className="text-sm text-[#999] leading-relaxed">{nota}</p>}
      <div className="overflow-x-auto rounded-lg border border-[#2a2a2e] bg-[#0e0e10] p-4">
        <pre className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[#ccc]">{code}</pre>
      </div>
    </div>
  );
}

export default function Wan22Page() {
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
          <Clapperboard className="h-4 w-4" />
          Wan 2.2 · código aberto · Alibaba
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Vídeo de IA que roda no seu computador,{" "}
          <span style={{ color: ACCENT }}>sem pagar crédito</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Os links oficiais do Wan 2.2, o que seu computador precisa de verdade, o passo a passo de instalação, como usar o
          Claude para dirigir as cenas e prompts prontos para testar hoje.
        </p>
        <p className="mx-auto max-w-xl text-xs text-[#777]">
          O software é grátis, mas precisa de uma placa de vídeo forte. Antes de baixar, veja a tabela de requisitos.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">O que você leva</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Cpu className="h-4 w-4" style={{ color: ACCENT }} />
              Requisitos reais
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Quanta memória de vídeo cada modelo pede, sem enrolar.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Terminal className="h-4 w-4" style={{ color: ACCENT }} />
              Instalação e comandos
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">Do download do modelo ao primeiro vídeo, para copiar.</p>
          </article>
          <article className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Clapperboard className="h-4 w-4" style={{ color: ACCENT }} />
              Claude como diretor
            </h3>
            <p className="mt-1 text-sm text-[#999] leading-relaxed">3 prompts para planejar, rodar e ajustar as cenas.</p>
          </article>
        </div>
      </section>

      {!unlocked ? (
        <LeadGate
          source="wan22-page"
          accent={ACCENT}
          buttonTextColor="#04202e"
          title="Receba o guia do Wan 2.2"
          description="Preencha seus dados para liberar os links, os requisitos e o passo a passo."
          contentNote="Você vai liberar: links oficiais, requisitos de hardware, instalação, como usar o Claude como diretor e os prompts."
          buttonLabel="Liberar o guia"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Links oficiais</h2>
            <div className="grid gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 transition-colors hover:border-[#38BDF8]/50"
                >
                  <span>
                    <span className="block font-semibold">{l.nome}</span>
                    <span className="block text-sm text-[#999]">{l.d}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Cpu className="h-6 w-6" style={{ color: ACCENT }} />
              O que o seu computador precisa
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[#2a2a2e]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1a1a1d] text-[#999]">
                  <tr>
                    <th className="p-3 font-medium">Modelo</th>
                    <th className="p-3 font-medium">O que pede</th>
                    <th className="p-3 font-medium">Observação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2e] text-[#ccc]">
                  {HARDWARE.map((h) => (
                    <tr key={h.modelo}>
                      <td className="p-3 font-semibold">{h.modelo}</td>
                      <td className="p-3">{h.req}</td>
                      <td className="p-3 text-[#999]">{h.nota}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#777]">
              Números do README oficial. Versões reduzidas da comunidade (GGUF, FP8) e o ComfyUI podem rodar em placas menores, mas
              sem garantia de qualidade e de velocidade.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Terminal className="h-6 w-6" style={{ color: ACCENT }} />
              Passo a passo (modelo menor, TI2V-5B)
            </h2>
            <Comando titulo="1. Baixar o código e instalar" nota="Precisa de Python, Git e uma placa NVIDIA com drivers instalados." code={INSTALAR} />
            <Comando titulo="2. Baixar o modelo" nota="São muitos gigabytes. Pode demorar." code={BAIXAR} />
            <Comando
              titulo="3. Gerar o primeiro vídeo a partir de texto"
              nota="É o comando do README, com opções que economizam memória de vídeo. O arquivo sai na pasta do projeto."
              code={GERAR_5B}
            />
            <Comando titulo="4. Animar uma imagem sua" nota="O mesmo modelo anima uma foto, dizendo qual movimento você quer." code={GERAR_IMG} />
            <p className="text-sm text-[#999] leading-relaxed">
              Prefere clicar em vez de digitar comandos? Use o ComfyUI com o guia oficial acima: ele traz fluxos prontos do Wan 2.2.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Clapperboard className="h-6 w-6" style={{ color: ACCENT }} />
              O Claude como diretor, do jeito que funciona
            </h2>
            <p className="text-sm text-[#999] leading-relaxed">
              Não existe um conector oficial do Wan para o Claude. O que você faz é usar o Claude para planejar as cenas e
              escrever os prompts e, no Claude Code, pedir que ele rode o comando no seu computador. Dá o mesmo resultado
              prático, com você aprovando cada passo.
            </p>
            <Comando titulo="Prompt 1: planejar o vídeo em cenas" nota="Cole no Claude (qualquer plano). Ele devolve as cenas para você aprovar." code={PROMPT_DIRETOR} />
            <Comando
              titulo="Prompt 2: gerar as cenas (no Claude Code)"
              nota="Só depois de instalar e baixar o modelo. Deixe a aprovação de comandos ligada."
              code={PROMPT_EXECUTAR}
            />
            <Comando titulo="Prompt 3: corrigir uma cena que saiu errada" code={PROMPT_AJUSTE} />
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ListChecks className="h-6 w-6" style={{ color: ACCENT }} />O que o vídeo diz e o que é verdade
            </h2>
            <div className="space-y-2">
              {CONFERE.map((c) => (
                <div key={c.video} className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm leading-relaxed">
                  <p className="text-[#999]">
                    <span className="font-semibold text-[#ccc]">Vídeo: </span>
                    {c.video}
                  </p>
                  <p className="mt-1 text-[#ccc]">
                    <span className="font-semibold" style={{ color: ACCENT }}>
                      Na prática:{" "}
                    </span>
                    {c.real}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#777]">Dados conferidos em 14/12/2026. Preços e estrelas mudam; confira higgsfield.ai/pricing.</p>
          </section>

          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <ShieldAlert className="h-6 w-6" style={{ color: ACCENT }} />
              Cuidados
            </h2>
            <ul className="space-y-2 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#ccc]">
              {AVISOS.map((a) => (
                <li key={a} className="flex gap-2 leading-relaxed">
                  <span style={{ color: ACCENT }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex gap-3 rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-4 text-sm text-[#999]">
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: ACCENT }} />
            <p>
              Eu li o README e a documentação oficiais e copiei os comandos deles, mas não rodei o Wan 2.2 aqui. O resultado
              depende do seu hardware. Dados conferidos em 14/12/2026.
            </p>
          </div>
        </div>
      )}

      <SalesCta utmContent="wan22" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
