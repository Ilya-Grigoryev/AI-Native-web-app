import { expect, test, type Page } from "@playwright/test";

async function getGridColumnCount(page: Page): Promise<number> {
  return page.getByTestId("data-grid").evaluate((element) => {
    const gridTemplateColumns = window
      .getComputedStyle(element)
      .gridTemplateColumns.trim();

    if (!gridTemplateColumns) {
      return 0;
    }

    return gridTemplateColumns.split(" ").filter(Boolean).length;
  });
}

test("shows 1 column on mobile, 2 on tablet, 3 on desktop", async ({
  page
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  await expect(page.getByTestId("data-grid")).toBeVisible();
  await expect(await getGridColumnCount(page)).toBe(1);

  await page.setViewportSize({ width: 900, height: 900 });
  await expect(await getGridColumnCount(page)).toBe(2);

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(await getGridColumnCount(page)).toBe(3);
});
