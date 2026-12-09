import { STEPS } from "@/lib/offer";

/** Como eu trabalho: 4 passos lado a lado, em linguagem de cliente. */
export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title" className="py-24 lg:py-32">
      <div className="container">
        <h2 id="metodo-title" className="type-display max-w-2xl text-display-l">
          Como eu trabalho
        </h2>
        <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t border-ink py-6">
              <span className="text-sm text-ink-faint">Passo {i + 1}</span>
              <h3 className="type-title mt-3 text-2xl">{s.title}</h3>
              <p className="mt-3 text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
