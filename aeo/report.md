# AI visibility audit — ts9designs.com

1 December 2026 · Claude (agent + web search) only · **one engine, directional only**

## 1. The verdict

Claude recommended ts9designs in **0 of 24** buyer questions and didn't name it once. It recommended NY Engineers in 5 and cited its pages 9 times. ts9designs.com was never cited. The main reason looks fixable: the search index Claude uses doesn't have the new state pages, guides or builders page yet (all added Nov 25–30), and it still holds an old version of the site that says "all 50 states" and "architectural services".

## 2. Where you stand

| | Named in |
|---|---|
| **ts9designs (this audit, Claude)** | **0 of 24 discovery answers; 0 of 30 buying-question samples** |
| A category leader (Jam case study: Pikkit) | ~29% |
| A strong niche brand (Jam case study: Faithful Kids) | 16.7% |
| Named early but rarely (Jam case study: VoiceOS) | 8.9% |
| New to AI search (Jam case study: Home Game) | 0 of 720 |

These are examples from Jam's published case studies, not targets. Zero is common, and it's a starting point.

## 3. Assumptions

- **Brand:** ts9designs (also "TS9 Designs", "TS9"), ts9designs.com
- **Sells:** stamped, permit-ready MEP, structural, fire protection and building drawings in 17 US states (16 + DC), from $0.45/sq ft, usually in 4–10 days
- **Buyers:** small-business owners doing a build-out (restaurant, salon, retail, daycare, church), GCs, builders and developers, and homeowners adding an ADU or addition
- **Market:** US
- **Engines:** Claude only, run as a clean separate `claude -p` from an empty folder with no CLAUDE.md or memory, web search allowed. 29 prompts × 1 sample, plus 2 more samples for the 10 buying prompts (p01, p02, p12–p19). ChatGPT, Gemini, Perplexity, Google AI Mode and Copilot weren't collected; the paste pack is in `aeo/paste-pack.md`.
- **Competitors tracked (20):** NY Engineers / Nearby Engineers, Terrapin, Cad Crowd, Fiverr, Upwork, PE Drawings, US Permit Drawings, PE Engineer, Residential PE, Pineland Engineering, Pyra Engineering, National MEP Engineers, GreenbergFarrow, Michael D. Stewart PE, DBR, Interplan, ConstructionPermit.org, Guru.com, Thumbtack, Build With A Plan

## 4. Scoreboard (24 discovery answers, Claude, one sample each)

| | ts9designs |
|---|---|
| Recommended | 0 / 24 |
| Mentioned | 0 / 24 |
| Own site cited | 0 / 24 |
| First place | 0 / 24 |
| Share of voice | 0% |

| Split | Recommended | Named |
|---|---|---|
| Category words (8) | 0 / 8 | 0 / 8 |
| Buyer words (16) | 0 / 16 | 0 / 16 |
| best (6) · persona (5) · alternatives (3) · vs (2) · price (3) · how-to (5) | 0 in every type | 0 in every type |

**Words gap:** none to measure, because ts9designs is absent in both. The gap appears for the category instead: when buyers use their own words (16 prompts), Claude named **no vendor at all in 10**. It sent them to "a local architect" or "your building department". When they used category words, it named vendors in 7 of 8.

**Share of voice** (all recommendations in the 24 answers): NY Engineers 17.9% · Pineland, GreenbergFarrow, Terrapin, M. Stewart PE, Interplan, Fiverr 7.1% each · ten others 3.6% each · ts9designs 0%.

**Samples (10 buying prompts × 3):** ts9designs was named in **0 of 3 for every prompt**. NY Engineers was named in 3 of 3 for p01, p12 and p15, and 1 of 3 for p02. The result is stable, not noise.

## 5. Why you lost

