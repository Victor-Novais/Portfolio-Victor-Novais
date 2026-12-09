import { useEffect, useRef, useState } from "react";
import { STEPS } from "@/lib/offer";
import { cn } from "@/lib/utils";

/** Método em 5 passos; o passo no centro da tela acende (TinyWins). */
export function Method() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.index))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metodo" aria-labelledby="metodo-title" className="py-24 lg:py-36">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 id="metodo-title" data-reveal className="type-display text-display-l">
              O método.
            </h2>
            <p data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="mt-5 max-w-xs text-ink-muted">
              O mesmo processo em todo projeto. É por isso que os números aparecem.
            </p>
          </div>
        </div>
        <ol className="border-t border-line lg:col-span-8">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => (refs.current[i] = el)}
              data-index={i}
              data-active={active === i}
              className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-8 sm:grid-cols-[4rem_1fr] lg:py-10"
            >
              <span className="type-measure pt-1 text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3
                  className={cn(
                    "type-display text-display-m transition-colors duration-[var(--dur-slow)] ease-out",
                    "text-ink lg:text-ink/55 lg:group-data-[active=true]:text-ink",
                  )}
                >
                  {s.title}
                </h3>
                <p className="mt-3 max-w-prose text-ink-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
