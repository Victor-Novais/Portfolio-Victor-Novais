import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/** Injeta canonical, og:url e og:image absolutos quando VITE_SITE_URL estiver definido. */
function seoTags(siteUrl: string): Plugin {
  return {
    name: "seo-tags",
    transformIndexHtml(html) {
      const base = siteUrl.replace(/\/$/, "");
      if (!base) return html;
      const tags = [
        `<link rel="canonical" href="${base}/" />`,
        `<meta property="og:url" content="${base}/" />`,
      ].join("\n    ");
      return html
        .replace("</head>", `    ${tags}\n  </head>`)
        .replaceAll('content="/og-image.jpg"', `content="${base}/og-image.jpg"`)
        .replace('"url": ""', `"url": "${base}/"`)
        .replace('"image": "/og-image.jpg"', `"image": "${base}/og-image.jpg"`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: "::",
      port: 8080,
      hmr: { overlay: false },
    },
    plugins: [react(), seoTags(env.VITE_SITE_URL ?? "")].filter(Boolean),
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
    },
  };
});
