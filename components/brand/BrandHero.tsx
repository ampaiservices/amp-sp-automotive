import Link from "next/link";
import PhoneCTA from "@/components/ui/PhoneCTA";
import SmsCTA from "@/components/ui/SmsCTA";
import { SITE_NAME, CITY, REGION, PHONE } from "@/lib/site";
import type { Brand } from "./brands-data";

export default function BrandHero({ brand }: { brand: Brand }) {
  return (
    <section className="relative bg-ink pt-32 md:pt-44 pb-20 md:pb-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow">{brand.eyebrow}</p>
        <h1 className="mt-5 display-lg">{brand.headline}</h1>
        <p className="mt-8 max-w-3xl lead">{brand.intro}</p>
        <div className="mt-8 max-w-3xl rounded-2xl border border-hairline p-6 md:p-8">
          <p className="eyebrow">Short answer</p>
          <p className="editorial mt-3 text-bone/85">
            {SITE_NAME} fixes {brand.name} collision damage in {CITY}, {REGION}. We work on the{" "}
            {brand.models.slice(0, 4).join(", ")}, and more, including body, paint, frame, and ADAS
            recalibration with OEM parts. Call or text photos of the damage to {PHONE} to start.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <PhoneCTA size="lg" location="brand-hero" />
          <SmsCTA location="brand-hero" />
        </div>
        <p className="mt-5 text-xs uppercase tracking-[0.22em] text-graphite">
          Or{" "}
          <Link
            href="/estimate"
            className="link-underline text-bone hover:text-bone transition-colors"
          >
            send 3 photos for a callback
          </Link>
        </p>
      </div>
    </section>
  );
}
