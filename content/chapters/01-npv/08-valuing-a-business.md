---
title: 'Valuing a Business: Forecast Period plus Terminal Value'
summary: 'Value a firm by forecasting free cash flows explicitly for a few years, capping them with a growing-perpetuity terminal value, then converting enterprise value into equity value per share.'
slides: 'L8 s.10–11; L3 s.44; L1 s.51–52; L4 s.32–41 (Tesla, cross-reference)'
minutes: 16
---

::: motivation
A business plan, an acquisition offer and a stock recommendation all need the same number: **what is this company
worth?** A company is a stream of cash flows with no end date, but its next few years usually look nothing like the
long run. A startup grows 30% a year for a while, then settles down. Neither a single perpetuity nor an endless
year-by-year forecast works. The professor calls the solution "the usual approach" (L8 s.10): **forecast explicitly
for a few years, then assume constant growth forever.** It combines everything in this chapter: NPV, splitting by
time, and the growing perpetuity.
:::

## The usual approach

::: formula Firm value = explicit forecast + terminal value
\[ V_0 = \sum_{t=1}^{N}\frac{CF_t}{(1+r)^t} + \frac{TV_N}{(1+r)^N}, \qquad TV_N = \frac{CF_{N+1}}{r - g} = \frac{CF_N(1+g)}{r - g} \]
- \(CF_1, \dots, CF_N\): forecast free cash flows for the explicit period (usually about 5 years).
- \(g\): constant long-run growth rate after year \(N\) (must satisfy \(g < r\)).
- \(TV_N\): **terminal value**, the value **at date \(N\)** of all cash flows from \(N+1\) onward. It is a growing
  perpetuity whose first cash flow is \(CF_{N+1}\), so it is valued one period earlier, at \(N\).
- \(r\): the discount rate for the firm's cash flows (in practice the cost of capital, see [WACC](/ch/capital-structure/wacc/)).
:::

This is the **breaking-up-by-time** property of NPV ([NPV rule](/ch/npv/npv-rule/)) with the growing-perpetuity
formula ([Perpetuities](/ch/npv/perpetuities/)) for the late piece. Practitioners do exactly this. In the Graham (2022)
survey, the **median firm forecasts cash flows explicitly for 5 years and then applies a terminal value**, and the most
common terminal-value method is the perpetuity with growth (L3 s.44).

:::: example Valuing GreenGrid
A firm's forecast free cash flows ($ millions) are 50, 60, 70, 76 and 80 in years 1–5. After year 5, cash flows grow
3% per year forever. The discount rate is 9%. The firm has $120M of excess cash, $400M of debt and 50 million shares.
What is a share worth?

::: solution
**Step 1: explicit period.**

| Year | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| FCF | 50 | 60 | 70 | 76 | 80 |
| PV at 9% | 45.87 | 50.50 | 54.05 | 53.84 | 51.99 |

Sum: **$256.26M**.

**Step 2: terminal value at \(t = 5\).** \(CF_6 = 80 \times 1.03 = 82.4\), so \(TV_5 = 82.4/(0.09 - 0.03) = \$1{,}373.33\)M.
Today: \(1{,}373.33/1.09^5 = \$892.57\)M.

**Step 3: enterprise value.** \(EV = 256.26 + 892.57 = \$1{,}148.83\)M.

**Step 4: equity.** \(1{,}148.83 + 120 - 400 = \$868.83\)M, or **$17.38 per share**.

Note that **78%** of the enterprise value comes from the terminal value.
:::
::::

<div data-q="npv-valuing-a-business-03"></div>

## From enterprise value to equity value

Discounting the free cash flows of the firm's operations gives the value of the **operations**, called **enterprise
value**. Shareholders own what is left after debt holders are paid, plus anything the firm owns that is not needed for
operations (L8 s.11):

::: formula Enterprise value to equity value
\[ \begin{aligned} \text{EV} &= \PV(\text{all future free cash flows}) \\ \text{MV of equity} &= \text{EV} + \text{non-operating assets} - \text{MV of debt} \\ \text{price per share} &= \frac{\text{MV of equity}}{\text{number of shares}} \end{aligned} \]
Non-operating assets are, for example, excess cash (L8 s.11).
:::

