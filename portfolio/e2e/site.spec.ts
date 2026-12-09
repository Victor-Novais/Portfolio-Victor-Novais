import { expect, test } from "@playwright/test";

const waText = (href: string | null) => new URL(href ?? "").searchParams.get("text") ?? "";

const PSI = (score: number) => ({
  lighthouseResult: {
    categories: { performance: { score: score / 100 } },
    audits: {
      "largest-contentful-paint": { numericValue: 7200 },
      "total-byte-weight": { numericValue: 8 * 1024 * 1024 },
    },
  },
});

test("HTML pré-renderizado: conteúdo, idioma, SEO e páginas de case", async ({ request }) => {
  const home = await (await request.get("/")).text();
  expect(home).toContain('lang="pt-BR"');
  expect(home).toContain("Sites que");
  expect(home).toContain('"@type":"FAQPage"');
  expect(home).toContain('property="og:image"');
  const caso = await (await request.get("/trabalhos/midias-porvickk")).text();
  expect(caso).toContain("<title>Mídias por Vickk · Case Novais</title>");
  expect(caso).toContain("65,7 MB");
  expect((await request.get("/sitemap.xml")).ok()).toBeTruthy();
});

test("CTA do hero abre o WhatsApp da Novais com mensagem de projeto", async ({ page }) => {
  await page.goto("/");
  const cta = page.locator('a[data-origin="hero"]');
  const url = new URL((await cta.getAttribute("href")) ?? "");
  expect(url.pathname).toBe("/5574998196748");
  expect(waText(await cta.getAttribute("href"))).toContain("começar um projeto");
});

test("comparador antes × depois responde ao teclado", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider", { name: /Comparar o site de Mídias por Vickk/ });
  await slider.focus();
  await slider.press("Home");
  await expect(slider).toHaveValue("0");
  await slider.press("End");
  await expect(slider).toHaveValue("100");
});

test("teste de velocidade mostra nota e leva o resultado pro WhatsApp", async ({ page }) => {
  await page.route(/pagespeedonline/, (route) => route.fulfill({ json: PSI(34) }));
  await page.goto("/#teste");
  const box = page.locator("#teste");
  await box.getByRole("button", { name: /Testar velocidade/ }).click();
  await expect(box.getByRole("alert")).toContainText("seusite.com.br");
  await box.getByLabel("Endereço do seu site").fill("exemplo.com.br");
  await box.getByRole("button", { name: /Testar velocidade/ }).click();
  await expect(box).toContainText("34");
  await expect(box).toContainText("7,2 s");
  await expect(box).toContainText("8,0 MB");
  const text = waText(await box.locator('a[data-origin="speedtest"]').getAttribute("href"));
  expect(text).toContain("https://exemplo.com.br/");
  expect(text).toContain("Nota no celular: 34");
});

test("teste de velocidade com erro oferece análise manual", async ({ page }) => {
  await page.route(/pagespeedonline/, (route) => route.fulfill({ status: 429, body: "quota" }));
  await page.goto("/#teste");
  const box = page.locator("#teste");
  await box.getByLabel("Endereço do seu site").fill("exemplo.com.br");
  await box.getByRole("button", { name: /Testar velocidade/ }).click();
  await expect(box).toContainText("Não consegui testar agora.");
  expect(waText(await box.locator('a[data-origin="speedtest-erro"]').getAttribute("href"))).toContain("exemplo.com.br");
});

test("cada pacote tem CTA com o nome e o preço", async ({ page }) => {
  await page.goto("/#precos");
  const links = page.locator('#precos a[data-origin^="preco-"]');
  await expect(links).toHaveCount(4);
  expect(waText(await links.nth(1).getAttribute("href"))).toContain('"Site completo" (a partir de R$ 2.500)');
});

test("formulário exige o negócio e monta a mensagem", async ({ page, context }) => {
  await page.goto("/#contato");
  const form = page.locator("#contato form");
  await form.getByRole("button", { name: /Enviar no WhatsApp/ }).click();
  await expect(form.getByRole("alert")).toBeVisible();
  await form.getByText("Saúde e bem-estar").click();
  await form.getByText("Sim", { exact: true }).click();
  await form.getByLabel("Endereço do site atual").fill("clinica.com.br");
  await form.getByText("Redesign", { exact: true }).click();
  await expect(form).toContainText("• Já tenho site: Sim (clinica.com.br)");
  await context.route(/wa\.me/, (route) => route.fulfill({ status: 200, body: "ok" }));
  const [popup] = await Promise.all([context.waitForEvent("page"), form.getByRole("button", { name: /Enviar no WhatsApp/ }).click()]);
  expect(new URL(popup.url()).searchParams.get("text")).toContain("• Preciso de: Redesign");
  await popup.close();
});

test("case abre pela home, mostra números e leva ao próximo case", async ({ page }) => {
  await page.goto("/#trabalhos");
  await page.locator("#trabalhos").getByRole("link", { name: /Camile Novais/ }).click();
  await expect(page).toHaveURL(/\/trabalhos\/camile-novais$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("quiz");
  await expect(page.getByRole("table")).toContainText("fora do ar");
  await expect(page).toHaveTitle("Camile Novais · Case Novais");
  await page.getByRole("link", { name: /Próximo case/ }).click();
  await expect(page).toHaveURL(/\/trabalhos\/midias-porvickk$/);
});

test("FAQ abre pelo teclado", async ({ page }) => {
  await page.goto("/#duvidas");
  const first = page.locator("#duvidas details").first();
  await first.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("open", "");
});

test("privacidade e 404", async ({ page }) => {
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidade");
  await page.goto("/trabalhos/nao-existe");
  await expect(page.getByText("Esse link saiu do ar.")).toBeVisible();
});

test("sem erros no console", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.mouse.wheel(0, 8000);
  await page.waitForTimeout(800);
  await page.goto("/trabalhos/midias-porvickk");
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test.describe("Mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "só no celular");

  test("menu abre, navega e fecha", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("link", { name: "Preços" }).click();
    await expect(dialog).toBeHidden();
    await expect(page.locator("#precos")).toBeInViewport();
  });

  test("sem rolagem horizontal e nada vazando da tela", async ({ page }) => {
    for (const path of ["/", "/trabalhos/midias-porvickk"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});
