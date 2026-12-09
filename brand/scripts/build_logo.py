"""
Gera a logo da Novais (P1 · Clássico) a partir de uma fonte única de verdade.

- "ovais" vira contorno (Bricolage Grotesque 700, opsz 96, largura 90), com kerning do HarfBuzz.
- O N em pixels (grade 5x5, pixel verde aceso no canto) ocupa a altura de maiúscula e senta na linha de base.
- Exporta SVGs em brand/logo/ e o componente de dados em portfolio/src/lib/logo-data.ts.

Uso: <python com fonttools, brotli e uharfbuzz> brand/scripts/build_logo.py
"""

from __future__ import annotations

import io
import json
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[2]
FONT = ROOT / "brand" / "conceitos" / "_fonts" / "bricolage.woff2"
OUT = ROOT / "brand" / "logo"
TS_OUT = ROOT / "portfolio" / "src" / "lib" / "logo-data.ts"

INK = "#111111"
PAPER = "#F2F1EC"
GO = "#16C172"

AXES = {"wght": 700, "wdth": 90, "opsz": 96}
TRACKING = -0.03  # em
WORD = "ovais"

# Grade do N: 5x5, unidade 10. Pixel verde aceso em (4, 0).
N_CELLS = [(0, y) for y in range(5)] + [(1, 1), (2, 2), (3, 3)] + [(4, y) for y in range(1, 5)]
N_GREEN = [(4, 0)]


def instance_font() -> tuple[TTFont, bytes]:
    font = TTFont(str(FONT))
    inst = instantiateVariableFont(font, AXES, inplace=False)
    inst.flavor = None
    buf = io.BytesIO()
    inst.save(buf)
    data = buf.getvalue()
    return TTFont(io.BytesIO(data)), data


def shape(data: bytes, text: str):
    face = hb.Face(data)
    font = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": True})
    return buf.glyph_infos, buf.glyph_positions


def word_path(font: TTFont, data: bytes) -> tuple[str, dict]:
    upm = font["head"].unitsPerEm
    gs = font.getGlyphSet()
    order = font.getGlyphOrder()
    infos, positions = shape(data, WORD)
    pen = SVGPathPen(gs)
    bpen = BoundsPen(gs)
    x = 0.0
    track = TRACKING * upm
    for i, (info, pos) in enumerate(zip(infos, positions)):
        name = order[info.codepoint]
        # Fonte em Y para cima; SVG em Y para baixo: espelha e põe a linha de base em y=0.
        t = (1, 0, 0, -1, x + pos.x_offset, -pos.y_offset)
        gs[name].draw(TransformPen(pen, t))
        gs[name].draw(TransformPen(bpen, t))
        x += pos.x_advance + (track if i < len(infos) - 1 else 0)
    os2 = font["OS/2"]
    metrics = {
        "upm": upm,
        "advance": x,
        "capHeight": os2.sCapHeight,
        "xHeight": os2.sxHeight,
        "bounds": bpen.bounds,  # (xMin, yMin, xMax, yMax) em SVG (y para baixo)
    }
    return pen.getCommands(), metrics


def pixel_rects(size: float, x0: float, y0: float, gap: float, radius: float, ink: str, green: str) -> str:
    """N 5x5 com altura total = size, canto superior esquerdo em (x0, y0)."""
    u = size / 5
    s = u * (1 - gap)
    o = (u - s) / 2
    r = s * radius
    out = []
    for (cx, cy) in N_CELLS:
        out.append(f'<rect x="{x0 + cx*u + o:.2f}" y="{y0 + cy*u + o:.2f}" width="{s:.2f}" height="{s:.2f}" rx="{r:.2f}" fill="{ink}"/>')
    for (cx, cy) in N_GREEN:
        out.append(f'<rect x="{x0 + cx*u + o:.2f}" y="{y0 + cy*u + o:.2f}" width="{s:.2f}" height="{s:.2f}" rx="{r:.2f}" fill="{green}"/>')
    return "".join(out)


