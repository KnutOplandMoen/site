---
title: 'Valuing a Project: The Full Cash-Flow Table'
summary: 'Put it all together: a year-by-year table with EBITDA, depreciation tax shield, CapEx, working capital and after-tax salvage, then NPV and a recommendation. Turbo-Widgets, LQ 2.2 and exam-style problems.'
slides: 'L2 s.32, 40–41; L3 s.18–25; L8 s.15; LQ 2.2; Midterms S25 Q4, S26 Q3'
minutes: 28
---

::: motivation
Every past midterm has a 25-point problem that reads like a short business case: "A company is considering building a solar farm. It has already spent $3M on a feasibility study. Construction costs $50M... equipment will be sold for... working capital of $5M..." You are given a **blank year-by-year table** and asked for the NPV and a recommendation. Nothing in it is conceptually new after Sections 2.1–2.3. The difficulty is **organisation**: putting each number in the right row and the right year, and not falling for the traps. This section gives you a reliable recipe and drills it.
:::

## The recipe

::: definition Seven steps to a project NPV
1. **Sort the facts** (Section 2.1): cross out sunk costs, unchanged overhead and interest. Add opportunity costs and side effects.
2. **Lay out the timeline**: \(t = 0\) is today (investment), operations usually run \(t = 1, \dots, T\).
3. **EBITDA** each year = revenues − operating costs (including side effects such as cannibalization).
4. **Depreciation** each year (straight-line over the *tax* life), giving the tax shield \(\tau \times \text{Dep}\).
5. **CapEx** when paid; **working capital** levels, then changes, \(\Delta \text{WC}_t = \text{WC}_t - \text{WC}_{t-1}\).
6. **Terminal items** in the last year: after-tax salvage value and recovery of working capital (or, for a perpetual project, a terminal value).
7. \(CF_t = (1-\tau)\text{EBITDA}_t + \tau\,\text{Dep}_t - \text{CapEx}_t - \Delta \text{WC}_t\) (+ after-tax salvage). Discount, sum, and **state the decision**.
:::

The exam's table has exactly these rows. In the order used on the 2025 midterm solution: Revenue · Costs · EBITDA · \((1-t)\)·EBITDA · CAPEX · Working capital · Change in WC · Depreciation · **CF** · Terminal value · Discounted CF · **NPV**.

## Selling the equipment: after-tax salvage value

At the end of a project the equipment is often sold. The sale brings in cash, but the tax authority taxes the **gain over book value**. Book value is what is left of the cost after the depreciation taken so far.

::: formula After-tax salvage value
\[ \text{After-tax salvage} = S - \tau\,(S - \text{BV}) \]
- \(S\): sale price (market value) at the date of sale.
- \(\text{BV}\): book value at that date \(= \text{Cost} - \text{accumulated depreciation}\).
- If \(S > \text{BV}\): the gain is taxed, and you keep less than \(S\).
- If \(S = \text{BV}\): no gain, no tax, and you keep \(S\) (LQ 2.2).
- If \(S < \text{BV}\): the loss is tax-deductible, and you keep *more* than \(S\) (a tax saving of \(\tau(\text{BV} - S)\)).
:::

Why tax only the gain? Depreciation deductions assumed the asset would lose its value. If it sells for more than its book value, some of the depreciation turns out to have been "too much", and the tax authority recaptures the tax on it. If the asset is fully depreciated (\(\text{BV} = 0\)), the whole sale price is a taxable gain. The lecture's Turbo-Widgets machine, sold for $50,000 at book value zero with \(\tau = 21\%\), yields \(50{,}000 - 0.21 \times 50{,}000 = \$39{,}500\).

Read the problem carefully. If it says the equipment sells for "an expected **after-tax** $5M" (Spring 2026), use $5M as is. Taxing it again is a classic mistake.

<div data-q="capital-budgeting-project-valuation-01"></div>

### Tax life vs economic life

The **tax (useful) life** sets the depreciation schedule and therefore the years in which you get the tax shield. The **economic life** sets how long the project produces revenues and costs. They need not match (accounting glossary, "Useful life vs economic life"):
- Turbo-Widgets: depreciated over **10** years, operates for **15**. Tax shields stop after year 10 and cash flows drop.
- The 2025 midterm data center: depreciated over **3** years, operates **forever**.
- If an asset is sold *before* it is fully depreciated, its remaining book value enters the after-tax salvage formula.

