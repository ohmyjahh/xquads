"use client";

import { IscaBfPage, type IscaConfig } from "@/components/isca-bf-page";

const CFG: IscaConfig = {
  slug: "editar-video-ia-bf",
  badge: "Editing Room da Higgsfield",
  titleBefore: "Troque ",
  titleAccent: "ângulo, luz e cenário",
  titleAfter: " depois de gravar",
  intro: "A Editing Room é uma ferramenta da Higgsfield para editar o seu próprio vídeo com IA, direto na timeline.",
  promoAfter: [0, 1],
  blocks: [
    {
      type: "steps",
      title: "Passo a passo",
      items: [
        { title: "Escolha um momento do vídeo", text: "Abra o seu vídeo na Editing Room e escolha o momento (um plano da cena) que você quer mudar." },
        { title: "Escolha uma ferramenta", text: "Selecione a ferramenta para o que quer trocar: ângulo, movimento de câmera, luz, objetos ou o cenário." },
        { title: "Selecione o preset", text: "Escolha o preset da ferramenta." },
        { title: "Gere a nova versão", text: "Deixe a ferramenta gerar a nova versão do plano e confira o resultado." },
      ],
    },
    {
      type: "link",
      title: "Ferramenta oficial",
      text: "A Editing Room é um produto da Higgsfield, uma empresa de terceiros. Planos e condições ficam no site oficial.",
      label: "Abrir a Editing Room",
      href: "https://higgsfield.ai/editing-room",
    },
    {
      type: "notice",
      label: "Fonte:",
      text: "o changelog da Higgsfield de 20/11/2026 descreve a Editing Room como um editor de vídeo para trocar pessoa, ângulo, local, movimento de câmera ou luz de qualquer momento do seu vídeo. Os passos acima seguem o vídeo de referência.",
    },
  ],
};

export default function Page() {
  return <IscaBfPage cfg={CFG} />;
}
