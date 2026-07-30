import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 375, height: 800 } });

test.describe("mobile navigation", () => {
  test("hamburger toggles the menu and hides the desktop nav", async ({
    page,
  }) => {
    await page.goto("/");

    // The desktop nav is collapsed below the md breakpoint.
    await expect(
      page.getByRole("navigation", { name: "Primary" }),
    ).toBeHidden();

    const toggle = page.getByRole("button", { name: /menu/i });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    // A menu link is now on screen. Scope to the header so the (display:none)
    // desktop nav and the footer's own links don't match.
    await expect(
      page.locator("#top").getByRole("link", { name: "Technology", exact: true }),
    ).toBeVisible();

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