| Label | Count | Example |
|---|---|---|
| Not in the running (names others, never you) | 12 | p09 "GC in texas … engineer to stamp MEP plans fast for a retail TI": NY Engineers' `/mep-design/retail-texas` page and DBR |
| Open ground (no vendor recommended) | 12 | p18 "how much should i pay for permit drawings for a 2,500 sq ft restaurant": no vendor named; it estimated **$20k–$60k ($8–$24/sq ft)** |
| Cited, not picked | 0 | — |
| Named, not picked | 0 | — |
| Wrong facts | 0 in discovery (see §9 for branded) | — |

## 6. Who AI recommends instead

| Brand | Recommended in | Notes |
|---|---|---|
| NY Engineers / Nearby Engineers | 5 (p01, p03, p07, p09, p15) | First pick in p01 and p15; first pick in p01 in all 3 samples |
| Interplan | 2 (p07, p12) | First pick for "NY Engineers alternatives" in all 3 samples |
| GreenbergFarrow | 2 (p03, p12) | |
| Terrapin | 2 (p03, p15) | Also the most-cited source for price (4×) |
| Pineland Engineering | 2 (p01, p07) | Florida restaurant MEP page |
| Michael D. Stewart PE | 2 (p03, p07) | SW Florida |
| Fiverr | 2 (p14, p16), for drafting only | Named in 9, usually as a warning |

**Untracked vendors seen once each:** M2E, Buchanan PE, Advanced Engineering Consultants, Cuhaci Peterson (FL restaurants, p07); CCS Inc, ADU AI, zHeight (ADU, p10); CAD/CAM Services, ArchiCGI (p14); Evolution Drafting and Dialectic (samples only); plus local architects in PA and AZ. None reached 2 answers.

## 7. Up for grabs

No vendor was recommended in 12 answers: **p04** (city says I need stamped plans to open my restaurant), **p05** (plans without a local architect), **p06** (engineer to sign off on salon electrical/plumbing), **p13** (Fiverr alternatives), **p17, p18, p19** (all three price questions), **p20–p24** (all five how-to questions). These are the buyer-words questions closest to what ts9designs sells, and nobody owns them.

## 8. Engines compared

Only Claude was collected. The app-vs-API and second-country spot checks weren't run. Claude cited about 9 sources per answer and searched the web every time, so new pages and directory profiles can change these answers. They aren't fixed by what the model already knows.

## 9. Wrong facts (branded questions, from `accuracy.md`)

1. **"About page says all 50 states"** (b01). The live About says 17. The source is an old copy in search results.
2. **"Architectural / building design" and "Architectural Services"** (b01 and a search snippet). llms.txt says ts9designs isn't an architecture firm. Also old copies.
3. **`/plans.html` still in search results, now a 404.**
4. **"16 states plus DC" vs "17 states"**: counted differently across answers.

Also, in 4 of 5 branded answers, the AI told the buyer **"ask who will stamp your drawings"** because no page names the sealing engineer or license numbers. It also noted case studies in NH and IN, which aren't on the state list, and "no independent reviews found". The estimator's turnaround tiers alongside "4–10 days" were flagged in 3 answers. You've confirmed that's intentional, so it's listed here only because the AI raised it.

## 10. Why competitors win (from `competitors.md`)

