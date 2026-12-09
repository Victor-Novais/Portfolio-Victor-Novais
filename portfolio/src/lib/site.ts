/** Dados da Novais num lugar só. */

export const BRAND = "Novais";
export const OWNER = "Victor Novais";
export const CITY = "Salvador, BA";

// Número informado pelo Victor (12 dígitos, padrão comum do WhatsApp para DDD 74). Testar o link.
export const WHATSAPP_NUMBER = "557499896748";
export const EMAIL = "dev.victornovais@gmail.com";

export const SOCIAL = {
  instagram: { url: "https://www.instagram.com/novais_.dev/", label: "@novais_.dev" },
  github: { url: "https://github.com/Victor-Novais", label: "GitHub" },
  linkedin: { url: "https://www.linkedin.com/in/victor-novais-/", label: "LinkedIn" },
};

export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ?? "";
export const GA_ID = (import.meta.env.VITE_GA_ID as string | undefined) ?? "";
export const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID as string | undefined) ?? "";

export const MESSAGES = {
  geral: "Oi, Victor! Vim pelo site da Novais e quero conversar sobre um site para o meu negócio.",
  projeto: "Oi, Victor! Vim pelo site da Novais e quero começar um projeto.",
  duvida: "Oi, Victor! Vim pelo site da Novais e fiquei com uma dúvida.",
} as const;

export type MessageKey = keyof typeof MESSAGES;

export function whatsappUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(subject: string, body = "") {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type ProjectForm = { negocio: string; temSite: string; precisa: string; site: string };

export function projectMessage(f: ProjectForm) {
  const site = f.site.trim();
  return [
    "Oi, Victor! Vim pelo site da Novais e quero um orçamento:",
    `• Negócio: ${f.negocio}`,
    f.temSite ? `• Já tenho site: ${f.temSite}${site ? ` (${site})` : ""}` : "",
    f.precisa ? `• Preciso de: ${f.precisa}` : "",
    "Como funciona?",
  ]
    .filter(Boolean)
    .join("\n");
}
