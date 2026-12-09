---
title: 'From Accounting Earnings to Free Cash Flow'
summary: 'Read an income statement, undo depreciation while keeping its tax benefit, and compute free cash flow with CF = (1 − τ)EBITDA + τ·Dep − CapEx.'
slides: 'L2 s.26–33; L3 s.5–10; L8 s.15'
minutes: 22
---

::: motivation
Between 2016 and 2025, Apple, Alphabet, Amazon and Microsoft each grew quarterly EBITDA to roughly $40–55 billion, all records. Yet the lecture's chart (L3 s.10) of their *simplified cash flows*, computed as \((1-20\%)\times \text{EBITDA} + 20\% \times \text{D\&A} - \text{CapEx}\), tells a different story. By late 2025, Amazon's cash flow had fallen to about **−$12 billion a quarter** and Alphabet's to about −$5 billion. Microsoft's dropped from ~$20bn to ~$8bn, and only Apple stayed near $30bn. The difference is capital expenditure, chiefly the AI build-out. **Earnings tell you whether a business is profitable; NPV needs to know when cash actually comes in and goes out.** This section shows how to get from one to the other.
:::

## A quick accounting refresher

Firms report three statements. For capital budgeting you need to read two of them.

**The income statement** measures profitability over a period. Here is the lecture's example (L2 s.27), XYZ Company, year ending 12/31/22, in $ thousands:

| Income statement | $ thousands |
|---|---:|
| Revenues | 115,000 |
| − Cost of goods sold (COGS) | 74,750 |
| **= Gross margin** | **40,250** |
| − Selling, general & administrative (SG&A) | 8,750 |
| − Depreciation | 4,000 |
| − Research & development (R&D) | 3,500 |
| **= Operating income (EBIT)** | **24,000** |
| − Interest expense | 1,125 |
| **= Earnings before taxes** | **22,875** |
| − Taxes | 9,150 |
| **= Net income** | **13,725** |

**The balance sheet** is a snapshot of what the firm owns and owes at one date, and always satisfies **Assets = Liabilities + Equity**. XYZ's shows, among other items, Cash 35,000, Accounts receivable 6,000, Inventory 1,500, PP&E 25,000 (total assets 88,300), and Accounts payable 5,000, Deferred revenue 4,500, debt 25,500 (short- and long-term) and equity 53,300 (total liabilities and equity 88,300). We will use the receivables, inventory and payables in [Section 2.3](../working-capital/).

::: details Accounting terms you need (from the course glossary)
| Term | Meaning | Role in free cash flow |
|---|---|---|
| Operating revenue | Revenue from the core business (price × units sold); excludes interest earned, investment gains and proceeds from selling a used asset | Top line of EBITDA; only incremental sales count |
| Gross margin | Revenue − COGS | Step towards EBITDA |
| COGS | Direct cost of goods **sold** (not of goods still in inventory) | Operating expense |
| SG&A, R&D | Selling, general & administrative costs; research and development (expensed when incurred) | Operating expenses |
| Operating income (EBIT) | Gross margin − SG&A − Depreciation − R&D | \((1-\tau)\text{EBIT} + \text{Dep}\) |
| EBT | Operating income − Interest expense | Taxes are assessed on it |
| Net income | EBT − Taxes | ≠ FCF: ignores CapEx, includes non-cash depreciation, accrual timing |
| Depreciation / amortization | Non-cash allocation of the cost of tangible / intangible assets (e.g. streaming rights, patents) over their useful life | Only cash effect: tax shield \(\tau \times \text{Dep}\) |
| CapEx | Cash spent to buy or upgrade long-lived assets (raises PP&E) | Subtracted in full when paid |
| PP&E | Property, plant & equipment at cost minus accumulated depreciation (book value) | Book value matters for salvage taxes |
| Goodwill | Acquisition price above the fair value of identifiable net assets; not amortized | Not a project cash flow |
| Deferred revenue | Cash received before delivery (a liability) | Lowers working capital |
| Current assets / current liabilities | Assets expected to become cash or be used up within one year (cash, receivables, inventory); obligations due within one year (payables, deferred revenue, short-term debt) | Their operating parts (excluding cash and short-term debt) make up working capital |
| Contributed capital | What shareholders paid in for their shares when they were issued (par value plus additional paid-in capital); does not change with profits | Part of book equity; not a project cash flow |
| Retained earnings | Cumulative net income not paid out as dividends; grows each year by net income − dividends | Part of book equity, links income statement and balance sheet |
| Interest expense | Cost of debt financing | **Not** subtracted (unlevered FCF) |
:::

Book equity has two parts: **contributed capital** (what shareholders paid in) and **retained earnings** (cumulative net income not paid out as dividends). Retained earnings are the link between the two statements: each year they grow by net income minus dividends.

