# Novais · Plano de ação: marca, provas e "cara de IA"

> Pedido: (1) uma **logo completa** no lugar do "novais." genérico; (2) **provas que o cliente entende**, porque "65 MB → 2,4 MB" e "100 · 100 · 100 · 100" só fazem sentido para quem é da área; (3) **tirar o que tem cara de IA**; (4) corrigir o WhatsApp.
> Ordem: **logo primeiro**, porque ela muda favicon, cabeçalho, rodapé, imagem de compartilhamento e o selo nos sites dos clientes.

---

## Status (atualizado)
- [x] WhatsApp (74) 99819-6748
- [x] Logo P1 Clássico + kit (`brand/`, `brand/BRAND.md`) aplicada no site
- [x] Provas em linguagem de cliente (faixa do hero, cards dos cases, tabela "O que mudou")
- [x] "Cara de IA": itens 2 a 10 da seção 3 resolvidos; item 1 (esqueleto) reduzido: sem marquee, método em 4 passos lado a lado, dúvidas em coluna única, sem títulos fixos à esquerda
- [ ] Item 11 (foto nova) e item 12 (frase do hero): dependem de você
- [ ] Selo nos sites da Camile e da Vickk (PRs abertos nos repositórios deles)
- [ ] Medição antes × depois e GA4 nos clientes

## 0. Já feito
- [x] **WhatsApp corrigido para (74) 99819-6748** (`5574998196748`) no site, no schema e nos testes. Commit `3a5165b`, já no PR #1.

---

## 1. Logo

### 1.1 O problema do "novais."
É só a palavra digitada numa fonte, com um ponto. Qualquer pessoa faz em 10 segundos, não tem símbolo para favicon nem foto de perfil, e não conta nada sobre você.

