import type { Metadata } from "next";
import { PortalLauncher } from "@/components/PortalLauncher";

export const metadata: Metadata = {
  title: "Manage Your Subscription",
  description:
    "Self-serve billing portal: change seats or plans, download invoices, update payment details, or cancel. No phone calls required.",
  alternates: { canonical: "/account" },
  robots: { index: false },
};

export default function AccountPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950">
        Manage your subscription
      </h1>
      <p className="mt-4 text-lg text-ink-600">
        Change seat counts, switch plans, download invoices, update payment details,
        or cancel. All self-serve, exactly as promised. Enter the email you subscribed
        with and we will send you to your secure billing portal.
      </p>
      <div className="mt-8">
        <PortalLauncher />
      </div>
      <p className="mt-6 text-sm text-ink-500">
        Seat increases apply immediately, pro-rated. Downgrades and cancellations take
        effect at the end of the current billing period. No exit fees, ever.
      </p>
    </section>
  );
}
