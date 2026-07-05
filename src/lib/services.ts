export interface ServicePage {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  heroHeadline: string;
  heroSub: string;
  problem: { heading: string; body: string[] };
  solution: { heading: string; points: { title: string; body: string }[] };
  process: { title: string; body: string }[];
  proof: string;
  pricingPointer: string;
  faqs: { question: string; answer: string }[];
}

export const services: ServicePage[] = [
  {
    slug: "managed-it-support",
    name: "Managed IT Support",
    shortName: "Managed IT",
    metaTitle: "Managed IT Support Melbourne | Transparent Pricing",
    metaDescription:
      "Managed IT support for Melbourne SMBs from $95 per user per month ex GST. Published pricing, 4-hour response guarantee, remote-first and automation-heavy.",
    directAnswer:
      "Managed IT support means a fixed monthly fee per staff member covers monitoring, maintenance, security, and helpdesk for your whole business. Sharp Horizons provides it to Melbourne SMBs from $95 per user per month ex GST, with published pricing and a 4-hour response guarantee.",
    heroHeadline: "IT support that fixes problems before you see them",
    heroSub:
      "Proactive monitoring, automated maintenance, and a Melbourne helpdesk that answers. One flat monthly price per person, published right on our pricing page.",
    problem: {
      heading: "The break-fix trap",
      body: [
        "Most small businesses run IT the same way: something breaks, someone Googles a local tech, everyone loses half a day. The costs are unpredictable, nothing improves between callouts, and the same problems come back.",
        "Worse, the incentives are backwards. A break-fix provider earns more when your systems fail. A flat-fee managed provider earns more when they never do. We chose the second model on purpose.",
      ],
    },
    solution: {
      heading: "Flat-fee, proactive, remote-first",
      points: [
        {
          title: "Monitoring that never sleeps",
          body: "Agents on every device report health around the clock. Failing disks, ballooning mailboxes, and misbehaving updates get caught and fixed before they become downtime.",
        },
        {
          title: "Automation does the boring work",
          body: "Patching, backup checks, and maintenance run automatically on schedule. Humans handle judgement calls, not checklists, which is why our pricing beats labour-heavy competitors.",
        },
        {
          title: "A helpdesk with a guarantee",
          body: "Every business-hours request gets a response within 4 hours, guaranteed on Managed Complete and above. Most are resolved remotely in the same session.",
        },
      ],
    },
    process: [
      { title: "Discovery call", body: "A 30-minute remote session to map your environment, licences, and pain points." },
      { title: "Onboarding week", body: "We deploy agents, secure accounts, document everything, and set up backup. No downtime for your team." },
      { title: "Steady state", body: "Monitoring, patching, and helpdesk run continuously. You see everything in your monthly report." },
      { title: "Quarterly review", body: "Automated reporting plus human insight keeps IT aligned with the business." },
    ],
    proof:
      "Built on 16+ years of enterprise experience across defence, banking, healthcare, and government, applied to small business scale.",
    pricingPointer:
      "Managed IT support starts at $95 per user per month ex GST on Remote Essentials. Most businesses pick Managed Complete at $149 for unlimited support.",
    faqs: [
      {
        question: "What does managed IT support cost in Melbourne?",
        answer:
          "Quality managed IT support in Melbourne typically costs $100 to $250 per user per month. Sharp Horizons charges $95 to $219 per user per month ex GST depending on tier, with all pricing published on our website.",
      },
      {
        question: "Do you require long-term contracts?",
        answer:
          "No. All plans are month-to-month by default. An annual option saves 10% if you prefer to prepay, but there is no lock-in and you can change seat counts any time.",
      },
      {
        question: "What is your response time?",
        answer:
          "Managed Complete and Secure Plus carry a guaranteed 4-hour response during business hours. Secure Plus adds a 1-hour response for critical issues. Most requests are answered much faster.",
      },
      {
        question: "Do you support businesses outside Melbourne?",
        answer:
          "Yes. Delivery is remote-first, so we support teams anywhere in Australia. On-site visits are available across greater Melbourne when genuinely needed.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity Services",
    shortName: "Cybersecurity",
    metaTitle: "Cybersecurity for Melbourne SMBs | Essential Eight Aligned",
    metaDescription:
      "Managed cybersecurity for Australian small business: EDR, MDR, MFA, Essential Eight reporting, and staff training. Published pricing, Melbourne based.",
    directAnswer:
      "Small businesses are now the primary target of cybercrime in Australia, with an attack reported roughly every 6 minutes. Sharp Horizons bundles enterprise-grade protection (EDR, MDR, MFA enforcement, Essential Eight alignment) into flat per-user monthly pricing so Melbourne SMBs get real security without an enterprise budget.",
    heroHeadline: "Enterprise-grade security, small business pricing",
    heroSub:
      "Endpoint detection, phishing defence, MFA everywhere, and Essential Eight reporting. Built in from day one, not bolted on after an incident.",
    problem: {
      heading: "Criminals automated. Most SMB defences did not.",
      body: [
        "Attackers do not pick targets by size; their tools scan everything and exploit whatever answers. A 12-person accounting firm holds tax file numbers, bank details, and payroll data behind defences a fraction of what a bank runs.",
        "The average Australian small business cybercrime report costs tens of thousands of dollars, and that ignores the days of downtime and the client trust that never comes back.",
      ],
    },
    solution: {
      heading: "Layered, managed, measurable",
      points: [
        {
          title: "Stop the common attacks cold",
          body: "MFA enforcement, email filtering, DNS protection, and patching close the doors that let in the vast majority of real-world attacks.",
        },
        {
          title: "Detect and respond to the rest",
          body: "EDR on every endpoint, upgraded to full managed detection and response on Secure Plus, means someone is watching and acting, not just alerting.",
        },
        {
          title: "Prove it with Essential Eight",
          body: "We report your maturity against the Australian Government's Essential Eight baseline, which is fast becoming the ticket to play in government and enterprise supply chains.",
        },
      ],
    },
    process: [
      { title: "Baseline assessment", body: "We measure your current posture against the Essential Eight and identify the gaps that matter." },
      { title: "Rapid hardening", body: "MFA, patching, EDR, and email security deploy in the first fortnight." },
      { title: "Continuous defence", body: "Monitoring, phishing simulations, and dark web watching run continuously." },
      { title: "Report and improve", body: "Plain-English reporting shows your maturity climbing quarter on quarter." },
    ],
    proof:
      "Security practice built on defence and banking sector experience, where 'good enough' was never good enough.",
    pricingPointer:
      "Core security is included in every plan. The full advanced stack (MDR, conditional access, Essential Eight reporting, dark web monitoring) comes with Secure Plus at $219 per user per month ex GST.",
    faqs: [
      {
        question: "What is the Essential Eight and does my business need it?",
        answer:
          "The Essential Eight is the Australian Signals Directorate's baseline of eight practical security controls. It is mandatory in parts of government and increasingly requested from suppliers. For everyone else it is simply the best available checklist for stopping common attacks.",
      },
      {
        question: "We are a small firm. Are we really a target?",
        answer:
          "Yes. Attacks are automated and indiscriminate, and small firms hold valuable data behind weaker defences. Australian small businesses report cybercrime losses averaging tens of thousands of dollars per incident.",
      },
      {
        question: "Do you help with Privacy Act compliance?",
        answer:
          "Yes. Secure Plus includes compliance support covering Privacy Act obligations and industry-specific requirements for healthcare, legal, and financial practices.",
      },
      {
        question: "What happens if we do get breached?",
        answer:
          "Secure Plus customers get managed detection and response with containment, plus a 1-hour critical response SLA. We isolate affected systems, eradicate the threat, restore from backup, and handle notification obligations with you.",
      },
    ],
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365 Management",
    shortName: "Microsoft 365",
    metaTitle: "Microsoft 365 Management Melbourne | Licensing and Security",
    metaDescription:
      "Microsoft 365 licence management, security hardening, and backup for Australian SMBs. Stop overpaying for licences nobody uses.",
    directAnswer:
      "Most SMBs overpay for Microsoft 365 through unused licences and wrong tiers, while leaving default security settings that attackers exploit daily. Sharp Horizons manages licensing, hardens the tenant, and backs up your data, all included in every plan from $95 per user per month ex GST.",
    heroHeadline: "Microsoft 365, actually managed",
    heroSub:
      "Right-sized licences, hardened security, real backup. The platform your business runs on deserves more than default settings.",
    problem: {
      heading: "Set up once, never touched again",
      body: [
        "Most Microsoft 365 tenants were set up in an afternoon years ago and never revisited. Licences accumulate for staff who left. Security defaults remain default. And almost nobody realises Microsoft does not back up their data beyond a short retention window.",
        "That is three simultaneous problems: you are overpaying, you are exposed, and your data is one bad click from gone.",
      ],
    },
    solution: {
      heading: "Licensing, security, and backup in one motion",
      points: [
        {
          title: "Licence right-sizing",
          body: "We audit what every seat actually uses and match licences accordingly. It is common to fund a chunk of the management fee from licensing savings alone.",
        },
        {
          title: "Tenant hardening",
          body: "MFA, anti-phishing policies, safe attachments, and sensible sharing controls, configured to current Australian best practice.",
        },
        {
          title: "Independent backup",
          body: "Daily backup of Exchange, OneDrive, and SharePoint to separate storage, because the recycle bin is not a backup strategy.",
        },
      ],
    },
    process: [
      { title: "Tenant audit", body: "Full review of licences, security posture, and data exposure." },
      { title: "Quick wins", body: "Dead licences cut, MFA enforced, backup running, usually inside two weeks." },
      { title: "Ongoing management", body: "Joiners, leavers, licence changes, and support handled by us." },
      { title: "Continuous optimisation", body: "Quarterly licence review keeps spend matched to the team you actually have." },
    ],
    proof:
      "We manage Microsoft 365 environments across professional services, healthcare, and retail, from 5-seat practices to 50-seat firms.",
    pricingPointer:
      "Microsoft 365 licence management and automated backup are included in every plan, starting with Remote Essentials at $95 per user per month ex GST. Microsoft licence costs are passed through at cost.",
    faqs: [
      {
        question: "Does Microsoft back up my Microsoft 365 data?",
        answer:
          "Not in the way most people assume. Microsoft guarantees the service stays up, but deleted or corrupted data is only recoverable within short retention windows. Independent backup of mail, OneDrive, and SharePoint is your responsibility, which is why we include it in every plan.",
      },
      {
        question: "Can you take over our existing Microsoft 365 tenant?",
        answer:
          "Yes. We become your Microsoft partner of record or work alongside your existing licensing arrangement, audit the tenant, and take over day-to-day management with no migration required.",
      },
      {
        question: "Will we save money on licences?",
        answer:
          "Usually. Most tenants we audit carry 10 to 30% licence waste in unused seats and oversized tiers. We pass licences through at cost and cut the waste.",
      },
      {
        question: "Do you handle migrations to Microsoft 365?",
        answer:
          "Yes, migrations from Google Workspace, on-premises Exchange, or ageing file servers are quoted as fixed-price projects alongside your monthly plan.",
      },
    ],
  },
  {
    slug: "backup-continuity",
    name: "Backup and Business Continuity",
    shortName: "Backup",
    metaTitle: "Business Backup and Continuity Melbourne | Tested Recovery",
    metaDescription:
      "Automated, verified backup and disaster recovery for Australian SMBs. Because a backup you have never restored is just a hope.",
    directAnswer:
      "A business continuity plan answers one question: if your data vanished right now, how fast could you work again? Sharp Horizons provides automated, daily-verified backup for Microsoft 365 and servers with tested restores, included in every plan from $95 per user per month ex GST.",
    heroHeadline: "Backups that have actually been tested",
    heroSub:
      "Automated daily backup, automated verification, and restore drills. The difference between an incident and a catastrophe is usually just preparation.",
    problem: {
      heading: "Everyone has backups. Few have restores.",
      body: [
        "The pattern repeats: a business believes it has backups, ransomware or a deletion happens, and the restore fails because nobody tested it, the backup silently stopped months ago, or the one copy sat on the server that got encrypted.",
        "Australian privacy law adds teeth: losing customer data can trigger notification obligations under the Notifiable Data Breaches scheme, on top of the operational damage.",
      ],
    },
    solution: {
      heading: "The 3-2-1 rule, automated",
      points: [
        {
          title: "Multiple copies, separate places",
          body: "Microsoft 365 and server data backed up daily to independent Australian-region storage, isolated from your production credentials so ransomware cannot reach it.",
        },
        {
          title: "Verification, not assumption",
          body: "Every backup job is automatically verified and alerting is watched by humans. A silently failing backup gets caught in hours, not at restore time.",
        },
        {
          title: "Recovery objectives that mean something",
          body: "We agree recovery time targets with you up front and run periodic restore drills to prove they hold.",
        },
      ],
    },
    process: [
      { title: "Map what matters", body: "Identify the systems and data your business genuinely cannot operate without." },
      { title: "Deploy and verify", body: "Backup jobs configured, first full backups completed, verification alerts wired to our helpdesk." },
      { title: "Drill", body: "Scheduled restore tests prove recovery works before you ever need it." },
      { title: "Report", body: "Backup health appears in your monthly report in plain English." },
    ],
    proof:
      "Continuity practice shaped by banking and government environments where recovery time was measured in minutes, not days.",
    pricingPointer:
      "Microsoft 365 backup is included in every plan. Server backup is included with the managed server add-on at $199 per server per month ex GST.",
    faqs: [
      {
        question: "How often are backups taken?",
        answer:
          "Microsoft 365 data is backed up at least daily. Servers are backed up daily as standard, with more frequent snapshots available where recovery objectives demand it.",
      },
      {
        question: "Where is our backup data stored?",
        answer:
          "In Australian-region cloud storage, encrypted in transit and at rest, and logically isolated from your production environment so compromised credentials cannot destroy the backups.",
      },
      {
        question: "How fast can we recover after ransomware?",
        answer:
          "Individual files restore in minutes. Full environment recovery depends on data volume and the recovery targets we agree with you up front, typically same business day for SMB environments.",
      },
      {
        question: "Do you test the backups?",
        answer:
          "Yes. Every job is automatically verified daily, and we run scheduled restore drills so the first real restore is never the first restore.",
      },
    ],
  },
  {
    slug: "hardware-supply",
    name: "Hardware Supply and Device Management",
    shortName: "Hardware",
    metaTitle: "Business Hardware Supply Melbourne | Dell, HP, Lenovo",
    metaDescription:
      "Business-grade hardware supply and hardware-as-a-service for Melbourne SMBs, delivered configured and managed from day one.",
    directAnswer:
      "Buying business hardware through your MSP means devices arrive configured, secured, and enrolled in management before they hit a desk. Sharp Horizons supplies Dell, HP, and Lenovo hardware outright or as hardware-as-a-service from $59 per device per month, bundled with full management.",
    heroHeadline: "Hardware that arrives ready to work",
    heroSub:
      "Business-grade devices from Dell, HP, and Lenovo, delivered configured, secured, and managed. Buy outright or spread it monthly with hardware-as-a-service.",
    problem: {
      heading: "The retail laptop tax",
      body: [
        "Consumer laptops from retail look cheaper until you count the cost: home-grade Windows without security management, no warranty worth having, hours of manual setup per device, and a fleet where every machine is different.",
        "Then there is the lifecycle problem: nobody notices hardware ageing until the day it fails, which is always the worst possible day.",
      ],
    },
    solution: {
      heading: "Supply, setup, and lifecycle in one motion",
      points: [
        {
          title: "Right hardware, trade pricing",
          body: "Established supply relationships with Dell, HP, and Lenovo mean business-grade devices with next-business-day warranties at competitive pricing.",
        },
        {
          title: "Zero-touch deployment",
          body: "Devices ship enrolled in management. A new starter opens the lid, signs in, and everything configures itself: apps, security, printers, the lot.",
        },
        {
          title: "Hardware-as-a-service",
          body: "One monthly price per device covers the hardware, management, and a 3-year refresh cycle. Predictable cost, no capital outlay, no ageing fleet.",
        },
      ],
    },
    process: [
      { title: "Standardise", body: "We agree standard device models per role, so every purchase decision is already made." },
      { title: "Order and enrol", body: "Devices ordered at trade pricing and enrolled in zero-touch deployment before dispatch." },
      { title: "Deploy", body: "Staff receive devices that set themselves up. On-site hands-on only if genuinely needed." },
      { title: "Refresh on schedule", body: "Lifecycle tracking flags devices approaching end of life; replacements arrive before failures." },
    ],
    proof:
      "Existing supply relationships with Dell, HP, and Lenovo, plus deployment automation refined across hundreds of device rollouts.",
    pricingPointer:
      "Hardware is quoted per device at trade pricing. Hardware-as-a-service starts from $59 per device per month ex GST including management, as an add-on to any plan.",
    faqs: [
      {
        question: "Is hardware-as-a-service cheaper than buying?",
        answer:
          "Over three years the total is similar; the difference is cash flow and outcomes. HaaS converts a lumpy capital cost into a flat monthly one, guarantees a refresh cycle, and bundles management, which is what actually keeps the fleet healthy.",
      },
      {
        question: "Can we keep our existing devices?",
        answer:
          "Yes. We manage existing hardware under any plan and simply flag devices approaching end of life. There is no requirement to buy hardware through us.",
      },
      {
        question: "What brands do you supply?",
        answer:
          "Dell, HP, and Lenovo business lines, chosen for reliability, warranty quality, and parts availability in Australia. We will quote Apple where a business case exists.",
      },
      {
        question: "How fast can you supply a device?",
        answer:
          "Standard models are typically available within days. For urgent starts we hold imaging-ready loan stock for managed customers.",
      },
    ],
  },
];

export function getService(slug: string): ServicePage | undefined {
  return services.find((s) => s.slug === slug);
}
