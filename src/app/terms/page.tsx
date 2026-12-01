import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <div className="container-tf max-w-3xl py-16 prose-tf">
      <h1 className="text-3xl font-extrabold text-ink">Terms of Service</h1>
      <p className="mt-2 text-sm text-ink-muted">Last updated: {new Date().getFullYear()}. Template — have a lawyer review before launch.</p>

      <div className="mt-6 space-y-5 text-ink-soft">
        <Section title="1. Who we are">
          Trueframe (&quot;we&quot;, &quot;us&quot;) provides an AI service that generates professional headshots from
          photos you upload.
        </Section>
        <Section title="2. Your content & rights">
          You confirm you own or have the right to use every photo you upload, and that you are the person
          depicted (or have their explicit consent). You keep ownership of your uploads and the headshots we
          generate for you. You may delete your data at any time.
        </Section>
        <Section title="3. Acceptable use">
          You agree not to upload images of anyone without their consent, images of minors for inappropriate
          purposes, or to use Trueframe to impersonate, deceive, or harm others. We may suspend accounts that
          violate this.
        </Section>
        <Section title="4. Payments & credits">
          Packs are one-time purchases that grant a number of headshot credits. The Refresh plan is a monthly
          subscription you can cancel anytime. Prices are shown in USD.
        </Section>
        <Section title="5. Refunds">
          Our refund promise is described at <a className="text-true-700 underline" href="/refund-policy">/refund-policy</a> and forms part of these terms.
        </Section>
        <Section title="6. Service &quot;as is&quot;">
          AI generation is probabilistic. We work hard on likeness, but cannot guarantee any specific output.
          The refund promise is your protection. The service is provided &quot;as is&quot; without warranties to the
          extent permitted by law.
        </Section>
        <Section title="7. Contact">
          Questions? Email us at the address on your receipt.
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <p className="mt-1">{children}</p>
    </div>
  );
}
