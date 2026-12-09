import webp360 from "@/assets/victor-360.webp";
import webp640 from "@/assets/victor-640.webp";
import jpg640 from "@/assets/victor-640.jpg";
import { LogoMark } from "@/components/Brand";
import { SOCIAL } from "@/lib/site";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-24 lg:py-32">
      <div className="container grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-5">
            <picture className="block size-20 shrink-0 overflow-hidden rounded-full bg-night sm:size-24">
              <source type="image/webp" srcSet={`${webp360} 360w, ${webp640} 640w`} sizes="96px" />
              <img src={jpg640} width={640} height={655} loading="lazy" decoding="async" alt="Victor Novais" className="size-full object-cover object-top" />
            </picture>
            <h2 id="sobre-title" className="type-display text-display-l">
              Oi, eu sou o Victor
            </h2>
          </div>

          <div className="mt-8 max-w-prose space-y-5 text-lede text-ink-muted">
            <p>
              Eu desenho e programo cada site, do primeiro rascunho até ele estar no ar. Moro em Salvador, estudei Engenharia
              de Software na Católica e fiz a formação Full Stack da Cubos Academy.
            </p>
            <p>
              Quando você me chama no WhatsApp, é comigo que você fala. Eu prefiro poucos projetos bem feitos a muitos
              entregues no automático.
            </p>
          </div>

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

        <aside aria-labelledby="nome-title" className="rounded-[1.75rem] bg-paper-2 p-6 sm:p-8 lg:col-span-4 lg:col-start-9 lg:self-start">
          <LogoMark className="text-[2.5rem] text-ink" />
          <h3 id="nome-title" className="type-title mt-6 text-2xl">
            Por que Novais
          </h3>
          <p className="mt-3 text-ink-muted">
            É o meu sobrenome. E, no português antigo, <em>novais</em> eram as terras lavradas pela primeira vez, preparadas
            para dar fruto. É o que eu quero que o seu site seja para o seu negócio.
          </p>
          <p className="mt-4 text-sm text-ink-faint">
            O N da logo é feito de pixels, montado um por um, como cada site.
          </p>
        </aside>
      </div>
    </section>
  );
}
