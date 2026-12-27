import { expect, test } from "@playwright/test";

const NAV_LINKS = [
  { label: "Hakkımda", href: "#hakkimda", selector: "#hakkimda" },
  { label: "Projeler", href: "#projeler", selector: "#projeler" },
  { label: "Yetenekler", href: "#yetenekler", selector: "#yetenekler" },
  { label: "İletişim", href: "#iletisim", selector: "#iletisim" },
] as const;

interface ProjectsResponseShape {
  projects: unknown;
  source: unknown;
}

test.describe("Kişisel Portfolyo E2E", () => {
  test("ana sayfa yüklenir, hero başlığı ve temel bölümler görünürdür", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "Merhaba, ben Mert." }),
    ).toBeVisible();

    for (const section of NAV_LINKS) {
      const element = page.locator(section.selector);
      await element.scrollIntoViewIfNeeded();
      await expect(element).toBeVisible();
    }
  });

  test("navbar bağlantıları doğru href'e sahiptir ve tıklandığında ilgili bölümü görünür kılar", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Ana navigasyon" });

    for (const item of NAV_LINKS) {
      const link = nav.getByRole("link", { name: item.label });
      await expect(link).toHaveAttribute("href", item.href);

      await link.click();
      await expect(page.locator(item.selector)).toBeInViewport();
    }
  });

  test("/api/projects uç noktası HTTP 200 ve geçerli JSON döndürür", async ({
    request,
  }) => {
    const response = await request.get("/api/projects");
    expect(response.status()).toBe(200);

    const body = (await response.json()) as ProjectsResponseShape;
    expect(Array.isArray(body.projects)).toBe(true);
    expect((body.projects as unknown[]).length).toBeGreaterThan(0);
    expect(body.source === "github" || body.source === "fallback").toBe(true);
  });

  test("mobil görünümde (390x844) yatay taşma olmadan düzgün render edilir", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "Merhaba, ben Mert." }),
    ).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
  });
});
