---
title: 'Multi-Stage Growth: Valuing Growth Plans (World Granary)'
summary: 'When growth changes over time, value the early dividends one by one and add a Gordon terminal value. World Granary shows that growth plans financed at ROE = r are all worth the same.'
slides: 'L4 s.50–55; L8 s.20, s.24'
minutes: 25
---

::: motivation Three plans, one price?
World Granary (WG) earns an 18% return on its farmland, and its shareholders require 18%. Management is debating
how fast to expand: not at all, 12% a year for five years and then 6%, or 12% a year forever. Surely the
fastest-growing plan is worth the most? To answer, we need two things. The first is a way to value dividends whose
growth rate **changes** over time; the Gordon formula alone cannot do that. The second is the growth-and-ROE
reasoning of the [previous section](/ch/stocks/growth-and-payout/). The answer is one of the lecture's main lessons.
:::

## Why multiple stages?

The Gordon model needs a constant \(g < r\) **forever**. Real firms move through a **life cycle** (L4 s.50): a
growth stage with high growth and low payout, a transition stage, then maturity with stable growth and payout. A
young firm may grow at 20% for a few years, which is fine as long as it does not last forever. The fix is
simple (L8 s.20): **compute the early-stage PV explicitly, then add a terminal value.**

::: formula Two-stage dividend discount model
\[ P_0 = \underbrace{\sum_{t=1}^{N} \frac{D_t}{(1+r)^t}}_{\text{stage 1: explicit dividends}} + \underbrace{\frac{P_N}{(1+r)^N}}_{\text{stage 2: terminal value}} \]
\[ P_N = \frac{D_{N+1}}{r - g_2} \]
\(N\) = last year of stage 1. \(g_2 < r\) = constant growth from year \(N+1\) on. \(P_N\) is the Gordon price at
date \(N\) of all dividends from \(N+1\) on, so it uses \(D_{N+1}\) and is discounted \(N\) years. Stage-1 growth
\(g_1\) **may exceed \(r\)**, because it lasts only \(N\) years.
:::

<figure class="fig">
<svg viewBox="0 0 640 170" width="100%" role="img" aria-label="Two-stage timeline">
  <line x1="30" y1="90" x2="620" y2="90" class="axis"/>
  <text x="40" y="115" text-anchor="middle">0</text>
  <text x="110" y="115" text-anchor="middle">1</text>
  <text x="180" y="115" text-anchor="middle">2</text>
  <text x="250" y="115" text-anchor="middle">…</text>
  <text x="320" y="115" text-anchor="middle">N</text>
  <text x="400" y="115" text-anchor="middle">N+1</text>
  <text x="480" y="115" text-anchor="middle">N+2</text>
  <text x="560" y="115" text-anchor="middle">…</text>
  <text x="110" y="80" text-anchor="middle">D₁</text>
  <text x="180" y="80" text-anchor="middle">D₂</text>
  <text x="320" y="80" text-anchor="middle">D<tspan dy="4" font-size="70%">N</tspan></text>
  <text x="400" y="80" text-anchor="middle">D<tspan dy="4" font-size="70%">N</tspan><tspan dy="-4">(1+g₂)</tspan></text>
  <text x="480" y="80" text-anchor="middle">D<tspan dy="4" font-size="70%">N</tspan><tspan dy="-4">(1+g₂)²</tspan></text>
  <rect x="80" y="20" width="270" height="30" rx="5" class="soft2"/>
  <text x="215" y="40" text-anchor="middle">Stage 1: forecast each dividend (g₁)</text>
  <rect x="370" y="20" width="250" height="30" rx="5" class="soft1"/>
  <text x="495" y="40" text-anchor="middle">Stage 2: constant growth g₂ &lt; r</text>
  <line x1="320" y1="125" x2="320" y2="140" class="s1"/>
  <text x="320" y="158" text-anchor="middle">P<tspan dy="4" font-size="70%">N</tspan><tspan dy="-4"> = D</tspan><tspan dy="4" font-size="70%">N+1</tspan><tspan dy="-4">/(r − g₂), valued at date N</tspan></text>
</svg>
<figcaption>Value stage 1 dividend by dividend. Collapse all of stage 2 into one number at date \(N\) with the Gordon
formula, then discount it \(N\) years like any other cash flow at \(t = N\).</figcaption>
</figure>

:::: example A two-stage dividend forecast (new example)
Nova Pharma just paid a dividend of $1.00. Dividends will grow 25% per year for the next three years and then 5% per
year forever. The required return is 12%. What is the share worth?

::: solution
**Stage 1 dividends:** \(D_1 = 1.25\), \(D_2 = 1.5625\), \(D_3 = 1.9531\).

