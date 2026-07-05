export interface LocationPage {
  slug: string;
  suburb: string;
  industry?: string;
  title: string;
  metaDescription: string;
  localContext: string;
  industryPain?: string;
}

interface SuburbData {
  slug: string;
  name: string;
  context: string;
}

interface IndustryData {
  slug: string;
  name: string;
  plural: string;
  pain: string;
}

// Add suburbs and industries here to generate more location pages. Each entry
// needs genuinely local context; thin duplicates hurt rankings and trust.
const suburbs: SuburbData[] = [
  {
    slug: "melbourne-cbd",
    name: "Melbourne CBD",
    context:
      "CBD businesses run lean offices with hybrid teams spread across towers on Collins and Bourke Street, serviced apartments, and home offices. Fast remote support matters more than a technician in a van stuck on Kings Way, and building access rules make remote-first delivery a genuine advantage rather than a compromise.",
  },
  {
    slug: "richmond",
    name: "Richmond",
    context:
      "Richmond's converted warehouses along Swan and Church Street house agencies, startups, and health practices that outgrew home-office IT years ago. Shared building internet, ageing cabling in heritage conversions, and rapid headcount changes are the recurring themes we see in Cremorne and Richmond engagements.",
  },
  {
    slug: "south-melbourne",
    name: "South Melbourne",
    context:
      "South Melbourne mixes professional services around Clarendon Street with creative and trade businesses near the market. Many run a small office plus significant work-from-home, which makes cloud-first setups and properly secured remote access the difference between smooth and shambolic.",
  },
  {
    slug: "st-kilda-rd",
    name: "St Kilda Road",
    context:
      "The St Kilda Road office corridor hosts legal, financial, and consulting firms in multi-tenant towers. These businesses typically need enterprise-grade security posture on an SMB budget, and building-managed internet arrangements that need a provider comfortable working within them.",
  },
  {
    slug: "docklands",
    name: "Docklands",
    context:
      "Docklands businesses tend to be newer offices with modern fit-outs, heavy Microsoft 365 usage, and hybrid teams. The common gap is that everything was set up quickly during a move and never hardened, licences included.",
  },
  {
    slug: "hawthorn",
    name: "Hawthorn",
    context:
      "Hawthorn and neighbouring Camberwell host established accounting, legal, and medical practices along Burwood and Glenferrie Road. These firms hold sensitive client data, face real compliance obligations, and usually rely on one long-serving 'IT person' arrangement that has quietly become a single point of failure.",
  },
  {
    slug: "brunswick",
    name: "Brunswick",
    context:
      "Brunswick's Sydney Road corridor mixes creative studios, allied health, and light industry. Budgets are watched closely, which suits a transparent published-pricing model: no surprise invoices, and remote-first delivery keeps costs at the sharp end of the market.",
  },
  {
    slug: "footscray",
    name: "Footscray",
    context:
      "Footscray and the inner west are growing fast, with health services, logistics, and professional firms moving in ahead of the infrastructure. Reliable connectivity planning and cloud-first setups matter here, and a remote-first provider is not held hostage by travel time across the Westgate.",
  },
  {
    slug: "dandenong",
    name: "Dandenong",
    context:
      "Dandenong's manufacturing and logistics belt runs on a mix of office IT and operational systems: warehouse scanners, label printers, and line-of-business apps that stop the floor when they fail. Vendor management and ruthless monitoring earn their keep here.",
  },
  {
    slug: "geelong",
    name: "Geelong",
    context:
      "Geelong businesses often find Melbourne providers treat them as too far away and local options too thin. Remote-first delivery makes the distance irrelevant for day-to-day support, with scheduled on-site visits when hardware genuinely needs hands.",
  },
];

