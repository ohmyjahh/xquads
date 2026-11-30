import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "+50 códigos de produtividade",
  description: "Biblioteca de códigos de produtividade.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
