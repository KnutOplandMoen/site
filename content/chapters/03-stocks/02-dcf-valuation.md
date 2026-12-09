---
title: 'DCF Valuation of Equity: From Enterprise Value to Price per Share (Tesla)'
summary: 'Discount the firm''s free cash flows to get enterprise value, add non-operating assets such as excess cash, subtract debt to get equity value, and divide by the number of shares.'
slides: 'L4 s.26–28, s.32–41; L8 s.10–11, s.15'
minutes: 25
---

::: motivation A $1 trillion question
In September 2026 the stock market valued Tesla's equity at about **$1.14 trillion**. The lecture builds a careful
discounted-cash-flow (DCF) model of Tesla. Assuming Tesla becomes a "typical car company", it gets an equity value of
about **$148 billion**, less than one-seventh of the market's number. Even a very optimistic scenario gives under
**$400 billion**. Is the market wrong, or is the model missing something? You cannot even ask the question properly
until you know how to turn a forecast of cash flows into a number that is comparable to market cap. This section
shows you how.
:::

## Two families of valuation methods

The lecture (L4 s.27) sorts valuation methods into two families:

| **Intrinsic** (value from the firm's own cash flows) | **Relative** (value from prices of similar firms) |
|---|---|
| Discounted cash flow (DCF / NPV), e.g. Tesla | Trading comparable multiples: EV/Revenue, EV/EBITDA, Price/Earnings |
| Discounted dividend model, e.g. McDonald's | Precedent transactions (**not covered in this course**) |
| Inputs: projections from the company or from bankers | Questions: which companies are comparable? Which metric is best? |

This section covers the DCF. The next three sections cover the dividend discount model.

::: note Multiples, in one paragraph
Relative valuation ("comps", "multiples") prices a firm off the market prices of similar firms. You compute a ratio
such as **P/E** (price per share / earnings per share), **EV/EBITDA** or **EV/Revenue** for a set of comparable
companies and apply it to your firm's earnings, EBITDA or revenue. The rule is to match numerator and denominator
to the same claimholders. Equity value goes with after-interest earnings (P/E). Enterprise value goes with
pre-interest measures (EBITDA, revenue). The hard parts are choosing truly comparable firms and the right metric.
Multiples are taught properly in the start-up chapter: see [Valuation by multiples](/ch/startups/multiples/).
:::

## What a DCF values: the firm's balance sheet at market value

Think of the firm's **market-value** balance sheet (L4 s.28). The left side is what a buyer gets. The right side is
who has a claim on it.

<figure class="fig">
<svg viewBox="0 0 600 250" width="100%" role="img" aria-label="Market value balance sheet">
  <text x="150" y="20" text-anchor="middle">Market value of assets ("what you get")</text>
  <text x="450" y="20" text-anchor="middle">Claims on assets ("what you pay")</text>
  <rect x="40" y="32" width="220" height="140" class="soft1"/>
  <text x="150" y="92" text-anchor="middle">Operating assets</text>
  <text x="150" y="112" text-anchor="middle">EV = PV(all future FCFs)</text>
  <rect x="40" y="172" width="220" height="50" class="soft2"/>
  <text x="150" y="194" text-anchor="middle">Non-operating assets</text>
  <text x="150" y="212" text-anchor="middle" style="opacity:.7">(e.g. excess cash)</text>
  <rect x="340" y="32" width="220" height="80" class="soft2"/>
  <text x="450" y="76" text-anchor="middle">Market value of debt</text>
  <rect x="340" y="112" width="220" height="110" class="soft1"/>
  <text x="450" y="162" text-anchor="middle">Market value of equity</text>
  <text x="450" y="182" text-anchor="middle" style="opacity:.7">(market cap)</text>
  <text x="300" y="132" text-anchor="middle">=</text>
  <text x="300" y="244" text-anchor="middle" style="opacity:.7">Both sides add up to the total market value of the firm.</text>
</svg>
<figcaption>The left side equals the right side, so equity = EV + non-operating assets − debt.</figcaption>
</figure>

::: definition Enterprise value and equity value
- **Enterprise value (EV)** = the value of the firm's **operations**: the present value of all future **free cash
  flows** from operations, ignoring cash and debt.
- **Non-operating assets**: assets not needed to run the business, mainly **excess cash** (cash beyond what the
  business needs as working capital) and similar holdings the business does not need to operate.
- **Equity value** = what the shareholders' claim is worth. This is the number to compare with **market
  capitalization** (number of shares × price per share).
:::

::: formula From EV to price per share
\[ \underbrace{\text{MV of Equity}}_{\text{market cap}} = \underbrace{EV}_{\text{PV of FCFs, by DCF}} + \text{Non-operating assets} - \text{MV of Debt} \]
\[ \text{Price per share} = \frac{\text{MV of Equity}}{\text{Number of shares}} \]
:::

**Why add cash and subtract debt?** Imagine you buy **all** of the firm's shares (L4 s.37). You get the operating
business, which is worth EV. You also keep the cash sitting in the bank account. And you still have to repay the
firm's debts out of what you bought. So the shares are worth EV + cash − debt.

### The four-step DCF process (L4 s.32)

| Step | What you do | Output | Tesla, Scenario 1 |
|---:|---|---|---|
| 1 | Discount forecast free cash flows (plus a terminal value) | Enterprise value | EV = $118.8B |
| 2 | Add non-operating assets | Total market value of the firm | + cash $44.1B (see note) |
| 3 | Subtract debt | Market value of equity | − debt $14.7B → **$148.2B** |
| 4 | Divide by the number of shares | Price per share | $148.2B / 3.7B = **$40.05** |

On step 2, the lecture's baseline model makes no adjustment at first and asks: "maybe some of Tesla's $44.1B in
cash isn't working capital!" Its final equity value of $148.2B does add the full $44.1B. The open question is how
much of that cash is truly **excess**. Cash that the business needs to operate is already counted in working
capital inside the FCFs and must not be added a second time.

<div data-q="stocks-dcf-valuation-01"></div>

## Step 1 in detail: free cash flows and the terminal value

EV is computed exactly like the NPV of a project in the [capital-budgeting chapter](/ch/capital-budgeting/), except
that the "project" is the whole firm:

::: formula Free cash flow and terminal value (L8 s.10, s.15)
\[ FCF_t = (1-\tau)\,EBITDA_t + \tau \cdot Dep_t - CapEx_t - \Delta WC_t \]
\[ \phantom{FCF_t} = (1-\tau)\,EBIT_t + Dep_t - CapEx_t - \Delta WC_t \]
Forecast \(FCF_1, \dots, FCF_N\) explicitly. After year \(N\), assume constant growth \(g < r\) forever and replace
the rest by a **terminal value** at date \(N\) (a growing perpetuity):
\[ TV_N = \frac{FCF_{N+1}}{r-g} = \frac{FCF_N (1+g)}{r-g}, \qquad
   EV = \sum_{t=1}^{N} \frac{FCF_t}{(1+r)^t} + \frac{TV_N}{(1+r)^N} \]
\(\tau\) = corporate tax rate, \(Dep\) = depreciation, \(\Delta WC\) = increase in working capital, \(r\) =
discount rate for the firm's cash flows (in Tesla's case 10%).
:::

