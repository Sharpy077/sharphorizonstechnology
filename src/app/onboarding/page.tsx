import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/OnboardingWizard";

export const metadata: Metadata = {
  title: "Welcome Aboard | Onboarding",
  description: "Complete your Sharp Horizons onboarding in a few minutes.",
  robots: { index: false },
};

export default function OnboardingPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-ink-950">
        Welcome aboard
      </h1>
      <p className="mt-4 text-lg text-ink-600">
        Payment sorted. Now a few details so onboarding week can start, then book
        your 30-minute session. Total time: about 3 minutes.
      </p>
      <div className="mt-8">
        <OnboardingWizard sessionId={searchParams.session_id} />
      </div>
    </section>
  );
}
