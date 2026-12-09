# Novais · manual da marca

![Prova da logo](logo/prova.png)

## A logo
**"N"ovais**: o **N em pixels** é a primeira letra do nome. Grade 5×5, pixels com cantos levemente arredondados e **um pixel verde aceso** no canto superior direito, o sinal de "no ar". O resto ("ovais") é Bricolage Grotesque 700, convertida em contorno.

**Por que pixels:** cada site é montado à mão, ponto por ponto. **Por que o verde:** é o momento em que o site entra no ar e o WhatsApp começa a tocar. **E o nome:** "novais" eram as terras lavradas pela primeira vez, preparadas para dar fruto.

## Arquivos (`brand/logo/`)
| Arquivo | Quando usar |
|---|---|
| `novais-logo.svg` | Padrão, sobre fundo claro |
| `novais-logo-branco.svg` | Sobre fundo escuro |
| `novais-logo-pequeno.svg` / `-pequeno-branco.svg` | Abaixo de 32 px de altura (cabeçalho, selo): pixels mais colados para não "abrir" |
| `novais-logo-preto.svg` / `-branco-mono.svg` | Uma cor só: impressão, carimbo, **sobre o verde** |
| `novais-simbolo*.svg` | Só o N, quando o nome já aparece por perto |
| `novais-icone.svg` / `-pequeno.svg` | N no quadrado escuro (favicon, app) |
| `png/perfil-instagram-whatsapp.png` | Foto de perfil (1080×1080, segura para o recorte redondo) |
| `png/favicon.ico`, `icone-192/512.png`, `apple-touch-icon.png` | Ícones do site |
| `png/og-image.png` | Imagem de compartilhamento (1200×630) |
| `../selo/SitePorNovais.tsx` + `selo-*.svg` | Rodapé dos sites de clientes |

Tudo é gerado por `brand/scripts/build_logo.py` (fonttools + uharfbuzz). Para mudar a logo, mude o script e rode de novo; o site lê a mesma geometria de `portfolio/src/lib/logo-data.ts`.

## Cores
| | Hex | Uso |
|---|---|---|
| Tinta | `#111111` | Logo, texto |
| Papel | `#F2F1EC` | Fundo, logo no escuro |
| Verde | `#16C172` | **Só o pixel aceso** e destaques pontuais. Nunca a logo inteira |

## Regras
- **Área de proteção:** em volta da logo, deixe livre pelo menos a largura de **um pixel do N mais um espaço** (≈ 1/4 da altura da logo).
- **Tamanho mínimo:** 16 px de altura, sempre com a versão `pequeno`. O símbolo sozinho: 16 px.
- **Não:** esticar, girar, contornar, aplicar sombra ou degradê, trocar a fonte do "ovais", recolorir os pixels, usar o verde no N inteiro, ou repetir "N" + "Novais" lado a lado.
- **Animação (site):** os pixels chegam um a um e o verde acende por último, uma vez por página. Com "reduzir movimento" ativo, a logo aparece parada.

## Selo nos clientes
```tsx
import { SitePorNovais } from "./SitePorNovais";
// no rodapé:
<SitePorNovais />
```
Herda a cor do texto ao redor; o pixel verde é fixo. Link: o portfólio da Novais.
