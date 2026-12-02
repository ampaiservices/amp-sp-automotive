import type { Metadata } from "next";
import Link from "next/link";
import PhoneCTA from "@/components/ui/PhoneCTA";
import SmsCTA from "@/components/ui/SmsCTA";
import FinalCTA from "@/components/cta/FinalCTA";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const PATH = "/explainers/after-a-car-accident-florida";
const TITLE = "What to do after a car accident in Florida";
const DESCRIPTION =
  "Florida crash steps: stop, help anyone hurt, call police for injury or $500+ damage, swap info, see a doctor within 14 days, then pick a repair shop.";
const UPDATED_ISO = "2026-12-02";
const UPDATED_LABEL = "December 2, 2026";

// Official sources. Statute links point at the 2025 Florida Statutes on flsenate.gov.
const SRC = {
  stop: "https://www.flsenate.gov/Laws/Statutes/2025/316.061",
  info: "https://www.flsenate.gov/Laws/Statutes/2025/316.062",
  report: "https://www.flsenate.gov/Laws/Statutes/2025/316.065",
  pip: "https://www.flsenate.gov/Laws/Statutes/2025/627.736",
  claims: "https://www.flsenate.gov/Laws/Statutes/2025/626.9743",
  parts: "https://www.flsenate.gov/Laws/Statutes/2025/501.33",
  insurance: "https://www.flhsmv.gov/insurance/",
  crashReports: "https://www.flhsmv.gov/traffic-crash-reports/",
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "Do I have to call the police after a minor crash in Florida?",
    a: "You must call if anyone is hurt or killed, or if the damage looks like it is $500 or more. That is Florida Statute 316.065. Inside a city you call the local police. Outside a city you call the county sheriff or the Florida Highway Patrol.",
  },
  {
    q: "How long do I have to see a doctor after a car accident in Florida?",
    a: "14 days. Florida PIP pays medical benefits only if you get your first care within 14 days of the crash. That is Florida Statute 627.736. PIP pays 80 percent of medical costs, up to $10,000.",
  },
  {
    q: "Does my insurance company pick my repair shop?",
    a: "Your insurer may suggest a shop. If your insurer chooses to repair the car and requires a certain shop, it must put the car back the way it was before the crash, at no extra cost beyond your policy terms. That is Florida Statute 626.9743.",
  },
  {
    q: "Can my insurer put aftermarket parts on my car?",
    a: "An insurer may not require parts that are not at least equal to the old parts in fit, look, and performance. If an estimate uses aftermarket crash parts, Florida law says the estimate must list each one and include a written notice. Those rules are in Florida Statutes 626.9743 and 501.33.",
  },
  {
    q: "How do I get a copy of my Florida crash report?",
    a: "Buy it online from the FLHSMV Crash Portal. It costs $10 per report. Reports can take up to 10 days to show up. Crash reports are not public, but people in the crash can get them.",
  },
  {
    q: "What if the insurer says my car is a total loss?",
    a: "Florida law says the insurer must use set methods to value the car, like prices of similar cars for sale nearby. If it takes money off for wear or other reasons, it must list each cut in dollars and explain it in writing if you ask. That is Florida Statute 626.9743.",
  },
];

