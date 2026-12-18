/**
 * schema.ts: page-level JSON-LD builders. Every node points back at the sitewide
 * graph in Schema.astro (@id #business, #website, #max), so there is one entity.
 */
import { BUSINESS } from "./consts";
import type { Faq } from "./faq";

const U = BUSINESS.url;
export const ld = (o: unknown) => JSON.stringify(o);

export function breadcrumb(crumbs: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem", position: i + 1, name: c.name, item: `${U}${c.path}`,
    })),
  };
}

export function webPage(o: {
  path: string; name: string; description: string; type?: string;
  crumbs?: { name: string; path: string }[]; image?: string; mentions?: string[]; about?: Record<string, unknown>;
}) {
  const url = `${U}${o.path}`;
  return {
    "@context": "https://schema.org",
    "@type": o.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url, name: o.name, description: o.description, inLanguage: "en-NZ",
    isPartOf: { "@id": `${U}/#website` },
    about: o.about ?? { "@id": `${U}/#business` },
    ...(o.image ? { primaryImageOfPage: { "@type": "ImageObject", url: o.image } } : {}),
    ...(o.mentions?.length ? { mentions: o.mentions.map((p) => ({ "@type": "Place", name: p })) } : {}),
    ...(o.crumbs ? { breadcrumb: breadcrumb(o.crumbs) } : {}),
  };
}

export function faqPage(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** Article by Max. Dates are omitted until a real publish date exists (never guessed). */
export function article(o: { path: string; headline: string; description: string; image: string; section: string; datePublished?: string; dateModified?: string }) {
  const url = `${U}${o.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: o.headline, description: o.description, inLanguage: "en-NZ",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: o.image,
    articleSection: o.section,
    author: { "@id": `${U}/#max` },
    publisher: { "@id": `${U}/#business` },
    ...(o.datePublished ? { datePublished: o.datePublished } : {}),
    ...(o.dateModified ? { dateModified: o.dateModified } : {}),
  };
}
