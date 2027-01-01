import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("local health, approved vectors, self-hosted font, and accessible shell", async ({
  page,
  request,
}, testInfo) => {
  for (const url of [
    "http://127.0.0.1:3000/health",
    "http://127.0.0.1:8000/health",
  ]) {
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  }
  const urls = [];
  const errors = [];
  page.on("request", (request) => urls.push(request.url()));
  page.on("pageerror", (error) => errors.push(error.message));
  const sizes = [
    [320, 568],
    [360, 800],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1280, 800],
    [1440, 900],
    [1920, 1080],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    // `/` redirects on a verified session, so the public shell is the sign-in
    // page. It carries both approved marks, which is what this test proves.
    await page.goto("/auth/sign-in");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Sign in to Shoulder",
    );
    // Screen readers announce the title first; "Shoulder" alone names no page.
    await expect(page).toHaveTitle("Sign in — Shoulder");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: testInfo.outputPath(`shell-${width}.png`),
      fullPage: true,
    });
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  for (const [index, name] of [
    "shoulder-wordmark",
    "shoulder-mark",
  ].entries()) {
    const source = readFileSync(`assets/brand/${name}.svg`, "utf8");
    const expectedPaths = [...source.matchAll(/\sd="([^"]+)"/g)].map(
      (match) => match[1],
    );
    const svg = page
      .getByRole("img", { name: "Shoulder", exact: true })
      .nth(index);
    expect(
      await svg
        .locator("path")
        .evaluateAll((paths) => paths.map((path) => path.getAttribute("d"))),
    ).toEqual(expectedPaths);
    expect(await svg.getAttribute("viewBox")).toBe(
      name === "shoulder-mark" ? "0 0 24 24" : "0 0 70 24",
    );
  }
  expect(await page.locator("img").count()).toBe(0);
  expect(
    urls.filter((url) => !url.startsWith("http://127.0.0.1:3000/")),
  ).toEqual([]);
  expect(urls.some((url) => url.endsWith(".woff2"))).toBe(true);
  expect(
    await page.evaluate(async () => {
      const family = getComputedStyle(document.body)
        .fontFamily.split(",", 1)[0]
        .trim();
      await Promise.all(
        [400, 500, 600].map((weight) =>
          document.fonts.load(`${weight} 16px ${family}`),
        ),
      );
      return [400, 500, 600].every((weight) =>
        document.fonts.check(`${weight} 16px ${family}`),
      );
    }),
  ).toBe(true);
  const license = await request.get("/licenses/inter-tight-OFL.txt");
  expect(await license.text()).toBe(
    readFileSync(
      "apps/web/node_modules/@fontsource-variable/inter-tight/LICENSE",
      "utf8",
    ),
  );
  expect(errors).toEqual([]);
});

test("public soccer homepage works across widths and reduced motion", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "SEE THE GAME TAKE SHAPE.",
    );
    // This is a production build, so the public version: no way to sign in.
    await expect(page.locator('a[href^="/auth/sign-in"]')).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: /Sign in|Open Shoulder/ }),
    ).toHaveCount(0);
    await expect(
      page.locator("#mk-hero-title + div").getByRole("link", {
        name: "Request access",
      }),
    ).toHaveAttribute("href", "#contact");
    // The header link gives way to the phone menu at 760px and below.
    const headerLink = page.locator("header .mk-sign-in");
    await expect(headerLink).toHaveText("Request access");
    await expect(headerLink).toHaveAttribute("href", "#contact");
    await expect(headerLink).toBeVisible({ visible: width > 760 });
    await expect(
      page.locator("#contact").getByRole("link", { name: "Request access" }),
    ).toHaveAttribute("href", /^mailto:access@example\.test\?subject=/);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".mk-mobile-menu summary").click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Product" })
    .click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeHidden();

  await page.locator(".mk-mobile-menu summary").click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  for (const name of ["Contact", "Request access"]) {
    await expect(menu.getByRole("link", { name })).toHaveAttribute(
      "href",
      "#contact",
    );
  }
  await menu.getByRole("link", { name: "Request access" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(
    await page
      .locator(".mk-route-one")
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
  expect(errors).toEqual([]);
});

test("each Request access link works again after returning to the top", async ({
  page,
}) => {
  const contact = page.locator("#contact");
  const atTop = () => expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  for (const [width, selector] of [
    [1440, "#mk-hero-title + div a"],
    [1440, "header .mk-sign-in"],
    [390, ".mk-mobile-menu nav a:last-child"],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    // A smooth scroll still running would undo the jump to the top below.
    await page.addStyleTag({
      content: ":root { scroll-behavior: auto !important; }",
    });
    const follow = async () => {
      if (width === 390) await page.locator(".mk-mobile-menu summary").click();
      await page.locator(selector).click();
      await expect(contact, selector).toBeInViewport();
      await expect(page.locator(".mk-mobile-menu nav")).toBeHidden();
    };
    await follow();
    await page.locator('footer a[href="#top"]').click();
    await atTop();
    await follow();
    // And after scrolling up by hand, with #contact still in the address.
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await atTop();
    await follow();
  }
});

test("the phone app goes from the homepage to sign-in", async ({ page }) => {
  // Stands in for the bridge Capacitor injects inside apps/mobile.
  await page.addInitScript(() => {
    window.Capacitor = {
      isNativePlatform: () => true,
      Plugins: {
        App: { addListener: async () => ({ remove() {} }) },
      },
    };
  });
  await page.goto("/");
  await expect(page).toHaveURL(/\/auth\/sign-in$/);
  // Also when it arrives by in-app navigation, here from the 404 page.
  await page.goto("/no-such-page");
  await page.locator('a[href="/"]').click();
  await expect(page).toHaveURL(/\/auth\/sign-in$/);
});
