"use client";
import { usePathname } from "next/navigation";
import { SITE_URL } from "@/lib/site";

export function breadcrumbData(pathname: string, labels: Record<string, string>) {
  const label = labels[pathname];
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
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export default function BreadcrumbJsonLd({ labels }: { labels: Record<string, string> }) {
  const data = breadcrumbData(usePathname(), labels);
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
