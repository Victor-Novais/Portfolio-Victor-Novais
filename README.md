# Novais · Sites que trazem clientes

Portfólio e página de vendas da **Novais** (Victor Novais, Salvador). Cases com números reais, comparador antes × depois, teste de velocidade do site do visitante e preços claros, tudo levando ao WhatsApp.

![Novais](portfolio/public/og-image.jpg)

## Stack
React 18 · Vite 5 · TypeScript · Tailwind 3 · Radix (Sheet) · Lenis · pré-render próprio (SSR → HTML estático por rota).
Migrado de Create React App em dezembro de 2026.

## Rodando
```bash
cd portfolio
npm install
npm run dev          # http://localhost:8080
npm run build        # dist/ com /, /privacidade e /trabalhos/* pré-renderizados + sitemap
npm test             # unitários
npm run test:e2e     # E2E desktop + mobile (Playwright, usa o Chrome instalado)
```
Deploy: Vercel, com a pasta `portfolio/` como raiz (`vercel.json` define build e saída).

## Onde mexer
| Quero mudar… | Arquivo |
|---|---|
| WhatsApp, e-mail, redes | `portfolio/src/lib/site.ts` |
| Cases e números | `portfolio/src/lib/cases.ts` |
| Pacotes, preços, método, FAQ | `portfolio/src/lib/offer.ts` |
| Cores, fontes, motion | `portfolio/src/index.css`, `DESIGN.md` |

## Números
| | Antes (CRA) | Agora |
|---|---|---|
| Peso ao abrir | 8 MB | **479 KB** |
| Lighthouse mobile | 70 / 100 / 96 / 83 | **90 / 100 / 100 / 100** (98 com throttling real) |
| Lighthouse desktop | — | **100 / 100 / 100 / 100** |
| LCP mobile | 7,2 s | 3,4 s simulado · **1,7 s** real |
| Caminho até o WhatsApp | não existia | hero, pacotes, teste de velocidade, formulário, cases |

Documentos: `PLANO-DE-ACAO.md` · `PRODUCT.md` · `DESIGN.md` · `CONTEUDO-PENDENTE.md`
