import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { MESSAGES, whatsappUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

/** Só no celular, depois do hero, e some sobre o teste de velocidade e o formulário. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const covers = ["teste", "precos", "contato"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!hero) return;
    let heroOut = false;
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) heroOut = !e.isIntersecting;
        else if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      });
      setVisible(heroOut && inView.size === 0);
    });
    observer.observe(hero);
    covers.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappUrl(MESSAGES.geral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Victor no WhatsApp (abre o WhatsApp)"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => track("whatsapp_click", { origem: "flutuante" })}
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 grid size-14 place-items-center rounded-full bg-go text-ink lg:hidden",
        "shadow-[0_10px_30px_-8px_rgb(0_0_0/0.35)] transition-[opacity,transform] duration-[var(--dur-base)] ease-out active:scale-95",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