Two details matter on the exam:
- **The terminal value sits at date \(N\)** but uses the cash flow of year \(N+1\). Discount it by \((1+r)^N\),
  not \((1+r)^{N+1}\).
- **Use a steady-state cash flow for the terminal value.** If investment in year \(N\) is unusually low or high
  because the firm is still adjusting, the perpetuity will repeat that distortion forever.

:::: example A complete DCF from forecast to share price (new example)
Alder Robotics forecasts free cash flows of $20M, $26M and $30M in years 1–3. After that, FCF grows at 3% per year
forever. The discount rate is 9%. Alder holds $45M of cash, of which $15M is needed for day-to-day operations. It
has $120M of debt and 10 million shares. What is the value per share?

::: solution
**Terminal value at the end of year 3** (uses \(FCF_4 = 30 \times 1.03\)):
\[ TV_3 = \frac{30 \times 1.03}{0.09 - 0.03} = \frac{30.9}{0.06} = \$515\text{M} \]

**Enterprise value:**

| Year | 1 | 2 | 3 |
|---|---:|---:|---:|
| FCF ($M) | 20 | 26 | 30 |
| TV ($M) | | | 515 |
| Discount factor \(1/1.09^t\) | 0.9174 | 0.8417 | 0.7722 |
| PV ($M) | 18.35 | 21.88 | 420.84 |

