import { Link, useLocation } from "react-router-dom";
import { Wordmark } from "@/components/Brand";
import { NAV } from "@/lib/nav";
import { CASES } from "@/lib/cases";
import { CITY, EMAIL, SOCIAL, mailtoUrl } from "@/lib/site";

export function Footer() {
  const { pathname } = useLocation();
  const href = (h: string) => (pathname === "/" ? h : `/${h}`);
  const link = "rounded-sm text-ink-muted transition-colors hover:text-ink";

  return (
    <footer className="overflow-hidden pb-safe pt-16 lg:pt-24">
      <div className="container">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-12 lg:gap-8">
          <nav aria-label="Rodapé" className="lg:col-span-3">
            <h3 className="text-sm text-ink-faint">Navegue</h3>
            <ul className="mt-4 space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={href(n.href)} className={link}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h3 className="text-sm text-ink-faint">Cases</h3>
            <ul className="mt-4 space-y-3">
              {CASES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/trabalhos/${c.slug}`} className={link}>
                    {c.client}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-sm text-ink-faint">Contato</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={mailtoUrl("Projeto de site · Novais")} className={link}>
                  {EMAIL}
                </a>
              </li>
              {Object.values(SOCIAL).map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {s.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
              <li className="text-ink-muted">{CITY}</li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="mt-16 select-none lg:mt-24">
          <Wordmark className="text-[clamp(5rem,1rem+21vw,20rem)] leading-[0.8]" />
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-sm text-ink-faint sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Novais · Victor Novais</p>
          <Link to="/privacidade" className={link}>
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
