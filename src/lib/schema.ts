import { addOns, plans } from "./plans";
import { absoluteUrl, site } from "./site";

type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    slogan: site.tagline,
    sameAs: [site.social.linkedin, site.social.x],
  };
}

export function localBusinessSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#localbusiness`,
    name: site.name,
    description:
      "Melbourne managed IT services provider for small and medium businesses. Transparent published pricing, 4-hour response guarantee, remote-first delivery.",
    url: site.url,
    email: site.email,
    telephone: site.phone,
    priceRange: "$95-$219 per user per month (ex GST)",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: {
      "@type": "City",
      name: "Melbourne",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:30",
    },
  };
}

export function plansProductSchema(): JsonLd[] {
  return plans.map((plan) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${site.name} ${plan.name}`,
    description: plan.headline,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: plan.monthlyPerUser,
      priceCurrency: "AUD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.monthlyPerUser,
        priceCurrency: "AUD",
        unitText: "per user per month, ex GST",
      },
      url: absoluteUrl("/pricing"),
      availability: "https://schema.org/InStock",
    },
  }));
}

export function addOnsProductSchema(): JsonLd[] {
  return addOns.map((addon) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${site.name} ${addon.name}`,
    description: addon.tooltip,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: addon.monthlyPrice,
      priceCurrency: "AUD",
      url: absoluteUrl("/pricing"),
      availability: "https://schema.org/InStock",
    },
  }));
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": `${site.url}/#localbusiness` },
    areaServed: { "@type": "City", name: "Melbourne" },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    datePublished: input.datePublished,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };
}
