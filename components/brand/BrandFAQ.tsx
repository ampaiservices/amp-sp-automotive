import { PHONE } from "@/lib/site";
import type { Brand } from "./brands-data";

// Plain text only: answers feed both the page and the FAQPage JSON-LD.
// Every answer restates a fact already on the site (/faq, brand data).
export function brandFaqs(brand: Brand) {
  return [
    {
      q: `Which ${brand.name} models do you repair?`,
      a: `We work on the ${brand.models.join(", ")}. If your model is not on the list, call. We will tell you honestly if we are the right shop for it.`,
    },
    {
      q: `Do you use factory ${brand.name} parts?`,
      a: `Yes. Every body panel, fastener, and clip is OEM, which means it comes from the company that built the car. If a part is not available, we tell you the options before we order anything. We do not use aftermarket parts without your written approval.`,
    },
    {
      q: `Do you work with my insurance on a ${brand.name} repair?`,
      a: `Yes. We work with every major carrier. We are not a direct-repair-program shop, so the insurer does not set our parts or labor rules. We document the damage, write the supplement, and work the file with your adjuster.`,
    },
    {
      q: `Can you tow my ${brand.name} if it cannot be driven?`,
      a: `Yes. Call ${PHONE} first and we will send a flatbed. A wheel-lift tow truck can damage the front lip on a low car.`,
    },
  ];
}

export const BRAND_PAGES_UPDATED = { iso: "2026-12-02", label: "December 2, 2026" };

export default function BrandFAQ({ brand }: { brand: Brand }) {
  const faqs = brandFaqs(brand);
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="bg-ink px-6 md:px-10 py-24 md:py-32 border-t border-divider">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <div className="max-w-3xl mx-auto">
        <p className="eyebrow">Questions</p>
        <h2 className="mt-4 display-md">{brand.name} owners ask.</h2>
        <div className="editorial mt-12 max-w-[65ch] space-y-8 text-bone/85">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-body font-semibold text-bone text-lg">{f.q}</h3>
              <p className="mt-2">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm text-bone/85">
          Last updated <time dateTime={BRAND_PAGES_UPDATED.iso}>{BRAND_PAGES_UPDATED.label}</time>.
        </p>
      </div>
    </section>
  );
}
