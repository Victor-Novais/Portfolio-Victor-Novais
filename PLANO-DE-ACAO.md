# Novais · Portfólio · Plano de Ação de Redesign

> **Objetivo:** transformar o portfólio de "currículo de estudante" em **a máquina de vendas da Novais**: o site que faz um dono de negócio pensar *"eu quero um desses"* e chamar no WhatsApp.
> **Base:** as 5 referências, a análise do nicho (dev freelancer que vende sites para pequenos negócios), auditoria do código e do site publicado (portfolio-victor-novais.vercel.app) e os **dois cases reais que acabamos de entregar** (Camile Novais e Mídias por Vickk).

---

## 1. O nicho: quem compra de você e por quê

### 1.1 Você não vende "desenvolvimento full-stack". Você vende clientes
O público que paga a Novais **não é recrutador de tech**. É o profissional que vive do próprio trabalho: contadora, videomaker, personal, clínica de estética, dentista, loja de bairro. Essa pessoa:
- **Não sabe o que é React, Node ou SQL**, e não se importa. Os ícones de tecnologia não vendem nada para ela.
- Compra **resultado**: "mais gente me chamando no WhatsApp", "parecer profissional", "parar de perder cliente para o concorrente".
- Decide vendo **trabalhos parecidos com o negócio dela**, um **preço que cabe no bolso** e **alguém de confiança**, que é você, uma pessoa, não uma agência.
- Chega pelo **Instagram (@novais_.dev)**, por **indicação** ou pelo **crédito "Site por Novais"** no rodapé dos sites de clientes. Quase sempre pelo **celular**.

