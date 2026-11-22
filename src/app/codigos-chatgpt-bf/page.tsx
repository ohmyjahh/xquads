"use client";

import { IscaBfPage, type IscaConfig } from "@/components/isca-bf-page";

const tail = "Faça até 3 perguntas se faltar informação.";

const CFG: IscaConfig = {
  slug: "codigos-chatgpt-bf",
  badge: "Códigos para o ChatGPT",
  titleBefore: "6 códigos ",
  titleAccent: "\"/\"",
  titleAfter: " para criar marca, fotos e vídeos com o ChatGPT",
  intro: "Suba a imagem do seu produto, cole o código e complete os campos entre colchetes.",
  promoAfter: [1, 2],
  blocks: [
    {
      type: "notice",
      label: "Importante:",
      text: "são atalhos-modelo para prompts, não comandos nativos do ChatGPT. O resultado depende do seu produto, da imagem e das suas respostas.",
    },
    {
      type: "prompts",
      title: "Os 6 códigos",
      intro: "Cada código abaixo tem um texto pronto para copiar. Anexe a imagem do produto no chat antes de colar.",
      items: [
        {
          cmd: "/brandkit",
          title: "Marca inteira em volta do produto",
          note: "Logos, cores e embalagem.",
          prompt: `/brandkit\n\nCom a imagem do meu produto anexada, crie uma marca inteira em volta dele, com logos, cores e embalagem. Produto: [PRODUTO]. Estilo: [ESTILO]. ${tail}`,
        },
        {
          cmd: "/amazon listing",
          title: "Fotos para vender online",
          note: "Todas as fotos do anúncio, com as fotos de destaque.",
          prompt: `/amazon listing\n\nCom a imagem do meu produto anexada, crie todas as fotos de que preciso para vender online, incluindo as fotos de destaque. Produto: [PRODUTO]. Diferenciais para destacar: [DIFERENCIAIS]. ${tail}`,
        },
        {
          cmd: "/carousel",
          title: "Carrossel de anúncio para o Instagram",
          note: "Pronto para postar.",
          prompt: `/carousel\n\nTransforme o meu produto em um anúncio de carrossel de Instagram pronto para postar. Produto: [PRODUTO]. Público: [PÚBLICO]. Número de slides: [NÚMERO]. ${tail}`,
        },
        {
          cmd: "/billboard video",
          title: "Produto saltando de um outdoor 3D",
          note: "Usa o plugin da Higgsfield no ChatGPT. Ele exige assinatura ativa na Higgsfield e gasta créditos da sua conta.",
          prompt: `/billboard video\n\nCom o plugin da Higgsfield conectado, crie um vídeo do meu produto saltando para fora de um outdoor 3D gigante. Produto: [PRODUTO]. ${tail}`,
        },
      ],
    },
    {
      type: "prompts",
      items: [
        {
          cmd: "/product launch",
          title: "Vídeo de lançamento estilo Apple",
          note: "Revela o produto.",
          prompt: `/product launch\n\nCrie um vídeo de lançamento em estilo Apple revelando o meu produto. Produto: [PRODUTO]. Tom: [TOM]. ${tail}`,
        },
        {
          cmd: "/hands-on",
          title: "Vídeo de pessoas usando o produto",
          note: "Para mostrar como funciona.",
          prompt: `/hands-on\n\nCrie um vídeo de pessoas usando o meu produto de verdade, para que vejam exatamente como ele funciona. Produto: [PRODUTO]. Como ele é usado: [USO]. ${tail}`,
        },
      ],
    },
    {
      type: "link",
      title: "Plugin da Higgsfield no ChatGPT",
      text: "O /billboard video usa o plugin da Higgsfield. A página oficial explica como conectar e avisa que é preciso assinatura ativa e que as gerações gastam créditos.",
      label: "Abrir a página oficial da Higgsfield",
      href: "https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent",
    },
  ],
};

export default function Page() {
  return <IscaBfPage cfg={CFG} />;
}
