import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <div className="container-tf max-w-3xl py-16">
      <h1 className="text-3xl font-extrabold text-ink">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink-muted">Last updated: {new Date().getFullYear()}. Template — have a lawyer review before launch.</p>

      <div className="mt-6 space-y-5 text-ink-soft">
        <Section title="What we collect">
          The photos you upload, your email, and order/usage data needed to run the service.
        </Section>
        <Section title="How we use your photos">
          Your uploaded photos are used <b>only</b> to train your private model and generate your headshots.
          We do not sell them, and we do not use them to train public/shared models. You can delete your
          photos and generated images at any time from your dashboard.
        </Section>
        <Section title="Processors we use">
          We use trusted infrastructure providers to run the service — typically an AI generation provider
          (e.g. Replicate), object storage (e.g. Cloudflare R2 / AWS S3 / Supabase), payments (Stripe), and
          email (Resend). Each processes data only to provide their part of the service.
        </Section>
        <Section title="Retention">
          We keep your data while your account is active. Delete your data anytime; we remove generated
          images and uploads on request.
        </Section>
        <Section title="Your rights">
          You can access, export, or delete your data. Email us to exercise any of these rights.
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
