import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { buildUses, heroVideo } from "../lib/content";

const whatsapp = "https://wa.me/923135577597";
const pages = [
  "/",
  "/products",
  "/products/commercial-plywood",
  "/products/shuttering-plywood",
  "/products/marine-plywood",
  "/products/flexible-plywood",
  "/products/block-board",
  "/products/veneers",
  "/about",
  "/contact",
  "/admin/login",
];

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`pages load cleanly without sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of pages) {
      const res = await page.goto(path, { waitUntil: "load" });
      expect(res?.status(), path).toBe(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
      expect(await page.locator("body").innerText(), path).not.toMatch(/to be confirmed|sample listing|photo pending|\u2014/i);
    }
    expect(errors).toEqual([]);
  });
}

for (const width of [390, 1440]) {
  test(`no accessibility violations at ${width}px`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${path}: ${v.id} ${v.nodes[0].target}`)).toEqual([]);
    }
    await context.close();
  });
}

test("internal links work", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href^='/']", (a) => a.map((x) => x.getAttribute("href")!.split("#")[0]));
    hrefs.filter(Boolean).forEach((h) => links.add(h));
  }
  expect(links.size).toBeGreaterThan(9);
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
});

test("quotation form validates, then prepares a WhatsApp message", async ({ page }) => {
  await page.goto("/contact?product=Veneers", { waitUntil: "networkidle" });
  await expect(page.locator("#product_interest")).toHaveValue("Veneers");
  await page.getByRole("button", { name: "Prepare my request" }).click();
  await expect(page.locator("#name-error")).toBeVisible();
  await expect(page.locator("#phone-error")).toBeVisible();

  await page.fill("#name", "Test & Visitor");
  await page.fill("#phone", "0300 0000000");
  await page.fill("#thickness", "18 mm");
  await page.getByRole("button", { name: "Prepare my request" }).click();
  const link = page.getByRole("link", { name: "Open WhatsApp to send" });
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.href.startsWith(whatsapp)).toBe(true);
  for (const part of ["Test & Visitor", "0300 0000000", "Veneers", "18 mm"]) {
    expect(url.searchParams.get("text")).toContain(part);
  }
  await expect(page.locator("form [aria-live]")).toContainText("not sent yet");
});

test("building helper suggests a board and pre-fills the form", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const use of buildUses) {
    await page.getByRole("radio", { name: use.label, exact: true }).check({ force: true });
    await expect(page.getByText(use.note)).toBeVisible();
  }
  await page.getByRole("radio", { name: "Wardrobe" }).check({ force: true });
  await page.getByRole("link", { name: "Ask for a price" }).click();
  await page.waitForURL("**/contact?**");
  await expect(page.locator("#product_interest")).toHaveValue("Commercial Plywood");
  await expect(page.locator("#use")).toHaveValue("Wardrobe");
  await expect(page.locator("#message")).toHaveValue(/MR/);
});

test("search engine and security basics", async ({ page, request }) => {
  const res = await request.get("/");
  expect(res.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages.filter((p) => p !== "/" && !p.startsWith("/admin"))) expect(sitemap).toContain(`${path}</loc>`);

  const seen = new Set<string>();
  for (const path of pages.filter((p) => !p.startsWith("/admin"))) {
    await page.goto(path);
    seen.add(await page.title());
    seen.add((await page.locator("meta[name=description]").getAttribute("content"))!);
    await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute("content", /opengraph-image/);
  }
  expect(seen.size).toBe((pages.length - 1) * 2);

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test.describe("hero video", () => {
  test("shows only the poster until the film is ready", async ({ page }) => {
    test.skip(heroVideo.ready, "film is in place");
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("video")).toHaveCount(0);
  });

  test("plays muted, and can be paused and played", async ({ page }) => {
    test.skip(!heroVideo.ready, "waiting for the film");
    await page.goto("/");
    const paused = () => page.locator("video").evaluate((v: HTMLVideoElement) => v.paused);
    await expect.poll(paused).toBe(false);
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.playsInline)).toBe(true);
    await page.getByRole("button", { name: "Pause video" }).click();
    await expect.poll(paused).toBe(true);
    await page.getByRole("button", { name: "Play video" }).click();
    await expect.poll(paused).toBe(false);
  });

  test("never loads with reduced motion or data saver", async ({ browser }) => {
    for (const saveData of [false, true]) {
      const page = await browser.newPage({ reducedMotion: saveData ? "no-preference" : "reduce" });
      if (saveData) {
        await page.addInitScript(() =>
          Object.defineProperty(navigator, "connection", { value: { saveData: true }, configurable: true }),
        );
      }
      const requests: string[] = [];
      page.on("request", (r) => r.url().includes("/video/") && requests.push(r.url()));
      await page.goto("/", { waitUntil: "networkidle" });
      await expect(page.locator("video")).toHaveCount(0);
      expect(requests).toEqual([]);
      await page.close();
    }
  });
});
