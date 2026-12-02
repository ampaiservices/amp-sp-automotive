"use client";
import { usePathname } from "next/navigation";
import { BRANDS } from "@/components/brand/brands-data";
import { BUILDS } from "@/components/builds/builds-data";
import { SITE_URL } from "@/lib/site";

// One label per indexable inner page. Paths not listed (home, 404, /type-ramp) get no breadcrumb.
export const PAGE_LABELS: Record<string, string> = {
  ...Object.fromEntries(BRANDS.map((b) => [`/${b.slug}`, `${b.name} collision repair`])),
  "/builds": "Builds",
  ...Object.fromEntries(BUILDS.map((b) => [`/builds/${b.slug}`, `${b.car} ${b.kit}`])),
  "/body-kits": "Body kits",
  "/paint-work": "Paint work",
  "/about": "About",
  "/contact": "Contact",
  "/estimate": "Estimate",
  "/faq": "FAQ",
  "/explainers/adas": "ADAS recalibration",
  "/explainers/paint-match": "Paint match",
  "/explainers/oem-parts": "OEM parts",
  "/explainers/after-a-car-accident-florida": "After a car accident in Florida",
};

export function breadcrumbData(pathname: string) {
  const label = PAGE_LABELS[pathname];
  if (!label) return null;
  const trail = [{ name: "Home", path: "/" }];
  if (pathname.startsWith("/builds/")) trail.push({ name: "Builds", path: "/builds" });
  trail.push({ name: label, path: pathname });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path === "/" ? "/" : t.path}`,
    })),
  };
}

export default function BreadcrumbJsonLd() {
  const data = breadcrumbData(usePathname());
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
