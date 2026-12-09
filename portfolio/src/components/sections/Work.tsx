import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CASES, shot } from "@/lib/cases";
import { cn } from "@/lib/utils";

/** Grade de cases (Instrument): imagem do depois, cliente, nicho e o número que mais importa. */
export function Work() {
  return (
    <section id="trabalhos" aria-labelledby="trabalhos-title" className="py-24 lg:py-36">
      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="trabalhos-title" data-reveal className="type-display max-w-3xl text-display-xl">
            Trabalhos recentes, com os números.
          </h2>
          <p data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="max-w-sm text-ink-muted">
            Cada projeto começa com um diagnóstico e termina com um relatório de antes × depois. Sem achismo.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          {CASES.map((c, i) => {
            const key = c.metrics[0];
            return (
              <li key={c.slug} data-reveal style={{ "--reveal-delay": i } as React.CSSProperties}>
                <Link to={`/trabalhos/${c.slug}`} className="group/case block">
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-paper-2">
                    <img
                      src={shot(c.slug, "depois", "sm")}
                      srcSet={`${shot(c.slug, "depois", "sm")} 720w, ${shot(c.slug, "depois")} 1440w`}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={1440}
                      height={900}
                      className="size-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover/case:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                      <span className="type-measure rounded-full bg-ink/85 px-3 py-1 text-xs text-paper backdrop-blur-sm">
                        {key.label}: {key.before} → {key.after}
                      </span>
                    </span>
                  </span>
                  <span className="mt-5 flex items-start justify-between gap-6">
                    <span>
                      <span className="flex flex-wrap items-center gap-2 text-sm text-ink-faint">
                        <span>{c.kind}</span>
                        <span aria-hidden>·</span>
                        <span>{c.year}</span>
                      </span>
                      <span className="type-title mt-2 block text-3xl">{c.client}</span>
                      <span className="mt-1 block text-ink-muted">{c.niche}</span>
                      <span className="mt-3 block max-w-prose text-ink">{c.summary}</span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-12 shrink-0 place-items-center rounded-full border border-ink/15 transition-[background-color,border-color,transform] duration-[var(--dur-base)] ease-out",
                        "group-hover/case:-rotate-45 group-hover/case:border-go group-hover/case:bg-go",
                      )}
                    >
                      <ArrowUpRight className="size-5" />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
