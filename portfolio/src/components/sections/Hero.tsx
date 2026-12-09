import { ArrowDown } from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { CASES } from "@/lib/cases";

/** O que o dono de negócio quer saber, dito do jeito dele. Números só quando ele entende o número. */
const PROOF = [
  { title: "27 vezes mais leve", text: "O site da Mídias por Vickk agora abre até no 4G fraco." },
  { title: "Nota máxima no Google", text: "Os dois últimos sites tiraram 100 no teste de qualidade do Google, no computador." },
  { title: "Você fala comigo", text: "Do primeiro oi ao site no ar, sem atendente e sem repasse." },
  { title: "Preço antes de começar", text: "Você sabe quanto vai pagar antes de fechar qualquer coisa." },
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
              trazem <span className="text-go-ink">clientes</span>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <p data-reveal style={{ "--reveal-delay": 2 } as React.CSSProperties} className="max-w-md text-lede text-ink-muted">
              Sou o Victor. Faço sites rápidos e bonitos para profissionais e pequenos negócios, com cada botão levando o
              cliente direto para o seu WhatsApp.
            </p>
            <div data-reveal style={{ "--reveal-delay": 3 } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton label="Começar um projeto" message="projeto" origin="hero" size="lg" orb="go" />
              <Button asChild variant="ghost" size="plain" className="gap-2 text-ink-muted hover:text-ink">
                <a href="#teste">
                  Testar meu site <ArrowDown className="size-4" />
                </a>
              </Button>
            </div>
          </div>

          <figure className="lg:col-span-7">
            <BeforeAfter item={vickk} priority demo />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-ink-faint">
              <span>Arraste para ver o antes e o depois do site da {vickk.client}</span>
              <a href={`/trabalhos/${vickk.slug}`} className="shrink-0 text-ink underline-offset-4 hover:underline">
                Ver o case
              </a>
            </figcaption>
          </figure>
        </div>

        <ul className="mt-16 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {PROOF.map((p) => (
            <li key={p.title} className="border-b border-line py-6 lg:border-b-0">
              <p className="type-title text-2xl">{p.title}</p>
              <p className="mt-2 text-[0.95rem] text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
