// How a visitor reached the site, as assets/js/ts9-mailer.js notes it: the
// referring site's host, the page they landed on, any utm_ campaign tags and
// the name of an ad or email click id. "first" is their first arrival, "last"
// their latest arrival through a link. Cleaned here so only those fields, at
// sensible sizes, reach the emails and the lead tracker. Sorting arrivals into
// channels (Google, Email, ...) is the tracker's job.

const CLICK_IDS = {
  gclid: "Google ad",
  gbraid: "Google ad",
  wbraid: "Google ad",
  dclid: "Google ad",
  msclkid: "Microsoft ad",
  fbclid: "Facebook or Instagram link",
  ttclid: "TikTok link",
  li_fat_id: "LinkedIn ad",
  twclid: "X link",
  mc_cid: "Mailchimp email"
};
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];
// No visit can be older than the site's analytics (2023) or more than a day ahead of the server's clock.
const EARLIEST = Date.UTC(2023, 0, 1);
const DAY_MS = 86_400_000;

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanTouch(touch, now) {
  if (!touch || typeof touch !== "object") return null;
  const at = touch.at;
  const out = {
    ref: text(touch.ref, 100).toLowerCase().replace(/[^a-z0-9.-]/g, ""),
    page: text(touch.page, 200),
    at: Number.isFinite(at) && at >= EARLIEST && at <= now + DAY_MS ? Math.round(at) : null
  };
  if (!out.page.startsWith("/")) out.page = "";
  if (touch.utm && typeof touch.utm === "object") {
    const utm = {};
    for (const key of UTM_KEYS) {
      const value = text(touch.utm[key], 100);
      if (value) utm[key] = value;
    }
    if (Object.keys(utm).length) out.utm = utm;
  }
  if (typeof touch.click === "string" && Object.hasOwn(CLICK_IDS, touch.click)) out.click = touch.click;
  return out;
}

/** The browser's note of how the visitor arrived, or null when there is none or it is malformed. */
export function cleanCameFrom(value, now = Date.now()) {
  if (!value || typeof value !== "object") return null;
  const first = cleanTouch(value.first, now);
  const last = cleanTouch(value.last, now);
  return first && last ? { first, last } : null;
}

function dateText(ms) {
  return new Date(ms).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" });
}

/** One arrival in words, e.g. "google.com · landed on /guides/adu-permit-drawings.html · Dec 20, 2026". */
export function describeTouch(touch) {
  const parts = [];
  if (touch.ref) parts.push(touch.ref.replace(/^www\./, ""));
  if (touch.click) parts.push(CLICK_IDS[touch.click]);
  if (touch.utm) {
    const tags = [touch.utm.source, touch.utm.medium, touch.utm.campaign].filter(Boolean).join(" / ");
    // ChatGPT tags its links with its own name; that says nothing the site does not.
    if (tags && tags.toLowerCase() !== touch.ref.replace(/^www\./, "")) parts.push(`campaign ${tags}`);
  }
  if (!parts.length) parts.push("No link (typed in, a bookmark or an app)");
  if (touch.page) parts.push(`landed on ${touch.page}`);
  if (touch.at) parts.push(dateText(touch.at));
  return parts.join(" · ");
}

/**
 * Label and value pairs for a notification email. A lead with no note says so, so nobody
 * mistakes it for a missing row; `quiet` leaves it out instead (newsletter sign-ups).
 */
export function cameFromRows(cameFrom, { quiet = false } = {}) {
  if (!cameFrom) return quiet ? [] : [["Came from", "Not recorded"]];
  const rows = [["Came from", describeTouch(cameFrom.last)]];
  if (JSON.stringify(cameFrom.first) !== JSON.stringify(cameFrom.last)) rows.push(["First visit", describeTouch(cameFrom.first)]);
  return rows;
}