\[ EV = 18.35 + 21.88 + 23.17 + 397.67 = \$461.07\text{M} \]

**Equity value:** only the **excess** cash, $45M − $15M = $30M, is a non-operating asset:
\[ \text{Equity} = 461.07 + 30 - 120 = \$371.07\text{M} \]
\[ \text{Price} = \frac{371.07}{10} = \$37.11 \text{ per share} \]

Note how much of EV comes from the terminal value: 397.67 / 461.07 = **86%**. This is typical, and it is why the
long-run assumptions (\(g\), and the margins behind the steady-state FCF) matter so much.
:::
::::

<div data-q="stocks-dcf-valuation-02"></div>

## The Tesla mini-case (L4 s.33–41)

The lecture's view is that a valuation is **"a story backed up by actual data."** The data come first.

### The data and the benchmark

Tesla's 2025 numbers ($ millions, Capital IQ) compared with the averages of nine large carmakers (Volkswagen,
Toyota, Ford, GM, Stellantis, Mercedes-Benz, BMW, Honda, BYD):

| 2025 | Tesla | Competitor average |
|---|---:|---:|
| Revenue ($M) | 94,827 | 205,536 |
| Revenue growth | −2.0% (after 73%, 68%, 83%, … in earlier years) | |
| EBITDA / Sales | **11.1%** | **7.9%** |
| Fixed assets / Sales | **59%** | **24%** |
| Working capital / Sales | large and growing | 8.6% |

The story (L4 s.36): Tesla is **small** relative to incumbents but has grown fast. Its **margin** is better than
average, which suggests good productivity. But its **asset intensity** is much worse. A fixed-assets-to-sales ratio of
59% versus 24% means Tesla needs far more plant and equipment per dollar of sales. A *lower* ratio means more sales
per unit of assets. Tesla also has big R&D costs and large, growing working capital. Will it become a standard car
company, or the world's largest and most efficient car producer?

### Scenario 1: "Tesla becomes a typical car company" (L4 s.38–39)

