import { expect, test } from "@playwright/test";
test("home page renders the brand", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Building digital");
});
test("contact page exposes labelled enquiry fields", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByLabel("Name")).toBeVisible();
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Project details")).toBeVisible();
});
test("unknown routes render the not-found page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByText("This page is unavailable.")).toBeVisible();
});
