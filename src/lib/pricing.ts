import { addOns, ANNUAL_DISCOUNT, GST_RATE, plans } from "./plans";

export interface QuoteInput {
  planId: "essentials" | "complete" | "secure";
  users: number;
  servers: number;
  afterHours: boolean;
  onsitePack: boolean;
  haasDevices: number;
  annual: boolean;
}

export interface QuoteLine {
  label: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface QuoteResult {
  lines: QuoteLine[];
  subtotalExGst: number;
  annualDiscount: number;
  gst: number;
  totalIncGst: number;
  effectivePerUser: number;
}

export function calculateQuote(input: QuoteInput): QuoteResult {
  const plan = plans.find((p) => p.id === input.planId);
  if (!plan) throw new Error(`Unknown plan: ${input.planId}`);

  const users = Math.max(input.users, plan.minUsers);
  const lines: QuoteLine[] = [
    {
      label: `${plan.name} (${users} users)`,
      quantity: users,
      unitPrice: plan.monthlyPerUser,
      total: users * plan.monthlyPerUser,
    },
  ];

  const server = addOns.find((a) => a.id === "server")!;
  if (input.servers > 0) {
    lines.push({
      label: `Managed servers (${input.servers})`,
      quantity: input.servers,
      unitPrice: server.monthlyPrice,
      total: input.servers * server.monthlyPrice,
    });
  }

  if (input.afterHours) {
    const ah = addOns.find((a) => a.id === "afterHours")!;
    lines.push({
      label: `After-hours support (${users} users)`,
      quantity: users,
      unitPrice: ah.monthlyPrice,
      total: users * ah.monthlyPrice,
    });
  }

  if (input.onsitePack) {
    const os = addOns.find((a) => a.id === "onsitePack")!;
    lines.push({
      label: "On-site support pack (2 hrs/month)",
      quantity: 1,
      unitPrice: os.monthlyPrice,
      total: os.monthlyPrice,
    });
  }

  if (input.haasDevices > 0) {
    const haas = addOns.find((a) => a.id === "haas")!;
    lines.push({
      label: `Hardware-as-a-service (${input.haasDevices} devices, indicative)`,
      quantity: input.haasDevices,
      unitPrice: haas.monthlyPrice,
      total: input.haasDevices * haas.monthlyPrice,
    });
  }

  const gross = lines.reduce((sum, l) => sum + l.total, 0);
  const annualDiscount = input.annual ? round2(gross * ANNUAL_DISCOUNT) : 0;
  const subtotalExGst = round2(gross - annualDiscount);
  const gst = round2(subtotalExGst * GST_RATE);
  const totalIncGst = round2(subtotalExGst + gst);

  return {
    lines,
    subtotalExGst,
    annualDiscount,
    gst,
    totalIncGst,
    effectivePerUser: round2(subtotalExGst / users),
  };
}

export function formatAud(amount: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export interface PlanRecommendationInput {
  industry: string;
  painPoints: string[];
  servers: number;
}

export function recommendPlan(input: PlanRecommendationInput): {
  planId: "essentials" | "complete" | "secure";
  reasons: string[];
} {
  const complianceIndustries = ["healthcare", "legal", "finance", "government"];
  const reasons: string[] = [];

  if (complianceIndustries.includes(input.industry)) {
    reasons.push(
      "Your industry carries compliance obligations (Privacy Act and sector-specific requirements), so the advanced security stack and Essential Eight reporting in Secure Plus earn their keep."
    );
    return { planId: "secure", reasons };
  }

  const securitySignals = input.painPoints.filter((p) =>
    ["security", "phishing", "compliance", "data-loss"].includes(p)
  );
  if (securitySignals.length >= 2) {
    reasons.push(
      "You flagged multiple security concerns. Secure Plus adds managed detection and response plus MFA management, which addresses those directly."
    );
    return { planId: "secure", reasons };
  }

  const supportSignals = input.painPoints.filter((p) =>
    ["slow-support", "recurring-issues", "no-it", "growth"].includes(p)
  );
  if (supportSignals.length > 0 || input.servers > 0) {
    reasons.push(
      "Unlimited support with a 4-hour response guarantee removes the hesitation a capped plan creates, and it is the best fit for the issues you described."
    );
    return { planId: "complete", reasons };
  }

  reasons.push(
    "Your needs look well covered by the automated core: monitoring, patching, endpoint protection, and Microsoft 365 backup, with helpdesk cover for day-to-day questions."
  );
  return { planId: "essentials", reasons };
}
