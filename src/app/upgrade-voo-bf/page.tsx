"use client";

import { IscaBfPage, type IscaConfig } from "@/components/isca-bf-page";

const CFG: IscaConfig = {
  slug: "upgrade-voo-bf",
  badge: "ChatGPT + voo",
  titleBefore: "Peça ao ChatGPT para tentar o ",
  titleAccent: "upgrade do seu voo",
  titleAfter: " para a primeira classe",
  intro: "Três prompts, na ordem: mapear o que você tem, checar a primeira classe e ir atrás do upgrade.",
  promoAfter: [1, 2],
  blocks: [
    {
      type: "steps",
      title: "Antes de começar",
      items: [
        {
          title: "Abra o ChatGPT e troque para o modo work",
          text: "No topo da tela, troque de chat para work. Depois comece um chat novo e use os 3 prompts abaixo, na ordem.",
        },
      ],
    },
    {
      type: "prompts",
      title: "Os 3 prompts",
      intro: "Complete o que está entre colchetes. Use os prompts 2 e 3 no mesmo chat do prompt 1.",
      items: [
        {
          title: "1. Mapear suas moedas de upgrade",
          note: "O ChatGPT mostra o que você já tem para este voo.",
          prompt:
            "Minha companhia aérea é [COMPANHIA] e o código de confirmação é [CÓDIGO]. Me faça todas as perguntas de que precisar sobre meus cartões de crédito, minhas milhas e minhas associações, e mapeie toda moeda de upgrade que eu tenho para este voo exato.",
        },
        {
          title: "2. Checar a primeira classe",
          note: "Do grátis ao mais barato.",
          prompt:
            "Agora procure o meu voo exato, veja o quanto a primeira classe está vazia e me diga todas as formas de chegar lá, ordenadas do grátis ao mais barato.",
        },
      ],
    },
    {
      type: "prompts",
      items: [
        {
          title: "3. Ir atrás do upgrade",
          note: "Milhas, lance ou lista de upgrade.",
          prompt:
            "Agora consiga o upgrade para mim: use minhas milhas se a conta valer a pena e dê o lance de upgrade no melhor número, ou me coloque na lista de upgrade agora mesmo.",
        },
      ],
    },
    {
      type: "notice",
      label: "Cuidados:",
      text: "não cole senha nem dados de cartão no chat, e confira tudo com a companhia aérea. O modo Work é um recurso do ChatGPT descrito na ajuda da OpenAI. Que o ChatGPT consiga agir no site da companhia aérea e conseguir o upgrade vem do vídeo de referência, sem documentação oficial, e o resultado não é garantido.",
    },
  ],
};

export default function Page() {
  return <IscaBfPage cfg={CFG} />;
}