Assumptions:
- **Revenue** grows at a constant rate to reach **$275 billion in 2031**, then grows 5% per year.
- **EBITDA margin** converges linearly to the industry average **7.9%** by 2031.
- **Fixed assets / Sales** reaches the industry average **24%** in 2031.
- **Depreciation** = 12.6% of fixed assets (Tesla's 7-year average).
- **CapEx is "backed out"** of the fixed-asset path. Investment must replace worn-out capital and fund any growth
  in fixed assets:
  \[ CapEx_t = FA_t - FA_{t-1} + Dep_t \]
- **Working capital / Sales** falls linearly to the industry average 8.6% by 2031.
- **Tax rate 21%, discount rate 10%.**

Resulting free cash flows ($ millions; L4 s.39):

| $M | 2026 | 2027 | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---:|---:|---:|---:|---:|---:|---:|
| (1−τ)·EBITDA | 9,444 | 10,723 | 12,143 | 13,708 | 15,424 | 17,288 | 18,153 |
| −(ΔWC + CapEx) | (9,174) | (9,252) | (8,930) | (8,050) | (6,407) | (3,736) | (12,848) |
| τ·Dep | 1,490 | 1,603 | 1,704 | 1,784 | 1,831 | 1,828 | 1,754 |
| **FCF** | **1,760** | **3,075** | **4,917** | **7,443** | **10,848** | **15,380** | **7,059** |

The rows are exactly the FCF formula: after-tax EBITDA, minus investment, plus the depreciation tax shield. As a
check, \(0.126 \times 56{,}186 \times 0.21 = 1{,}487 \approx 1{,}490\) (depreciation on end-2025 fixed assets).

**Why does FCF fall from 15,380 in 2031 to 7,059 in 2032?** Until 2031, Tesla's asset ratios are falling toward
the industry averages. Sales almost triple while fixed assets and working capital barely need to grow, so
investment is unusually low. From 2032 on the ratios are stable, so fixed assets and working capital must grow 5% a
year along with sales, and investment jumps. **2032 is the first steady-state year**, so the terminal value is
correctly based on the 2032 cash flow:

\[ TV_{2031} = \frac{FCF_{2032}}{r-g} = \frac{7{,}059}{0.10 - 0.05} = 141{,}180 \quad(\text{slide: } 141{,}172\text{, Excel rounding}) \]

Basing the TV on 15,380 instead would have repeated a temporarily low investment level forever and more than doubled
the terminal value.

To practise the whole ratio-driven build for one year (revenue → EBITDA, fixed assets → depreciation → CapEx,
working capital → ΔWC → FCF), try this:

<div data-q="stocks-dcf-valuation-24"></div>

**Enterprise value.** Discounting gives the lecture's total of **EV = $118.8 billion**. The spreadsheet behind the
slide treats the 2026 cash flow as arriving **now** (\(t = 0\), undiscounted) and 2031 as \(t = 5\):
\[ EV = 1{,}760 + \frac{3{,}075}{1.1} + \frac{4{,}917}{1.1^2} + \frac{7{,}443}{1.1^3} + \frac{10{,}848}{1.1^4} + \frac{15{,}380 + 141{,}172}{1.1^5} = 118{,}827 \]

**Equity and price:**
\[ \text{Equity} = 118.8 + 44.1 - 14.7 = \$148.2\text{B} \]
\[ \text{Price} = \frac{148.2}{3.7} = \$40.05 \text{ per share} \]

That compares with an actual market cap of **$1.14 trillion**, about 7.7 times the DCF equity value.

::: note Slide quirks, corrected here
The Tesla slides contain a few inconsistencies. This page uses the corrected numbers.
- **Price per share:** the slide prints $148.2B / 3.7B = $39.5. The correct quotient is **$40.05**.
- **Timing:** the "Present Value" row on L4 s.39 actually shows **undiscounted** cash flows. The printed total
  (118,826) is reproduced only if 2026 is \(t = 0\). With the usual exam convention (first forecast year is
  \(t = 1\)), every cash flow is discounted one more year and EV ≈ **$108.0B**, giving equity ≈ $137.4B and about
  $37.14 per share. The conclusion does not change.
- **Scenario 2's "equity value: $358.6B"** is really the **enterprise value** (the sum of the PVs). Equity =
  358.6 + 44.1 − 14.7 ≈ **$388.0B** (≈ $104.9 per share). The slide's "closer to $1.31 trillion" should be compared
  with the $1.14 trillion market cap quoted on the previous slide.
- Minor: the stated revenue targets do not exactly match "industry average × 1.05⁵" (205.5 × 1.05⁵ = 262.3), and
  the slide's shortcut \(CapEx_t = FA_t - 0.9 \times FA_{t-1}\) uses 10% instead of the stated 12.6% depreciation
  rate. Use the general rule \(CapEx_t = FA_t - FA_{t-1} + Dep_t\).
:::

### Scenario 2: "Tesla becomes a hugely productive dominant player" (L4 s.40)

Revenue reaches **$358.6 billion** in 2031 (about twice the industry-average firm), then grows 5%. The EBITDA margin
**stays at 11.1%**. Everything else is unchanged.

| $M | 2026 | 2027 | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---:|---:|---:|---:|---:|---:|---:|
| FCF | (7,921) | (6,732) | (4,016) | 1,128 | 10,040 | 24,690 | 28,423 |
| TV₂₀₃₁ | | | | | | 568,465 | |
| PV (2026 = t0) | (7,921) | (6,120) | (3,319) | 848 | 6,858 | 368,303 | |

(TV₂₀₃₁ = 28,423 / (0.10 − 0.05); the 2031 PV includes both the 2031 FCF and the TV.)

Early cash flows are **negative**. Growing that fast requires heavy investment in fixed assets and working capital.
The sum of PVs is **EV ≈ $358.6B**, so equity ≈ $388.0B. That is a lot more than in Scenario 1, but still about a
third of the market's valuation. Notice also that **almost all of the value comes from the terminal value**:
\(568{,}465/1.1^5 \approx 352{,}972\), which is about 98% of EV.

<div data-q="stocks-dcf-valuation-03"></div>

### Reading the gap: key issues in estimating NPV (L4 s.41)

When your DCF is far from the market price, ask whether the forecast handled three issues:

1. **Competitive response.** Will other carmakers (BYD, Volkswagen, …) catch up and compete away Tesla's margins?
   Cash-flow forecasts should include how competitors will react.
2. **Capital rationing / scale.** Is there a limit to how big the company can become?
3. **A believable source of positive NPV.** Is the advantage **short-run** ("right place at the right time") or
   **long-run** (patents, technology, economies of scale)? Only long-run advantages justify high cash flows in the
   terminal value.

The market may also be pricing value drivers that a car-company model leaves out (software, energy storage,
autonomy). It may simply be too optimistic. A DCF does not settle the question by itself. It makes you state
explicitly what you would have to believe to justify the market price.

<div data-q="stocks-dcf-valuation-20"></div>

:::: example Reverse-engineering the market's view (based on L4 s.39)
Tesla's market cap is $1.14 trillion, with $44.1B of cash and $14.7B of debt. What enterprise value is the market
assigning to Tesla's operations? How does it compare with Scenario 1?

::: solution
Run the bridge backwards: \(EV = \text{Equity} - \text{Cash} + \text{Debt}\).
\[ EV_{market} = 1{,}140 - 44.1 + 14.7 = \$1{,}110.6\text{B} \]
That is about **9.3 times** Scenario 1's EV of $118.8B. To justify the market price you would need free cash flows
roughly nine times larger than in Scenario 1, or a much lower discount rate, or growth much faster and for much
longer. Asking "what must be true?" is the most useful thing to do with a DCF here.
:::
::::

::: pitfall Common mistakes
- **Comparing EV with market cap.** Market cap is **equity**. Convert EV to equity (add excess cash, subtract
  debt) before comparing.
- **Adding all cash.** Only **excess** cash is a non-operating asset. Operating cash is part of working capital and
  already in the FCFs.
- **Forgetting debt**, or subtracting the book value of debt when you are told its market value.
- **Terminal value timing:** \(TV_N\) uses \(FCF_{N+1}\) and is discounted by \((1+r)^N\).
- **Terminal value from a non-steady-state year**: Tesla's 2031 cash flow would overstate the TV.
- **Precedent transactions** are not covered. Multiples are only named in this lecture.
:::

::: exam How this shows up on the exam
The **EV → equity → price per share** bridge is a natural short numerical question, often stacked on a
capital-budgeting-style FCF table with a terminal value (Midterm S25 Q4 and S26 Q3 test the FCF mechanics). Expect
T/F items such as "the DCF value of operations should be compared with market cap" (false) and qualitative questions
on Tesla: why the model and the market disagree, and which issues (competition, scale, source of NPV) the model
should address. You will not be asked to rebuild the Tesla spreadsheet. You should be able to explain each row and
redo the bridge.
:::

::: recap Key takeaways
- **EV = PV(free cash flows)**, including a growing-perpetuity terminal value \(TV_N = FCF_{N+1}/(r-g)\).
- **Equity = EV + non-operating assets (excess cash) − debt**. Price per share = equity / shares. Compare equity
  (not EV) with market cap.
- Build FCFs from operating assumptions: \(FCF = (1-\tau)EBITDA + \tau Dep - CapEx - \Delta WC\), with
  \(CapEx_t = FA_t - FA_{t-1} + Dep_t\).
- Tesla: Scenario 1 gives EV $118.8B, equity $148.2B, $40.05 per share, against a market cap of $1.14 trillion. The
  gap forces you to ask about competition, scale and the source of positive NPV.
- The terminal value usually dominates EV, so it should be based on a believable **steady-state** cash flow.
:::
