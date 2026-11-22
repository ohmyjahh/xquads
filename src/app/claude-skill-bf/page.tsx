"use client";

import { IscaBfPage, type IscaConfig } from "@/components/isca-bf-page";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const CFG: IscaConfig = {
  slug: "claude-skill-bf",
  badge: "Skill para o Claude",
  titleBefore: "Peça ao Claude uma ",
  titleAccent: "animação stickman",
  titleAfter: " pronta em código",
  intro: "Uma skill que ensina o Claude a criar animações curtas de bonequinho, do roteiro ao vídeo.",
  promoAfter: [1, 3],
  blocks: [
    {
      type: "download",
      title: "Baixe a skill",
      text: "Arquivo stickman-animation.zip, pronto para enviar ao Claude. Traz as instruções, o núcleo da animação e um duelo de exemplo de 6 segundos.",
      label: "Baixar stickman-animation.zip",
      href: `${BASE}/skills/stickman-animation.zip`,
    },
    {
      type: "steps",
      title: "Como usar",
      items: [
        {
          title: "Envie a skill ao Claude",
          text: "No claude.ai, abra as Configurações, procure a área de Skills e envie o .zip (o nome exato do menu pode variar, e a área pode pedir que a execução de código esteja ligada). No Claude Code, copie a pasta stickman-animation para ~/.claude/skills/.",
        },
        {
          title: "Peça a animação",
          text: "Abra um chat novo e peça a animação que você quer, por exemplo com o modelo abaixo. O Claude escolhe a skill pela descrição.",
        },
        {
          title: "Veja e grave o resultado",
          text: "A animação sai em HTML, que abre no navegador e grava um vídeo .webm, ou em Remotion, que renderiza um .mp4.",
        },
      ],
    },
    {
      type: "prompts",
      items: [
        {
          title: "Modelo de pedido",
          note: "Troque a ação e o final pelo que você quiser.",
          prompt: "Faz uma animação de stickman de 6 segundos: dois bonecos lutando, o preto vence.",
        },
      ],
    },
    {
      type: "link",
      title: "Veja o exemplo",
      text: "Vídeo do duelo de exemplo que vem na skill (6 segundos, 1080x1920).",
      label: "Abrir o vídeo de exemplo",
      href: `${BASE}/skills/exemplo-stickman-duel.mp4`,
    },
    {
      type: "link",
      title: "Quer conectar a Higgsfield ao Claude?",
      text: "No vídeo de referência, a Higgsfield é conectada ao Claude. Esta skill monta a animação em código e não depende dela. A página oficial explica como conectar e avisa que é preciso assinatura ativa e que as gerações gastam créditos.",
      label: "Abrir a página oficial da Higgsfield",
      href: "https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent",
    },
    {
      type: "notice",
      label: "Importante:",
      text: "o resultado depende do seu pedido e do que o Claude gerar. Segundo o vídeo de referência, uma animação foi feita em um único chat com um único prompt, sem garantia de que o seu saia igual.",
    },
  ],
};

export default function Page() {
  return <IscaBfPage cfg={CFG} />;
}
