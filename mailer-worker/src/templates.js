import { cameFromRows } from "./came-from.js";

const BRAND = {
  dark: "#0f172a",
  gold: "#d5a80f",
  page: "#f4f5f7",
  cardBg: "#f8fafc",
  border: "#f1f5f9",
  muted: "#94a3b8",
  text: "#334155",
  // Tightly-cropped square PNG (not the wide logo-v3.png, which has a lot
  // of transparent padding, or the .webp header logo — Outlook desktop's
  // Word rendering engine doesn't reliably display WebP in email).
  logoUrl: "https://www.ts9designs.com/apple-touch-icon.png"
};

const COMPANY = {
  addressLine: "ts9designs, 2031 E Lehigh Ave 23B, Philadelphia, PA 19125, USA",
  facebook: "https://www.facebook.com/ts9designs",
  instagram: "https://www.instagram.com/ts9designs",
  website: "https://www.ts9designs.com",
  // PNG, not SVG — Gmail/Outlook don't reliably render <img src="*.svg">.
  facebookIcon: "https://www.ts9designs.com/assets/images/social-facebook.png",
  instagramIcon: "https://www.ts9designs.com/assets/images/social-instagram.png"
};

function escapeHtml(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// The address is typed by the visitor: encode it so it can't add markup or
// extra mailto fields (?bcc=, &body=) to the button.
function mailtoHref(email) {
  return `mailto:${encodeURIComponent(String(email || "").trim()).replace(/%40/g, "@")}`;
}

function firstName(name) {
  return (name || "there").trim().split(/\s+/)[0];
}

// Icon badge — self-hosted PNGs for the real Facebook/Instagram marks
// (hotlinking a third-party icon CDN is fragile for something sent in
// outbound email forever).
function socialIconBadge(href, label, imgUrl) {
  return `<a href="${href}" style="display:inline-block;width:28px;height:28px;margin:0 4px;" aria-label="${escapeHtml(label)}"><img src="${imgUrl}" width="28" height="28" alt="${escapeHtml(label)}" style="display:block;border-radius:50%;"></a>`;
}

function footerBlock(complianceNote) {
  const social = [
    socialIconBadge(COMPANY.facebook, "Facebook", COMPANY.facebookIcon),
    socialIconBadge(COMPANY.instagram, "Instagram", COMPANY.instagramIcon)
  ].join("");
  return `
    <tr><td style="padding:20px 36px;background:${BRAND.cardBg};text-align:center;">
      <div style="margin-bottom:14px;">${social}</div>
      <p style="margin:0 0 6px;color:${BRAND.muted};font-size:11px;">info@ts9designs.com &middot; (215) 436-7333</p>
      <p style="margin:0 0 6px;color:${BRAND.muted};font-size:11px;">&copy; ${new Date().getFullYear()} ts9designs. All rights reserved.</p>
      ${complianceNote ? `<p style="margin:0 0 6px;color:${BRAND.muted};font-size:11px;">${complianceNote}</p>` : ""}
      <p style="margin:0;color:${BRAND.muted};font-size:11px;">${escapeHtml(COMPANY.addressLine)}</p>
    </td></tr>`;
}

// Shared shell: white rounded card, thin gold top bar, centered wordmark.
// `header` is the centered eyebrow+heading block; `bodyHtml` is left-aligned
// content (field list, message, etc.); `footerNote` is small print above the
// footer bar (e.g. submission source); `complianceNote` is an accurate,
// per-email "why you're getting this" line — only set on emails sent to an
// external recipient, never on internal notification emails.
function wrapEmail({ preheader, header, bodyHtml, footerNote, complianceNote }) {
  return `<!doctype html>
<html>
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
  <body style="margin:0;padding:0;background:${BRAND.page};font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <span style="display:none;font-size:1px;color:${BRAND.page};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(preheader || "")}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.page};padding:40px 0;">
      <tr><td align="center">
        <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(15,23,42,0.06);">
          <tr><td style="height:4px;line-height:4px;font-size:0;background:${BRAND.gold};">&nbsp;</td></tr>
          <tr><td style="padding:36px 36px 8px;text-align:center;">
            <img src="${BRAND.logoUrl}" width="22" height="22" alt="ts9designs" style="display:inline-block;vertical-align:middle;margin-right:8px;border-radius:4px;">
            <span style="font-size:14px;letter-spacing:-0.02em;vertical-align:middle;"><span style="font-weight:800;color:${BRAND.dark};">ts9</span><span style="font-weight:400;color:#a9840a;">designs</span></span>
            ${header}
          </td></tr>
          <tr><td style="padding:24px 36px 8px;">
            ${bodyHtml}
          </td></tr>
          ${footerNote ? `<tr><td style="padding:4px 36px 28px;"><p style="margin:0;font-size:11px;color:${BRAND.muted};">${footerNote}</p></td></tr>` : `<tr><td style="height:12px;">&nbsp;</td></tr>`}
          ${footerBlock(complianceNote)}
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function eyebrowHeader(eyebrow, heading) {
  return `
    <p style="margin:18px 0 0;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${BRAND.gold};">${escapeHtml(eyebrow)}</p>
    <h1 style="margin:6px 0 0;font-size:22px;color:${BRAND.dark};font-weight:700;">${escapeHtml(heading)}</h1>`;
}

function fieldList(pairs) {
  const rows = pairs.filter(([, value]) => value);
  if (!rows.length) return "";
  return rows.map(([label, value]) => `
    <div style="padding:12px 0;border-bottom:1px solid ${BRAND.border};">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.muted};margin-bottom:3px;">${escapeHtml(label)}</div>
      <div style="font-size:15px;color:${BRAND.dark};font-weight:500;">${escapeHtml(value)}</div>
    </div>`).join("");
}

function messageBlock(message) {
  if (!message) return "";
  return `
    <div style="padding:12px 0;border-bottom:1px solid ${BRAND.border};">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.muted};margin-bottom:5px;">Message</div>
      <div style="font-size:14px;color:${BRAND.text};line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
    </div>`;
}

function ctaButton(href, label) {
  return `
    <div style="padding:24px 0 4px;text-align:center;">
      <a href="${escapeHtml(href)}" style="display:inline-block;background:${BRAND.gold};color:${BRAND.dark};text-decoration:none;font-size:13px;font-weight:700;letter-spacing:0.02em;padding:14px 32px;border-radius:15px;">${escapeHtml(label)}</a>
    </div>`;
}

// "5096" -> "5,096"; anything that isn't a plain number is passed through.
function money(value) {
  const n = Number(value);
  return Number.isFinite(n) && String(value).trim() !== "" ? n.toLocaleString("en-US") : String(value || "0");
}

function rangeText(fields) {
  if (!fields.estimateLow && !fields.estimateHigh) return "";
  return `$${money(fields.estimateLow)} - $${money(fields.estimateHigh)}${fields.estimateOversize ? "+" : ""}`;
}

// What the visitor chose, shown back to them in the auto-reply.
function projectSummary(fields) {
  return fieldList([
    ["Project", fields.projectType],
    ["Square footage", fields.squareFootage],
    ["Location", [fields.city, fields.state].filter(Boolean).join(", ")],
    ["Scope", fields.scope === "Per project type" ? "" : fields.scope],
    ["Timeline", fields.timeline]
  ]);
}

function rangeBox(text) {
  if (!text) return "";
  return `
    <div style="margin:18px 0 4px;text-align:center;">
      <div style="display:inline-block;background:${BRAND.cardBg};border-radius:12px;padding:16px 26px;">
        <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.muted};margin-bottom:5px;">Estimated Range</div>
        <div style="font-size:24px;font-weight:700;color:${BRAND.dark};">${escapeHtml(text)}</div>
      </div>
    </div>`;
}

// ---------------------------------------------------------------------------
// Contact / lead — covers both the homepage contact form (name, email,
// message, plus optional project type, approximate size and timeline) and
// the full contact.html form (adds phone, location, budget). Missing fields
// are simply omitted.
// ---------------------------------------------------------------------------
export function renderLeadEmail(fields, sourcePage, cameFrom) {
  const bodyHtml =
    fieldList([
      ["Name", fields.name],
      ["Email", fields.email],
      ["Phone", fields.phone],
      ["Project Type", fields.projectType],
      ["Approx. Size", fields.approxSize],
      ["Location", fields.location],
      ["Timeline", fields.timeline],
      ["Budget", fields.budget]
    ]) +
    messageBlock(fields.message) +
    fieldList(cameFromRows(cameFrom)) +
    ctaButton(mailtoHref(fields.email), `Reply to ${escapeHtml(firstName(fields.name))}`);

  return {
    subject: "New Contact Form Submission",
    html: wrapEmail({
      preheader: `New lead: ${fields.name || fields.email || ""}`,
      header: eyebrowHeader("New Contact Message", fields.name || fields.email || "Website Lead"),
      bodyHtml,
      footerNote: sourcePage ? `Source: ${escapeHtml(sourcePage)}` : ""
    })
  };
}

export function renderLeadConfirm(fields) {
  const bodyHtml = `
    <p style="margin:0 0 4px;font-size:14px;line-height:1.6;color:${BRAND.text};text-align:center;">We've received your message and will get back to you within 24 hours.</p>
    ${fields.message ? `<div style="margin-top:20px;padding:16px 20px;background:${BRAND.cardBg};border-radius:12px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${BRAND.muted};margin-bottom:6px;">What you sent us</div>
      <div style="font-size:14px;color:${BRAND.text};line-height:1.6;white-space:pre-wrap;">${escapeHtml(fields.message)}</div>
    </div>` : ""}
  `;
  return {
    subject: "We got your message — ts9designs",
    html: wrapEmail({
      preheader: "We received your message",
      header: `<h1 style="margin:18px 0 0;font-size:22px;color:${BRAND.dark};font-weight:700;">Thanks, ${escapeHtml(firstName(fields.name))}!</h1>`,
      bodyHtml,
      complianceNote: "You're receiving this because you submitted a message on our website."
    })
  };
}

// ---------------------------------------------------------------------------
// Permit-ready estimate
// ---------------------------------------------------------------------------
export function renderEstimateEmail(fields, sourcePage, cameFrom) {
  const bodyHtml =
    fieldList([
      ["Name", fields.name],
      ["Email", fields.email],
      ["Phone", fields.phone],
      ["Project Type", fields.projectType],
      ["Square Footage", fields.squareFootage],
      ["State / City", [fields.state, fields.city].filter(Boolean).join(" — ")],
      ["Scope", fields.scope],
      ["Timeline", fields.timeline],
      ["Estimate Range", rangeText(fields) + (fields.estimateOversize ? " (larger than the standard range covers)" : "")],
      ...cameFromRows(cameFrom)
    ]) +
    ctaButton(mailtoHref(fields.email), `Reply to ${escapeHtml(firstName(fields.name))}`);

  return {
    subject: "Permit-Ready Estimate Request",
    html: wrapEmail({
      preheader: `Estimate request from ${fields.name || fields.email || ""}`,
      header: eyebrowHeader("New Estimate Request", fields.name || fields.email || "Website Lead"),
      bodyHtml,
      footerNote: sourcePage ? `Source: ${escapeHtml(sourcePage)}` : ""
    })
  };
}

export function renderEstimateAutoReply(fields) {
  const bodyHtml = `
    <p style="margin:0;font-size:14px;line-height:1.6;color:${BRAND.text};text-align:center;">We've received your estimate request and will follow up shortly.</p>
    ${rangeBox(rangeText(fields))}
    <p style="margin:10px 0 0;font-size:12px;line-height:1.6;color:${BRAND.muted};text-align:center;">${fields.estimateOversize ? "Your project is larger than this range typically covers, so treat it as a starting point. " : ""}This range is preliminary, based on the details you shared — final pricing is confirmed after review.</p>
    <div style="margin:18px 0 0;">${projectSummary(fields)}</div>
    <div style="margin:20px 0 0;padding:16px 20px;background:${BRAND.cardBg};border-radius:12px;text-align:center;">
      <p style="margin:0;font-size:13px;line-height:1.6;color:${BRAND.text};">Have floor plans, site photos, or reference images? Just reply to this email and attach them — it helps us scope your project faster.</p>
    </div>
    <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:${BRAND.muted};text-align:center;">A lead designer will be in touch soon to confirm scope and next steps. Want to talk sooner? Book a free 15-minute call.</p>
    ${ctaButton("https://cal.com/ts9designs/discoverycall?utm_source=estimator_reply&utm_medium=email", "Book a 15-minute call")}
  `;
  return {
    subject: "We got your ts9designs estimate request",
    html: wrapEmail({
      preheader: "We received your estimate request",
      header: `<h1 style="margin:18px 0 0;font-size:22px;color:${BRAND.dark};font-weight:700;">Thanks, ${escapeHtml(firstName(fields.name))}!</h1>`,
      bodyHtml,
      complianceNote: "You're receiving this because you requested an estimate on our website."
    })
  };
}

// ---------------------------------------------------------------------------
// Newsletter
// ---------------------------------------------------------------------------
export function renderNewsletterEmail(fields, sourcePage, cameFrom) {
  const bodyHtml = fieldList([["Email", fields.email], ...cameFromRows(cameFrom, { quiet: true })]);
  return {
    subject: "New Newsletter Subscriber",
    html: wrapEmail({
      preheader: `New subscriber: ${fields.email || ""}`,
      header: eyebrowHeader("New Newsletter Subscriber", fields.email || ""),
      bodyHtml,
      footerNote: sourcePage ? `Source: ${escapeHtml(sourcePage)}` : ""
    })
  };
}

export function renderNewsletterConfirm(fields) {
  const unsubscribeHref = `mailto:info@ts9designs.com?subject=${encodeURIComponent("Unsubscribe: " + (fields.email || ""))}`;
  const bodyHtml = `
    <p style="margin:0;font-size:14px;line-height:1.6;color:${BRAND.text};text-align:center;">You're subscribed to updates from ts9designs — project spotlights, permitting tips, and the occasional announcement.</p>
    <p style="margin:14px 0 0;font-size:12px;line-height:1.6;color:${BRAND.muted};text-align:center;">No spam. <a href="${unsubscribeHref}" style="color:${BRAND.muted};text-decoration:underline;">Unsubscribe any time</a>.</p>
  `;
  return {
    subject: "You're subscribed — ts9designs",
    html: wrapEmail({
      preheader: "You're subscribed to ts9designs updates",
      header: `<h1 style="margin:18px 0 0;font-size:22px;color:${BRAND.dark};font-weight:700;">You're in!</h1>`,
      bodyHtml,
      complianceNote: "You're receiving this because you subscribed via our website."
    })
  };
}
