import { Link } from "react-router-dom";
import { Logo } from "@/components/Brand";

const NotFound = () => (
  <main className="container flex min-h-svh flex-col justify-between py-8">
    <Link to="/" aria-label="Novais, página inicial">
      <Logo size="small" className="h-[1.4rem]" />
    </Link>
    <div>
      <p className="type-measure text-ink-faint">404 · página não encontrada</p>
      <p className="type-display mt-4 text-display-xl">Esse link saiu do ar.</p>
      <Link to="/" className="mt-10 inline-flex h-12 items-center rounded-full bg-ink px-6 font-medium text-paper transition-transform active:scale-[0.97]">
        Voltar para o início
      </Link>
    </div>
    <span />
  </main>
);

export default NotFound;
