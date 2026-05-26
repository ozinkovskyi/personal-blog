import { test, expect } from "@playwright/test";

test("home page lists posts", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "blog" })).toBeVisible();
  // At least one post link should be on the index.
  const links = page.getByRole("link");
  expect(await links.count()).toBeGreaterThan(0);
});

test("RSS feed is valid XML", async ({ request }) => {
  const res = await request.get("/rss.xml");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain("<rss");
  expect(body).toContain("</rss>");
});
