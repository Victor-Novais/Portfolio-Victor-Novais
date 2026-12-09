# DESIGN — Novais

**Mundo:** a prancheta do estúdio. Papel claro, tinta preta, precisão de quem mede tudo; o verde é o sinal de "site no ar".
Diferente dos clientes: Camile (editorial claro e rosé) e Vickk (cinema escuro e laranja).

## Cores (`portfolio/src/index.css`)
| Token | Uso | Contraste |
|---|---|---|
| `paper #F2F1EC` | fundo | — |
| `ink #111` | texto, botão principal | 16.6:1 |
| `ink-muted` | apoio | 7.3:1 |
| `ink-faint` | legendas | 5.4:1 (4.8:1 no paper-2) |
| `go #16C172` | **único acento**: ponto do logo, botões com texto ink, pacote destaque | ink sobre go 7.9:1 |
| `go-ink` | verde como texto sobre papel | 5.8:1 (5.2:1 no paper-2) |
| `night` / `go-light` | blocos de decisão (teste, preços, CTA) | 16.6:1 / 10.9:1 |

## Tipografia
- **Bricolage Grotesque Variable** (opsz, wdth, wght). `.type-display`: opsz 96, largura 90, 700, tracking −0.03em. `.type-title`: largura 90, 650.
- **JetBrains Mono** só para medidas: pesos, notas, preços, "antes → depois" (`.type-measure`).
- Escala: `text-mega` (hero, até 10.5rem) · `display-xl` · `display-l` · `display-m` · `lede`.

## Componentes
- `BeforeAfter`: comparador com `<input type="range">` nativo (mouse, toque, teclado, leitor de tela), demonstração automática na primeira vez, imagens por tamanho de tela.
- `SpeedTest`: PageSpeed Insights (mobile) → nota, LCP, peso → WhatsApp com o resultado. Trata validação, carregamento e erro.
- `WhatsAppButton`: todo CTA, com evento `whatsapp_click {origem}`.
- Cards de pacote, grade de cases, página de case (`/trabalhos/:slug`) com tabela antes × depois.

## Motion
| Token | Valor |
|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--dur-fast / base / slow` | 160 / 320 / 720 ms |

- **Momento principal:** o comparador se mexe sozinho uma vez (50 → 22 → 78 → 50) quando aparece.
- Título do hero por linhas, lista do método que acende no scroll, marquee de nichos, ponto verde "no ar" pulsando.
- Tudo desliga com `prefers-reduced-motion`.
