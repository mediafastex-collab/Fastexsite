/**
 * POST /api/quote — Cloudflare Pages Function for the custom-pricing builder
 * on /pricing (src/components/QuoteBuilder.js).
 *
 * Emails the visitor's service, their five answers and contact details to the
 * team through Resend, using the same settings as /api/enquiry:
 *   RESEND_API_KEY, ENQUIRY_FROM, and optionally ENQUIRY_TO
 *   (defaults to hello@fastexmedia.com).
 */

import { sendMetaEvent } from "../../server/metaCapi.js";

const DEFAULT_TO = "hello@fastexmedia.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Keep in sync with quoteServices in src/data/quote.js.
const SERVICES = {
  "social-media-marketing": "Social Media Marketing",
  "performance-marketing": "Performance Ads",
  "video-production": "Video Production",
  "lead-generation": "Lead Generation",
  "personal-branding": "Personal Branding",
};

const LIMITS = { name: 120, email: 200, company: 160, phone: 40, note: 1500, page: 500, metaEventId: 64 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const oneLine = (s) => s.replace(/[\r\n]+/g, " ").trim();
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function onRequestPost({ request, env, waitUntil }) {
  const origin = request.headers.get("Origin");
  if (origin) {
    let sameHost = false;
    try {
      sameHost = new URL(origin).host === new URL(request.url).host;
    } catch {}
    if (!sameHost) return json({ ok: false, error: "Forbidden" }, 403);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  // Honeypot: a bot filled the hidden field. Pretend it worked.
  if (typeof data.url2 === "string" && data.url2.trim() !== "") return json({ ok: true });

  const f = {};
  for (const [key, max] of Object.entries(LIMITS)) f[key] = str(data[key], max);

  const service = SERVICES[data.service];
  const errors = {};
  if (!service) errors.service = "invalid";
  if (!f.name) errors.name = "required";
  if (!f.email || !EMAIL_RE.test(f.email)) errors.email = "invalid";
  if (Object.keys(errors).length) return json({ ok: false, error: "Validation failed", fields: errors }, 422);

  // Answers arrive as [{ q, a }]; keep at most ten, each short.
  const answers = (Array.isArray(data.answers) ? data.answers : [])
    .slice(0, 10)
    .map((x) => [str(x && x.q, 160), str(x && x.a, 300)])
    .filter(([q, a]) => q && a);

  if (!env.RESEND_API_KEY || !env.ENQUIRY_FROM) {
    console.error("Quote request not sent: RESEND_API_KEY or ENQUIRY_FROM is not configured.");
    return json({ ok: false, error: "Email is not configured" }, 503);
  }

  const rows = [
    ["Service", service],
    ...answers,
    ["Name", f.name],
    ["Email", f.email],
    ["Company", f.company || "—"],
    ["Phone / WhatsApp", f.phone || "—"],
    ["Anything else", f.note || "—"],
    ["Page", f.page || "—"],
    ["Received", new Date().toISOString()],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">New custom pricing request</h2>
<table cellpadding="8" style="font-family:sans-serif;border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd">${escapeHtml(k)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
  )
  .join("\n")}
</table>`;

  let res;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM,
        to: [env.ENQUIRY_TO || DEFAULT_TO],
        reply_to: oneLine(f.email),
        subject: oneLine(`Pricing request: ${service} from ${f.company || f.name}`),
        text,
        html,
      }),
    });
  } catch (err) {
    console.error("Quote request not sent: could not reach Resend.", err);
    return json({ ok: false, error: "Could not send" }, 502);
  }
  if (!res.ok) {
    console.error("Quote request not sent: Resend returned", res.status, await res.text());
    return json({ ok: false, error: "Could not send" }, 502);
  }

  // Meta "Lead", only once the email has gone.
  if (/^[A-Za-z0-9-]{8,64}$/.test(f.metaEventId)) {
    waitUntil(
      sendMetaEvent({
        request,
        env,
        eventName: "Lead",
        eventId: f.metaEventId,
        sourceUrl: f.page,
        email: f.email,
        customData: { content_name: service },
      })
    );
  }

  return json({ ok: true });
}

export function onRequest() {
  return json({ ok: false, error: "Method not allowed" }, 405);
}
