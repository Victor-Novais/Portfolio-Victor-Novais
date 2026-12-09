import { Check } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PLANS } from "@/lib/offer";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="precos" aria-labelledby="precos-title" className="on-night bg-night py-24 text-on-night lg:py-36">
      <div className="container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="precos-title" data-reveal className="type-display max-w-2xl text-display-xl">
            Preço claro, desde o começo.
          </h2>
          <p data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="max-w-sm text-on-night-muted">
            Valores de partida. O orçamento final sai depois de uma conversa rápida sobre o seu negócio, antes de você
            fechar qualquer coisa.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {PLANS.map((p, i) => (
            <li
              key={p.id}
              data-reveal
              style={{ "--reveal-delay": i } as React.CSSProperties}
              className={cn(
                "flex flex-col rounded-2xl p-6 lg:p-7",
                p.featured ? "bg-go text-ink" : "border border-line-night bg-night-2",
              )}
            >
              <h3 className="type-title text-2xl">{p.name}</h3>
              <p className={cn("mt-2 text-[0.95rem]", p.featured ? "text-ink/75" : "text-on-night-muted")}>{p.pitch}</p>
              <p className="mt-6">
                <span className={cn("block text-sm", p.featured ? "text-ink/75" : "text-on-night-muted")}>a partir de</span>
                <span className="type-measure text-4xl font-medium">{p.price}</span>
                {p.period && <span className={cn("type-measure text-lg", p.featured ? "text-ink/75" : "text-on-night-muted")}>{p.period}</span>}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 text-[0.95rem]">
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", p.featured ? "text-ink" : "text-go-light")} />
                    {item}
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                className="mt-8 w-full justify-between"
                label="Quero esse"
                origin={`preco-${p.id}`}
                text={`Oi, Victor! Vim pelo site da Novais e tenho interesse no pacote "${p.name}" (a partir de ${p.price}${p.period ?? ""}).`}
                variant={p.featured ? "ink" : "paper"}
                orb={p.featured ? "go" : "ink"}
                icon="arrow"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
