export interface PlanFeature {
  name: string;
  tooltip: string;
}

export interface Plan {
  id: "essentials" | "complete" | "secure";
  slug: string;
  name: string;
  headline: string;
  monthlyPerUser: number;
  minUsers: number;
  mostPopular: boolean;
  bestFor: string;
  features: PlanFeature[];
  stripeLookupKeyMonthly: string;
  stripeLookupKeyAnnual: string;
}

export interface AddOn {
  id: "server" | "afterHours" | "onsitePack" | "haas";
  name: string;
  unit: string;
  monthlyPrice: number;
  perUser: boolean;
  tooltip: string;
  stripeLookupKey: string;
  stripeLookupKeyAnnual: string;
}

export const ANNUAL_DISCOUNT = 0.1;
export const GST_RATE = 0.1;

const essentialsFeatures: PlanFeature[] = [
  {
    name: "24/7 remote monitoring and alerting",
    tooltip:
      "Software on every computer watches for problems around the clock and tells us before you notice anything is wrong.",
  },
  {
    name: "Automated patch management",
    tooltip:
      "Windows, macOS, and common apps get security updates installed automatically, tested and on schedule, so known holes get closed fast.",
  },
  {
    name: "Managed endpoint protection (EDR)",
    tooltip:
      "Modern antivirus that watches for suspicious behaviour, not just known viruses, with our team responding to anything it flags.",
  },
  {
    name: "Email security and spam filtering",
    tooltip:
      "Dodgy emails, phishing attempts, and spam get filtered before they reach staff inboxes.",
  },
  {
    name: "Microsoft 365 licence management",
    tooltip:
      "We buy, assign, and right-size your Microsoft 365 licences so you only pay for what your team actually uses.",
  },
  {
    name: "Automated Microsoft 365 backup",
    tooltip:
      "Daily backup of email, OneDrive, and SharePoint. Microsoft does not back this up for you; if someone deletes it, we can get it back.",
  },
  {
    name: "Self-service portal and knowledge base",
    tooltip:
      "A simple portal where staff can log requests, check progress, and find how-to guides for common questions.",
  },
  {
    name: "Business-hours remote helpdesk (fair use)",
    tooltip:
      "Call or message us with any IT problem, 8:30am to 5:30pm Melbourne time, up to 1 hour per user per month averaged across your team.",
  },
  {
    name: "Monthly automated health report",
    tooltip:
      "A plain-English monthly report showing what we patched, blocked, and backed up, and anything that needs attention.",
  },
];

const completeExtras: PlanFeature[] = [
  {
    name: "Unlimited remote helpdesk, 4-hour response guarantee",
    tooltip:
      "No caps and no per-ticket charges. We respond to every business-hours request within 4 hours, guaranteed.",
  },
  {
    name: "DNS filtering and web protection",
    tooltip:
      "Blocks known malicious and scam websites before they load, on the office network and on laptops out in the world.",
  },
  {
    name: "Managed password manager",
    tooltip:
      "Every staff member gets a business password manager, set up and managed by us, so passwords are strong, unique, and shareable safely.",
  },
  {
    name: "Security awareness training",
    tooltip:
      "Short automated training plus simulated phishing emails, so your team learns to spot scams before a real one lands.",
  },
  {
    name: "Vendor management",
    tooltip:
      "We deal with your internet provider, printer company, and software vendors so you never sit on hold with them again.",
  },
  {
    name: "Device lifecycle and warranty tracking",
    tooltip:
      "We track every device's age and warranty automatically and tell you before old hardware becomes a problem.",
  },
  {
    name: "Quarterly automated IT review report",
    tooltip:
      "Every quarter you get a clear picture of your IT health, risks, and a sensible plan for the next quarter.",
  },
];

