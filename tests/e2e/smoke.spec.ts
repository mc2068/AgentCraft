import { expect, test } from "@playwright/test";

test("the placeholder page loads", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Agentcraft/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Agentcraft" }),
  ).toBeVisible();
  await expect(
    page.getByText("An unofficial guide to Claude Code"),
  ).toBeVisible();
  await expect(page.getByText(/not affiliated with/)).toBeVisible();
});
