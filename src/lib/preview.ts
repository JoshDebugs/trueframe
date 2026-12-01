import { prisma } from "./db";
import { getProvider } from "./ai";
import { buildPrompt } from "./ai/styles";
import { NEGATIVE_PROMPT } from "./ai/styles";
import { putObject, newKey, publicUrl, fetchBytes } from "./storage";
import { PREVIEW } from "./pricing";
import { track, EVENTS } from "./analytics";
import { sendEmail, previewReadyEmail } from "./email";
import { env } from "./env";

/**
 * Free preview: generate a couple of watermarked sample headshots from a
 * visitor's selfies, capture their email, and email them the result. This is
 * the top-of-funnel conversion hook — no account or payment required.
 */
export async function generatePreview(opts: {
  email: string;
  uploadKeys: string[];
  styleKey?: string;
}) {
  const provider = getProvider();
  const styleKey = opts.styleKey || PREVIEW.styleKey;
  const referenceImageUrls = opts.uploadKeys.map((k) => publicUrl(k));

  const lead = await prisma.previewLead.create({
    data: {
      email: opts.email.toLowerCase(),
      styleKey,
      uploadKeys: opts.uploadKeys as any,
      resultKeys: [] as any,
    },
  });

  await track(EVENTS.PREVIEW_STARTED, { props: { leadId: lead.id, email: opts.email } });
  await track(EVENTS.EMAIL_CAPTURED, { props: { source: "preview", email: opts.email } });

  const resultKeys: string[] = [];
  const results = await provider.generate({
    modelRef: "instant",
    prompt: buildPrompt(styleKey, "the subject", 0),
    negativePrompt: NEGATIVE_PROMPT,
    count: PREVIEW.samples,
    referenceImageUrls,
  });

  for (const g of results) {
    const ext = g.contentType.includes("svg") ? "svg" : g.contentType.includes("jpeg") ? "jpg" : "png";
    const key = newKey(`previews/${lead.id}`, ext);
    const bytes = g.bytes ?? (await fetchBytes(g.url!)).bytes;
    await putObject(key, bytes, g.contentType);
    resultKeys.push(key);
  }

  await prisma.previewLead.update({
    where: { id: lead.id },
    data: { resultKeys: resultKeys as any },
  });

  await track(EVENTS.PREVIEW_DELIVERED, { props: { leadId: lead.id, count: resultKeys.length } });

  const galleryUrl = `${env.appUrl}/preview/${lead.id}`;
  const tmpl = previewReadyEmail(galleryUrl);
  await sendEmail({ to: opts.email, subject: tmpl.subject, html: tmpl.html, text: tmpl.text });

  return { leadId: lead.id, resultKeys, urls: resultKeys.map(publicUrl), galleryUrl };
}
