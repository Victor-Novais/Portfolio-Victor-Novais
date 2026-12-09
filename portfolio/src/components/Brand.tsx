import { LOGO, N_CELLS, N_GREEN, PIXEL } from "@/lib/logo-data";
import { cn } from "@/lib/utils";

type Size = keyof typeof PIXEL;

/** Retângulos do N em pixels, na geometria da logo oficial (brand/scripts/build_logo.py). */
function Pixels({ size, x = 0, y = 0, box, animate }: { size: Size; x?: number; y?: number; box: number; animate?: boolean }) {
  const { gap, radius } = PIXEL[size];
  const u = box / 5;
  const s = u * (1 - gap);
  const o = (u - s) / 2;
  const r = s * radius;
  const cell = ([cx, cy]: readonly number[], i: number, fill: string) => (
    <rect
      key={`${cx}-${cy}`}
      x={x + cx * u + o}
      y={y + cy * u + o}
      width={s}
      height={s}
      rx={r}
      fill={fill}
      className={animate ? "logo-px" : undefined}
      style={animate ? ({ "--i": i } as React.CSSProperties) : undefined}
    />
  );
  return (
    <>
      {N_CELLS.map((c, i) => cell(c, i, "currentColor"))}
      {N_GREEN.map((c, i) => cell(c, N_CELLS.length + 2 + i, "hsl(var(--go))"))}
    </>
  );
}

/**
 * Logo "Novais": o N em pixels é a primeira letra.
 * size="small" (pixels mais colados) para alturas abaixo de ~32 px; "regular" para o resto.
 * animate: os pixels chegam um a um e o verde acende por último (só uma vez, e nunca com movimento reduzido).
 */
export function Logo({
  className,
  size = "regular",
  animate = false,
  title = "Novais",
}: {
  className?: string;
  size?: Size;
  animate?: boolean;
  title?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      role="img"
      aria-label={title}
      className={cn("block h-[1em] w-auto", className)}
    >
      <Pixels size={size} y={LOGO.nTop} box={LOGO.nSize} animate={animate} />
      <path transform={`translate(${LOGO.wordX} ${LOGO.wordY})`} d={LOGO.path} fill="currentColor" />
    </svg>
  );
}

/** Só o símbolo (N em pixels). */
export function LogoMark({ className, size = "regular", title }: { className?: string; size?: Size; title?: string }) {
  return (
    <svg viewBox="0 0 50 50" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} className={cn("block size-[1em]", className)}>
      <Pixels size={size} box={50} />
    </svg>
  );
}
