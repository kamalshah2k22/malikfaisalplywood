import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { buildUses, heroVideo } from "../lib/content";
import { starterProducts } from "../lib/starter-products";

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
  "/products/shuttering-plywood/film-faced-shuttering-plywood",
  "/products/marine-plywood/bwp-marine-plywood",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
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

test.describe("accessibility", () => {
  test.describe.configure({ mode: "parallel" });
  for (const width of [390, 1440]) {
    for (const path of pages) {
      test(`no violations on ${path} at ${width}px`, async ({ browser }) => {
        const context = await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
        const page = await context.newPage();
        await page.goto(path);
        // Google's own map is not ours to test.
        const { violations } = await new AxeBuilder({ page }).exclude("iframe[src*='google.com/maps']").analyze();
        expect(violations.map((v) => `${v.id} ${v.nodes[0].target}`)).toEqual([]);
        await context.close();
      });
    }
  }
});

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

test("every product says its sizes are general and leads to a quotation", async ({ page, request }) => {
  for (const p of starterProducts) {
    expect((await request.get(p.images[0])).status(), p.images[0]).toBe(200);
  }
  await page.goto("/products");
  await expect(page.locator("article")).toHaveCount(starterProducts.length);
  await page.goto("/products/block-board/block-board", { waitUntil: "networkidle" });
  await expect(page.getByText("common market sizes")).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Get a quotation" }).first().click();
  await expect(page.locator("#product_interest")).toHaveValue("Block Board");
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

test("product pictures slide, and open full screen", async ({ page }) => {
  for (const p of starterProducts) expect(p.images.length, p.slug).toBeGreaterThanOrEqual(3);
  await page.goto("/products/block-board/block-board", { waitUntil: "networkidle" });
  const gallery = page.getByRole("group", { name: "Pictures of" });
  await expect(gallery.getByText("1 / 4")).toBeVisible();
  await gallery.getByRole("button", { name: "Next picture" }).click();
  await expect(gallery.getByText("2 / 4")).toBeVisible();
  await gallery.getByRole("button", { name: "Full sheets", exact: true }).click();
  await expect(gallery.getByText("4 / 4")).toBeVisible();
  await gallery.getByRole("button", { name: /Open full screen/ }).click();
  const view = page.getByRole("dialog");
  await expect(view).toContainText("4 of 4");
  expect((await new AxeBuilder({ page }).include("dialog").analyze()).violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("ArrowRight");
  await expect(view).toContainText("1 of 4");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(view).toBeHidden();
  await expect(gallery.getByText("2 / 4")).toBeVisible();
});

test("category names fit inside their boxes", async ({ page }) => {
  for (const width of [1024, 1280, 1520, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/products");
    const over = await page
      .getByRole("navigation", { name: "Product categories" })
      .locator("a")
      .evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth).length);
    expect(over, `${width}px`).toBe(0);
  }
});

test("contact page shows the store on a map", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("link", { name: "See the map" }).click();
  await expect(page.locator("#visit")).toBeInViewport();
  await expect(page.locator("#visit iframe")).toHaveAttribute("src", /google\.com\/maps\?q=Malik\+Faisal.*output=embed/);
  await expect(page.locator("#visit dl")).toContainText("@");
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
    await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute("content", /opengraph-image|images\/products/);
  }
  expect(seen.size).toBe((pages.length - 1) * 2);

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("header is transparent, scrolls away, and back to top returns", async ({ page }) => {
  await page.goto("/products");
  const header = page.locator("header").first();
  const bar = header.getByRole("navigation", { name: "Main" });
  await expect(bar).toBeInViewport();
  for (const path of ["/", "/products", "/about", "/contact", "/products/veneers", "/products/veneers/natural-wood-veneer"]) {
    await page.goto(path);
    // The banner starts right under the topbar, behind the transparent header.
    const gap = await page.evaluate(() => {
      const main = document.querySelector("main")!.getBoundingClientRect().top;
      return main - document.querySelector("header aside")!.getBoundingClientRect().bottom;
    });
    expect(Math.abs(gap), path).toBeLessThan(1);
  }
  await page.goto("/products");
  const up = page.getByRole("button", { name: "Back to top" });
  await expect(up).toBeHidden();
  await page.evaluate(() => window.scrollTo({ top: 2500, behavior: "instant" }));
  await expect(bar).not.toBeInViewport();
  await up.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(up).toBeHidden();
});

test("content that animates in always ends up visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/products"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.locator("[data-reveal=wait]").first()).toBeAttached();
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await expect(page.locator("[data-reveal=wait]")).toHaveCount(0);
  }
});

test("products dropdown opens by mouse and keyboard", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const bar = page.getByRole("navigation", { name: "Main" });
  const veneers = bar.getByRole("link", { name: "Veneers" });
  await expect(veneers).toBeHidden();
  await bar.getByRole("link", { name: "Products" }).hover();
  await expect(veneers).toBeVisible();
  await page.mouse.move(5, 500);
  await expect(veneers).toBeHidden();
  const arrow = bar.getByRole("button", { name: "Product categories" });
  await arrow.focus();
  await page.keyboard.press("Enter");
  await expect(veneers).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(veneers).toBeHidden();
  await expect(arrow).toBeFocused();
  await page.keyboard.press("Enter");
  await veneers.click();
  await expect(page).toHaveURL(/\/products\/veneers$/);
  await expect(veneers).toBeHidden();
});

test("phone menu opens, traps focus and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  expect(await page.locator("main").evaluate((e: HTMLElement) => e.inert)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("about film plays only on screen, can be paused, and respects reduced motion", async ({ page }) => {
  const film = page.locator("main figure video");
  const paused = () => film.evaluate((v: HTMLVideoElement) => v.paused);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  await page.locator("main figure").scrollIntoViewIfNeeded();
  await expect.poll(paused).toBe(false);
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect.poll(paused).toBe(true);
  await page.locator("main figure").scrollIntoViewIfNeeded();
  await expect.poll(paused).toBe(false);
  await page.getByRole("button", { name: "Pause video" }).click();
  await expect.poll(paused).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.locator("main figure").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  await expect(film).toHaveCount(0);
  await page.getByRole("button", { name: "Play video" }).click();
  await expect.poll(paused).toBe(false);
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
