export const site = {
  name: "Sharp Horizons Technology",
  legalName: "Sharp Horizons Technology Pty Ltd",
  tagline: "Tech that just works. Guaranteed.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sharphorizons.tech",
  email: "hello@sharphorizons.tech",
  phone: "+61 3 0000 0000",
  abn: "00 000 000 000",
  address: {
    // Placeholder address, replace with the registered office before launch
    streetAddress: "Level 1, 123 Collins Street",
    locality: "Melbourne",
    region: "VIC",
    postalCode: "3000",
    country: "AU",
  },
  serviceArea: "Greater Melbourne and remote-first Australia-wide",
  responseGuaranteeHours: 4,
  social: {
    linkedin: "https://www.linkedin.com/company/sharp-horizons-technology",
    x: "https://x.com/sharphorizons",
  },
} as const;

export function absoluteUrl(path: string): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
