# Fix 1 — Get the new pages indexed (Google, Bing, IndexNow)

- **Action:** submit the sitemap to Google Search Console and Bing Webmaster Tools, and notify IndexNow of all 45 URLs.
- **Evidence:** report §5, where 12 of 24 answers were "not in the running" and ts9designs.com was cited 0 times. Report §11.1 and competitors.md §3: a `site:ts9designs.com` search returned no ts9designs pages, and a "ts9designs" search returned only stale pages (old About with "all 50 states", an "Architectural Services" title, and `/plans.html`, which now 404s). The 17 state pages, 7 guides and the builders page went live Nov 25–30.
- **Prompts it should move:** all 24. The ones with a matching page already live are p07 (Florida restaurant MEP → `/permit-drawings/florida.html` + restaurant guide), p08 (PA daycare → `/permit-drawings/pennsylvania.html`), p09 (Texas retail TI → `/permit-drawings/texas.html` + retail/salon guide), p10 (ADU → ADU guide), p11 (Arizona church → church guide + Desert Shore case study), p20 (restaurant drawings → restaurant guide) and p21 (warehouse → warehouse guide).
- **Where:** Google Search Console, Bing Webmaster Tools, and one new file in the site root.

## Steps you do (needs your Google and Microsoft accounts)

1. **Google Search Console**: https://search.google.com/search-console
   - Add a **Domain** property for `ts9designs.com` and verify it with the DNS TXT record (in your DNS host / Cloudflare).
   - Sitemaps → submit `https://www.ts9designs.com/sitemap.xml`.
   - URL Inspection → "Request indexing" for the highest-value pages (Google allows roughly 10 a day):
     1. `https://www.ts9designs.com/permit-drawings/`
     2. `https://www.ts9designs.com/permit-drawings/florida.html`
     3. `https://www.ts9designs.com/permit-drawings/texas.html`
     4. `https://www.ts9designs.com/guides/restaurant-build-out-permit-drawings.html`
     5. `https://www.ts9designs.com/guides/retail-salon-office-build-out-permit-drawings.html`
     6. `https://www.ts9designs.com/builders.html`
     7. `https://www.ts9designs.com/about.html` (replaces the stale "all 50 states" copy)
     8. `https://www.ts9designs.com/contact.html`
     9. `https://www.ts9designs.com/guides/`
     10. `https://www.ts9designs.com/case-studies/`
   - Pages → check "Why pages aren't indexed" in 3–7 days.

2. **Bing Webmaster Tools**: https://www.bing.com/webmasters
   - "Import from Google Search Console" is the fastest way to set up once step 1 is done. Otherwise verify with DNS.
   - Submit the same sitemap.
   - This matters most for Copilot, which answers from Bing's index. ChatGPT search also often pulls from Bing results.

3. **IndexNow** (Bing, Yandex, Seznam, Naver; one ping reaches all of them). This one needs a change to the site:
   - Generate a key: any 32-character hex string. I can make one.
   - Add a file at the site root named `<key>.txt` whose only content is the key.
   - Run the ping below once after deploy, and again whenever pages change.

## The change in the repo (I'll make this on a branch only if you say yes)

New file at the repo root: `<key>.txt` containing the key.

The ping (run after GitHub Pages deploys the key file):

```bash
python3 - <<'EOF'
import json, re, urllib.request
KEY = "<key>"
urls = re.findall(r"<loc>([^<]+)</loc>", open("sitemap.xml").read())
body = json.dumps({"host": "www.ts9designs.com", "key": KEY,
                   "keyLocation": f"https://www.ts9designs.com/{KEY}.txt",
                   "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                             headers={"Content-Type": "application/json; charset=utf-8"})
print(urllib.request.urlopen(req).status)  # 200 or 202 = accepted
EOF
```

## How we'll know it worked

- Search Console → Pages shows the state pages and guides as "Indexed" (usually 3–14 days).
- A `site:ts9designs.com` search on Google and Bing returns the state pages.
- A "ts9designs" search no longer shows "all 50 states" or "Architectural Services".
- At the rerun (2–4 weeks), p07, p09 and p20 are the first places to look for ts9designs being cited.

## Checked

- The sitemap has 45 URLs, each with a real `lastmod` (newest 2026-11-30); robots.txt allows every AI and search crawler; there are no noindex tags (site_check crawl).
- No invented numbers. Indexing timing is a typical range, not a promise.