The third statement, the **cash-flow statement**, records actual cash inflows and outflows in three sections: **operating**, **investing** (where capital expenditures appear) and **financing** activities. But, as the lecture warns, it does **not** report free cash flows as finance defines them, so we build those ourselves.

<div data-q="capital-budgeting-free-cash-flow-18"></div>

### How accountants think about investment: depreciation

Suppose a firm spends $1 billion on a new factory. If accounting earnings deducted the whole $1 billion this year, a healthy, growing firm (think Amazon) would look like a disaster in every year it invests heavily. Earnings are meant to measure the health and profitability of the business, so accountants do something else. They **spread the cost of long-lived assets over their useful life** through **depreciation**. The logic is that you only "lose" money as the capital wears out.

::: definition Straight-line depreciation
The default in this course. The asset's cost, less any value it will be depreciated down to (its *salvage value*), is spread equally over its depreciation life of \(n\) years:
\[ \text{Annual depreciation} = \frac{\text{Cost} - \text{Salvage value}}{n}. \]
A 10-year straight-line schedule depreciates 10% of the cost each year for 10 years. The asset's **book value** after \(k\) years is \(\text{Cost} - k \times \text{Annual depreciation}\).
:::

Why should a finance student care about "this accounting fiction"? The lecture gives two reasons:

1. Depreciation is **not a cash flow**. Nobody writes a cheque for "depreciation", so we must **undo** it to get cash flows.
2. **Taxes are computed on accounting earnings**, after subtracting depreciation. So depreciation does affect a real cash flow: the tax bill.

<div data-q="capital-budgeting-free-cash-flow-02"></div>

## From accounting to cash flows

What we want for NPV is simple:

\[ CF = (\text{cash inflows}) - (\text{cash outflows}) = \text{Revenues} - \text{Operating expenses} - \text{CapEx} - \text{Taxes}. \]

Here *operating expenses* are the cash costs of running the business (COGS, SG&A, R&D), **not depreciation**. Two definitions make this compact:

::: definition EBITDA and EBIT
- **EBITDA** (earnings before interest, taxes, depreciation and amortization) = Operating revenues − Operating expenses (excluding depreciation).
- **EBIT** (earnings before interest and taxes) = EBITDA − Depreciation. For XYZ, EBIT is the operating income of 24,000, so EBITDA = 24,000 + 4,000 = 28,000.
:::

Assuming no interest expense (financing is handled by the discount rate, see [Section 2.1](../npv-rule-in-practice/)), the tax bill at tax rate \(\tau\) is

\[ \text{Taxes} = \tau \times (\text{EBITDA} - \text{Depreciation}). \]

Substitute into the cash-flow identity:

\[ CF = \text{EBITDA} - \text{CapEx} - \tau\,(\text{EBITDA} - \text{Dep}) = (1-\tau)\,\text{EBITDA} + \tau \times \text{Dep} - \text{CapEx}. \]

::: formula Free cash flow (before working capital)
\[ CF = (1-\tau)\times \text{EBITDA} \;+\; \tau \times \text{Depreciation} \;-\; \text{CapEx} \]
or, equivalently, using \(\text{EBIT} = \text{EBITDA} - \text{Depreciation}\):
\[ CF = (1-\tau)\times \text{EBIT} \;+\; \text{Depreciation} \;-\; \text{CapEx}. \]
- \(\tau\): tax rate on accounting earnings; Depreciation: the tax-deductible charge for the year; CapEx: cash spent on long-lived assets in that year (at the date it is paid).
- No interest is subtracted: these are **unlevered** cash flows, available to all investors.
- In [Section 2.3](../working-capital/) we subtract one more term, \(\Delta \text{WC}\).
:::

The two forms are identical algebra. Pick whichever matches the data you are given. With EBITDA, *add the tax shield*. With EBIT, *add back the whole depreciation*, because it was subtracted to compute EBIT but never left the firm as cash.

### The depreciation tax shield

The term \(\tau \times \text{Depreciation}\) is the **depreciation tax shield** (L8 s.15: "taxes are paid on accounting earnings"). Depreciation is not a cash cost, but it **lowers taxable income** and therefore lowers a real cash outflow, the tax bill, by \(\tau \times \text{Dep}\). So depreciation is worth exactly its tax saving, no more and no less.

::: intuition Two ways to see the tax shield
- **Cash view:** taxes are \(\tau(\text{EBITDA} - \text{Dep})\). Each extra dollar of depreciation cuts taxes by \(\tau\) dollars.
- **Value view:** the tax shields of an asset add up to \(\tau \times\) its depreciable cost, but they arrive over the depreciation life. The faster the depreciation (shorter life), the sooner the savings arrive and the higher their PV.
:::

<div data-q="capital-budgeting-free-cash-flow-06"></div>

