// Gera HTML estático de cada rota a partir do build SSR (SEO + primeiro carregamento rápido).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const { render, PRERENDER_ROUTES, headFor } = await import(pathToFileURL(serverEntry).href);
let template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// CSS pequeno: embutir evita uma ida e volta que bloqueia a renderização no 4G.
template = template.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
  const css = fs.readFileSync(path.join(dist, href), "utf8");
  return `<style>${css}</style>`;
});

// Pré-carrega a fonte dos títulos.
const font = fs.readdirSync(path.join(dist, "assets")).find((f) => /^bricolage-grotesque-latin-standard-normal.*\.woff2$/.test(f));
if (font) {
  template = template.replace("</title>", `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const route of PRERENDER_ROUTES) {
  const head = headFor(route);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(head.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(head.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(head.description)}$2`);
  if (route === "/") {
    // Imagem do comparador do hero é o LCP: pré-carrega a versão certa para cada tela.
    html = html.replace(
      "</title>",
      `</title>\n    <link rel="preload" as="image" href="/cases/midias-porvickk-depois-mobile.webp" media="(max-width: 640px)" fetchpriority="high" />\n    <link rel="preload" as="image" href="/cases/midias-porvickk-depois.webp" media="(min-width: 1101px)" fetchpriority="high" />`,
    );
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);
  const outDir = route === "/" ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  // Também /rota.html: servidores que não resolvem /rota → /rota/index.html (ex.: vite preview) acham o HTML certo.
  if (route !== "/") fs.writeFileSync(`${outDir}.html`, html);
  console.log(`prerender: ${route}`);
}

// Sitemap
const base = (process.env.VITE_SITE_URL || "https://portfolio-victor-novais.vercel.app").replace(/\/$/, "");
const urls = PRERENDER_ROUTES.map((r) => `  <url><loc>${base}${r === "/" ? "/" : r}</loc></url>`).join("\n");
fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
