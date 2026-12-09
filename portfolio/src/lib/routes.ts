import { CASES, caseBySlug } from "./cases";

/** Rotas que viram HTML estático no build (scripts/prerender.mjs). */
export const PRERENDER_ROUTES = ["/", "/privacidade", ...CASES.map((c) => `/trabalhos/${c.slug}`)];

const DEFAULT = {
  title: "Novais · Sites que trazem clientes · Victor Novais, Salvador",
  description:
    "Sites rápidos, bonitos e feitos para vender no WhatsApp, para quem vive do próprio trabalho. Landing page a partir de R$ 1.200. Veja os cases e teste o seu site.",
};

/** Título e descrição de cada rota (usado no pré-render e no navegador). */
export function headFor(path: string) {
  const m = path.match(/^\/trabalhos\/([^/]+)/);
  if (m) {
    const c = caseBySlug(m[1]);
    if (c) return { title: `${c.client} · Case Novais`, description: `${c.headline} ${c.summary}` };
  }
  if (path === "/privacidade") return { title: "Política de privacidade · Novais", description: DEFAULT.description };
  return DEFAULT;
}
