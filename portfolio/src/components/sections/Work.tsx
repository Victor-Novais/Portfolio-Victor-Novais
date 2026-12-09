import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CASES, shot } from "@/lib/cases";

/** Cases: imagem do depois, o resultado em uma frase e o link para a história completa. */
export function Work() {
  return (
    <section id="trabalhos" aria-labelledby="trabalhos-title" className="py-24 lg:py-32">
      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="trabalhos-title" className="type-display max-w-3xl text-display-xl">
            Trabalhos recentes
          </h2>
          <p className="max-w-sm text-ink-muted">
            Antes de mexer em qualquer coisa, eu olho o que está travando o site. No fim, você vê o antes e o depois lado a
            lado.
          </p>
        </div>

        <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {CASES.map((c) => (
            <li key={c.slug}>
              <Link to={`/trabalhos/${c.slug}`} className="group/case block">
                <span className="block aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 bg-paper-2">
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
                </span>
                <span className="mt-5 block">
                  <span className="text-sm text-ink-faint">
                    {c.client} · {c.niche}
                  </span>
                  <span className="type-title mt-2 flex items-center gap-2 text-3xl">
                    {c.highlight}
                    <ArrowUpRight
                      aria-hidden
                      className="size-6 shrink-0 text-ink-faint transition-[transform,color] duration-[var(--dur-base)] ease-out group-hover/case:-translate-y-0.5 group-hover/case:translate-x-0.5 group-hover/case:text-go-ink"
                    />
                  </span>
                  <span className="mt-2 block max-w-prose text-ink-muted">{c.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