### 1.2 Mercado e preço (Brasil, 2026)
- Guias de preço de 2026 colocam a landing page de pequeno negócio feita por freelancer entre **R$ 500 e R$ 3.000**, com projetos de pequenas empresas citados até cerca de **R$ 3.300** e freelancer júnior entre **R$ 1.500 e R$ 4.000** por projeto pequeno ([Big Data University](https://bigdatauniversity.com.br/quanto-cobrar-por-uma-landing-page-2026.md), [Jobrise](https://jobrise.io/pt/blog/freelance-developer-brasil-2026-precos/), [Nuvemshop](https://www.nuvemshop.com.br/blog/quanto-cobrar-por-um-site/)). *(São blogs do setor; use como referência, não como regra.)*
- O que mais pesa no preço: escopo, **copy incluída**, integrações (WhatsApp, Pixel, Analytics) e **manutenção mensal**.
- Guias de portfólio freelancer concordam em três pontos ([Webflow](https://webflow.com/blog/freelance-portfolio), [Twine](https://www.twine.net/blog/best-freelance-developer-portfolio-examples/), [Contra](https://contra.com/p/vPNlYmOB-smart-pricing-for-freelance-web-developers-how-to-charge-your-worth-in-2025)):
  1. **3 a 5 cases com problema → solução → resultado medido** valem mais que qualquer lista de skills;
  2. **"A partir de R$ X"** filtra curiosos e atrai quem pode pagar;
  3. **Pacotes + recorrência** (manutenção, ajustes, relatório) estabilizam a renda.

### 1.3 Sua vantagem real (e que ninguém no seu mercado mostra)
Você tem um **método** que acabamos de executar duas vezes:
1. **Análise do nicho** do cliente (quem compra, o que decide, quanto custa no mercado);
2. **Diagnóstico** do site atual (Lighthouse, peso, contraste, conversão);
3. **Design com referências de agências premiadas**, adaptado ao cliente;
4. **Conversão no WhatsApp** com mensagem pronta por origem (quiz, formulário-relâmpago);
5. **Performance e testes automatizados** antes de entregar.

E tem **números reais** para provar:

| Case | Antes | Depois |
|---|---|---|
| **Mídias por Vickk** | 65,7 MB para abrir · Lighthouse mobile 81/91/96/92 · 2 vídeos que não tocavam | **2,4 MB** · desktop **100/100/100/100** · mobile A11y/BP/SEO 100 |
| **Camile Novais** | 149 KB de JS · canonical apontando para domínio morto · 3+ cores reprovando contraste | **85 KB** · mobile **97/100/100/100** · desktop 100 · CLS 0 |

**Isso é o que o portfólio tem que vender.** Hoje ele mostra o Mídias por Vick *antigo* (o de 65 MB) como "projeto destaque".

---

## 2. O que levar de cada referência

O portfólio da Novais precisa ser **o melhor dos três sites**, porque é a prova viva do que você faz. Ele também precisa ter um mundo visual **diferente** dos clientes (Camile é editorial claro e rosé; Vickk é cinema escuro e laranja).

| Referência | O que levar para a Novais |
|---|---|
| **metic.** | **É o seu espelho**: "estúdio de uma pessoa só, design e código". Levar a **franqueza** ("Você fala com quem faz"), **preços "a partir de"**, cards de serviço expansíveis, a lista de princípios ("Sem construtor de sites. Código feito à mão. Uma pessoa, do início ao pós-lançamento") e o **botão "Start a project"** com ícone circular. |
| **Instrument** | **Grade de cases** com tags e **filtro em pílulas** (Landing · Site · Redesign · Portfólio), tipografia gigante sangrando a largura, **faixa de "clientes"** (aqui: os nichos atendidos) e rodapé em colunas. |
| **TinyWins** | **Faixa de provas no hero** como "357% average client value growth" → **"65 MB → 2,4 MB · Lighthouse 100 · 2 sites entregues em 2026"**. Lista numerada de serviços que acende no scroll. |
| **Biograph** | **Planos lado a lado** (Landing / Site completo / Manutenção mensal), FAQ limpo, CTA final sobre imagem. |
| **Freshman** | **Marquee de trabalhos** com miniatura e nome, e assinatura grande no rodapé. |

**Interação-assinatura (como a lupa do metic):** um **slider "antes × depois"** arrastável no hero, mostrando o site antigo do cliente e o novo lado a lado, com os números embaixo. Em segundos o visitante **vê** a transformação. Nada vende melhor.

**Isca de leads (o diferencial que gera conversas):** **"Teste o seu site"**. O visitante cola o endereço do site dele, a página consulta a **API pública do PageSpeed Insights** e mostra nota, peso e LCP, com o diagnóstico em português ("seu site leva 7 s para aparecer no celular; metade das pessoas desiste antes disso") e o botão **"Quero que a Novais resolva"**, que abre o WhatsApp **com a URL e a nota já na mensagem**. Quem não tem site cai em "Ainda não tenho site → quero um".

---

## 3. Diagnóstico do portfólio atual

### 3.1 Posicionamento e conversão (o mais grave)
| # | Problema |
|---|---|
| C1 | **Fala com recrutador, não com cliente**: "Olá! Sou Victor Novais, desenvolvedor full-stack", faculdade, Cubos Academy, "como estudante apaixonado..." |
| C2 | **Seção "Habilidades"** com 7 ícones (JS, Java, SQL, React...): zero valor para quem compra um site; ocupa uma tela inteira |
| C3 | **Um único projeto**, e é a **versão antiga** do Mídias por Vick (a de 65 MB). Os dois redesigns novos não aparecem |
| C4 | **Nenhum resultado, depoimento, processo, preço ou pacote** |
| C5 | **Sem WhatsApp.** O único contato é e-mail e um formulário que pede "orçamento" num campo numérico. O seu público vive no WhatsApp |
| C6 | **E-mail `victornovais1337@gmail.com`** passa pouca seriedade para cliente |
| C7 | Nenhuma medição de visitas ou cliques |

### 3.2 Design / UX (critique)
| # | Problema |
|---|---|
| D1 | **Layout de template conhecido** (cartão de perfil fixo à esquerda + dock de ícones à direita + acento verde): parece tema pronto, o oposto do que você vende |
| D2 | **Toda seção com `min-height: 100vh`**: no celular sobram telas inteiras vazias entre os blocos |
| D3 | **No celular, o dock fixo cobre o botão "Enviar Mensagem"** do formulário (visto nas capturas) |
| D4 | "Eyebrow" com ícone acima de cada título (`Início`, `Sobre mim`...) + palavra verde em todo título: o mesmo padrão repetido 5 vezes |
| D5 | Foto de perfil informal (boné para trás), recortada em círculo, a mesma em todas as telas |
| D6 | Tipografia do sistema (Segoe/Roboto), sem identidade; ícones PNG de pacotes diferentes, com pesos diferentes |

### 3.3 Técnico, SEO e performance
| # | Problema | Evidência |
|---|---|---|
| T1 | **Lighthouse mobile: Perf 70 · A11y 100 · BP 96 · SEO 83**; LCP **7,2 s**; FCP 3,1 s | site publicado |
| T2 | **8 MB para abrir**: mockups PNG de **4,9 MB** (`mk7-front.png`) e **2 MB** (`mk3-left.png`), foto de 526 KB, favicon PNG de 262 KB | `uses-responsive-images` 7,2 MB |
| T3 | `<title>NOVAIS</title>`, **sem meta description**, `lang="en"`, sem og:image (link no WhatsApp sem preview), `manifest.json` e `logo192.png` referenciados mas inexistentes, robots com erro | Lighthouse SEO 83 |
| T4 | **Create React App** (descontinuado), sem pré-render: o Google recebe `<div id="root">` vazio |
| T5 | Dependências de servidor no front (`express`, `nodemailer`, `googleapis`, `body-parser`) e `react-scroll` sem uso |
| T6 | Chaves do EmailJS no código (são públicas por design, mas sem limite de domínio configurado viram spam) e `alert()` como feedback do formulário |
| T7 | Erros no console; animação GSAP que deixa as seções com `opacity: 0` até o JS rodar |

---

## 4. Nova arquitetura

1. **Header:** wordmark **novais●** + Trabalhos · Serviços · Preços · Sobre · Contato + botão **"Começar um projeto"** (WhatsApp).
2. **Hero:** título gigante **"Sites que trazem clientes."** + subtítulo *"Eu crio sites rápidos, bonitos e feitos para vender no WhatsApp, para quem vive do próprio trabalho."* + **slider antes × depois** (Vickk/Camile alternando) + faixa de provas: **65 MB → 2,4 MB · Lighthouse 100 · resposta no mesmo dia** *(a última só se for verdade)*.
3. **Marquee de nichos:** Contabilidade · Videomaker · Fitness · Saúde · Beleza · Comércio local...
4. **Cases (Instrument):** grade com filtro. Cada case abre uma **página própria** (`/trabalhos/midias-porvickk`, `/trabalhos/camile-novais`) com **problema → o que eu fiz → resultado em números → antes × depois → depoimento do cliente → link do site no ar**.
5. **"Teste o seu site":** ferramenta PageSpeed + CTA para o WhatsApp com o resultado.
6. **Método (metic + TinyWins):** os 5 passos (Nicho → Diagnóstico → Design → Conversão → Testes), lista que acende no scroll.
7. **Serviços e preços (Biograph + metic):** **Landing page** · **Site completo** · **Redesign** · **Manutenção mensal**, cada um com "a partir de R$ X", o que inclui e o prazo.
8. **Sobre:** você, com **foto nova**, em primeira pessoa: "Sou o Victor, de Salvador. Faço design e código, do primeiro rascunho ao site no ar, e você fala direto comigo." Formação vira uma linha, não o título.
9. **Depoimentos** da Camile e da Vickk *(pedir)*.
10. **FAQ:** *Quanto custa? Em quanto tempo fica pronto? Preciso ter domínio? Vocês fazem o texto? E se eu quiser mudar algo depois? Atende fora de Salvador?*
11. **CTA final:** formulário-relâmpago (*Tipo de negócio · Já tem site? · Objetivo · Prazo*) → **WhatsApp com tudo preenchido**. E-mail como alternativa.
12. **Rodapé:** wordmark gigante, redes (Instagram, GitHub, LinkedIn), e-mail profissional.

---

## 5. Sistema visual proposto

- **Mundo:** *a prancheta do estúdio*. Fundo off-white técnico, tinta preta, grid visível em pontos-chave (réguas, medidas, notas de "antes/depois"), a precisão de quem mede tudo. É diferente da Camile (editorial e rosé) e da Vickk (cinema e laranja).
- **Cor:** `paper #F2F1EC`, `ink #111111`, **um acento elétrico**, de preferência mantendo o **verde** que já é da sua marca, refinado (ex.: `#16C172` para superfícies e `#0B7A47` para texto, ambos AA). Blocos pretos para os momentos de decisão (preços, CTA final).
- **Tipografia:** grotesca de alto contraste com eixo de largura para títulos gigantes (ex.: **Bricolage Grotesque** ou **Familjen Grotesk**) + **mono** (**JetBrains Mono**/**IBM Plex Mono**) **só para números e medições** (65 MB → 2,4 MB, LCP 2,1 s), que é onde mono tem função.
- **Motion:** o slider antes × depois (arraste, ou auto-demonstração na primeira visita), contadores nos números de resultado, reveals por linha, marquee e transição de página para os cases (View Transitions). Tudo com `prefers-reduced-motion`.

---

## 6. Plano de execução

### Fase 0 · Conteúdo e decisões · ½ dia
- [ ] Responder às perguntas da seção 8.
- [ ] Pedir depoimento curto à Camile e à Vickk (2 frases + autorização).
- [ ] **Colocar os redesigns no ar** (merge dos PRs ou deploy de preview na Vercel), porque os cases precisam de link funcionando.
- [ ] Foto profissional sua (meio corpo, fundo neutro, celular ou notebook na mão).

### Fase 1 · Migração técnica · ½ dia
- [ ] CRA → **Vite + React + TypeScript + Tailwind** (mesma base dos clientes; reaproveita pré-render, WhatsAppButton, motion e testes).
- [ ] Remover `express`, `nodemailer`, `googleapis`, `body-parser`, `react-scroll`, `emailjs` (ou manter o EmailJS só como alternativa).
- [ ] Rotas pré-renderizadas: `/`, `/trabalhos/<case>`, `/privacidade`.

### Fase 2 · Design system · 1 dia · *skills: impeccable, frontend-design, shadcn*
- [ ] Tokens, fontes self-hosted, DESIGN.md.
- [ ] Componentes: `BeforeAfter` (slider acessível por teclado), `Metric` (mono + contador), `CaseCard`, `PriceCard`, `QuickForm`, `SpeedTest`.

### Fase 3 · Conteúdo e seções · 2 dias · *skills: impeccable (craft/clarify), frontend-design, emil-design-eng*
- [ ] Todas as seções da arquitetura.
- [ ] **2 páginas de case completas** (Vickk e Camile), com números, capturas e depoimento.
- [ ] Copy 100% voltada a dono de negócio.

### Fase 4 · Ferramenta "Teste o seu site" · ½ dia
- [ ] Chamada à API do PageSpeed Insights (v5) no navegador, com tratamento de erro, limite de uso e texto em português; mensagem de WhatsApp com URL e nota.

### Fase 5 · Motion, SEO e medição · 1 dia · *skills: emil-design-eng, impeccable (animate/polish)*
- [ ] Slider, contadores, reveals, View Transitions.
- [ ] Title/description ("Criação de sites em Salvador · Novais"), og-image, schema `ProfessionalService` + `Person`, sitemap.
- [ ] GA4/Pixel com consentimento; eventos `whatsapp_click {origem}`, `speedtest_run`, `case_open`.

### Fase 6 · QA · ½ dia · *skills: playwright-cli, webapp-testing, chrome-devtools, web-design-guidelines*
- [ ] E2E (slider por teclado, formulário → WhatsApp, speed test com resposta simulada, menu, rotas de case).
- [ ] **Meta: Lighthouse 100/100/100/100 no desktop e ≥ 95 no mobile.** O portfólio de quem vende performance precisa ser o mais rápido dos três.

### Fase 7 · Distribuição · contínuo
- [ ] Domínio próprio (ex.: `novais.dev` ou `novais.com.br`).
- [ ] Atualizar o crédito "Site por Novais" nos sites dos clientes para apontar para o portfólio (hoje aponta para o Instagram).
- [ ] Transformar cada case em carrossel e reels para o @novais_.dev (antes × depois rende muito em vídeo vertical).
- [ ] Perfil no Google Meu Negócio ("criação de sites em Salvador").

**Total estimado: 5–6 dias.**

---

## 7. Metas

| Métrica | Hoje | Meta |
|---|---|---|
| Peso ao abrir | 8 MB | < 500 KB |
| Lighthouse mobile (Perf/A11y/BP/SEO) | 70 / 100 / 96 / 83 | ≥ 95 / 100 / 100 / 100 |
| LCP mobile | 7,2 s | < 2 s |
| Cases com resultado medido | 0 | 2 agora, 3–5 em 6 meses |
| Caminho até o WhatsApp | não existe | todo CTA + formulário + speed test |
| Preços visíveis | não | "a partir de" em cada pacote |

---

## 8. Perguntas abertas (bloqueiam a Fase 0)

1. **WhatsApp:** qual número usar para os clientes falarem com você?
2. **E-mail profissional:** manter `victornovais1337@gmail.com`, usar `dev.victornovais@gmail.com` ou criar `contato@<seu-domínio>`?
3. **Preços:** quanto você quer cobrar? Sugestão de partida, com base no mercado e nos seus dois cases: **Landing a partir de R$ 1.200 · Site completo a partir de R$ 2.500 · Redesign a partir de R$ 1.500 · Manutenção a partir de R$ 150/mês**. Você decide.
4. **Prazo médio de entrega** que você consegue cumprir (ex.: landing em 7 dias)?
5. **Marca:** o portfólio é **"Novais"** (estúdio de uma pessoa) ou **"Victor Novais"** (pessoa)? Recomendo *Novais, por Victor Novais*: marca para vender, pessoa para confiar.
6. **Cor:** manter o **verde** da marca atual (recomendado, refinado) ou mudar?
7. **Atendimento:** só Salvador ou o Brasil todo (remoto)?
8. **Depoimentos:** posso pedir em seu nome, ou você pede para a Camile e a Vickk?
9. **Domínio:** já tem algum? Posso sugerir opções disponíveis.
10. **Os sites novos da Camile e da Vickk já podem ir ao ar** (merge dos PRs)? Os cases precisam linkar para eles.
