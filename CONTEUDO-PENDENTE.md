# Pendências (Novais)

## Confirmar
| Item | Onde | Observação |
|---|---|---|
| **Número do WhatsApp** | `portfolio/src/lib/site.ts` e `index.html` | Usei `557499896748`, como você passou (12 dígitos). Abra o link do botão no celular e confirme que cai na sua conversa. |
| **Atendimento fora de Salvador** | FAQ em `src/lib/offer.ts` | Escrevi "Sim, todo o processo é online". Ajuste se não for o caso. |
| **O que cada pacote inclui** | `src/lib/offer.ts` (`PLANS`) | Os preços são os aprovados; os itens incluídos são proposta minha. |
| **Prazos** | FAQ | Hoje diz "eu te passo junto com o orçamento". Se tiver prazo padrão (ex.: landing em 7 dias), vira destaque nos pacotes. |

## Melhora a conversão
| Item | Como |
|---|---|
| **Depoimentos da Camile e da Vickk** | 2 frases + autorização. Entram na página de cada case e na home. |
| **Foto profissional** | Trocar `src/assets/victor-*.{webp,jpg}` (quadrada, ≥ 1000 px). A atual é casual, de boné. |
| **Domínio próprio** (ex.: `novais.dev`, `novais.com.br`) | Depois de comprar, definir `VITE_SITE_URL` na Vercel. |
| **Crédito nos sites dos clientes** | Hoje "Site por Novais" na Camile é só texto e na Vickk aponta para o Instagram. Apontar os dois para este portfólio. |
| **GA4 / Meta Pixel** | `VITE_GA_ID` / `VITE_META_PIXEL_ID` na Vercel. Eventos: `whatsapp_click {origem}`, `speedtest_run`. |
| **Mais cases** | Adicionar em `src/lib/cases.ts` + capturas `public/cases/<slug>-{antes,depois}[-sm|-mobile].webp`. |
| **Google Meu Negócio** | "Criação de sites em Salvador". |

## Teste de velocidade
Usa a API pública do PageSpeed Insights **sem chave**, que tem cota compartilhada. Se começar a falhar muito, crie uma chave gratuita no Google Cloud e adicione `&key=` na chamada em `src/components/SpeedTest.tsx`. Quando falha, o site já oferece "Mandar meu site" pelo WhatsApp.