### 1.2 A história que o nome já tem
Em galego e no português antigo, **"noval" (plural "novais") é a terra lavrada pela primeira vez**, do latim *novalis* ([Wiktionary](https://kaweah.freedombox.rocks/kiwix/wiktionary_en_all_maxi_2023-04/noval); o mesmo sentido aparece [no catalão](https://decat.iec.cat/documents/V/973.pdf) e [na toponímia espanhola](https://toponhisp.org/node/3939)). É o terreno preparado para dar fruto, exatamente o que um site deve fazer por um negócio. Nenhum concorrente tem essa história.

### 1.3 Três direções (rascunhos)
![Conceitos de logo](brand/conceitos/conceitos.png)

| | Ideia | Força | Risco |
|---|---|---|---|
| **A · Noval** *(recomendada)* | O **n** desenhado com três sulcos, um dentro do outro; o mais novo em verde, como o primeiro broto | História própria, símbolo que funciona sozinho (favicon, avatar, selo), não é clichê de tecnologia | Abstrato: a história aparece no "Sobre" |
| **B · Antes × depois** | Círculo meio contorno, meio cheio, cortado pela linha verde do comparador | É a promessa desenhada e conversa com o slider do site | Fala só com quem já tem site (redesign) |
| **C · Conversa** | Só a palavra, com o pingo do i virando balão de mensagem | Mostra o resultado: gente chamando | Balão é recurso comum; o símbolo sozinho é pouco seu |

### 1.3b Rodada 2: iniciais V·N, dev e Noval
![Mais conceitos de logo](brand/conceitos/conceitos-2.png)

| # | Modelo | Ideia |
|---|---|---|
| 1 | **V·N entrelaçado** | Suas iniciais numa linha só; a diagonal verde do N é o caminho até o cliente |
| 2 | **Cursor `novais_`** | O sublinhado do @novais_.dev vira o cursor piscando: o site sendo escrito |
| 3 | **Tag ‹n›** | O n dentro de uma tag de código; assinatura `<novais/>` |
| 4 | **v/n** | Iniciais como caminho de pasta: `victor/novais` |
| 5 | **N com seta** | A perna do N sobe e vira seta: crescimento, link para fora |
| 6 | **N em pixels** | O N numa grade de pixels com um pixel verde aceso |
| 7 | **Chaves com broto** | `{ }` do código guardando um broto: une dev e o significado de "novais" |
| 8 | **Sulcos em N** | O N como campo arado; a diagonal mais nova em verde |
| 9 | **Selo do artesão** | Carimbo com "Victor Novais · Sites · Salvador" e "vn" no centro |
| A | **Noval** (rodada 1) | O n feito de três sulcos |

**Minhas favoritas:** **1 (V·N)** é a mais forte como marca pessoal: única, legível a 16 px e com as suas iniciais. **2 (Cursor)** é a mais simples e já conversa com o seu @. **7 (Chaves com broto)** é a que melhor junta dev e o sentido do sobrenome.

### 1.3c Rodada 3: N em pixels e a assinatura "N"ovais
O N em pixels vira a **primeira letra do nome**, sem repetir: símbolo e palavra são a mesma coisa.

![N em pixels](brand/conceitos/conceitos-3-pixel.png)

| # | Variação | Nota |
|---|---|---|
| P1 | **Clássico** (5×5 arredondado, pixel verde no canto) | Equilibrado, amigável |
| P2 | **Pixel seco** (quadrados retos, quase colados) | **O mais nítido** na assinatura e a 16 px; lê "Novais" na hora |
| P3 | **Letreiro de LED** (pontos) | Mais leve e simpático; perde peso ao lado do texto |
| P4 | **Alta resolução** (7×7, diagonal dupla) | **O mais elegante**; parece uma letra desenhada, sem perder os pixels |
| P5 | **Diagonal verde** | Conta a história do "caminho até o WhatsApp" |
| P6 | **Cursor** (assinatura `Novais_`) | Conversa com o @novais_.dev |
| P7 | **Negativo** | Bom como ícone de app, mas o N se perde: lembra QR code |
| P8 | **Broto em pixels** | Junta pixel e o sentido de "novais" |
| P9 | **Em construção** | Versão parada da animação; melhor como animação do que como logo |

**Minha leitura:** **P2 (Pixel seco)** ou **P4 (Alta resolução)** como logo principal, com o pixel verde aceso. **P6 (Cursor)** e **P9 (Em construção)** viram animação no site: os pixels chegam, o verde acende e o cursor pisca.

### 1.4 Do rascunho à logo final
1. **Você escolhe a direção** (ou uma mistura, como A com o balão no selo).
2. **Refino do símbolo:** construção em grade, espessuras compensadas para não "engordar" em tamanho pequeno, versão simplificada para 16 px.
3. **Palavra desenhada, não digitada:** "novais" convertido em contorno, com espaçamento ajustado à mão e as letras alinhadas ao símbolo.
4. **Teste real:** favicon na aba, foto de perfil do WhatsApp e do Instagram (círculo), rodapé dos clientes, impresso em preto.

### 1.5 Kit de entrega (`brand/`)
- SVG: símbolo, assinatura horizontal, assinatura vertical, só a palavra. Versões em cor, preto e branco.
- Ícones: `favicon.svg`, `favicon.ico`, 180 (Apple), 192 e 512 (Android).
- **Foto de perfil** para Instagram e WhatsApp (1080×1080).
- **Selo "Site por Novais"** como SVG + componente React, para colar no rodapé de todo cliente (link para o portfólio).
- Imagem de compartilhamento (og-image) nova.
- Assinatura de e-mail.
- `BRAND.md`: área de proteção, tamanho mínimo, cores, o que não fazer.

---

## 2. Provas que o cliente entende

O dono de negócio não sabe o que é MB, Lighthouse ou JavaScript. Ele entende **tempo, dinheiro, Google, celular e WhatsApp**.

### 2.1 Faixa de provas da home (a da sua captura)
| Hoje | Proposta |
|---|---|
| `65 MB → 2,4 MB` · "peso do site da Mídias por Vickk" | **27 vezes mais leve.** O site da Vickk agora abre até no 4G fraco, sem gastar o plano de dados de quem visita. |
| `100 · 100 · 100 · 100` · "Lighthouse no desktop" | **Nota máxima no teste do Google**, em velocidade, acessibilidade, boas práticas e busca. |
| `1 pessoa` · "do rascunho ao site no ar" | **Você fala direto comigo**, do primeiro "oi" ao site no ar. Sem atendente, sem repasse. |
| *(novo)* | **Preço fechado antes de começar.** Sem surpresa no meio do caminho. |

Visual: texto normal, sem fonte mono, sem setas e sem "·". O número grande só quando o cliente entende o número (27×, 100, R$).

### 2.2 Páginas de case
- A tabela troca os rótulos técnicos por perguntas de cliente: *"Quanto o celular baixa para abrir"*, *"Nota no teste do Google"*, *"Botões que levam ao WhatsApp com mensagem pronta"*. O termo técnico fica em letra pequena, para quem quiser.
- Sai "JavaScript (gzip)": não significa nada para o cliente.

### 2.3 A prova que falta: resultado de negócio
Peso e nota convencem; **conversas no WhatsApp vendem**. Para ter esse número com honestidade:
1. **Medir o antes e o depois do mesmo jeito.** As versões antigas da Camile e da Vickk continuam salvas como deploys na Vercel. Rodo o PageSpeed (celular) nas duas versões com o mesmo método e publico só o que for comparável. *(Atenção: no método simulado, o tempo até aparecer do site da Vickk não melhorou; o ganho real dela foi o peso. Não vamos afirmar velocidade que não medimos.)*
2. **Ligar a medição de cliques** (GA4) nos sites da Camile e da Vickk, com a autorização delas, e em 30 dias publicar *"X pessoas chamaram no WhatsApp pelo site"*.
3. **Pedir dois depoimentos** (2 frases cada). Para quem compra, depoimento vale mais que qualquer número.

---

## 3. Tirar a "cara de IA"

O que denuncia um site feito no automático não é um detalhe, é o **padrão repetido**. Os três sites (Camile, Vickk e Novais) saíram com o mesmo esqueleto, e o seu portfólio precisa ser o mais autoral dos três.

| # | Sintoma | Onde | Correção |
|---|---|---|---|
| 1 | **Mesmo esqueleto nos 3 sites:** título gigante condensado, faixa que rola, lista com título fixo à esquerda, bloco escuro com formulário de botõezinhos, palavra gigante no rodapé | home inteira | Redesenhar a estrutura da Novais com outra lógica: menos seções, mais trabalho mostrado, layout que não se repete nos clientes |
| 2 | **Botão-pílula com bolinha de ícone girando** em todo CTA (24 usos) | botões | Só o CTA principal tem destaque; o resto vira link de texto ou botão simples |
| 3 | **Números em fonte mono com "·" e "→"** | faixa de provas, tabela, preços | Texto normal; números só quando o cliente entende (seção 2) |
| 4 | **Frases de efeito com contraste "X, não Y"**: "Medido, não achado", "Sem achismo", "inspirado em estúdios premiados, não em template", "clientes, não só likes" | Sobre, Método, Trabalhos | Frases concretas, ditas como você fala no WhatsApp |
| 5 | **Tríade de caixas iguais** ("Sem construtor de sites / Você fala com quem faz / Medido") | Sobre | Trocar por história real: quem você é, por que começou, o nome "novais" |
| 6 | **Ponto final em todo título** ("O método.", "Dúvidas.", "Oi, eu sou o Victor.") | títulos | Ponto só onde é frase de verdade |
| 7 | **Revelação com desfoque em 29 elementos** | página toda | Animação em **dois momentos só** (logo/hero e comparador). O resto aparece normal |
| 8 | **Faixa de nichos rolando** (Contabilidade · Videomakers · Fitness…) | abaixo do hero | Sai. Volta quando houver logos ou nomes de clientes reais |
| 9 | **"Para quem vive do próprio trabalho"** repetido 4 vezes | hero, sobre, og-image, rodapé | Usar uma vez, no lugar certo |
| 10 | **Ponto verde pulsando** no logo | cabeçalho | Some com a logo nova |
| 11 | **Foto casual recortada em fundo preto** | Sobre | Foto nova; enquanto não houver, foto menor e sem destaque |
| 12 | **Headline de mercado** ("Sites que trazem clientes.") | hero | Testar uma frase mais sua (seção 4) |

---

## 4. Copy do hero (opções)
1. **"Seu site devia estar trazendo clientes. Eu faço isso acontecer."**
2. **"Sites para quem quer ser chamado no WhatsApp."**
3. **"Novais: terreno preparado para o seu negócio crescer na internet."** *(conversa com a logo A)*

---

## 5. Execução

| Fase | O que | Skills | Tempo |
|---|---|---|---|
| **1. Logo** | Escolha → refino → kit completo em `brand/` → `BRAND.md` | impeccable (craft), frontend-design | 1 dia |
| **2. Aplicar a marca** | Cabeçalho, rodapé, favicon, og-image, página 404, selo React | impeccable, shadcn | ½ dia |
| **3. Provas em linguagem de cliente** | Faixa de provas, tabela dos cases, preços sem mono | impeccable (clarify) | ½ dia |
| **4. Tirar a cara de IA** | Itens 1 a 12 da seção 3 + hero novo | impeccable (distill, critique), emil-design-eng | 1 dia |
| **5. Selo nos clientes** | "Site por Novais" com a logo nova nos sites da Camile e da Vickk, linkando o portfólio | — | ½ dia |
| **6. Medir de verdade** | PageSpeed antes × depois pelo mesmo método (deploys antigos da Vercel) + GA4 nos clientes | chrome-devtools | ½ dia + 30 dias de coleta |
| **7. QA e publicação** | E2E, Lighthouse, conferência visual, merge | playwright-cli, webapp-testing, web-design-guidelines | ½ dia |

**Total:** cerca de 4 dias de trabalho + 30 dias de medição para o número de conversas.

---

## 6. Decisões que preciso de você
1. **Direção da logo:** A (Noval), B (Antes × depois), C (Conversa) ou uma mistura?
2. **Hero:** qual das 3 frases da seção 4 (ou outra sua)?
3. **Medição nos clientes:** posso propor à Camile e à Vickk ligar o GA4 nos sites delas?
4. **Foto:** consegue uma foto nova (meio corpo, fundo neutro)? Se não, eu diminuo a atual.
