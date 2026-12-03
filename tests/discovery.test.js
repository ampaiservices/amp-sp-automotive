import { test, expect } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import LocalBusinessJsonLd from "../components/seo/LocalBusinessJsonLd";
import { GET } from "../app/llms.txt/route";
import sitemap from "../app/sitemap";
import { SITE_URL, SITE_NAME, BUSINESS_ID } from "../lib/site";
import { BREADCRUMB_LABELS } from "../lib/breadcrumb-labels";

test("business schema keeps one stable identity without invented coordinates/address", () => {
  const html = renderToStaticMarkup(LocalBusinessJsonLd());
  const data = JSON.parse(html.match(/<script[^>]*>(.*?)<\/script>/s)[1]);
  expect(data).toMatchObject({
    "@type": "AutoBodyShop",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    address: { addressLocality: "Sarasota", addressRegion: "FL" },
  });
  expect(data.geo).toBeUndefined();
  expect(data.address.streetAddress).toBeUndefined();
});

test("llms index shares configured canonical URLs and avoids seeded builds/testimonials", async () => {
  const response = GET();
  expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
  const text = await response.text();
  expect(text).toContain(SITE_NAME);
  expect(text).toContain("appointment only");
  for (const path of ["/", "/contact", "/estimate", "/faq", "/sitemap.xml"])
    expect(text).toContain(`(${SITE_URL}${path})`);
  expect(text).not.toContain("/builds/");
  expect(text).not.toMatch(/lifetime|3–8|testimonial|certified/i);
});

test("sitemap retains unique canonical routes without fabricated modification dates", () => {
  const entries = sitemap();
  expect(entries.length).toBeGreaterThan(15);
  expect(new Set(entries.map((entry) => entry.url)).size).toBe(entries.length);
  expect(
    entries.every((entry) => entry.url.startsWith(`${SITE_URL}/`) && !entry.lastModified),
  ).toBe(true);
});

test("robots names search and AI crawlers and points at the sitemap", async () => {
  const { default: robots } = await import("../app/robots");
  const r = robots();
  const agents = r.rules.flatMap((rule) => [rule.userAgent].flat());
  for (const bot of ["*", "Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"])
    expect(agents).toContain(bot);
  expect(r.rules.every((rule) => rule.allow === "/" && !rule.disallow)).toBe(true);
  expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
});

test("every sitemap page except home has a breadcrumb, and llms lists the accident guide", async () => {
  const { breadcrumbData } = await import("../components/seo/BreadcrumbJsonLd");
  for (const { url } of sitemap()) {
    const path = url.slice(SITE_URL.length);
    if (path === "/") continue;
    const crumbs = breadcrumbData(path, BREADCRUMB_LABELS);
    expect(crumbs?.itemListElement.at(-1).item).toBe(url);
    expect(crumbs.itemListElement[0].item).toBe(`${SITE_URL}/`);
  }
  expect(breadcrumbData("/builds/urus-1016", BREADCRUMB_LABELS).itemListElement[1].name).toBe("Builds");
  expect(breadcrumbData("/type-ramp", BREADCRUMB_LABELS)).toBeNull();
  expect(await GET().text()).toContain(`(${SITE_URL}/explainers/after-a-car-accident-florida)`);
});

test("brand page titles fit the title template and brand FAQs are plain text", async () => {
  const { BRANDS } = await import("../components/brand/brands-data");
  const { brandFaqs } = await import("../components/brand/BrandFAQ");
  for (const b of BRANDS) {
    expect(`${b.metaTitle} | SP Automotive`.length).toBeLessThan(60);
    expect(b.metaDescription.length).toBeLessThan(155);
    for (const f of brandFaqs(b)) expect(f.q + f.a).not.toMatch(/[–—<>]/);
  }
});
