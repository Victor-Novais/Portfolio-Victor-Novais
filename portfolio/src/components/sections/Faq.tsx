import { Plus } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FAQ } from "@/lib/offer";

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="border-t border-line py-24 lg:py-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 id="duvidas-title" data-reveal className="type-display text-display-l">
              Dúvidas.
            </h2>
            <div data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="mt-8">
              <WhatsAppButton label="Perguntar direto" message="duvida" origin="faq" variant="outline" orb="ink" />
            </div>
          </div>
        </div>
        <div className="border-t border-line lg:col-span-8">
          {FAQ.map((item) => (
            <details key={item.q} className="faq-item group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-6 text-left text-lg font-medium transition-colors hover:text-go-ink sm:text-xl">
                {item.q}
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,border-color] duration-[var(--dur-base)] ease-out group-open:rotate-45 group-open:border-go group-open:bg-go"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="max-w-prose pb-6 pr-12 text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
