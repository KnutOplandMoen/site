---
title: 'Valuation by Multiples and Comparables'
summary: 'How to value a firm from the prices of similar firms: the Law of One Price logic, matching equity multiples with after-interest earnings and EV multiples with pre-interest earnings, choosing comparables, and what drives P/E ratios.'
slides: 'L7 s.56–60, 70; L4 s.27'
minutes: 18
---
::: motivation
A VC partner texts you: "Send me the detail on the comparables." For a start-up with negative cash flows and
five-year forecasts full of guesses, a DCF is fragile. In a survey of 885 VCs (Gompers, Gornall & Kaplan 2020, L7
s.57), **63%** use a **multiple of invested capital**, 42% an IRR, and only **22%** an NPV. **44%** admit they often
make gut decisions. In practice, investors and bankers value firms by asking what the market pays for *similar*
firms. This section explains how to do that properly and how it connects to the DCF and Gordon models you already
know.
:::

## The idea: Law of One Price, approximately

::: definition Valuation by comparables (multiples)
Estimate a firm's value by applying the **ratio of value to some measure of size or earnings** (a *multiple*)
observed for **comparable firms**:
\[ \text{Value}_{\text{target}} = \text{Multiple}_{\text{comparables}} \times \text{Metric}_{\text{target}} \]
:::

The justification is the **Law of One Price** (L7 s.58). If two firms were *identical*, they would have to have the
same value, otherwise there would be an arbitrage opportunity. Firms are never identical, but comparables can still
give a useful approximation. We use multiples to **adjust for differences in scale (and leverage)**. A firm twice as
large should be worth about twice as much, so we compare *value per dollar of earnings* rather than total value.

The lecture on stocks (L4 s.27) puts this in context. **Intrinsic** methods (DCF/NPV, dividend discount) value the
cash flows directly. **Relative** methods (trading comparables: EV/Revenue, EV/EBITDA, P/E) value the firm against its
peers. A third relative method, precedent transactions, is "not reviewed in this course".

## Equity multiples vs enterprise-value multiples

The most important rule in this section is to **match the numerator and the denominator to the same claimholders.**

| | **Equity multiples** | **Enterprise-value (EV) multiples** |
|---|---|---|
| Numerator | Value of **equity** (market cap) | **EV** = value of the whole business (debt + equity, net of excess cash) |
| Logic | Equity is paid out of residual income, so scale by earnings **after** interest | EV is the value **before** debt holders are paid, so scale by earnings **before** interest |
| Examples | **Price / Earnings (P/E)** = Equity value / Net income | **EV/EBIT, EV/EBITDA, EV/FCF**, EV/Sales |
| Note | Matching after-interest earnings to equity is critical when firms have different leverage (L7 s.58). Even matched P/Es differ with leverage, so prefer EV multiples across differently levered comps. | Not affected by how the business is financed, so the cleaner choice when leverage differs |

Recall the bridge between the two (from the stock-valuation chapter):
\[ \text{Equity value} = \text{EV} + \text{non-operating assets (excess cash)} - \text{Debt} \]

**Why matching matters.** Net income is what is left for shareholders *after* interest, so it belongs with the equity
value. EBITDA is earned for *all* investors, debt and equity together, so it belongs with EV. If you divide equity
value by EBITDA, a firm with a lot of debt looks artificially cheap: its equity is small because debt holders own part
of the business, while its EBITDA includes the debt holders' share.

:::: example Same business, different leverage
Two firms have identical operations: EBIT = $20M per year and EV = $200M. Ignore taxes. Firm A has no debt. Firm B
has $100M of debt at 5% interest. Compare their multiples.

::: solution
| | Firm A | Firm B |
|---|---:|---:|
| EV | $200M | $200M |
| Debt | $0 | $100M |
| Equity value | $200M | $100M |
| Interest | $0 | $5M |
| Net income | $20M | $15M |
| **EV / EBIT** | **10.0×** | **10.0×** |
| P/E = Equity / Net income | 10.0× | 6.7× |
| *Mismatched:* Equity / EBIT | *10.0×* | *5.0×* |

