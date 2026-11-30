"use client";

import { useState, useSyncExternalStore } from "react";
import { FlaskConical, CheckCircle2 } from "lucide-react";
import { LeadGate } from "@/components/lead-gate";
import { hasCapturedLead } from "@/hooks/use-copy-with-lead";
import { SalesCta } from "@/components/sales-cta";

const ACCENT = "#38BDF8";

export default function TesteOutroPcPage() {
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
          <FlaskConical className="h-4 w-4" />
          Página de teste
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
          Teste do fluxo{" "}
          <span style={{ color: ACCENT }}>em outro computador</span>
        </h1>
        <p className="mx-auto max-w-xl text-lg text-[#999] leading-relaxed">
          Esta página existe só para confirmar que dá para criar, validar e publicar iscas a partir de
          outra máquina, seguindo o mesmo padrão das demais.
        </p>
      </header>

      {!unlocked ? (
        <LeadGate
          source="testeoutropc-page"
          accent={ACCENT}
          buttonTextColor="#04202e"
          title="Receba o acesso ao teste"
          description="Preencha seus dados para liberar o conteúdo de teste."
          contentNote="Você vai liberar: uma mensagem de confirmação do fluxo."
          buttonLabel="Liberar o acesso"
          onUnlock={() => setFormUnlocked(true)}
        />
      ) : (
        <section className="rounded-xl border border-[#2a2a2e] bg-[#1a1a1d] p-5">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
            <CheckCircle2 className="h-6 w-6" style={{ color: ACCENT }} />
            Fluxo funcionando
          </h2>
          <p className="mt-2 text-[#999] leading-relaxed">
            Se você está vendo isto, o formulário, o gate e a página seguiram o padrão. Este conteúdo é
            apenas um teste.
          </p>
        </section>
      )}

      <SalesCta utmContent="testeoutropc" />
      <p className="text-center text-xs text-[#555]">
        Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
      </p>
    </div>
  );
}
