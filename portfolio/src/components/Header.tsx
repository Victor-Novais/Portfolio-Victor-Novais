import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/Brand";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === "/";
  const href = (h: string) => (home ? h : `/${h}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 h-[var(--header-h)] transition-[background-color,box-shadow] duration-[var(--dur-base)] ease-out",
        scrolled ? "bg-paper/85 shadow-[0_1px_0_hsl(var(--line))] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="container flex h-full items-center justify-between gap-6">
        <Link to="/" aria-label="Novais, página inicial" className="rounded-sm">
          <Logo size="small" animate className="h-[1.4rem] text-ink" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={href(item.href)}
                  className="rounded-full px-4 py-2 text-[0.95rem] text-ink-muted transition-colors duration-[var(--dur-fast)] hover:bg-ink/5 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton label="Começar um projeto" message="projeto" origin="header" className="hidden h-10 text-sm sm:inline-flex" />
          <Sheet>
            <SheetTrigger className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden" aria-label="Abrir menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="on-night flex w-full flex-col border-none bg-night p-0 text-on-night sm:max-w-sm [&>button]:hidden">
              <div className="flex h-[var(--header-h)] items-center justify-between px-4">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Navegue pelas seções do site</SheetDescription>
                <Logo size="small" className="h-[1.4rem] text-on-night" />
                <SheetClose className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Fechar menu">
                  <X className="size-5" />
                </SheetClose>
              </div>
              <nav aria-label="Menu" className="flex-1 px-4 pt-6">
                <ul className="divide-y divide-line-night border-y border-line-night">
                  {NAV.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <a href={href(item.href)} className="type-display flex py-5 text-4xl">
                          {item.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="px-4 pb-safe pt-6">
                <WhatsAppButton label="Começar um projeto" message="projeto" origin="menu" variant="go" orb="ink" size="lg" className="w-full justify-between" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
