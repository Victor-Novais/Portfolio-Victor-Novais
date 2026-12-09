import webp360 from "@/assets/victor-360.webp";
import webp640 from "@/assets/victor-640.webp";
import jpg640 from "@/assets/victor-640.jpg";
import { SOCIAL } from "@/lib/site";

const PRINCIPLES = [
  { title: "Sem construtor de sites", text: "Nada de template arrastado. Cada site é desenhado e programado para o seu negócio." },
  { title: "Você fala com quem faz", text: "Sem atendimento, sem repasse. A pessoa que responde o WhatsApp é a que escreve o código." },
  { title: "Medido, não achado", text: "Velocidade, acessibilidade e cliques medidos antes e depois. Você recebe os números." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-24 lg:py-36">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-8">
        <figure data-reveal className="lg:col-span-4">
          <picture className="block overflow-hidden rounded-[1.75rem] bg-night">
            <source type="image/webp" srcSet={`${webp360} 360w, ${webp640} 640w`} sizes="(min-width: 1024px) 30vw, 80vw" />
            <img
              src={jpg640}
              width={640}
              height={655}
              loading="lazy"
              decoding="async"
              alt="Victor Novais, de boné, olhando para a câmera"
              className="aspect-square size-full object-cover object-top"
            />
          </picture>
        </figure>

        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="sobre-title" data-reveal className="type-display text-display-l">
            Oi, eu sou o Victor.
          </h2>
          <div data-reveal style={{ "--reveal-delay": 1 } as React.CSSProperties} className="mt-6 space-y-4 text-lede text-ink-muted">
            <p>
              A Novais sou eu: design e código, do primeiro rascunho ao site no ar. Moro em Salvador e faço sites para quem
              vive do próprio trabalho e precisa que a internet traga clientes, não só likes.
            </p>
            <p className="text-base">
              Engenharia de Software pela Universidade Católica do Salvador · Desenvolvedor Full Stack pela Cubos Academy.
            </p>
          </div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} data-reveal style={{ "--reveal-delay": i } as React.CSSProperties} className="bg-paper p-6">
                <dt className="type-title text-xl">{p.title}</dt>
                <dd className="mt-2 text-[0.95rem] text-ink-muted">{p.text}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 flex flex-wrap gap-2">
            {Object.values(SOCIAL).map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full border border-ink/15 px-4 text-sm transition-colors hover:border-ink"
                >
                  {s.label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