- The **EV/EBIT** multiple is the same for both firms, which is correct: they are the same business.
- The *mismatched* ratio equity/EBIT makes B look half-price, which is wrong. B's equity is small only because the debt
  holders own part of the business.
- Even the properly matched **P/E** differs (10.0× vs 6.7×), because B's levered equity is riskier and its earnings
  are paid after interest (the link between leverage and the cost of equity is MM II, chapter 7). This is why leverage
  differences across comparables are a concern for equity multiples. When
  the comparables have very different leverage, EV multiples compare the businesses more cleanly.
:::
::::

<div data-q="startups-multiples-02"></div>

## Applying a multiple, step by step

1. **Choose comparables**: firms with similar expected **payout rates, risk and earnings growth** (L7 s.59). In
   practice that means the same industry, the same business model, and roughly the same stage of the life cycle.
2. **Compute the multiple** for each comparable, using the same definition throughout.
3. **Summarize**: take the median (robust to outliers) or the mean of the comparables' multiples.
4. **Apply** the multiple to the target's metric. For an EV multiple, convert to equity: add excess cash and subtract
   debt.
5. **Sanity-check**: does the target differ from the comparables in growth, risk or leverage? Adjust, or at least
   interpret.

:::: example Valuing a private firm with EV/EBITDA
Your target has EBITDA of **$25M**, debt of **$80M**, excess cash of **$10M** and **12M shares**. Five comparable
public firms trade at EV/EBITDA multiples of 7×, 9×, 10×, 12× and 14×. Estimate the target's equity value per share
using the median multiple.

::: solution
- Median multiple = **10×** (the mean is 10.4×).
- EV = 10 × 25 = **$250M**.
- Equity = EV + excess cash − debt = 250 + 10 − 80 = **$180M**.
- Per share = 180 / 12M = **$15.00**.

A common mistake is to stop at $250M and call it the equity value. The debt holders' $80M has to come out.
:::
::::

:::: example A quick P/E valuation
Three comparable firms trade at P/E ratios of 15×, 18× and 21×. The target expects net income of $4M. What is its
equity worth?

::: solution
Average P/E = 18×. Equity value ≈ 18 × 4 = **$72M**. Net income is an after-interest number, so the result is an
*equity* value directly, and no debt adjustment is needed.
:::
::::

<div data-q="startups-multiples-04"></div>

When the comparables' leverage differs a lot, their P/Es mostly measure leverage rather than the business. The next
problem shows how to handle such a set.

<div data-q="startups-multiples-20"></div>

## What drives P/E? Evidence by industry

P/E multiples vary a great deal across industries (L7 s.60):

| Industry | Average P/E |
|---|---:|
| Biotechnology | 145.6× |
| Healthcare | 26.0× |
| Industrial | 24.6× |
| Technology | 22.6× |
| Consumer goods | 19.8× |
| Financial | 18.6× |
| **S&P 500** | **14.8×** |
| Utilities | 14.6× |
| Basic materials | 11.1× |

P/E multiples differ across firms and industries and change over time. They reflect investors' expectations about
three things: **the payout rate, risk (the discount rate) and future earnings growth.** According to the lecture,
"**expected growth seems to be the main driver**" of the differences. Biotech's 145.6× does not mean biotech is a bad
deal. Current earnings are tiny, and investors are paying for expected future growth. Utilities, with slow and steady
growth, trade near 15×.

For young firms with **negative profits**, P/E is meaningless (a negative or undefined ratio). It is "common to scale
by **sales** early in firms' life cycle" (L7 s.60), for example EV/Sales.

### The link to DCF: P/E from the Gordon growth model

The summary slide (L7 s.70) notes that some valuation ratios can be linked to discounted cash flows, for example
through the Gordon growth model. With payout ratio \(p\), plowback \(b = 1 - p\), and growth \(g = b \times ROE\):

