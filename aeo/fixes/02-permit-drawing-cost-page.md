# Fix 2 — Page: "How much do permit drawings cost?"

- **Action:** a new guide page that answers the price question in the buyer's words, with ts9designs' real Price Guide ranges as text.
- **Evidence:** report §7. All three price prompts (p17, p18, p19) recommended no vendor, in all 3 samples each. Claude quoted Terrapin's fee page (cited 4×) and Cad Crowd's cost blog. For p18 it told buyers to budget **$20,000–$60,000** for a 2,500 sq ft restaurant. ts9designs' Price Guide range for a restaurant build-out is $4,900–$10,500, but no page states it as an answer to that question.
- **Prompts it should move:** p17 "how much do MEP drawings cost per square foot for a commercial build-out", p18 "how much should i pay for permit drawings for a 2,500 sq ft restaurant", p19 "cheapest way to get stamped engineering plans for a small commercial space". It may also help p01–p03 and p09, where price is a deciding line.
- **Where:** `/guides/permit-drawing-cost.html` (same template as the other guides). Link it from the guides index, the estimator, the homepage pricing section, the footer guides list, sitemap.xml and llms.txt.
- **Source of every number:** `pricingRules.ranges` in `permit-estimate.html` (the owner's Price Guide, stamps included). Benchmarks from other firms have their source named.

## Two things to confirm before publishing

1. **[CHECK]** The fixed-price build-outs (restaurant, retail/salon/office, liquor/smoke, medical/dental): up to what size do those ranges apply? The draft says "a typical build-out" and sends larger spaces to the estimator. Give me the size limit if there is one and I'll add it.
2. **[CHECK]** Is a minimum fee on the $0.45/sq ft rate worth stating? The draft doesn't state one.

---

## Draft page

**Title (H1):** How much do permit drawings cost?

**Meta description:** What stamped permit drawings cost for restaurants, retail and salon build-outs, MEP-only sets, multifamily and warehouses, with ts9designs' price ranges.

**Opening (the answer):**

At ts9designs, a stamped permit set for a typical restaurant build-out costs $4,900 to $10,500, and an MEP-only set for the same space costs $2,100 to $3,500. Larger ground-up buildings are priced by the square foot, starting at $0.45/sq ft. Every price includes the stamps. The rest of this page lists the range for each project type and what moves a price up.

**H2: Price ranges by project type**

Stamped drawings, before state, city and timeline adjustments.

| Project | Full set (building design, structural, MEP) | MEP only |
|---|---|---|
| Restaurant build-out | $4,900 – $10,500 | $2,100 – $3,500 |
| Retail, salon or office build-out | $4,200 – $8,400 | $1,680 – $3,080 |
| Liquor store or smoke shop build-out | $3,500 – $7,700 | $1,680 – $2,800 |
| Medical or dental tenant improvement | $6,300 – $11,900 | — |
| Ground-up restaurant | $6,300 – $16,800 | — |
| Gas station, ground-up | $9,100 – $21,000 | — |
| Single-family home | $4,900 – $9,100 | — |
| Duplex, triplex or fourplex | $6,300 – $11,900 | — |
| Apartments, 5–20 units | $10,500 – $25,900 | — |
| Apartments, 20–60 units | $0.56 – $0.84 per sq ft | — |
| Apartments, 60+ units | $0.63 – $0.91 per sq ft | — |
| Warehouse, ground-up | $0.49 – $0.77 per sq ft | — |
| Large warehouse, ground-up | $0.45 – $0.70 per sq ft | — |
| Retail center, ground-up | $0.49 – $0.77 per sq ft | — |
| Hotel or motel, ground-up | $0.56 – $0.91 per sq ft | — |

**H2: Single trades and add-ons**

| Scope | Price |
|---|---|
| Mechanical only | $1,400 – $3,080 |
| Electrical only | $1,120 – $2,520 |
| Plumbing only | $1,120 – $2,240 |
| Full MEP, small project | $2,100 – $4,200 |
| Full MEP, commercial | $2.10 – $3.50 per sq ft |
| Fire alarm plans | $1,120 – $4,900 |
| Fire sprinkler plans | $1,680 – $6,300 |
| Energy compliance | $350 – $1,120 |
| Site plans | $840 – $3,500 |

**H2: Example: a 2,500 sq ft restaurant**

A 2,500 sq ft restaurant build-out with a new kitchen needs a full set: floor plan, structural where the hood or rooftop units add load, and mechanical, electrical and plumbing. The ts9designs range for that is $4,900 to $10,500 before adjustments. If the architectural drawings are already done and you only need MEP, it's $2,100 to $3,500. The [restaurant build-out guide](/guides/restaurant-build-out-permit-drawings.html) lists each drawing.

**H2: What moves the price up**

- **State and city.** Prices are a little higher in CA, NY, NJ, WA and DC, slightly higher in FL, MD, NV, TX, VA and IL, and higher in a few dense markets such as Miami, Manhattan and San Francisco.
- **Timeline.** Expedited adds 12%. Rush adds 25%.
- **Project complexity.** Change of use, older buildings and extra trades raise it. Guide prices are the floor, and adjustments only add to them.
- **Not included:** civil plans. We can refer civil partners in TX, AZ and FL.

**H2: How this compares**

Many engineering firms price as a percentage of construction cost. Terrapin Construction Group lists 2–8% of construction for commercial MEP design ([source](https://terrapincg.com/mep-engineering-services)), and LoopNet puts MEP fees for an office suite at about $1.00–$1.50 per sq ft ([source](https://www.loopnet.com/learn/how-much-does-it-cost-to-build-out-office-space/2008994396)). ts9designs uses fixed ranges by project type, so you know the number before you start.

**H2: Get your number**

The [estimator](/permit-estimate.html) applies your state, city, size and timeline and gives a range in a minute. The final price is confirmed after we review your project. We work in [17 states](/permit-drawings/).

---

## Schema (add to the page head)

`Article` with `datePublished`, like the other guides. A `FAQPage` block with the one question "How much do permit drawings cost?" and the opening paragraph as the answer.

## Review checklist

- [x] Every price comes from `pricingRules.ranges` (the owner's Price Guide). None are invented.
- [x] "Stamps included", "civil not included", civil partners in TX/AZ/FL and "guide prices are floors" are from the estimator page.
- [x] The timeline percentages (12%, 25%) and the state groupings come from `timelineFactor`, `highCostStates` and `midCostStates`. The draft gives no per-state percentages, since those combine several factors.
- [x] The first two sentences answer the question with a number.
- [x] Competitor figures are attributed with links, and the comparison states a fact rather than a knock.
- [x] Prices are in HTML text, not the JS widget.
- [x] One question per page.
- [ ] Two [CHECK] items above need your answer.
- Turnaround is left off on purpose. The 4–10 days vs estimator tiers question is settled, and this page is only about price.
- Nothing about the large-warehouse $0.42 guide figure. The $0.45 site-wide floor is kept.
