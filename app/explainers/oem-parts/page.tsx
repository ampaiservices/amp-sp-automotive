import type { Metadata } from "next";
import Link from "next/link";
import PhoneCTA from "@/components/ui/PhoneCTA";
import SmsCTA from "@/components/ui/SmsCTA";
import FinalCTA from "@/components/cta/FinalCTA";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const PATH = "/explainers/oem-parts";
const TITLE = "OEM vs aftermarket parts on exotic cars";
const DESCRIPTION =
  "OEM vs aftermarket parts on exotic cars: what each one is, why copies often fit poorly on carbon and aluminum panels, and what Florida law says.";
const UPDATED_ISO = "2026-12-02";
const UPDATED_LABEL = "December 2, 2026";

// Official sources: 2025 Florida Statutes on flsenate.gov.
const SRC = {
  claims: "https://www.flsenate.gov/Laws/Statutes/2025/626.9743",
  parts: "https://www.flsenate.gov/Laws/Statutes/2025/501.33",
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "What does OEM mean?",
    a: "OEM stands for original equipment manufacturer. An OEM part comes from the company that built your car. It is the same part the car had when it left the factory.",
  },
  {
    q: "Are aftermarket parts always bad?",
    a: "No. On many common cars, a good aftermarket part fits fine and costs less. The trouble starts on exotic cars, where panels are carbon fiber or aluminum made to very tight gaps. A copy of those panels often will not fit or finish like the original.",
  },
  {
    q: "Can my insurer make me use aftermarket parts in Florida?",
    a: "Florida law says an insurer may not require parts that are not at least equal to the old parts in fit, appearance, and performance. That is Florida Statute 626.9743. Your policy terms also matter, so read them or ask your agent.",
  },
  {
    q: "How can I tell if my estimate uses aftermarket parts?",
    a: "Florida law says a written estimate must clearly list each aftermarket crash part and include a written notice about them. That is Florida Statute 501.33. If your insurer settles from a written estimate, it must give you a copy, so ask for it and read it line by line.",
  },
  {
    q: "Does SP Automotive ever use aftermarket parts?",
    a: "Not without your written approval. We use OEM parts on every repair. If a factory part is not available, we tell you the options before we order anything.",
  },
];

export const metadata: Metadata = {
  title: "OEM vs Aftermarket Parts on Exotic Cars",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

function JsonLd() {
  const article = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: TITLE,
    description: DESCRIPTION,
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${PATH}`,
    about: "OEM and aftermarket replacement parts in exotic car collision repair",
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}

const H2 = "font-display text-2xl md:text-3xl text-bone leading-[1.1]";
const A = "underline underline-offset-4 hover:text-bone";

function Src({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={A} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function OemPartsExplainerPage() {
  return (
    <>
      <JsonLd />
      <article className="bg-ink px-6 md:px-10 pt-40 pb-24 border-b border-divider">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Explainer · 03</p>
          <h1 className="mt-4 display-lg">{TITLE}</h1>
          <div className="mt-8 max-w-2xl rounded-2xl border border-hairline p-6 md:p-8">
            <p className="eyebrow">Short answer</p>
            <p className="editorial mt-3 text-bone/85">
              OEM parts come from the company that built your car. Aftermarket parts are copies
              made by someone else. On a common car, a good aftermarket part can fit fine and cost
              less. On an exotic, the panels are carbon fiber or aluminum made to very tight gaps,
              so a copy often will not fit or finish like the original. We use OEM parts on every
              repair.
            </p>
          </div>
          <p className="mt-6 text-sm text-bone/85">
            Last updated <time dateTime={UPDATED_ISO}>{UPDATED_LABEL}</time>. This is general
            information, not legal advice.
          </p>
        </div>
      </article>

      <section className="bg-ink px-6 md:px-10 py-24 md:py-32">
        <div className="max-w-3xl mx-auto">
          <div className="editorial max-w-[65ch] space-y-7 text-bone/85">
            <h2 className={H2}>The three kinds of parts</h2>
            <p>
              <span className="spec">OEM</span> parts come from the car&rsquo;s maker. They are the
              same parts the car was built with. <span className="spec">Aftermarket</span> parts are
              copies made by another company, often measured from a sample part.{" "}
              <span className="spec">Used</span> parts (also called LKQ or salvage) are factory parts
              taken off another car of the same make and model.
            </p>

            <h2 className={H2}>Why copies struggle on exotic cars</h2>
            <p>
              Panels on a Lamborghini, McLaren, or Audi R8 are not stamped steel like a sedan
              fender. They are aluminum, carbon fiber, or other composites, built to gaps measured
              in fractions of a millimeter. A copied panel can be off by just enough to ruin the
              gap between a clamshell and a door.
            </p>
            <p>
              Carbon fiber is layers of woven cloth set in resin and cured with heat and pressure.
              The maker controls how each layer is laid and cured. A copy may have the same shape,
              but nobody can tell you how it was layered. It can look different under paint and
              break differently in the next crash.
            </p>
            <p>
              Some aluminum panels are glued and riveted to the frame with the maker&rsquo;s own
              adhesive. A copy may use a different alloy, and the bond may not hold the same way.
            </p>

            <h2 className={H2}>When another option is the better pick</h2>
            <p>
              On a common daily driver, a good aftermarket part can be the right call. It fits, it
              costs less, and it can keep a small claim small. On an older car where the maker no
              longer sells a part, a used factory part from the same model can be the best choice.
              Ask your shop which parts it plans to use and why.
            </p>

            <h2 className={H2}>What Florida law says</h2>
            <p>
              An insurer may not require replacement parts that are not at least equal to the old
              parts in fit, appearance, and performance. If the insurer settles a repair from a
              written estimate, it must give you a copy. (
              <Src href={SRC.claims}>Fla. Stat. 626.9743</Src>)
            </p>
            <p>
              If an estimate uses aftermarket crash parts, it must clearly list each one and include
              a written notice that they are not from your car&rsquo;s maker. (
              <Src href={SRC.parts}>Fla. Stat. 501.33</Src>) Aftermarket parts cost less, so they
              often show up on insurance estimates. Read yours line by line. Our guide on{" "}
              <Link href="/explainers/after-a-car-accident-florida" className={A}>
                what to do after a car accident in Florida
              </Link>{" "}
              covers the rest of the claim.
            </p>

            <h2 className={H2}>How we handle parts</h2>
            <p>
              We use OEM parts only. We order through the maker&rsquo;s parts network and tell you
              the lead time up front, so you know if a part is in the United States or coming from
              Europe. If a part is not available, we tell you the options before we order anything.
              We do not use an aftermarket part without your written approval.
            </p>
            <p>
              Every part goes into the repair record with its OEM part number. When you sell the
              car, that record shows the next owner how the repair was done.
            </p>

            <h2 className={H2}>Questions people ask</h2>
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-body font-semibold text-bone text-lg">{f.q}</h3>
                <p className="mt-2">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-divider">
            <p className="editorial text-bone/85 max-w-[65ch]">
              Have an estimate with parts you are not sure about? Text Serge photos of the damage and
              the estimate, or call.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <PhoneCTA size="lg" location="explainer-oem-parts" />
              <SmsCTA location="explainer-oem-parts" />
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