const secureExtras: PlanFeature[] = [
  {
    name: "Managed detection and response (MDR)",
    tooltip:
      "A security operations capability watching for intruders around the clock and shutting down threats, not just alerting on them.",
  },
  {
    name: "MFA enforcement and management",
    tooltip:
      "Multi-factor authentication set up, enforced, and managed across your accounts, the single most effective defence against account takeover.",
  },
  {
    name: "Conditional access policies",
    tooltip:
      "Rules that block sign-ins that look wrong, like a login from overseas on an unknown device, before a password even matters.",
  },
  {
    name: "Essential Eight maturity reporting",
    tooltip:
      "Regular reporting against the Australian Government's Essential Eight security baseline, increasingly required in government supply chains.",
  },
  {
    name: "Compliance support",
    tooltip:
      "Help meeting Privacy Act obligations and industry-specific requirements for healthcare, legal, and finance practices.",
  },
  {
    name: "Priority SLA: 1-hour critical response",
    tooltip:
      "Critical issues jump the queue with a guaranteed 1-hour response during business hours.",
  },
  {
    name: "Twice-yearly vCIO strategy sessions",
    tooltip:
      "A senior consultant sits down with you (remotely) twice a year to align IT spend with where the business is going.",
  },
  {
    name: "Dark web monitoring",
    tooltip:
      "We watch criminal marketplaces for your company's email addresses and passwords and alert you the moment anything appears.",
  },
];

export const plans: Plan[] = [
  {
    id: "essentials",
    slug: "remote-essentials",
    name: "Remote Essentials",
    headline: "Everything a small business needs to be safe and stable, fully remote and heavily automated.",
    monthlyPerUser: 95,
    minUsers: 5,
    mostPopular: false,
    bestFor: "Teams of 5 to 15 who want solid, secure IT without the frills",
    features: essentialsFeatures,
    stripeLookupKeyMonthly: "essentials_monthly",
    stripeLookupKeyAnnual: "essentials_annual",
  },
  {
    id: "complete",
    slug: "managed-complete",
    name: "Managed Complete",
    headline: "Unlimited support with a 4-hour response guarantee. The plan most businesses should pick.",
    monthlyPerUser: 149,
    minUsers: 5,
    mostPopular: true,
    bestFor: "Teams of 10 to 50 who want IT handled, end to end",
    features: [...essentialsFeatures, ...completeExtras],
    stripeLookupKeyMonthly: "complete_monthly",
    stripeLookupKeyAnnual: "complete_annual",
  },
  {
    id: "secure",
    slug: "secure-plus",
    name: "Secure Plus",
    headline: "Advanced security and compliance for businesses that cannot afford to get it wrong.",
    monthlyPerUser: 219,
    minUsers: 5,
    mostPopular: false,
    bestFor: "Healthcare, legal, finance, and government supply chain businesses",
    features: [...essentialsFeatures, ...completeExtras, ...secureExtras],
    stripeLookupKeyMonthly: "secure_monthly",
    stripeLookupKeyAnnual: "secure_annual",
  },
];

export const addOns: AddOn[] = [
  {
    id: "server",
    name: "Managed server",
    unit: "per server / month",
    monthlyPrice: 199,
    perUser: false,
    tooltip:
      "Full monitoring, patching, and backup for a physical or virtual server, on-premises or in the cloud.",
    stripeLookupKey: "addon_server_monthly",
    stripeLookupKeyAnnual: "addon_server_annual",
  },
  {
    id: "afterHours",
    name: "After-hours support",
    unit: "per user / month",
    monthlyPrice: 15,
    perUser: true,
    tooltip:
      "Extends helpdesk cover to 7am to 11pm weekdays plus weekend business hours for your whole team.",
    stripeLookupKey: "addon_afterhours_monthly",
    stripeLookupKeyAnnual: "addon_afterhours_annual",
  },
  {
    id: "onsitePack",
    name: "On-site support pack",
    unit: "per month (2 hours)",
    monthlyPrice: 180,
    perUser: false,
    tooltip:
      "Two pre-paid on-site hours each month at the member rate. Unused hours roll over one month. Most issues never need a visit.",
    stripeLookupKey: "addon_onsite_monthly",
    stripeLookupKeyAnnual: "addon_onsite_annual",
  },
  {
    id: "haas",
    name: "Hardware-as-a-service",
    unit: "per device / month (from)",
    monthlyPrice: 59,
    perUser: false,
    tooltip:
      "A current business-grade laptop or desktop plus full management, replaced on a 3-year cycle. Indicative price; final quote depends on device spec.",
    stripeLookupKey: "addon_haas_monthly",
    stripeLookupKeyAnnual: "addon_haas_annual",
  },
];

export function getPlan(id: string): Plan | undefined {
  return plans.find((p) => p.id === id || p.slug === id);
}