const industries: IndustryData[] = [
  {
    slug: "accountants",
    name: "Accountants",
    plural: "accounting firms",
    pain:
      "Accounting firms hold tax file numbers, financials, and payroll data for every client, which makes them prime phishing targets, especially through tax season when staff are exhausted and attackers know it. Practice management platforms, the ATO's digital service provider security requirements, and absolute deadline pressure around BAS and EOFY mean downtime during July is simply not survivable. We schedule maintenance around your lodgement calendar, not ours.",
  },
  {
    slug: "lawyers",
    name: "Law Firms",
    plural: "law firms",
    pain:
      "Legal practices live and die on confidentiality and court deadlines. Trust accounting obligations, privilege considerations around data storage, and practice management systems that must never lose a matter file all demand security and backup done properly. Email compromise is the nightmare scenario: a spoofed settlement email can move six figures. MFA enforcement and staff phishing training are not optional extras for a firm.",
  },
  {
    slug: "healthcare",
    name: "Healthcare Practices",
    plural: "healthcare and allied health practices",
    pain:
      "Clinics and allied health practices juggle practice management software, Medicare and health fund integrations, and My Health Record obligations, all wrapped in Privacy Act requirements that treat health records as the most sensitive data category there is. A practice that cannot access its booking and clinical systems does not just lose money; patients sit in the waiting room. Uptime and recovery planning are clinical issues here, not IT issues.",
  },
  {
    slug: "retail-hospitality",
    name: "Retail and Hospitality",
    plural: "retail and hospitality businesses",
    pain:
      "When the point of sale goes down on a Saturday, you are not trading. Retail and hospitality IT is unforgiving: POS systems, payment terminals, rosters, and inventory all need to work through weekends and evenings, exactly when traditional business-hours IT support has gone home. Our after-hours add-on and around-the-clock monitoring exist precisely for this pattern.",
  },
];

// High-value combinations to generate. Suburb-only pages cover the head terms;
// suburb-plus-industry pages cover the long tail with genuinely specific copy.
const combinations: { suburb: string; industry?: string }[] = [
  { suburb: "melbourne-cbd" },
  { suburb: "richmond" },
  { suburb: "south-melbourne" },
  { suburb: "st-kilda-rd" },
  { suburb: "docklands" },
  { suburb: "hawthorn" },
  { suburb: "brunswick" },
  { suburb: "footscray" },
  { suburb: "dandenong" },
  { suburb: "geelong" },
  { suburb: "melbourne-cbd", industry: "lawyers" },
  { suburb: "melbourne-cbd", industry: "accountants" },
  { suburb: "richmond", industry: "healthcare" },
  { suburb: "richmond", industry: "retail-hospitality" },
  { suburb: "south-melbourne", industry: "accountants" },
  { suburb: "south-melbourne", industry: "retail-hospitality" },
  { suburb: "st-kilda-rd", industry: "lawyers" },
  { suburb: "st-kilda-rd", industry: "accountants" },
  { suburb: "hawthorn", industry: "accountants" },
  { suburb: "hawthorn", industry: "healthcare" },
  { suburb: "hawthorn", industry: "lawyers" },
  { suburb: "brunswick", industry: "healthcare" },
  { suburb: "footscray", industry: "healthcare" },
  { suburb: "dandenong", industry: "retail-hospitality" },
  { suburb: "geelong", industry: "accountants" },
  { suburb: "geelong", industry: "healthcare" },
];

function buildPage(combo: { suburb: string; industry?: string }): LocationPage {
  const suburb = suburbs.find((s) => s.slug === combo.suburb)!;
  const industry = combo.industry
    ? industries.find((i) => i.slug === combo.industry)!
    : undefined;

  if (industry) {
    return {
      slug: `it-support-${industry.slug}-${suburb.slug}`,
      suburb: suburb.name,
      industry: industry.name,
      title: `IT Support for ${industry.name} in ${suburb.name}`,
      metaDescription: `Managed IT support for ${industry.plural} in ${suburb.name}. Transparent pricing from $95 per user per month ex GST, 4-hour response guarantee, Melbourne local team.`,
      localContext: suburb.context,
      industryPain: industry.pain,
    };
  }

  return {
    slug: `managed-it-support-${suburb.slug}`,
    suburb: suburb.name,
    title: `Managed IT Support ${suburb.name}`,
    metaDescription: `Managed IT support in ${suburb.name} with transparent published pricing from $95 per user per month ex GST. Remote-first, Melbourne local, 4-hour response guarantee.`,
    localContext: suburb.context,
  };
}

export const locationPages: LocationPage[] = combinations.map(buildPage);

export function getLocation(slug: string): LocationPage | undefined {
  return locationPages.find((p) => p.slug === slug);
}
