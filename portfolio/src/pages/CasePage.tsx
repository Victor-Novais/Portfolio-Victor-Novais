import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { BeforeAfter } from "@/components/BeforeAfter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Footer } from "@/components/sections/Footer";
import { CASES, caseBySlug, shot } from "@/lib/cases";
import { useSiteMotion } from "@/hooks/use-site-motion";
import NotFound from "./NotFound";

const CasePage = () => {
  const { slug = "" } = useParams();
  const c = caseBySlug(slug);
  useSiteMotion();
  if (!c) return <NotFound />;

  const next = CASES[(CASES.indexOf(c) + 1) % CASES.length];
  const weight = c.metrics[0];

  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo" className="pt-[calc(var(--header-h)+1.5rem)] lg:pt-[calc(var(--header-h)+3rem)]">
        <article>
          <header className="container">
            <Link to="/#trabalhos" className="inline-flex items-center gap-2 rounded-full py-2 text-sm text-ink-muted hover:text-ink">
              <ArrowLeft className="size-4" /> Todos os trabalhos
            </Link>
            <h1 className="mt-6">
              <span className="block text-lede text-ink-muted">{c.client}</span>
              <span className="type-display mt-3 block max-w-5xl text-display-xl">{c.headline}</span>
            </h1>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {[
                ["Nicho", c.niche],
                ["Projeto", c.kind],
                ["Ano", c.year],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-faint">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-ink-faint">No ar</dt>
                <dd className="mt-0.5">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                    {c.url.replace("https://", "")} <ArrowUpRight className="size-3.5" />
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </header>

          <figure className="container mt-12 lg:mt-16">
            <BeforeAfter item={c} beforeTag={weight.before} afterTag={weight.after} priority demo />
            <figcaption className="mt-3 text-sm text-ink-faint">Arraste para comparar o site antigo com o novo.</figcaption>
          </figure>

          <section aria-labelledby="resultado" className="container mt-20 lg:mt-28">
            <h2 id="resultado" data-reveal className="type-display text-display-l">
              O resultado, em números.
            </h2>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[32rem] border-t border-line text-left">
                <thead>
                  <tr className="text-sm text-ink-faint">
                    <th scope="col" className="py-4 pr-4 font-normal">
                      Medida
                    </th>
                    <th scope="col" className="py-4 pr-4 font-normal">
                      Antes
                    </th>
                    <th scope="col" className="py-4 font-normal">
                      Depois
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.metrics.map((m) => (
                    <tr key={m.label} data-reveal className="border-t border-line">
                      <th scope="row" className="py-5 pr-4 font-medium">
                        {m.label}
                      </th>
                      <td className="type-measure py-5 pr-4 text-ink-muted">{m.before}</td>
                      <td className="type-measure py-5 text-lg font-medium text-go-ink">{m.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-faint">Medido com Lighthouse e com o build de produção, em dezembro de 2026.</p>
          </section>

          <section aria-label="Problema e solução" className="container mt-20 grid gap-12 lg:mt-28 lg:grid-cols-2 lg:gap-16">
            {[
              { title: "O que estava travando", items: c.problem },
              { title: "O que eu fiz", items: c.solution },
            ].map((block, b) => (
              <div key={block.title}>
                <h2 data-reveal className="type-title text-3xl">
                  {block.title}
                </h2>
                <ul className="mt-6 border-t border-line">
                  {block.items.map((item, i) => (
                    <li key={item} data-reveal style={{ "--reveal-delay": i } as React.CSSProperties} className="flex gap-4 border-b border-line py-4">
                      <span aria-hidden className={b === 0 ? "mt-2 size-2 shrink-0 rounded-full bg-ink/30" : "mt-2 size-2 shrink-0 rounded-full bg-go"} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="celular" className="container mt-20 lg:mt-28">
            <h2 id="celular" data-reveal className="type-title text-3xl">
              No celular, onde o cliente está.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-2xl sm:gap-8">
              {(["antes", "depois"] as const).map((w) => (
                <figure key={w} data-reveal>
                  <img
                    src={shot(c.slug, w, "mobile")}
                    alt={`Site de ${c.client} no celular, ${w} do redesign`}
                    width={390}
                    height={866}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[9/16] w-full rounded-2xl border border-ink/10 object-cover object-top"
                  />
                  <figcaption className="mt-2 text-sm capitalize text-ink-faint">{w}</figcaption>
                </figure>
              ))}
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Ferramentas">
              {c.stack.map((s) => (
                <li key={s} className="type-measure rounded-full border border-line px-3 py-1 text-xs text-ink-muted">
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </article>

        <section aria-labelledby="cta-case" className="container mt-24 lg:mt-32">
          <div className="on-night flex flex-col gap-8 rounded-[1.75rem] bg-night p-6 text-on-night sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-16">
            <h2 id="cta-case" className="type-display max-w-2xl text-display-l">
              Quer um resultado assim no seu negócio?
            </h2>
            <WhatsAppButton
              label="Quero um assim"
              origin={`case-${c.slug}`}
              text={`Oi, Victor! Vi o case "${c.client}" no site da Novais e quero algo assim para o meu negócio.`}
              variant="go"
              orb="ink"
              size="lg"
            />
          </div>
          <Link to={`/trabalhos/${next.slug}`} className="group/next mt-6 flex items-center justify-between rounded-2xl border border-line p-6 transition-colors hover:border-ink">
            <span>
              <span className="block text-sm text-ink-faint">Próximo case</span>
              <span className="type-title mt-1 block text-2xl">{next.client}</span>
            </span>
            <ArrowRight className="size-6 transition-transform duration-[var(--dur-base)] ease-out group-hover/next:translate-x-1" />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CasePage;