def svg(w: float, h: float, body: str, title: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{body}</svg>\n"
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    font, data = instance_font()
    d, m = word_path(font, data)
    cap = m["capHeight"]
    xmin, ymin, xmax, ymax = m["bounds"]

    # N em pixels: altura = altura de maiúscula; espaço até o "o" = 0.06em.
    n_size = cap
    n_gap_after = 0.06 * m["upm"]
    word_x = n_size + n_gap_after - xmin
    pad = 0.0
    top = min(-cap, ymin)  # topo do conjunto (o "i" pode passar da altura de maiúscula)
    bottom = max(0, ymax)
    width = word_x + xmax
    height = bottom - top

    # Espaço entre pixels: 0.14 na assinatura normal; 0.08 na versão para tamanhos pequenos (< 32 px de altura).
    def lockup(ink: str, green: str, title: str, gap: float = 0.14, radius: float = 0.2) -> str:
        body = pixel_rects(n_size, 0, -cap - top, gap, radius, ink, green)
        body += f'<path transform="translate({word_x:.2f} {-top:.2f})" d="{d}" fill="{ink}"/>'
        return svg(width + pad, height, body, title)

    files = {
        "novais-logo.svg": lockup(INK, GO, "Novais"),
        "novais-logo-branco.svg": lockup(PAPER, GO, "Novais"),
        "novais-logo-preto.svg": lockup(INK, INK, "Novais"),
        "novais-logo-branco-mono.svg": lockup(PAPER, PAPER, "Novais"),
        "novais-logo-pequeno.svg": lockup(INK, GO, "Novais", 0.08, 0.12),
        "novais-logo-pequeno-branco.svg": lockup(PAPER, GO, "Novais", 0.08, 0.12),
        "novais-simbolo.svg": svg(50, 50, pixel_rects(50, 0, 0, 0.18, 0.22, INK, GO), "Novais"),
        "novais-simbolo-branco.svg": svg(50, 50, pixel_rects(50, 0, 0, 0.18, 0.22, PAPER, GO), "Novais"),
        "novais-simbolo-preto.svg": svg(50, 50, pixel_rects(50, 0, 0, 0.18, 0.22, INK, INK), "Novais"),
        # Ícone: N no quadrado escuro (favicon, app, foto de perfil). Versão pequena tem pixels mais colados.
        "novais-icone.svg": svg(64, 64, f'<rect width="64" height="64" rx="14" fill="{INK}"/>' + pixel_rects(36, 14, 14, 0.16, 0.2, PAPER, GO), "Novais"),
        "novais-icone-pequeno.svg": svg(32, 32, f'<rect width="32" height="32" rx="7" fill="{INK}"/>' + pixel_rects(22, 5, 5, 0.12, 0.12, PAPER, GO), "Novais"),
    }
    for name, content in files.items():
        (OUT / name).write_text(content, encoding="utf-8")

    # Dados para o componente React do site (mesma geometria, um só lugar).
    ts = (
        "// Gerado por brand/scripts/build_logo.py. Não edite à mão.\n"
        f"export const LOGO = {json.dumps({'width': round(width + pad, 2), 'height': round(height, 2), 'nSize': round(n_size, 2), 'nTop': round(-cap - top, 2), 'wordX': round(word_x, 2), 'wordY': round(-top, 2), 'path': d}, ensure_ascii=False)} as const;\n"
        f"export const N_CELLS = {json.dumps(N_CELLS)} as const;\n"
        f"export const N_GREEN = {json.dumps(N_GREEN)} as const;\n"
        "/** Espaço entre pixels (fração da célula) e raio do canto, por tamanho. */\n"
        "export const PIXEL = { regular: { gap: 0.14, radius: 0.2 }, small: { gap: 0.08, radius: 0.12 } } as const;\n"
    )
    TS_OUT.write_text(ts, encoding="utf-8")
    print(json.dumps({"width": round(width, 1), "height": round(height, 1), "cap": cap, "xHeight": m["xHeight"], "bounds": [round(b, 1) for b in m["bounds"]]}))


if __name__ == "__main__":
    main()
