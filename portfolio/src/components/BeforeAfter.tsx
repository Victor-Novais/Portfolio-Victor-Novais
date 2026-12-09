import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { shot, type Case } from "@/lib/cases";
import { cn } from "@/lib/utils";

type Props = {
  item: Case;
  /** Medidas que aparecem nas etiquetas (ex.: peso da página). */
  beforeTag?: string;
  afterTag?: string;
  priority?: boolean;
  demo?: boolean;
  className?: string;
};

const Shot = ({ slug, which, priority }: { slug: string; which: "antes" | "depois"; priority?: boolean }) => (
  <picture>
    <source media="(max-width: 640px)" srcSet={shot(slug, which, "mobile")} />
    <source media="(max-width: 1100px)" srcSet={shot(slug, which, "sm")} />
    <img
      src={shot(slug, which)}
      alt=""
      width={1440}
      height={900}
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority && which === "depois" ? { fetchpriority: "high" } : {})}
      className="absolute inset-0 size-full select-none object-cover object-top"
    />
  </picture>
);

/**
 * Comparador antes × depois. O controle é um <input type="range"> nativo:
 * funciona com mouse, toque e teclado (setas), e é anunciado pelos leitores de tela.
 */
export function BeforeAfter({ item, beforeTag, afterTag, priority = false, demo = false, className }: Props) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Demonstração automática na primeira vez que aparece (só se o movimento for permitido).
  useEffect(() => {
    if (!demo || touched) return;
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const frames = [50, 22, 78, 50];
        const seg = 900;
        const tick = (now: number) => {
          const t = (now - start) / seg;
          const i = Math.floor(t);
          if (i >= frames.length - 1) return setPos(50);
          const k = t - i;
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          setPos(frames[i] + (frames[i + 1] - frames[i]) * e);
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [demo, touched]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <div className="relative aspect-[9/14] overflow-hidden rounded-2xl border border-ink/10 bg-paper-2 sm:aspect-[16/10]">
        <Shot slug={item.slug} which="depois" priority={priority} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Shot slug={item.slug} which="antes" priority={priority} />
        </div>

        {/* Linha e alça */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-paper shadow-[0_0_0_1px_hsl(var(--ink)/0.25)]" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-go text-ink shadow-[0_6px_20px_-6px_rgb(0_0_0/0.45)]">
            <MoveHorizontal className="size-5" />
          </span>
        </div>

        <span className="type-measure absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs text-paper backdrop-blur-sm">
          Antes{beforeTag ? ` · ${beforeTag}` : ""}
        </span>
        <span className="type-measure absolute right-3 top-3 rounded-full bg-go px-3 py-1 text-xs text-ink">
          Depois{afterTag ? ` · ${afterTag}` : ""}
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          onChange={(e) => {
            setTouched(true);
            setPos(Number(e.target.value));
          }}
          aria-label={`Comparar o site de ${item.client} antes e depois do redesign`}
          aria-valuetext={`${Math.round(pos)}% do site antigo visível`}
          className="absolute inset-0 size-full cursor-ew-resize appearance-none bg-transparent opacity-0 [touch-action:pan-y]"
        />
      </div>
    </div>
  );
}