::: formula Forward P/E implied by the Gordon growth model
\[ P_0 = \frac{D_1}{r-g} = \frac{p \cdot EPS_1}{r-g} \]
\[ \Longrightarrow\quad \frac{P_0}{EPS_1} = \frac{p}{r-g} = \frac{1-b}{r - b\cdot ROE} \]
- \(EPS_1\): next year's earnings per share, which makes this a *forward* P/E.
- \(r\): the cost of equity (risk). \(g\): the constant growth rate of earnings and dividends (\(g < r\)).
:::

The formula contains all three drivers from the slide:

- **Growth** \(g\) up → denominator down → **higher P/E** (when growth comes from projects with \(ROE > r\)).
- **Risk** \(r\) up → **lower P/E**.
- **Payout** \(p\) appears in the numerator. Holding \(g\) fixed, a higher payout raises P/E. Raising payout also
  lowers \(b\) and hence \(g\), so the net effect depends on whether \(ROE > r\), the same condition as in the
  stock-valuation chapter. If \(ROE = r\), the P/E is \(1/r\) whatever the plowback.

:::: example P/E of a restaurant chain (data from a past midterm)
A restaurant chain pays out \(p = 53.33\%\) of earnings, has a cost of equity of \(r = 7.3\%\), and grows at
\(g = 5\%\) (Spring 2025 midterm Q5 data). What forward P/E does the Gordon model imply?

::: solution
\[ \frac{P_0}{EPS_1} = \frac{0.5333}{0.073 - 0.05} = \frac{0.5333}{0.023} = 23.2\times \]
For comparison, the S&P 500 average in the slide is 14.8×. Slow growth with a low discount rate can still justify a
high multiple. (Here \(ROE = g/b = 0.05/0.4667 = 10.7\% > r\), so growth adds value.)
:::
::::

<div data-q="startups-multiples-06"></div>

::: case Comparables in the Strava case
Strava (2010) had almost no revenue and large losses. A P/E is impossible to compute, and even a sales multiple has
to rest on forecasts. That is why the case asks you to build a DCF from the founders' pro forma and then test how
sensitive it is. See the [Strava case guide](/ch/cases/strava/).
:::

::: pitfall Common traps
- **Mismatching claimholders.** Equity value ÷ EBITDA, or EV ÷ net income, are inconsistent. Equity goes with net
  income (after interest), and EV goes with EBIT, EBITDA, FCF or sales (before interest).
- **Forgetting the EV → equity bridge.** An EV multiple gives EV. Subtract debt and add excess cash to get equity.
- **"High P/E = overvalued."** Not necessarily. High P/E mostly reflects high **expected growth** (or low risk). The
  firm is overvalued only if that growth is not justified.
- **Using P/E for loss-making start-ups.** Use sales (or another operating metric) early in the life cycle.
- **Bad comparables.** Peers must have similar growth, risk and payout. Applying a high-growth industry's P/E to a
  slow-growing firm overvalues it.
:::

::: exam
No past exam has a numerical multiples problem, so this is mainly **True/False and short-answer** material. Examples:
"EV/EBITDA is appropriate when comparables have different leverage" (true: it is measured before financing);
"Equity value/EBITDA is a valid multiple" (false: it mixes claimholders); "Biotech's high P/E proves it is overvalued"
(false: growth); "Use P/E for start-ups with negative earnings" (false: use sales). A short calculation is possible:
apply a multiple, go from EV to equity, or compute \(p/(r-g)\).
:::

::: recap
- **Comparables** rely on an approximate Law of One Price. Multiples adjust for **scale** (and leverage).
- **Match claimholders:** equity value ↔ net income (P/E); EV ↔ EBIT, EBITDA, FCF, sales. Equity = EV + excess cash − debt.
- Choose comparables with similar **payout, risk and growth** (same industry, business model, life-cycle stage).
- P/E differences are driven by **payout, risk and growth**, mainly **growth**. Use **sales** multiples when earnings
  are negative.
- Gordon link: \(P_0/EPS_1 = p/(r-g) = (1-b)/(r-b\cdot ROE)\).
- VCs mostly use **multiple of invested capital** (63%) and IRR (42%). Only 22% use NPV.
:::