The Tottenham case uses the same identity: Equity value = PV(cash flows) + cash − debt
([Tottenham](/ch/cases/tottenham/)). The lecture's Tesla mini-case (L4 s.32–41) is a full worked example. An EV of about
$118.8bn plus $44.1bn of cash minus $14.7bn of debt gives equity of about $148.2bn, far below Tesla's market
capitalization at the time. That analysis lives in [DCF valuation](/ch/stocks/dcf-valuation/).

## Basic financial projections

Where do \(CF_1, \dots, CF_N\) come from? A business plan projects **revenues** (growth assumptions), **margins**, and the
**investment** needed to support growth (capital expenditure, working capital). Free cash flow is what remains after
taxes and investment. The exact formula,
\(CF = (1-\tau)\,\text{EBITDA} + \tau \times \text{Depreciation} - \text{CapEx} - \Delta\text{WC}\), is developed in
[Free cash flow](/ch/capital-budgeting/free-cash-flow/). For now, a simple plan expresses FCF as a fraction of revenue.

:::: example A startup's business plan
A company expects revenue of $10M next year, growing 20% a year through year 4. Free cash flow is 12% of revenue.
After year 4, FCF grows 4% a year forever. The discount rate is 12%. What is the enterprise value?

::: solution
Revenues: 10, 12, 14.4, 17.28. FCF (12%): 1.200, 1.440, 1.728, 2.074 ($M).

PV of years 1–4 at 12%: \(1.071 + 1.148 + 1.230 + 1.318 = 4.767\).

\(TV_4 = 2.0736 \times 1.04/(0.12 - 0.04) = 26.957\). Today: \(26.957/1.12^4 = 17.131\).

\(EV = 4.767 + 17.131 = \$21.90\)M. Again, most of the value (78%) lies beyond the forecast horizon.
:::
::::

## Handle the terminal value with care

Because the terminal value is usually the largest piece, its two inputs dominate the answer. In GreenGrid,
changing only the long-run growth rate gives:

| Long-run growth \(g\) | 2% | 3% | 4% |
|---|---:|---:|---:|
| Enterprise value ($M) | 1,013.9 | 1,148.8 | 1,337.7 |

One percentage point of perpetual growth moves the value by roughly 12–16%. The same sensitivity drove the McDonald's
example (8% vs 9% gave a 20% gap). The course's recipe is simply to "assume a constant long-run growth rate \(g\) for
cash flows beyond year \(N\)" (L8 s.10), with \(g < r\). In the Tesla mini-case the lecture takes the industry-average
growth of 5% after 2031 (L4 s.38–40). The growth rate is therefore an input you are given or must justify from the
case, and the table above shows why it deserves care.

::: note Beyond the course: practitioners' rules of thumb
Practitioners often add that \(g\) should not exceed the long-run nominal growth of the economy, and that the explicit
forecast should run until the firm has reached a steady state. These guidelines are not on the slides and are not
tested.
:::

::: pitfall Common mistakes
- **Using \(CF_N\) instead of \(CF_{N+1}\)** in the terminal value. Grow it one more year: \(CF_N(1+g)\).
- **Discounting the terminal value by \(N+1\) periods.** \(TV_N\) is already a date-\(N\) value. Divide by \((1+r)^N\).
- **Forgetting to discount the terminal value at all**, or adding it as if it were a year-\(N\) cash flow at today's value.
- **Confusing EV and equity.** Add excess cash, subtract debt. Then divide by shares.
- **Choosing \(g \ge r\)** or a growth rate that no firm could sustain forever.
:::

::: exam
On past midterms, the terminal value appears inside capital-budgeting problems. In the AWS data center (Spring 2025 Q4),
cash flows from year 4 onward were worth \(12.9/0.10 = \$129\)M **at \(t = 3\)** and then discounted. Stock questions
use the same structure with dividends. Expect "forecast + TV" set-ups and the EV-to-equity bridge (L8 s.10–11). Write
out the dates: which year's cash flow, at which date the TV sits, and how many periods to discount.
:::

::: recap
- Value = PV of explicit forecasts (about 5 years) + PV of a terminal value.
- \(TV_N = CF_{N+1}/(r - g)\) is a value **at \(N\)**. Discount it by \((1+r)^N\).
- EV = PV(free cash flows); equity = EV + excess cash − debt; price = equity/shares.
- The terminal value is often most of the value, so be careful with \(g\) and \(r\).
- Projections: revenue growth × margin → FCF. Full FCF accounting is in [Capital budgeting](/ch/capital-budgeting/free-cash-flow/).
:::
