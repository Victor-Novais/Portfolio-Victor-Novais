/** Cases reais, com números medidos (Lighthouse e build) durante os redesigns de dezembro de 2026. */

/** label: em linguagem de cliente. tech: o nome técnico, em letra pequena, para quem quiser conferir. */
export type Metric = { label: string; tech?: string; before: string; after: string };

export type Case = {
  slug: string;
  client: string;
  niche: string;
  kind: "Redesign" | "Landing page" | "Site completo";
  year: string;
  url: string;
  repo: string;
  summary: string;
  /** O resultado em uma frase curta, no card da home. */
  highlight: string;
  headline: string;
  problem: string[];
  solution: string[];
  metrics: Metric[];
  stack: string[];
  tone: "light" | "dark";
};

export const CASES: Case[] = [
  {
    slug: "midias-porvickk",
    client: "Mídias por Vickk",
    niche: "Storymaker de eventos e reels para negócios",
    kind: "Redesign",
    year: "2026",
    url: "https://midias-porvickk.vercel.app",
    repo: "https://github.com/Victor-Novais/midias-porvickk",
    summary: "Portfólio de vídeo que carregava 65 MB virou um site de 2,4 MB que separa noivas de empresas.",
    highlight: "27 vezes mais leve",
    headline: "De 65 MB para 2,4 MB, e duas portas para dois tipos de cliente.",
    problem: [
      "A página baixava 65,7 MB ao abrir: 5 vídeos em autoplay ao mesmo tempo.",
      "Dois vídeos em HEVC não tocavam no Firefox nem em boa parte dos Androids.",
      "Eventos e conteúdo para empresas misturados, sem dizer para quem era cada coisa.",
      "Um único botão genérico de orçamento: a Vickk recebia \"oi\" sem data, evento nem cidade.",
    ],
    solution: [
      "Todos os vídeos recodificados em H.264, com previews de 8 s que só carregam quando aparecem.",
      "Hero com duas portas: \"Tenho um evento\" e \"Tenho um negócio\".",
      "Player em tela cheia estilo Stories, com botão \"Quero assim no meu evento\" em cada vídeo.",
      "Formulário-relâmpago que abre o WhatsApp com tipo de evento, data e cidade.",
    ],
    metrics: [
      { label: "Quanto o celular baixa para abrir o site", tech: "peso da página", before: "65,7 MB", after: "2,4 MB (27× menos)" },
      { label: "Vídeos que não abriam em parte dos celulares", tech: "HEVC → H.264", before: "2", after: "nenhum" },
      { label: "Nota no teste do Google, no computador", tech: "Lighthouse desktop", before: "não medido", after: "100 em todos os critérios" },
      { label: "Fácil de usar para quem tem baixa visão ou usa leitor de tela", tech: "acessibilidade, celular", before: "91", after: "100" },
      { label: "Preparado para aparecer no Google", tech: "SEO, celular", before: "92", after: "100" },
    ],
    stack: ["React", "Vite", "Tailwind", "FFmpeg", "Playwright"],
    tone: "dark",
  },
  {
    slug: "camile-novais",
    client: "Camile Novais",
    niche: "Declaração de Imposto de Renda · Bahia",
    kind: "Redesign",
    year: "2026",
    url: "https://camile-novais.vercel.app",
    repo: "https://github.com/Victor-Novais/camile-novais",
    summary: "Landing com cara de template virou uma página que pergunta \"Preciso declarar?\" e manda a resposta pro WhatsApp.",
    highlight: "Cliente chega com a resposta pronta",
    headline: "Um quiz de 3 perguntas que entrega o cliente pronto no WhatsApp.",
    problem: [
      "Título genérico que servia para qualquer profissão, sem urgência nem prova.",
      "Endereço canônico apontando para um domínio que não existia mais.",
      "Rosa do texto reprovando no contraste e menu inexistente no celular.",
      "149 KB de JavaScript para uma página estática.",
    ],
    solution: [
      "Hero orientado a resultado: \"Seu Imposto de Renda feito do jeito certo.\"",
      "Quiz \"Preciso declarar?\" que monta a mensagem com as respostas.",
      "Cada serviço com o seu próprio botão e mensagem de WhatsApp.",
      "HTML pré-renderizado, paleta AA e testes automatizados no celular e no desktop.",
    ],
    metrics: [
      { label: "Botões que levam ao WhatsApp com a mensagem pronta", before: "nenhum", after: "todos" },
      { label: "Endereço que o Google usava para achar o site", tech: "canonical", before: "fora do ar", after: "corrigido" },
      { label: "Textos difíceis de ler por falta de contraste", tech: "WCAG AA", before: "3 ou mais", after: "nenhum" },
      { label: "Nota no teste do Google, no celular", tech: "Lighthouse mobile", before: "não medido", after: "97 em velocidade, 100 no resto" },
      { label: "Nota no teste do Google, no computador", tech: "Lighthouse desktop", before: "não medido", after: "100 em todos os critérios" },
    ],
    stack: ["React", "Vite", "Tailwind", "Playwright"],
    tone: "light",
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);

export const shot = (slug: string, which: "antes" | "depois", size: "lg" | "sm" | "mobile" = "lg") =>
  `/cases/${slug}-${which}${size === "lg" ? "" : `-${size}`}.webp`;