**Terminal value at \(t = 3\):** \(D_4 = 1.9531 \times 1.05 = 2.0508\), so
\[ P_3 = \frac{D_4}{r - g_2} = \frac{2.0508}{0.12 - 0.05} = \$29.30 \]

**Discount everything:**

| \(t\) | 1 | 2 | 3 |
|---|---:|---:|---:|
| Dividend | 1.2500 | 1.5625 | 1.9531 |
| \(P_3\) | | | 29.2969 |
| Discount factor \(1/1.12^t\) | 0.8929 | 0.7972 | 0.7118 |
| PV | 1.1161 | 1.2456 | 22.2431 |

\[ P_0 = 1.1161 + 1.2456 + 22.2431 = \$24.60 \]
The stage-1 dividends contribute $3.75. The terminal value contributes $20.85, about 85% of the price. A common
slip is to discount \(P_3\) four years because it "uses \(D_4\)". It sits at \(t = 3\).
:::
::::

<div data-q="stocks-multi-stage-01"></div>

## Forecasting stage dividends from ROE and book value

Often the exam does not give the dividends. It gives **ROE, book value and a growth plan**, as in World Granary.
Then generate the dividends with the organic-growth accounting:

1. **Plowback needed for each stage:** \(b = g/ROE\) (so that \(g = b \times ROE\)). Payout \(p = 1 - b\).
2. **Year by year:** \(EPS_t = ROE \times BV_{t-1}\), \(D_t = (1-b)EPS_t\), \(BV_t = BV_{t-1} + b \times EPS_t\).
   With a constant \(b\) within a stage, simply \(BV_t = BV_0(1+g_1)^t\).
3. **At the transition,** \(b\) drops to \(g_2/ROE\). The payout ratio **jumps**, so the dividend in year \(N+1\)
   jumps too, even though growth slows.
4. **Terminal value:** \(P_N = D_{N+1}/(r - g_2)\).

## The World Granary mini-case (L4 s.51–55)

::: case World Granary (WG)
WG produces and sells wheat on very productive farmland, operated with leased machinery. The CFO has **hedged the
wheat price**, so WG earns a **constant ROE of 18%** on current and new investment. In 2023 its farmland has a book
value of **BV₀ = $150 million**. WG has **1 million shares**, and its cost of capital is **r = 18%**. The
expansion is funded **only from retained earnings**: issuing shares through investment bankers "wasn't so great"
the first time.

The plan: expand the production area **12% per year for 5 years, then 6% per year forever**. What is the share
price (1) under the plan, (2) with no expansion, and (3) if 12% expansion continued forever?
:::

:::: example Plan 1: 12% for five years, then 6% (lecture case)
Work **per share**: \(BV_0 = \$150\text{M} / 1\text{M} = \$150\).

::: solution
**Stage 1 (years 1–5, g = 12%).** Plowback \(b = 12\%/18\% = 2/3\), payout \(p = 1/3\).
Year 1: \(EPS_1 = 0.18 \times 150 = \$27\). To grow book value to \(150 \times 1.12 = 168\), WG must retain \$18,
which leaves \(D_1 = 27 - 18 = \$9\). (Check: \(b = 18/27 = 2/3\).)

| \(t\) | \(BV_{t-1}\) | \(EPS_t = 0.18\,BV_{t-1}\) | Retained (2/3) | \(D_t\) (1/3) | \(D_t / 1.18^t\) |
|---:|---:|---:|---:|---:|---:|
| 1 | 150.00 | 27.00 | 18.00 | 9.00 | 7.63 |
| 2 | 168.00 | 30.24 | 20.16 | 10.08 | 7.24 |
| 3 | 188.16 | 33.87 | 22.58 | 11.29 | 6.87 |
| 4 | 210.74 | 37.93 | 25.29 | 12.64 | 6.52 |
| 5 | 236.03 | 42.49 | 28.32 | 14.16 | 6.19 |
| | | | | **Sum** | **34.45** |

**Transition.** \(BV_5 = 150 \times 1.12^5 = \$264.35\). From year 6, \(g = 6\%\), so \(b = 6\%/18\% = 1/3\) and
the payout rises to **2/3**:
\[ EPS_6 = 0.18 \times 264.35 = 47.58, \qquad D_6 = \tfrac{2}{3} \times 47.58 = \$31.72 \]
The dividend **more than doubles** from $14.16 to $31.72 as WG stops reinvesting so much.

**Terminal value and price:**
\[ P_5 = \frac{D_6}{r - g_2} = \frac{31.72}{0.18 - 0.06} = \$264.35 \]
\[ P_0 = 34.45 + \frac{264.35}{1.18^5} = 34.45 + 115.55 = \$150.00 \]
Note that \(P_5 = BV_5\) exactly, and \(P_0 = BV_0\).
:::
::::

