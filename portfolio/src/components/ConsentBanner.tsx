import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GA_ID, META_PIXEL_ID } from "@/lib/site";

const KEY = "cn-consent";

function loadAnalytics() {
  if (GA_ID && !window.gtag) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
  }
  if (META_PIXEL_ID && !window.fbq) {
    /* Snippet oficial do Meta Pixel, condensado */
    type Fbq = ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[];
      loaded: boolean;
      version: string;
    };
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue.push(args);
    } as Fbq;
    Object.assign(n, { queue: [], loaded: true, version: "2.0" });
    window.fbq = n;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    window.fbq!("init", META_PIXEL_ID);
    window.fbq!("track", "PageView");
  }
}

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function write(value: "yes" | "no") {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* navegação privada: a escolha vale só para esta visita */
  }
}

/** Só existe quando há GA4 ou Meta Pixel configurados (VITE_GA_ID / VITE_META_PIXEL_ID). */
export function ConsentBanner() {
  const enabled = Boolean(GA_ID || META_PIXEL_ID);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const choice = read();
    if (choice === "yes") loadAnalytics();
    else if (choice === null) setOpen(true);
  }, [enabled]);

  if (!enabled || !open) return null;

  const decide = (value: "yes" | "no") => {
    write(value);
    if (value === "yes") loadAnalytics();
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 rounded-2xl bg-ink p-5 text-sm text-paper shadow-[0_12px_40px_-12px_rgb(0_0_0/0.5)] sm:left-6 sm:right-auto sm:max-w-sm"
    >
      <p>
        Uso cookies para entender quantas pessoas visitam o site. Nada de dados fiscais.{" "}
        <Link to="/privacidade" className="underline">
          Saiba mais
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => decide("yes")} className="h-10 rounded-full bg-paper px-4 font-medium text-ink active:scale-[0.97]">
          Aceitar
        </button>
        <button type="button" onClick={() => decide("no")} className="h-10 rounded-full px-4 text-paper/80 hover:text-paper">
          Recusar
        </button>
      </div>
    </div>
  );
}