## Worked examples

:::: example LQ 2.2: a three-year pilot with delivery vans
A company considers running a new business line as a 3-year pilot. It needs vans costing $160k at \(t=0\), depreciated straight-line down to their salvage value of $40k over 3 years. The vans are sold at \(t=3\) for $40k. Operating revenue is $400k a year and operating costs $350k a year. The tax rate is 21% and the risk-adjusted discount rate 9%. Should the company take the project?

::: solution
Depreciation \(= (160 - 40)/3 = 40\) a year. At \(t=3\) book value is \(160 - 3 \times 40 = 40\) = sale price, so **no tax on the sale**: after-tax salvage = 40.

| $ thousands | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Revenue | | 400 | 400 | 400 |
| − Operating costs | | 350 | 350 | 350 |
| EBITDA | | 50 | 50 | 50 |
| \((1-\tau)\) × EBITDA (×0.79) | | 39.5 | 39.5 | 39.5 |
| + \(\tau\) × Dep (0.21 × 40) | | 8.4 | 8.4 | 8.4 |
| − CapEx | −160 | | | |
| + After-tax salvage | | | | 40 |
| **CF** | **−160** | **47.9** | **47.9** | **87.9** |

\[ \NPV = -160 + \frac{47.9}{1.09} + \frac{47.9}{1.09^2} + \frac{87.9}{1.09^3} = -160 + 43.94 + 40.32 + 67.87 = -\$7.86\text{k}. \]

**No, decline the project.** (Its IRR is about 6.5% < 9%.) Forgetting the salvage would make it look even worse (−38.8), and the decision would be the same.
:::
::::

