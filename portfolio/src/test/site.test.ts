import { describe, expect, it } from "vitest";
import { MESSAGES, projectMessage, whatsappUrl, WHATSAPP_NUMBER } from "@/lib/site";
import { CASES } from "@/lib/cases";
import { PLANS, FAQ } from "@/lib/offer";
import { PRERENDER_ROUTES, headFor } from "@/lib/routes";

describe("WhatsApp", () => {
  it("usa o número da Novais", () => {
    expect(new URL(whatsappUrl("x")).pathname).toBe(`/${WHATSAPP_NUMBER}`);
  });
  it("toda mensagem pronta diz que veio do site", () => {
    Object.values(MESSAGES).forEach((m) => expect(m).toMatch(/^Oi, Victor!.*site da Novais/));
  });
  it("mensagem do formulário inclui só o que foi preenchido", () => {
    const m = projectMessage({ negocio: "Saúde e bem-estar", temSite: "Sim", precisa: "Redesign", site: "clinica.com.br" });
    expect(m).toContain("• Negócio: Saúde e bem-estar");
    expect(m).toContain("• Já tenho site: Sim (clinica.com.br)");
    expect(m).toContain("• Preciso de: Redesign");
    expect(projectMessage({ negocio: "Outro", temSite: "", precisa: "", site: "" })).not.toContain("Preciso de");
  });
});

describe("conteúdo", () => {
  it("todo case tem métricas, problema, solução e link no ar", () => {
    CASES.forEach((c) => {
      expect(c.metrics.length).toBeGreaterThan(0);
      expect(c.problem.length).toBeGreaterThan(0);
      expect(c.solution.length).toBeGreaterThan(0);
      expect(c.url).toMatch(/^https:\/\//);
    });
  });
  it("preços aprovados", () => {
    expect(PLANS.map((p) => p.price)).toEqual(["R$ 1.200", "R$ 2.500", "R$ 1.500", "R$ 150"]);
  });
  it("FAQ sem perguntas repetidas", () => {
    expect(new Set(FAQ.map((f) => f.q)).size).toBe(FAQ.length);
  });
  it("toda página de case é pré-renderizada com título próprio", () => {
    CASES.forEach((c) => {
      expect(PRERENDER_ROUTES).toContain(`/trabalhos/${c.slug}`);
      expect(headFor(`/trabalhos/${c.slug}`).title).toContain(c.client);
    });
  });
});
