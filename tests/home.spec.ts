import { expect, test } from "@playwright/test";

const HOME_PATH = "/ghcp-school-intro-260422/";

test("トップページに主要セクションとCTAが表示される", async ({ page }) => {
  await page.goto(HOME_PATH);

  await expect(page.getByRole("heading", { level: 1, name: "神山まるごと高専" })).toBeVisible();
  await expect(page.getByRole("link", { name: "入学案内を見る" })).toBeVisible();
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#features")).toBeVisible();
  await expect(page.locator("#location")).toBeVisible();
  await expect(page.locator("#life")).toBeVisible();
  await expect(page.locator("#news")).toBeVisible();
  await expect(page.locator("#admission")).toBeVisible();
});

test("モバイルでもヒーローと入学案内導線が見える", async ({ page }) => {
  await page.goto(HOME_PATH);

  await expect(page.getByText("School Intro Transmission")).toBeVisible();
  await expect(page.getByRole("link", { name: "募集情報リンク枠" })).toBeVisible();
});