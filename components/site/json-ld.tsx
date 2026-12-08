import { education } from "@/content/education";
import { absoluteUrl, profile } from "@/content/profile";

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: it is our own data, and "<" is escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function personJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: profile.name,
    alternateName: profile.handle,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/photos/profile-1080.webp"),
    email: `mailto:${profile.email}`,
    jobTitle: "Founding engineer",
    worksFor: { "@type": "Organization", name: "ngram", url: "https://www.ngram.com" },
    alumniOf: education.filter((e) => e.completed).map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    knowsAbout: ["Full-stack development", "AI engineering", "React", "Next.js", "TypeScript", "Python", "Drupal", "On-device AI", "Model Context Protocol"],
    sameAs: profile.socials.map((s) => s.href),
  };
}

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: profile.name,
    author: { "@id": absoluteUrl("/#person") },
    inLanguage: "en-GB",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}