:::: example Accounting earnings vs cash flows: the $1M machine (L2 s.31, L3 s.7)
A firm buys a machine for $1,000,000 that lasts 10 years. It generates revenues of $300,000 a year with operating expenses (excluding depreciation) of $100,000 a year. The machine is depreciated straight-line over 10 years, and the tax rate is 20%. Compare accounting earnings with cash flows.

::: solution
Depreciation \(= 1{,}000{,}000/10 = \$100{,}000\) per year.

| Date | Earnings before taxes | Earnings after taxes | Cash flow after taxes |
|---|---:|---:|---:|
| 0 | 0 | 0 | −1,000,000 |
| 1 | 300,000 − 100,000 − 100,000 = 100,000 | 0.8 × 100,000 = 80,000 | 0.8 × (300,000 − 100,000) + 0.2 × 100,000 = 180,000 |
| 2–10 | 100,000 | 80,000 | 180,000 |

Equivalently, with the EBIT form: \(0.8 \times 100{,}000 + 100{,}000 = 180{,}000\). Or directly: revenue − costs − taxes \(= 300 - 100 - 0.2\times(300-100-100) = 180\) ($ thousands).

The tax benefit of depreciation is \(0.2 \times 100{,}000 = \$20{,}000\) a year.

Earnings say "+$80,000 every year, including the year we bought the machine". Cash flows say "−$1,000,000 now, then +$180,000 a year". Over 10 years both add up to +$800,000, but the timing is completely different, and timing is what NPV is about. At a 10% discount rate (not given on the slide):
\[ \NPV = -1{,}000{,}000 + 180{,}000 \times \frac{1}{0.10}\left[1 - \frac{1}{1.10^{10}}\right] = -1{,}000{,}000 + 180{,}000\times 6.1446 = +\$106{,}022. \]
:::
::::

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Cumulative earnings vs cumulative cash flow">
<line class="grid" x1="60" y1="30" x2="600" y2="30"/><line class="grid" x1="60" y1="90" x2="600" y2="90"/><line class="grid" x1="60" y1="210" x2="600" y2="210"/><line class="grid" x1="60" y1="270" x2="600" y2="270"/>
<line class="axis" x1="60" y1="150" x2="600" y2="150"/><line class="axis" x1="60" y1="24" x2="60" y2="276"/>
<text x="54" y="34" text-anchor="end">+1,000</text><text x="54" y="94" text-anchor="end">+500</text><text x="54" y="154" text-anchor="end">0</text><text x="54" y="214" text-anchor="end">−500</text><text x="54" y="274" text-anchor="end">−1,000</text>
<text x="60" y="292" text-anchor="middle">0</text><text x="168" y="292" text-anchor="middle">2</text><text x="276" y="292" text-anchor="middle">4</text><text x="384" y="292" text-anchor="middle">6</text><text x="492" y="292" text-anchor="middle">8</text><text x="600" y="292" text-anchor="middle">10 yrs</text>
<polyline class="s2" points="60,150.0 114,140.4 168,130.8 222,121.2 276,111.6 330,102.0 384,92.4 438,82.8 492,73.2 546,63.6 600,54.0"/>
<polyline class="s1" points="60,270.0 114,248.4 168,226.8 222,205.2 276,183.6 330,162.0 384,140.4 438,118.8 492,97.2 546,75.6 600,54.0"/>
<circle class="f1" cx="600" cy="54" r="4"/>
<text x="80" y="70">cumulative earnings after tax (+80 a year)</text>
<text x="330" y="200">cumulative cash flow (−1,000, then +180 a year)</text>
<text x="590" y="46" text-anchor="end">both reach +$800k</text>
</svg>
<figcaption>The $1M machine (L2 s.31), in $ thousands. Earnings report a smooth +80 a year; cash flow starts 1,000 in the hole and climbs by 180 a year. The totals match after 10 years, but the cash arrives much later, and discounting punishes late cash.</figcaption>
</figure>

:::: example Project NPV: the $500 million machine (L2 s.32; L3 s.8)
A firm can buy a machine for $500 million today. The tax authority allows straight-line depreciation over 5 years. The machine produces EBITDA of $100M in years 1–2 and $300M in years 3–5. The tax rate is 20% and the discount rate 10%. What is the NPV? (The answer slide is not in the posted deck; here is the full computation.)

::: solution
Depreciation \(= 500/5 = 100\) per year. Show taxes separately, as the lecture's template does ($ millions):

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| CapEx | −500 | | | | | |
| EBITDA | | 100 | 100 | 300 | 300 | 300 |
| Depreciation | | 100 | 100 | 100 | 100 | 100 |
| Taxes = 0.2 × (EBITDA − Dep) | | 0 | 0 | 40 | 40 | 40 |
| **CF** = EBITDA − Taxes − CapEx | **−500** | **100** | **100** | **260** | **260** | **260** |
| PV at 10% | −500 | 90.91 | 82.64 | 195.34 | 177.58 | 161.44 |

