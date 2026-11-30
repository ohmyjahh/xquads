import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Árvore genealógica com IA",
  description: "Quatro prompts para descobrir sua árvore genealógica.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
