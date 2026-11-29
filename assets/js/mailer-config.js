// Endpoint for the Cloudflare Worker that sends mail via Resend (replaces EmailJS).
// Fill this in after deploying the Worker, e.g.:
//   window.TS9_MAILER_ENDPOINT = "https://ts9designs-mailer.<your-subdomain>.workers.dev/send";
window.TS9_MAILER_ENDPOINT = "https://ts9designs-mailer.ts9designs.workers.dev/send";

// Cloudflare Turnstile site key (public). Empty = no check. The matching
// secret lives only in the Worker (TURNSTILE_SECRET).
window.TS9_TURNSTILE_SITEKEY = "0x4AAAAAAGYJVU-757AnKfHz";
