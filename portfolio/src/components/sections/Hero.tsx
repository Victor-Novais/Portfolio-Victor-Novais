import { ArrowDown } from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { CASES } from "@/lib/cases";
import { CITY } from "@/lib/site";

const PROOF = [
  { value: "65 MB → 2,4 MB", label: "peso do site da Mídias por Vickk" },
  { value: "100 · 100 · 100 · 100", label: "Lighthouse no desktop, nos dois últimos sites" },
  { value: "1 pessoa", label: "do rascunho ao site no ar, você fala direto comigo" },
];

export function Hero() {
  const vickk = CASES[0];
  return (
    <section id="inicio" aria-labelledby="hero-title" className="pt-[calc(var(--header-h)+1.5rem)] lg:pt-[calc(var(--header-h)+3rem)]">
      <div className="container">
        <h1 id="hero-title" className="type-display text-mega">
          <span className="line-mask" style={{ "--line": 0 } as React.CSSProperties}>
            <span>Sites que</span>
          </span>
          <span className="line-mask" style={{ "--line": 1 } as React.CSSProperties}>
            <span>
              trazem <span className="text-go-ink">clientes.</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--reveal-delay": 2 } as React.CSSProperties} className="max-w-md text-lede text-ink-muted">
              Eu crio sites rápidos, bonitos e feitos para vender no WhatsApp, para quem vive do próprio trabalho. De{" "}
              {CITY.split(",")[0]} para o Brasil todo.
            </p>
            <div data-reveal style={{ "--reveal-delay": 3 } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton label="Começar um projeto" message="projeto" origin="hero" size="lg" />
              <Button asChild variant="ghost" size="plain" className="gap-2 text-ink-muted hover:text-ink">
                <a href="#teste">
                  Testar meu site <ArrowDown className="size-4" />
                </a>
              </Button>
            </div>
          </div>

          <figure className="lg:col-span-7">
            <BeforeAfter item={vickk} beforeTag="65,7 MB" afterTag="2,4 MB" priority demo />
            <figcaption className="mt-3 flex items-center justify-between text-sm text-ink-faint">
              <span>Arraste para comparar · {vickk.client}</span>
              <a href={`/trabalhos/${vickk.slug}`} className="text-ink underline-offset-4 hover:underline">
                Ver o case
              </a>
            </figcaption>
          </figure>
        </div>

        <dl className="mt-14 grid border-t border-line sm:grid-cols-3 lg:mt-20">
          {PROOF.map((p, i) => (
            <div
              key={p.value}
              data-reveal
              style={{ "--reveal-delay": i } as React.CSSProperties}
              className="border-b border-line py-5 sm:border-b-0 sm:pr-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6"
            >
              <dt className="sr-only">{p.label}</dt>
              <dd>
                <span className="type-measure block text-xl font-medium sm:text-2xl">{p.value}</span>
                <span className="mt-1 block text-sm text-ink-muted">{p.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
