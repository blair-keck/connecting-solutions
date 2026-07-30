import { test, expect } from "@playwright/test";

test.describe("homepage", () => {
  test("loads with the right title and hero, and no console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));

    await page.goto("/");

    await expect(page).toHaveTitle(/Connecting Solutions/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Modern Web Development",
    );

    expect(errors, errors.join("\n")).toEqual([]);
  });

  test("renders every section", async ({ page }) => {
    await page.goto("/");

    for (const name of [
      "Featured Work",
      "Services",
      "Technology Stack",
      "About Blair",
    ]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    }
    await expect(
      page.getByRole("heading", { name: /modernize what you've built/i }),
    ).toBeVisible();
  });

  test("primary CTA is a mailto and nav anchors resolve to sections", async ({
    page,
  }) => {
    await page.goto("/");

    const cta = page
      .getByRole("link", { name: "Schedule a Consultation" })
      .first();
    await expect(cta).toHaveAttribute("href", /^mailto:/);

    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Services", exact: true })
      .click();
    await expect(page).toHaveURL(/#services$/);
    await expect(page.locator("#services")).toBeVisible();
  });

  test("exposes branded metadata (favicon + Open Graph)", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
      "href",
      /icon\.svg/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
  });
});
