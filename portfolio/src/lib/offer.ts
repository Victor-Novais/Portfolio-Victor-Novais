/** Pacotes e preços (aprovados pelo Victor). O que cada um inclui pode ser ajustado aqui. */

export type Plan = {
  id: string;
  name: string;
  price: string;
  period?: string;
  pitch: string;
  includes: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "landing",
    name: "Landing page",
    price: "R$ 1.200",
    pitch: "Uma página feita para uma coisa só: fazer o cliente chamar você.",
    includes: [
      "Texto escrito junto com você",
      "WhatsApp com mensagem pronta em cada botão",
      "Pensada primeiro para o celular",
      "SEO básico e imagem de compartilhamento",
      "Medição de cliques (Google Analytics e Pixel)",
    ],
  },
  {
    id: "site",
    name: "Site completo",
    price: "R$ 2.500",
    pitch: "Para quem tem mais de um serviço e precisa contar a história inteira.",
    includes: [
      "Tudo da landing page",
      "Páginas de serviços, sobre e portfólio",
      "Perguntas frequentes com SEO",
      "Política de privacidade (LGPD)",
      "Testes automatizados antes de ir ao ar",
    ],
    featured: true,
  },
  {
    id: "redesign",
    name: "Redesign",
    price: "R$ 1.500",
    pitch: "Você já tem site, mas ele é lento, datado ou não traz ninguém.",
    includes: [
      "Diagnóstico de velocidade, acessibilidade e conversão",
      "Análise do seu nicho e da concorrência",
      "Nova versão mantendo o seu conteúdo",
      "Relatório antes × depois com números",
    ],
  },
  {
    id: "manutencao",
    name: "Manutenção",
    price: "R$ 150",
    period: "/mês",
    pitch: "Seu site sempre no ar, atualizado e com alguém para chamar.",
    includes: ["Ajustes de texto e imagens", "Atualizações de segurança", "Monitoramento de site no ar", "Atendimento direto pelo WhatsApp"],
  },
];

export const STEPS = [
  { title: "Entendo o seu nicho", text: "Quem compra de você, o que faz a pessoa decidir e quanto custa no seu mercado." },
  { title: "Diagnóstico", text: "Se você já tem site: velocidade, acessibilidade e onde ele perde clientes, em números." },
  { title: "Design com referência", text: "Um visual com a sua cara, inspirado em estúdios premiados, não em template." },
  { title: "Caminho até o WhatsApp", text: "Cada botão leva uma mensagem pronta, para você saber o que o cliente quer antes de responder." },
  { title: "Testado antes de ir ao ar", text: "Testes automáticos no celular e no computador, e o relatório de velocidade na sua mão." },
];

export const NICHES = [
  "Contabilidade",
  "Videomakers",
  "Fitness",
  "Saúde",
  "Beleza e estética",
  "Advocacia",
  "Comércio local",
  "Eventos",
  "Profissionais liberais",
];

export const FAQ = [
  {
    q: "Quanto custa um site?",
    a: "Landing page a partir de R$ 1.200, site completo a partir de R$ 2.500, redesign a partir de R$ 1.500 e manutenção a partir de R$ 150 por mês. O valor final depende do que o seu negócio precisa, e eu te passo antes de começar.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "Depende do tamanho do projeto. Eu te passo o prazo junto com o orçamento, antes de você fechar.",
  },
  {
    q: "Preciso ter domínio e hospedagem?",
    a: "Não. Eu te ajudo a registrar o domínio e coloco o site no ar. Se você já tiver, a gente usa o seu.",
  },
  {
    q: "Você escreve os textos?",
    a: "Sim. A gente conversa sobre o seu negócio e eu escrevo os textos pensando em quem vai ler: o seu cliente.",
  },
  {
    q: "E se eu quiser mudar algo depois?",
    a: "Ajustes depois da entrega são combinados no orçamento. Se preferir não se preocupar com isso, a manutenção mensal cobre.",
  },
  {
    q: "Você atende fora de Salvador?",
    a: "Sim. Todo o processo funciona online, pelo WhatsApp e por chamada de vídeo.",
  },
];
