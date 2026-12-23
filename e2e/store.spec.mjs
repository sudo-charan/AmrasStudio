import { test, expect } from "@playwright/test";
test("order CTA, customizer and policy navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/store?tab=customize");
  await expect(page.getByRole("heading", { name: "Choose Silhouette" })).toBeVisible();
  await page.getByRole("button", { name: /Handmade Bouquets/ }).click();
  await page.getByRole("button", { name: "Continue", exact: false }).click();
  await expect(page.getByRole("heading", { name: "Select Flowers" })).toBeVisible();
  await page.getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page.getByRole("heading", { name: "Privacy Policy", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Terms & Conditions" }).click();
  await expect(
    page.getByRole("heading", { name: "Terms & Conditions", exact: true }),
  ).toBeVisible();
});
test("guest cart prepares WhatsApp without claiming backend submission", async ({ page }) => {
  await page.goto("/store");
  await page.getByRole("searchbox", { name: "Search collection" }).fill("Handmade Bouquets");
  await page.getByRole("button", { name: "Add to Cart", exact: true }).first().click();
  const dialog = page.getByRole("dialog", { name: "Shopping bag" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Proceed to Checkout" }).click();
  await dialog.getByPlaceholder("Your full name").fill("Test Buyer");
  await dialog.getByPlaceholder("+91 99999 88888").fill("9876543210");
  await dialog.getByPlaceholder("Complete door address...").fill("Example Delivery Address");
  await dialog.getByPlaceholder("403707").fill("403707");
  await dialog.getByRole("button", { name: "Prepare inquiry" }).click();
  await expect(dialog.getByText("WhatsApp request ready")).toBeVisible();
  await expect(dialog.getByText(/No online inquiry was saved/)).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Continue to WhatsApp" })).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\//,
  );
  const saved = await page.evaluate(() => JSON.stringify(localStorage));
  expect(saved).not.toContain("Test Buyer");
  expect(saved).not.toContain("9876543210");
  await dialog.getByRole("button", { name: "Done — clear my bag" }).click();
  await expect(dialog).toHaveCount(0);
});
test("owner portal fails closed, tracking fallback and mobile layout", async ({ page }) => {
  await page.goto("/hidden-admin-gateway");
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole("button", { name: "Secure Sign in" })).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("secure backend");
  await page.goto("/track");
  await expect(page.getByRole("button", { name: "Check status" })).toBeDisabled();
  await page.goto("/store");
  await expect(page.getByRole("heading", { name: "The Atelier" })).toBeVisible();
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2);
  expect(fits).toBeTruthy();
});