:::: example Plans 2 and 3: no expansion, and 12% forever (lecture case)
::: solution
**No expansion:** \(g = 0\), so \(b = 0\). All earnings are paid out: \(D = EPS = 0.18 \times 150 = \$27\) every year.
\[ P_0 = \frac{27}{0.18} = \$150 \]

**12% forever:** \(b = 2/3\), \(D_1 = \$9\), growing at 12% (< r = 18%, so Gordon applies):
\[ P_0 = \frac{9}{0.18 - 0.12} = \$150 \]
:::
::::

**All three plans are worth exactly $150 per share ($150 million in total).** Faster growth means lower dividends
now ($9 instead of $27) and higher dividends later, and the two effects cancel exactly.

::: intuition Why growth is worthless here
WG reinvests at ROE = 18%, which is exactly what shareholders could earn elsewhere (r = 18%). A dollar retained and
invested produces future dividends whose PV at 18% is exactly one dollar, so reinvesting is a **zero-NPV**
investment. Growing faster changes **when** shareholders get paid, not **how much value** they get. Formally,
\(P_0 = \frac{ROE - g}{r - g}BV_0 = BV_0\) whenever ROE = r, "regardless of the payout decision" (L8 s.24). The same
logic gives \(P_5 = BV_5\) in the terminal value.
:::

<div data-q="stocks-multi-stage-02"></div>

## When ROE ≠ r, the plans differ

Before reading on, predict the answer to this question from the intuition above:

<div data-q="stocks-multi-stage-03"></div>

Keep WG's book value ($150), the 18% cost of capital and the three plans, but change the ROE (computed with the
same year-by-year method):

| ROE | No expansion | 12% for 5 years, then 6% | 12% forever |
|---|---:|---:|---:|
| 22% (> r) | $183.33 | $211.48 | $250.00 |
| **18% (= r)** | **$150.00** | **$150.00** | **$150.00** |
| 14% (< r) | $116.67 | $88.52 | $50.00 |

- **ROE > r:** the more and the longer WG grows, the higher the price. Growth opportunities have positive NPV.
- **ROE < r:** every extra year of growth **destroys** value. The best plan is no expansion (or even shrinking).
- **ROE = r:** the plan is irrelevant.

So the answer to "should we grow faster?" is never "yes, growth is good" by itself. Compare the return on the new
investment with the cost of capital. Use the widget to reproduce each row: set ROE, then vary the growth plan.

<div data-widget="stocks-two-stage" data-title="Two-stage growth plan: dividends and price" data-bv="150"></div>

::: pitfall Common mistakes
- **Terminal-value timing:** \(P_N = D_{N+1}/(r - g_2)\), discounted by \((1+r)^N\). Using \(D_N\), or discounting
  \(N+1\) years, are the two most common errors.
- **Keeping the stage-1 payout in stage 2.** When growth slows, \(b = g/ROE\) falls and the dividend jumps
  (WG: $14.16 → $31.72). Growing \(D_5\) at 6% (giving $15.01) is wrong.
- **Applying Gordon to a growth rate above \(r\).** Stage-1 growth can exceed \(r\) only because it ends.
- **Assuming faster growth is worth more.** Only if ROE > r.
- **Forgetting "per share".** Divide book value by the number of shares first (WG: $150M / 1M shares).
:::

::: exam How this shows up on the exam
The past midterms have not yet included a full World Granary-style problem, but it is in the L8 review (s.24) and
is an ideal multi-part question: compute \(b\) for each stage, the first dividend, the transition dividend, \(P_N\),
and \(P_0\), then "would the price change if WG grew at 12% forever? Why?" Expect a T/F like "a firm should always
choose the plan with the highest growth" (false: depends on ROE vs. \(r\)). Keep the year-by-year table tidy. Partial
credit depends on showing the steps.
:::

::: recap Key takeaways
- Multi-stage DDM: PV of explicit stage-1 dividends + \(P_N/(1+r)^N\), with \(P_N = D_{N+1}/(r - g_2)\).
- Build stage dividends from \(b = g/ROE\), \(EPS_t = ROE \times BV_{t-1}\), \(D_t = (1-b)EPS_t\). The payout
  ratio jumps when growth slows, so the dividend jumps.
- **World Granary:** with ROE = r = 18%, all three plans give \(P_0 = BV_0 = \$150\). Growth by reinvesting at
  ROE = r creates no value.
- ROE > r: faster or longer growth raises the price. ROE < r: it lowers the price.
:::
