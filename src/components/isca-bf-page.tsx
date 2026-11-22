"use client";

import { Fragment, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, ShieldAlert, Terminal } from "lucide-react";
import {
  BlackBoxBlock,
  BlackBoxPromos,
  BlackBoxTopBar,
  type BlackBoxBlockVariant,
} from "@/components/black-box-promos";

const ACCENT = "#D9962B";
const MUTED = "#B9AD9B";
const CARD = "#15100A";
const LINE = "rgba(239,230,214,0.12)";

export type IscaStep = { title: string; text: string };
export type IscaBlock =
  | { type: "steps"; title: string; items: IscaStep[] }
  | { type: "prompts"; title?: string; intro?: string; items: { cmd?: string; title: string; note?: string; prompt: string }[] }
  | { type: "link"; title: string; text: string; label: string; href: string }
  | { type: "download"; title: string; text: string; label: string; href: string }
  | { type: "notice"; label: string; text: string };

export type IscaConfig = {
  slug: string;
  badge: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  intro: string;
  blocks: IscaBlock[];
  /** Índices dos blocos depois dos quais entra um card da Black Box (3 no total; o último entra antes do rodapé). */
  promoAfter: [number, number];
};

const PROMO_VARIANTS: BlackBoxBlockVariant[] = ["grupo", "desconto", "contagem"];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(true);
    }
  };
  return (
    <div className="shrink-0">
      <button
        type="button"
        onClick={copy}
        className="rounded-md border px-3 py-2 text-xs font-semibold"
        style={{ borderColor: "rgba(217,150,43,0.35)", backgroundColor: "rgba(217,150,43,0.08)", color: ACCENT }}
      >
        {copied ? (
          <>
            <Check className="mr-1 inline h-3.5 w-3.5" /> Copiado
          </>
        ) : (
          <>
            <Copy className="mr-1 inline h-3.5 w-3.5" /> Copiar
          </>
        )}
      </button>
      {error && (
        <p className="mt-1 max-w-[10rem] text-[10px]" style={{ color: ACCENT }}>
          Não deu para copiar. Selecione o texto e copie manualmente.
        </p>
      )}
    </div>
  );
}

function renderBlock(b: IscaBlock) {
  if (b.type === "steps") {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-bold">{b.title}</h2>
        {b.items.map((s, i) => (
          <article key={s.title} className="flex gap-4 rounded-xl border p-5" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <b
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs"
              style={{ backgroundColor: "rgba(217,150,43,0.12)", color: ACCENT }}
            >
              {i + 1}
            </b>
            <div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm" style={{ color: MUTED }}>
                {s.text}
              </p>
            </div>
          </article>
        ))}
      </section>
    );
  }
  if (b.type === "prompts") {
    return (
      <section className="space-y-3">
        {b.title && <h2 className="text-xl font-bold">{b.title}</h2>}
        {b.intro && (
          <p className="text-sm" style={{ color: MUTED }}>
            {b.intro}
          </p>
        )}
        {b.items.map((p) => (
          <article key={p.title} className="rounded-xl border p-5" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {p.cmd && (
                  <code className="text-sm font-semibold" style={{ color: ACCENT }}>
                    {p.cmd}
                  </code>
                )}
                <h3 className="font-semibold">{p.title}</h3>
                {p.note && (
                  <p className="mt-1 text-xs" style={{ color: MUTED }}>
                    {p.note}
                  </p>
                )}
              </div>
              <CopyButton text={p.prompt} />
            </div>
            <pre
              className="mt-3 whitespace-pre-wrap break-words rounded-lg border p-4 font-mono text-xs leading-relaxed"
              style={{ borderColor: LINE, backgroundColor: "#0A0703", color: "#d8d2c6" }}
            >
              {p.prompt}
            </pre>
          </article>
        ))}
      </section>
    );
  }
  if (b.type === "link" || b.type === "download") {
    const isDownload = b.type === "download";
    return (
      <section className="rounded-xl border p-5" style={{ backgroundColor: CARD, borderColor: LINE }}>
        <h2 className="text-xl font-bold">{b.title}</h2>
        <p className="mt-1 text-sm" style={{ color: MUTED }}>
          {b.text}
        </p>
        <a
          href={b.href}
          {...(isDownload ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
          className="mt-4 inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-bold"
          style={{ backgroundColor: ACCENT, color: "#1a1204" }}
        >
          {isDownload ? <Download className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          {b.label}
        </a>
      </section>
    );
  }
  return (
    <section className="flex gap-3 border-l-2 p-4 text-sm" style={{ borderColor: ACCENT, backgroundColor: "rgba(217,150,43,0.06)", color: MUTED }}>
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} />
      <div>
        <b style={{ color: ACCENT }}>{b.label}</b> {b.text}
      </div>
    </section>
  );
}

export function IscaBfPage({ cfg }: { cfg: IscaConfig }) {
  const promoAt = [cfg.promoAfter[0], cfg.promoAfter[1], cfg.blocks.length - 1];
  return (
    <div className="min-h-screen pb-36 md:pb-20" style={{ backgroundColor: "#121214", color: "#FAFAFA" }}>
      <BlackBoxTopBar slug={cfg.slug} />
      <div className="mx-auto max-w-3xl space-y-8 px-4 pt-20">
        <header className="space-y-3 pt-4 text-center">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
            style={{ borderColor: "rgba(217,150,43,0.4)", backgroundColor: "rgba(217,150,43,0.1)", color: ACCENT }}
          >
            <Terminal className="h-3.5 w-3.5" />
            {cfg.badge}
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {cfg.titleBefore}
            <span style={{ color: ACCENT }}>{cfg.titleAccent}</span>
            {cfg.titleAfter}
          </h1>
          <p className="mx-auto max-w-xl leading-relaxed" style={{ color: MUTED }}>
            {cfg.intro}
          </p>
        </header>

        {cfg.blocks.map((b, i) => {
          const promoIdx = promoAt.indexOf(i);
          return (
            <Fragment key={i}>
              {renderBlock(b)}
              {promoIdx >= 0 && <BlackBoxBlock slug={cfg.slug} variant={PROMO_VARIANTS[promoIdx]} />}
            </Fragment>
          );
        })}

        <p className="text-center text-xs" style={{ color: "rgba(250,250,250,0.45)" }}>
          Feito por <span style={{ color: ACCENT }}>@rafa.grandi</span>
        </p>
      </div>
      <BlackBoxPromos slug={cfg.slug} />
    </div>
  );
}