- **Pages for one building type in one state.** NY Engineers has `/mep-design/retail-texas` and `/hospitality-florida`; Pineland has "restaurant MEP engineer Florida". These won p07 and p09 directly.
- **Published fee benchmarks.** Terrapin's MEP page lists % of construction cost, $/sq ft and weeks by size. It was cited 4 times, including all three price questions. ts9designs has a real, much lower number ($0.45/sq ft) but no page that answers "how much do permit drawings cost".
- **Who seals, stated plainly.** PE Drawings won p02 because its About page says each set is signed by a PE licensed in the project's state.
- **Third-party profiles.** Clutch was cited 4 times (NY Engineers' profile 3 times), along with LinkedIn and Architizer. ts9designs has no profile on any of them that a search could find.
- **Indexing.** A `site:ts9designs.com` search returned nothing. A "ts9designs" search returned only stale pages.

YouTube and Reddit weren't cited for this category, and searches found no relevant threads or videos.

## 11. Site problems

The automatic checks passed. All AI crawlers are allowed in robots.txt and at the CDN, there's real text in the raw HTML, Organization/ProfessionalService/FAQPage schema, canonicals, llms.txt, and a sitemap with real dates. Problems, worst first:

1. **New pages not in the search index yet** (state pages Nov 27, guides Nov 25–30, builders Nov 30). Nothing submits them to Google or Bing.
2. **`/plans.html` returns 404** but is still in the index.
3. **Contact page title** is "Get Your Custom Home Plans Quote". That's homeowner wording on the page commercial buyers land on, and it echoes the old "architectural services" snippet.
4. **llms.txt is missing 16 sitemap pages:** 6 guides, the builders page and 9 case studies.
5. **Estimator prices only render with JavaScript** (raw HTML shows "$0"). The homepage's "$0.45/sq ft" is plain text, so this matters less.

## 12. Agent check

Skipped (not a devtool).

## 13. Fix list (ranked by buyer questions each could move)

| # | Action | Moves | Why (row above) |
|---|---|---|---|
| 1 | **Get the new pages indexed.** Verify the site in Google Search Console and Bing Webmaster Tools, submit `sitemap.xml`, and ping IndexNow for the 45 URLs. Copilot answers from Bing's index, and ChatGPT search often draws on Bing results. | all 24 | §5 "not in the running" ×12; §11.1 |
| 2 | **Publish a price page answering "how much do permit / MEP drawings cost"**, with a $/sq ft table by building type from the Price Guide and worked examples (e.g. a 2,500 sq ft restaurant). Claude currently tells buyers $20k–$60k for that job and quotes Terrapin and Cad Crowd. | p17, p18, p19 (+ samples) | §7 open ground; §10 fee benchmarks |
| 3 | **Name who seals the drawings.** Add an About / "Licensing" section with the principal's name, the sealing PEs (or how partner PEs are used) and license numbers by state. Add a line on the NH and IN case studies. | p01, p02, p03, p09 + all 5 branded | §9; §10 PE Drawings |
| 4 | **Open the state pages with the building types buyers search**: "Restaurant, retail and salon MEP permit drawings in Florida, stamped in 4–10 days". Or add a short restaurant/retail section to the Florida and Texas pages. | p07, p08, p09, p11 | §10, NY Engineers retail-texas, Pineland |
| 5 | **Create a Clutch profile** and ask 3–5 past clients (the Upwork testimonial clients) for reviews. | p01, p03, p12, p15 | §10; Clutch cited 4× |
| 6 | **Fix stale signals:** a meta-refresh or redirect page at `/plans.html` → `/residential.html`, and a commercial-first contact page title. | branded (b01) | §9.1–3; §11.2–3 |
| 7 | **Write a "Fiverr stamp vs a licensed firm" page**: the plan-stamping rules the AI already cites (NSPE, Texas PELS), what ts9designs does differently, and the price. | p13, p16 | §7; Fiverr named in 9 answers |
| 8 | **Write a "permit rejected for missing MEP: what to do" page** and a "Do I need an engineer's stamp?" page linking the guides. | p06, p22, p24, p04 | §7 open ground |
| 9 | **Create a Google Business Profile and a LinkedIn company page** with the llms.txt one-line description. | branded + entity | §10 profiles |
| 10 | **Add the 16 missing pages to llms.txt.** | small | §11.4 |
| 11 | **Write a "ts9designs vs NY Engineers" comparison page**, sticking to facts on both sides. | p12, p15 | §6 |

## 14. Limits

- **Claude only**, as an agent with web search. This is close to claude.ai but not the same. ChatGPT, Gemini, Perplexity, Google AI Mode / AI Overviews and Copilot weren't measured, and buyers use all of them.
- 1 sample per prompt, except 3 for the 10 buying prompts. One day (2026-12-01), US.
- Answers were collected 1–6 days after the state pages, guides and builders page went live, so this is a **baseline before indexing**.
- Mention counts for "PE Engineer" and "Residential PE" may include generic phrases. Recommendations were read by hand.
