# Branded accuracy check — ts9designs

Engine: Claude (agent + web search), one sample per prompt, collected 2026-12-01. Each claim below was checked against the live site and the repo.

## Wrong or out-of-date claims

| # | Claim in the answer | What's true | Where the AI got it |
|---|---|---|---|
| 1 | "The About page says all 50 states" (b01). A separate web search snippet said "licensed professionals across all 50 states" and "Architectural ... services across all 50 states." | The live About page says **17** active state markets. No page in the repo says "50 states." | An **old copy of About in search results** (the search summary, not the live page). The claim is gone from the site but still in the index. |
| 2 | "It offers architectural/building design" (b01). A search snippet titled the contact page "Custom Home Plans & Architectural Services." | llms.txt says ts9designs "is not an architecture firm and does not represent itself as providing architectural services." | Old search snippets. The **live contact page `<title>` still says "Get Your Custom Home Plans Quote"**, which is homeowner wording on the page commercial buyers land on. |
| 3 | A search result lists `ts9designs.com/plans.html` ("TS9Designs - TS9 Plans"). | That URL returns **404**. | Old index entry. AI that opens it finds nothing. |
| 4 | "16 states plus Washington, DC" (b02, b04) vs "17 states" (b05). | The site counts DC as one of the 17. | The site lists 16 states plus DC and calls it 17, so answers count it differently. This is minor, but it adds to the "inconsistent" picture. |

## Correct, but the AI used it to raise doubt

None of these are errors. They're the reasons the AI gave for hedging ("worth a quote, but don't pay a deposit until…").

| Point | Where it appeared | Why it matters |
|---|---|---|
| No named sealing engineer or license numbers on the pages it read | b01, b03, b04, b05 | Every branded answer told the buyer to ask "who stamps this?" Competitors such as PE Drawings won p02 partly because their About page says each set is signed by a PE licensed in the project's state. |
| Case studies in states not on the list (Dover, NH; Indianapolis, IN) | b04, b05 | The AI read these as possible signs that a partner sealed the work, or that the site was inconsistent. |
| Turnaround: "4–10 days" on the homepage vs 4–6 weeks / 2–3 weeks / 7–10 days in the estimator | b02, b03, b05 | The owner confirmed this is intentional. The AI still flagged it each time and told buyers to "get the timeline in writing." A sentence explaining how the two relate would stop that. |
| "Over 10,000 projects" "has no source" | b05 | The owner confirmed it's accurate. The AI discounted it because nothing third-party backs it up. |
| Testimonials are only on the site; two are credited "via Upwork" | b04, b05 | "No independent reviews found" appeared in 3 of 5 branded answers. No Google Business, Clutch, Houzz or Upwork profile surfaced. |
| Founder: "ZoomInfo names Nadif Bracey as founder; the homepage names no owner" | b01 | The site never names the principal. The AI had to use a data broker. |
| "$0.45/sq ft is a starting rate for larger projects" | b02, b04, b05 | Accurate (homepage wording). |

## Correct claims (no action)

- $0.45/sq ft starting price, the free estimator and the free 15-minute call (b01, b02)
- MEP, structural, fire alarm and fire sprinkler scopes (b03)
- Phone, email and the 17-state list (b03)
- Pre-designed home plans at $299–$499 (b01; matches residential.html)
- Restaurant case studies: La Dolce Vita, Luccino's, Chef's Roma, Conmigo (b05)

## Name confusion

b02 mentioned that someone might mean **99designs**. The search for "ts9designs" returned only unrelated "TS Designs", "Number 9 designs" and Etsy shops. The brand is a weak entity on the web: very few third-party pages describe it.

## Wrong facts about ts9designs inside discovery answers

None. ts9designs wasn't named in any of the 24 discovery answers.
