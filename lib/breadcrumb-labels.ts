import { BRANDS } from "@/components/brand/brands-data";
import { BUILDS } from "@/components/builds/builds-data";

// Home, 404s, and other paths outside this list have no breadcrumb.
export const BREADCRUMB_LABELS: Record<string, string> = {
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