Check with the formula in year 3: \(0.8 \times 300 + 0.2 \times 100 = 240 + 20 = 260\). ✓

\[ \NPV = -500 + 90.91 + 82.64 + 195.34 + 177.58 + 161.44 = +\$207.9\text{ million}. \]

Buy the machine. In years 1–2 taxable income is \(100 - 100 = 0\), so no tax is paid and the cash flow equals EBITDA.
:::
::::

<div data-q="capital-budgeting-free-cash-flow-04"></div>

:::: example From XYZ's income statement to free cash flow (new)
Use XYZ's income statement above. Suppose that during the year XYZ spent $6,000k on new equipment (CapEx) and its working capital did not change. Its effective tax rate is \(9{,}150/22{,}875 = 40\%\). What was XYZ's free cash flow, and why does it differ from net income?

::: solution
EBITDA \(= 24{,}000 + 4{,}000 = 28{,}000\).
\[ CF = (1-0.4)\times 28{,}000 + 0.4 \times 4{,}000 - 6{,}000 = 16{,}800 + 1{,}600 - 6{,}000 = \$12{,}400\text{k}. \]
Check with the EBIT form: \(0.6 \times 24{,}000 + 4{,}000 - 6{,}000 = 12{,}400\). ✓

Net income was 13,725. Three things separate the two: (i) FCF adds back the 4,000 of depreciation but subtracts the 6,000 of actual capital spending; (ii) FCF does not subtract interest (1,125), because it measures cash available to *all* investors; (iii) consequently the taxes in FCF are those of an all-equity firm, \(0.4 \times 24{,}000 = 9{,}600\) rather than 9,150. The 450 difference is the tax saved by interest, which the course handles through the discount rate (WACC) later.
:::
::::

<div data-q="capital-budgeting-free-cash-flow-23"></div>

### Back to big tech

The lecture's simplified cash flow, \(0.8 \times \text{EBITDA} + 0.2 \times \text{D\&A} - \text{CapEx}\), is exactly our formula with \(\tau = 20\%\) and no working capital. When capital spending is far above depreciation, cash flow falls well below earnings. A firm with quarterly EBITDA of $52bn, D&A of $18bn and capex of $63bn has a simplified cash flow of \(41.6 + 3.6 - 63 = -\$17.8\)bn despite a record EBITDA. Whether that capex is a good idea depends on the NPV of the cash flows it will produce later, which is precisely the capital-budgeting question.

::: pitfall Where students lose points
- **Subtracting depreciation as if it were a cash cost.** After taxes are computed, depreciation must be added back (EBIT form) or replaced by the tax shield \(\tau \times \text{Dep}\) (EBITDA form).
- **Mixing the two formulas**, e.g. \((1-\tau)\text{EBITDA} + \text{Dep}\) (counts depreciation as cash income) or \((1-\tau)\text{EBIT} + \tau \text{Dep}\) (forgets to add depreciation back).
- **Depreciating the investment *and* subtracting CapEx at \(t=0\), then also subtracting depreciation in later years.** The cash outflow is the CapEx when paid; depreciation affects only taxes.
- **Subtracting interest.** Project cash flows are unlevered.
- **Continuing the tax shield past the depreciation life.** A machine depreciated over 10 years but used for 15 has no tax shield in years 11–15.
:::

::: exam How this shows up
The exam's cash-flow table has rows for EBITDA, \((1-t)\)·EBITDA, CapEx and Depreciation, so you must know where each goes. In Spring 2025 Q4 the tax shield was the whole point: a $100M data center depreciated over 3 years for tax although it never physically wears out, giving a tax shield of \(14\% \times 33.3 = 4.67\) a year for 3 years, worth $11.61M in PV. The decomposition "PV of after-tax EBITDA + PV of tax shields − CapEx" is a fast way to the NPV when the operating cash flows are level.
:::

::: recap
- Accounting earnings spread CapEx over time through depreciation; NPV needs the actual timing of cash.
- \(\text{EBITDA} = \text{Revenues} - \text{Operating expenses}\) (excluding depreciation); \(\text{EBIT} = \text{EBITDA} - \text{Dep}\).
- \(CF = (1-\tau)\text{EBITDA} + \tau\,\text{Dep} - \text{CapEx} = (1-\tau)\text{EBIT} + \text{Dep} - \text{CapEx}\) (then subtract \(\Delta \text{WC}\), next section).
- Depreciation's only cash effect is the **tax shield** \(\tau \times \text{Dep}\), received over the depreciation life.
- Straight-line depreciation: \((\text{Cost} - \text{Salvage})/n\) per year.
- Free cash flows are **unlevered**: no interest is subtracted.
:::
