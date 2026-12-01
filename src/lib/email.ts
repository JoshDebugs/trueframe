import { env, features } from "./env";

/**
 * Transactional email via Resend. In demo mode (no key) emails are logged to
 * the server console so flows still work locally.
 */
export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}): Promise<void> {
  if (!features.email) {
    console.log(`\n[email:demo] to=${opts.to} subject="${opts.subject}"\n${opts.text ?? stripHtml(opts.html)}\n`);
    return;
  }
  const { Resend } = await import("resend");
  const resend = new Resend(env.email.resendKey);
  await resend.emails.send({
    from: env.email.from,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
  });
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function wrap(title: string, body: string): string {
  return `<!doctype html><html><body style="margin:0;background:#faf7f2;font-family:system-ui,Arial,sans-serif">
  <div style="max-width:520px;margin:0 auto;padding:32px 24px">
    <div style="font-size:20px;font-weight:700;color:#0E1116;margin-bottom:8px">Trueframe</div>
    <div style="background:#fff;border-radius:16px;padding:28px;box-shadow:0 8px 24px rgba(16,24,40,0.06)">
      <h1 style="font-size:20px;color:#0E1116;margin:0 0 12px">${title}</h1>
      ${body}
    </div>
    <div style="color:#5B6472;font-size:12px;margin-top:18px">
      Trueframe · AI headshots that actually look like you.<br/>
      See every photo. Full refund if it's not you — even after you download.
    </div>
  </div></body></html>`;
}

function button(href: string, label: string): string {
  return `<a href="${href}" style="display:inline-block;background:#10b981;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:600">${label}</a>`;
}

// ---- templates (mirror docs/marketing/email-lifecycle.md) ----

export function magicLinkEmail(url: string) {
  return {
    subject: "Your Trueframe sign-in link",
    html: wrap(
      "Sign in to Trueframe",
      `<p style="color:#1A1F29">Click below to sign in. This link expires in 24 hours.</p>
       <p style="margin:22px 0">${button(url, "Sign in")}</p>
       <p style="color:#5B6472;font-size:13px">If you didn't request this, you can ignore it.</p>`
    ),
    text: `Sign in to Trueframe: ${url}`,
  };
}

export function previewReadyEmail(galleryUrl: string) {
  return {
    subject: "Your free Trueframe preview is ready 👀",
    html: wrap(
      "Your preview is ready",
      `<p style="color:#1A1F29">We made you 2 sample headshots. Take a look — and if they actually look like you, your full set is ready in minutes.</p>
       <p style="margin:22px 0">${button(galleryUrl, "See my preview")}</p>
       <p style="color:#5B6472;font-size:13px">Every full order is covered by our promise: see every photo, full refund if it's not you.</p>`
    ),
    text: `Your Trueframe preview is ready: ${galleryUrl}`,
  };
}

export function resultsReadyEmail(galleryUrl: string, count: number) {
  return {
    subject: `Your ${count} Trueframe headshots are ready`,
    html: wrap(
      "Your headshots are ready",
      `<p style="color:#1A1F29">All ${count} headshots passed our likeness check and are ready to download.</p>
       <p style="margin:22px 0">${button(galleryUrl, "View & download")}</p>
       <p style="color:#5B6472;font-size:13px">Not happy with them? You can request a full refund right from your gallery — even after downloading.</p>`
    ),
    text: `Your ${count} Trueframe headshots are ready: ${galleryUrl}`,
  };
}

export function receiptEmail(packName: string, amount: string, credits: number) {
  return {
    subject: `Receipt — Trueframe ${packName}`,
    html: wrap(
      "Thanks for your order",
      `<p style="color:#1A1F29">You purchased the <b>${packName}</b> pack (${amount}) — ${credits} headshots.</p>
       <p style="margin:22px 0">${button(`${env.appUrl}/dashboard`, "Start my shoot")}</p>`
    ),
    text: `Thanks for your order: Trueframe ${packName} (${amount}), ${credits} headshots.`,
  };
}