export const metadata: Metadata = {
  title: "What to Do After a Car Accident in Florida",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

function JsonLd() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${PATH}`,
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

export default function AfterAccidentFloridaPage() {
  return (
    <>
      <JsonLd />
      <article className="bg-ink px-6 md:px-10 pt-40 pb-24 border-b border-divider">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Explainer · 04</p>
          <h1 className="mt-4 display-lg">{TITLE}</h1>
          <div className="mt-8 max-w-2xl rounded-2xl border border-hairline p-6 md:p-8">
            <p className="eyebrow">Short answer</p>
            <p className="editorial mt-3 text-bone/85">
              Stop, help anyone who is hurt, and move the car out of traffic if you can. Call the
              police if anyone is hurt or the damage looks like $500 or more. Swap names, addresses,
              and registration numbers, and see a doctor within 14 days if you are hurt. Then file
              your claim and pick a repair shop you trust with your car.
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
            <h2 className={H2}>At the scene</h2>
            <p>
              <strong>Stop and stay.</strong> Florida law says you must stop at the scene and stay
              until you have shared your information. If your car is blocking traffic, make a
              reasonable effort to move it or have it moved. (<Src href={SRC.stop}>Fla. Stat. 316.061</Src>)
            </p>
            <p>
              <strong>Help anyone who is hurt.</strong> Call 911. The law says you must give
              reasonable help to anyone hurt in the crash. (<Src href={SRC.info}>Fla. Stat. 316.062</Src>)
            </p>
            <p>
              <strong>Call the police when the law requires it.</strong> You must report the crash
              if anyone is hurt or killed, or if the damage looks like $500 or more. In a city, call
              the local police. Outside a city, call the county sheriff or the Florida Highway
              Patrol. (<Src href={SRC.report}>Fla. Stat. 316.065</Src>)
            </p>
            <p>
              <strong>Swap information.</strong> Give the other driver your name, address, and the
              registration number of your car. Show your driver license if they ask. (
              <Src href={SRC.info}>Fla. Stat. 316.062</Src>)
            </p>
            <p>
              <strong>Take photos.</strong> Get every side of each car, the road, and the other
              driver&rsquo;s plate and insurance card. Photos help your claim and help a shop see
              the damage before the car arrives.
            </p>
            <p>
              <strong>Ask for a flatbed.</strong> If the car can&rsquo;t be driven, ask the tow
              company for a flatbed. A low car can get its front lip damaged on a wheel-lift truck.
            </p>

            <h2 className={H2}>In the next few days</h2>
            <p>
              <strong>See a doctor within 14 days if you are hurt.</strong> Florida drivers must
              carry at least $10,000 in Personal Injury Protection (PIP) and $10,000 in Property
              Damage Liability. PIP pays 80 percent of medical costs up to $10,000, but only if you
              get your first care within 14 days of the crash. (
              <Src href={SRC.insurance}>FLHSMV insurance rules</Src>,{" "}
              <Src href={SRC.pip}>Fla. Stat. 627.736</Src>)
            </p>
            <p>
              <strong>Call your insurer.</strong> Report the claim and write down the claim number.
              If the other driver caused the crash, their Property Damage Liability coverage pays
              for damage to your car. (<Src href={SRC.insurance}>FLHSMV</Src>)
            </p>
            <p>
              <strong>Get the crash report.</strong> You can buy it from the FLHSMV Crash Portal for
              $10. It can take up to 10 days to show up. (
              <Src href={SRC.crashReports}>FLHSMV crash reports</Src>)
            </p>

            <h2 className={H2}>Getting the car repaired</h2>
            <p>
              <strong>Know your rights on the repair.</strong> If your insurer chooses to repair the
              car and requires a certain shop, it must put the car back the way it looked and drove
              before the crash, at no extra cost beyond your policy. An insurer may not require parts
              that are worse than the old ones in fit, look, or performance. If the insurer settles
              from a written estimate, it must give you a copy. (
              <Src href={SRC.claims}>Fla. Stat. 626.9743</Src>)
            </p>
            <p>
              <strong>Check the estimate for aftermarket parts.</strong> If an estimate uses
              aftermarket crash parts, Florida law says each one must be listed, with a written
              notice that those parts are not from your car&rsquo;s maker. Read the estimate line by
              line. (<Src href={SRC.parts}>Fla. Stat. 501.33</Src>) Our{" "}
              <Link href="/explainers/oem-parts" className={A}>
                OEM parts explainer
              </Link>{" "}
              covers why this matters on exotic cars.
            </p>
            <p>
              <strong>Pick the right kind of shop.</strong> For a common car, your insurer&rsquo;s
              network shop or a brand dealer&rsquo;s body shop is often the easy pick, and it can be
              the right one. For a Lamborghini, McLaren, Ferrari, Porsche, or Audi R8, ask any shop
              how many of your model it has fixed, what parts it will use, and who will do the work.
            </p>
            <p>
              <strong>If the car is a total loss.</strong> Florida law says the insurer must use set
              methods to value the car, like prices of similar cars for sale nearby. Any money taken
              off must be listed in dollars and explained in writing if you ask. (
              <Src href={SRC.claims}>Fla. Stat. 626.9743</Src>)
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
              Crashed an exotic in or near Sarasota? Text Serge three photos of the damage, or call.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <PhoneCTA size="lg" location="explainer-after-accident" />
              <SmsCTA location="explainer-after-accident" />
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
