import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { HOME_FAQS } from "@/lib/faq-data";
import HeroVideo from "@/components/hero/HeroVideo";
import TrustStrip from "@/components/home/TrustStrip";
import MeetSerge from "@/components/home/MeetSerge";
import InsuranceHandling from "@/components/home/InsuranceHandling";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedBuilds from "@/components/home/FeaturedBuilds";
import StorageBlock from "@/components/home/StorageBlock";
import BodyworkAndEstimates from "@/components/home/BodyworkAndEstimates";
import AboutStrip from "@/components/about/AboutStrip";
import HomeFAQ from "@/components/home/HomeFAQ";
import FinalCTA from "@/components/cta/FinalCTA";

// Section sequence — trust-triad ordering (who → what → how → proof → details → CTA):
//   hero (Totaled / Paid in Full)
//   trust strip (reach-us dateline)
//   meet serge (the "who" — founder intro + portrait, dark surface)
//   carrier handling (the "what" — the unique differentiator)
//   how it works (the "how" — 4-step process)
//   selected work (the "proof of work" — featured builds 1+3 grid;
//     carries id="work" for the nav anchor; stock↔kit crossfade on hover)
//   indoor storage (secondary value prop — spotlight)
//   mobile estimate (secondary value prop — we come to you)
//   the signature (about strip — stats + typographic signature, closing
//     proof beat)
//   common questions (FAQ)
//   next move (final CTA)
//
// `TheMath` (formerly §01 — three big numerals 70% / 100% / +30% about
// insurance gap-closing) was removed 2026-05-16. The "+30% sometimes
// ahead" upside is no longer explicit on the homepage — the hero's
// "You walk away whole — sometimes ahead." carries the spirit; AboutStrip's
// 4-stat row continues to carry the "tabular figures over vague claims"
// voice signal at the closing beat. Component file kept in repo for one
// cycle in case rollback is needed.
//
// Atmosphere is per-section. The html canvas (atmospheric ink gradient,
// `globals.css`) carries the background for sections without their own
// surface treatment.

// Page-level metadata is partial — og:/twitter: title and description are
// filled from the title and description below (see app/layout.tsx). The title
// carries the service + city; it is absolute so the site name is appended
// exactly once whatever the layout template does. Canonical is explicit: trailing
// slash matches the sitemap.xml <loc> form so crawlers don't see two
// distinct canonical signatures.
export const metadata: Metadata = {
  title: { absolute: "Exotic Car Collision Repair in Sarasota, FL | SP Automotive" },
  description:
    "Exotic car collision repair in Sarasota, FL. Body and paint work for Lamborghini, Ferrari, McLaren, Porsche, and Audi R8. Call or text photos.",
  alternates: { canonical: `${SITE_URL}/` },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }}
      />
      <HeroVideo />
      <TrustStrip />
      <MeetSerge />
      <InsuranceHandling />
      <HowItWorks />
      <FeaturedBuilds />
      <StorageBlock />
      <BodyworkAndEstimates />
      <AboutStrip />
      <HomeFAQ questions={HOME_FAQS} />
      <FinalCTA homepage />
    </>
  );
}
