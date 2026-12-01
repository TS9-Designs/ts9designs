# Shipped fixes

| Date | Fix | What went live | Prompts to watch at rerun |
|---|---|---|---|
| 2026-12-01 | 02 cost page | /guides/permit-drawing-cost.html (PR #8) | p17, p18, p19 |
| 2026-12-01 | 01 indexing | IndexNow key file live; 46 sitemap URLs submitted (202 accepted). Google Search Console: sitemap resubmitted and read (46 pages); indexing requested for /guides/permit-drawing-cost.html, /case-studies/church-arizona.html and /case-studies/luccinos-pizza-tropicana.html. Bing Webmaster Tools: skipped (no account). | all; first p07, p09, p20 |
| 2026-12-01 | 06, 07, 08, 10 (PR #9, pending merge) | /guides/fiverr-stamp-vs-licensed-engineer.html, /guides/permit-rejected-missing-mep.html, /plans.html redirect, contact page title, full llms.txt, aeo/ excluded from the site | p13, p16, p22, p24; branded b01 |
| — | 03 who stamps | not shipped; needs names and license numbers | p01, p02, p09, branded |

Note: URL Inspection showed Google had already indexed /permit-drawings/, florida, texas, the restaurant and retail guides, /guides/, builders and about before this audit. The audit's "not indexed" finding applies to the search Claude used (not Google), so Bing/IndexNow and third-party listings matter more than Google for the Claude numbers.

After PR #9 merges: run `python3 tools/indexnow.py` to submit the two new guides.

Rerun the same 24 + 5 prompts in 2–4 weeks into aeo/answers-<date>/ and compare with results.json.
