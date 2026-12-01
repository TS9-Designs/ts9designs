# Fix 3 — Say who stamps the drawings

- **Action:** add a "Who stamps your drawings" section to the About page, and a short answer in the homepage FAQ that links to it. It names the principal and the engineers who seal ts9designs sets, with license numbers buyers can look up.
- **Evidence:** report §9 and accuracy.md. In **4 of 5** branded answers (b01, b03, b04, b05), Claude told the buyer to ask "who will stamp your drawings?" because "the pages I read named no architect or engineer and gave no license number." It flagged the Dover, NH and Indianapolis case studies as outside the 17 states. ZoomInfo was the only source for the founder's name. In discovery, **PE Drawings was the first pick for p02** because its About page says each set is signed by a PE licensed in the project's state (competitors.md §2).
- **Prompts it should move:** p02 and p01 directly (a "best company" pick needs a trust signal), p09 ("engineer to stamp MEP plans fast"), p16 and p13 (licensed firm vs a Fiverr stamp), and the hedges in all 5 branded answers.
- **Where:** `about.html`, a new section after "How We Work". Plus one new homepage FAQ entry, mirrored in the FAQPage schema.

## What I need from you (nothing below is filled in without it)

| # | Needed | Why |
|---|---|---|
| 1 | The principal's full name and title as you want it shown (the testimonials say "Nadif"; ZoomInfo says "Nadif Bracey, founder") | So answers use your wording, not a data broker's |
| 2 | Each engineer who seals ts9designs sets: name, PE discipline (mechanical, electrical, plumbing, structural, fire protection), and the states and license numbers they hold | This is what every branded answer asked for |
| 3 | Whether any of those engineers are partners or contractors rather than staff, and how you describe that | To state it accurately. The homepage FAQ already says outside-scope work "must be provided through appropriately licensed professionals or firms" |
| 4 | How the NH (La Dolce Vita, Dover) and IN (Coffman Apartments, Indianapolis) projects were sealed | Claude used these to question the 17-state list. One line on each case study settles it |
| 5 | Whether ts9designs holds firm registrations or certificates of authorization in any states (some states require one) | Optional. Claude checked for this in Texas (p09) |

If some engineers prefer not to be named publicly, a per-state table with license numbers only still works: anyone can look them up on the state board.

---

## Draft: About page section

**H2: Who stamps your drawings**

Every ts9designs permit set is sealed by a professional engineer licensed in the state where the project is built. [NEED: name], [NEED: title], leads every project and is your contact from scope to permit.

| State | Discipline | Engineer | License no. |
|---|---|---|---|
| [NEED] | [NEED: e.g. Mechanical / Plumbing] | [NEED] | [NEED] |
| … one row per state and discipline … | | | |

You can check any license on the state engineering board's website. When a project needs a professional outside our scope, such as a licensed architect or a civil engineer, we bring in a licensed firm and tell you who it is before work starts.

**Below the table (optional, if item 4 applies):**
Some earlier projects outside our 17 states, such as [NEED: project], were sealed by [NEED: how, e.g. "a partner engineer licensed in New Hampshire"].

## Draft: homepage FAQ entry (and FAQPage schema)

**Q: Who stamps ts9designs drawings?**
A: A professional engineer licensed in your project's state seals every set. The engineers and their license numbers are listed on our [About page](/about.html#who-stamps).

## Draft: one line on each affected case study

- La Dolce Vita, Dover NH: "Drawings sealed by [NEED]."
- Coffman Apartments, Indianapolis IN: "Drawings sealed by [NEED]."

## Also update (once the facts are in)

- **llms.txt**, under "Notes for automated tools / agents": "Sealing engineers and license numbers by state: https://www.ts9designs.com/about.html#who-stamps"
- **Organization schema** on the homepage: add `founder` (`Person`, name and title) and `employee` or `member` entries for the named engineers, only if they agree to be listed.

## Review checklist

- [x] Nothing invented. Every name, number and state is a [NEED] for you to fill.
- [x] The opening sentence answers "who stamps it?" directly. The sentence about outside-scope work matches the existing homepage FAQ wording, so it doesn't contradict llms.txt ("not an architecture firm").
- [x] License numbers are in HTML text, so the AI can quote them.
- [x] It covers one question.
- [ ] Before publishing, check that the claim "sealed by a PE licensed in the project's state" is true for every state and discipline. If any discipline is drawn but sealed by the client's own engineer, change the first sentence to say so.
