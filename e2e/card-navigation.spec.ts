import { expect, test } from "@playwright/test";

test("clicking a card navigates to its assigned URL", async ({ page }) => {
  await page.goto("/");

  const firstCard = page.getByTestId("data-grid").locator("a").first();
  await expect(firstCard).toBeVisible();
  await expect(firstCard).toHaveAttribute("href", /pokeapi\.co\/api\/v2\/pokemon\/1\/$/);

  await firstCard.click();
  await expect(page).toHaveURL(/https:\/\/pokeapi\.co\/api\/v2\/pokemon\/1\/?$/);
});