:::: example Turbo-Widgets: the comprehensive example (L3 s.19–25)
Recall the facts from [Section 2.1](../npv-rule-in-practice/): R&D of $1M already spent; new machine $2M, which lasts 15 years, is depreciated straight-line to $0 over 10 years and has a commercial salvage value of $50,000 at year 15; excess capacity on an existing painting machine that costs $30,000 a year regardless; operating costs $35,000 a year; sales $360,000 a year; cannibalization lowers EBITDA of existing widgets by $20,000 a year; working capital $250,000 needed at the start and recovered after 15 years; tax 21%; discount rate 10%. Build the cash-flow table and decide. (The lecture's answer slides are not in the posted deck; this is the full computation.)

::: solution
**Notes** (L3 s.21): the initial investment is the machine ($2M) plus working capital ($250k). The R&D is sunk, so ignore it. Depreciation is \(2{,}000/10 = 200\) a year in years 1–10 and **zero in years 11–15**, although the machine still runs. The painting machine is not incremental: no charge. Cannibalization is incremental: charge it. After-tax salvage \(= 50 - 0.21 \times (50 - 0) = 39.5\).

*(On a phone, swipe the wide tables in this section sideways to see every year. "Cannib." = cannibalization.)*

| $ thousands | 0 | 1–10 | 11–14 | 15 |
|---|---:|---:|---:|---:|
| Sales | | 360 | 360 | 360 |
| − Op. costs (35 + 20 cannib.) | | 55 | 55 | 55 |
| EBITDA | | 305 | 305 | 305 |
| \((1-\tau)\) × EBITDA (×0.79) | | 240.95 | 240.95 | 240.95 |
| + \(\tau\) × Dep (0.21 × 200) | | 42 | 0 | 0 |
| − New machine (CapEx) | −2,000 | | | |
| + After-tax sale | | | | 39.5 |
| − Change in WC | −250 | | | +250 |
| **Cash flow** | **−2,250** | **282.95** | **240.95** | **530.45** |

Discount by blocks: an annuity for years 1–10, the 14-year annuity minus the 10-year annuity for years 11–14, and a single payment at year 15:
\[ \NPV = -2{,}250 + 282.95 \times \underbrace{6.1446}_{AF_{10}} + 240.95 \times (\underbrace{7.3667}_{AF_{14}} - 6.1446) + \frac{530.45}{1.1^{15}} \]
\[ = -2{,}250 + 1{,}738.6 + 294.5 + 127.0 = -\$89.9\text{k}. \]

**Do not give the green light** (on these numbers). The IRR is 9.30% < 10%, consistent with the negative NPV.

How much each "rule" mattered:

| Mistake | NPV you would get | Decision |
|---|---:|---|
| Ignore cannibalization | +30.2 | wrongly accept |
| Charge the $30k painting machine | −270.2 | reject (right decision, wrong value) |
| Include the sunk $1M R&D | −1,089.9 | reject (badly wrong value) |
| Forget the tax on salvage | −87.4 | reject |

The decision flips on the side effect, which is why the with-versus-without principle matters.
:::
::::

<div data-q="capital-budgeting-project-valuation-05"></div>

<div data-q="capital-budgeting-project-valuation-22"></div>

:::: example SunVale solar farm: an exam-style table (in the style of Midterm S26 Q3)
SunVale Energy has spent **$2M** on a site survey. Building a solar farm costs **$60M** at \(t=0\), depreciated straight-line to zero over **5 years**. The farm operates in years 1–5 and the equipment is then sold for **$5M** (pre-tax). Working capital of **$3M** is set aside at \(t=0\) and fully recovered at \(t=5\). Revenues are $22M a year and operating costs $6M a year. The tax rate is 20% and the discount rate 10%. Use \(1.1^2 = 1.21\), \(1.1^3 = 1.33\), \(1.1^4 = 1.46\), \(1.1^5 = 1.61\). Should SunVale build?

::: solution
Sunk: the $2M survey, ignored. Depreciation \(= 60/5 = 12\); tax shield \(= 0.2 \times 12 = 2.4\). EBITDA \(= 22 - 6 = 16\); \((1-\tau)\text{EBITDA} = 12.8\). Book value at \(t=5\) is 0, so after-tax salvage \(= 5 - 0.2 \times 5 = 4\).

| $ millions | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Revenue | | 22 | 22 | 22 | 22 | 22 |
| Costs | | 6 | 6 | 6 | 6 | 6 |
| EBITDA | | 16 | 16 | 16 | 16 | 16 |
| \((1-t)\) × EBITDA | | 12.8 | 12.8 | 12.8 | 12.8 | 12.8 |
| Depreciation (memo, not cash) | | 12 | 12 | 12 | 12 | 12 |
| + \(\tau\) × Dep (0.2 × 12) | | 2.4 | 2.4 | 2.4 | 2.4 | 2.4 |
| CapEx | −60 | | | | | |
| Working capital | 3 | 3 | 3 | 3 | 3 | 0 |
| Change in WC (cash flow) | −3 | 0 | 0 | 0 | 0 | +3 |
| After-tax salvage | | | | | | 4 |
| **CF** | **−63** | **15.2** | **15.2** | **15.2** | **15.2** | **22.2** |
| Discounted CF | −63 | 13.82 | 12.56 | 11.43 | 10.41 | 13.79 |

Reading the CF row: years 1–4 are \(12.8 + 2.4 = 15.2\); year 5 adds the working-capital recovery and the after-tax salvage, \(15.2 + 3 + 4 = 22.2\). The depreciation row itself is only a memo line: what enters the cash flow is the shield \(\tau \times \text{Dep}\).

\[ \NPV \approx -63 + 13.82 + 12.56 + 11.43 + 10.41 + 13.79 = -\$0.99\text{M} \]
with the rounded power table (exactly, −$1.03M: \(-63 + 15.2 \times 3.7908 + 7/1.1^5\)).

**Recommendation: do not build.** The NPV is negative, though only slightly. A modest improvement in revenues or costs would change the answer, so it is worth saying so in one sentence. (With an IRR of 9.4%, the decision is sensitive to the discount rate.)
:::
::::

<div data-widget="capital-budgeting-fcf-builder" data-title="Free-cash-flow table builder"></div>

Use the builder to check your tables. Start from SunVale, then try: change the tax life to 3 years (NPV rises; why?); set the working capital to 0 (by how much does NPV rise, and why is it not by 3?); load Turbo-Widgets and set operating costs to 35, i.e. forget the cannibalization, and watch the decision flip.

<div data-q="capital-budgeting-project-valuation-03"></div>

## Projects that run forever: terminal values

When a project's cash flows become constant (or grow at a constant rate) after some date, do not write out infinitely many columns. Summarise everything from \(t = N+1\) on as a **terminal value** at \(t = N\) (Chapter 1: [valuing a business](/ch/npv/valuing-a-business/)), \(TV_N = CF_{N+1}/(r-g)\). Then discount it with the other year-\(N\) cash flows. Alternatively, use additivity and value each component separately.

:::: example A fiber network that runs forever (in the style of Midterm S25 Q4)
A telecom firm can build a regional fiber network for **$50M** today. For tax purposes it is depreciated straight-line over **5 years** (the network itself never wears out). Working capital of **$2M** is set aside at \(t=0\) and kept constant forever. From year 1 on, revenues are $14M a year and operating costs $5M a year, forever. The tax rate is 20% and the discount rate 8%; assume the firm can always use the tax deductions. Find the NPV.

::: solution
**Method 1: decomposition (fastest).** NPV = −CapEx − WC + PV(after-tax EBITDA forever) + PV(tax shields for 5 years):
- After-tax EBITDA \(= 0.8 \times (14 - 5) = 7.2\) a year forever, so \(\text{PV} = 7.2/0.08 = 90\).
- Tax shield \(= 0.2 \times 50/5 = 2\) a year for 5 years, so \(\text{PV} = 2 \times \frac{1}{0.08}\left[1 - 1.08^{-5}\right] = 2 \times 3.9927 = 7.99\).
\[ \NPV = -50 - 2 + 90 + 7.99 = +\$45.99\text{M} \;\Rightarrow\; \text{build}. \]

**Method 2: the exam table with a terminal value.** \(CF_{1..5} = 7.2 + 2 = 9.2\). From year 6 on, \(CF = 7.2\) forever, so \(TV_5 = 7.2/0.08 = 90\) at \(t=5\).

| $ millions | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| \((1-t)\) × EBITDA | | 7.2 | 7.2 | 7.2 | 7.2 | 7.2 |
| \(\tau\) × Dep | | 2 | 2 | 2 | 2 | 2 |
| CapEx | −50 | | | | | |
| Change in WC | −2 | 0 | 0 | 0 | 0 | 0 |
| CF | −52 | 9.2 | 9.2 | 9.2 | 9.2 | 9.2 |
| Terminal value (CFs from \(t=6\) on) | | | | | | 90 |
| Total | −52 | 9.2 | 9.2 | 9.2 | 9.2 | 99.2 |

\(\NPV = -52 + 9.2 \times 3.9927 + 90/1.08^5 = -52 + 36.73 + 61.25 = 45.99\). Same answer. ✓

Note: the WC is **never recovered** (the project never ends), and the tax shield stops after year 5 even though the network keeps operating.
:::
::::

<div data-q="capital-budgeting-project-valuation-09"></div>

::: pitfall The traps examiners set
- **Sunk costs in the text** ("already spent $3M on a feasibility study"). Leave them out and *say so*.
- **Taxing an after-tax salvage again**, or forgetting to tax a pre-tax one. Read the word "after-tax".
- **Salvage formula with the wrong book value.** Book value is cost minus *accumulated* depreciation at the sale date, not the original cost.
- **WC level vs change.** Subtract only changes; recover WC at the end of a finite project, never in a perpetual one.
- **Tax shield beyond the tax life** (Turbo-Widgets years 11–15; data center after year 3).
- **Terminal value at the wrong date.** \(TV_N = CF_{N+1}/(r-g)\) sits at \(t = N\) and is discounted by \((1+r)^N\), not \((1+r)^{N+1}\).
- **No recommendation.** The question always says "make a recommendation". Write one sentence: "NPV = +4.3M > 0, so build."
:::

::: exam How this shows up
- 25 points. Fill in the table row by row. The exam cover page says answers without work get no credit and partially correct work may get partial credit, so **show the rows** even when a shortcut (annuity factors, decomposition) gives the NPV faster.
- A small table of powers (\(1.10^2 \dots 1.10^7\)) is provided, sometimes with distractor entries. It is meant to be used.
- Expect 2–3 traps from the list above. The 2026 version: sunk survey, after-tax salvage, WC recovered. The 2025 version: perpetual project, 3-year tax life, WC never recovered.
:::

::: recap
- Recipe: sort facts → EBITDA → depreciation and tax shield → CapEx and ΔWC → terminal items → CF → discount → **decide**.
- After-tax salvage \(= S - \tau(S - \text{BV})\); no tax if sold at book value.
- Tax life drives the tax shield; economic life drives operations.
- Perpetual tails: terminal value at \(t=N\), or decompose into PV(after-tax EBITDA) + PV(tax shields) − investment.
- Turbo-Widgets: NPV = −$89.9k (IRR 9.30%). Including the cannibalization is what makes it negative.
:::
