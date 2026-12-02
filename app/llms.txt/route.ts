import { BRANDS } from "@/components/brand/brands-data";
import { SITE_NAME, SITE_URL, PHONE, CITY, REGION, HOURS_LABEL, BY_APPOINTMENT } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const link = (title: string, path: string) => `- [${title}](${SITE_URL}${path})`;
  const text = [
    `# ${SITE_NAME}`,
    "",
    `> Automotive collision repair in ${CITY}, ${REGION}.`,
    "",
    `${SITE_NAME} is a collision repair shop in ${CITY}, ${REGION} for exotic and luxury cars: ${BRANDS.map((b) => b.name).join(", ")}. The shop repairs body and paint after a crash, does paint work and body kit installs, and works with the owner's insurance claim. Owners can call or text photos of the damage to start.`,
    "",
    `Phone: ${PHONE}. Call or text photos of vehicle damage to discuss the repair.`,
    `Hours: ${HOURS_LABEL}.${BY_APPOINTMENT ? " Visits by appointment only; contact the shop to arrange a visit." : ""}`,
    "Location is published at city level. Contact the shop for directions; no street address or precise coordinates are provided here.",
    "",
    "## Business and inquiries",
    link("Home", "/"),
    link("About the shop", "/about"),
    link("Contact", "/contact"),
    link("Request an estimate", "/estimate"),
    link("Published questions and answers", "/faq"),
    "",
    "## Services",
    ...BRANDS.map((brand) => link(`${brand.name} collision repair in Sarasota`, `/${brand.slug}`)),
    link("Exotic car paint work in Sarasota", "/paint-work"),
    link("Body kit installation in Sarasota", "/body-kits"),
    link("All body kit builds", "/builds"),
    "",
    "## Repair explainers",
    link("ADAS recalibration after a crash", "/explainers/adas"),
    link("How factory paint match works on exotic cars", "/explainers/paint-match"),
    link("OEM vs aftermarket parts on exotic cars", "/explainers/oem-parts"),
    link("What to do after a car accident in Florida", "/explainers/after-a-car-accident-florida"),
    "",
    "## Discovery",
    link("Sitemap", "/sitemap.xml"),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
