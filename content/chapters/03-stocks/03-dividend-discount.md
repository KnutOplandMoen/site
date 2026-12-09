---
title: 'The Dividend Discount Model and the Gordon Growth Model'
summary: 'A share is worth the present value of its expected dividends. With constant growth this collapses to P0 = D1/(r − g), and read backwards the formula gives the return the market requires.'
slides: 'L4 s.42–46; L8 s.9, s.20'
minutes: 20
---

::: motivation Valuing the shareholder's claim directly
The DCF in the previous section valued the **whole firm** and then subtracted debt. There is a more direct route. A
shareholder who buys a share receives **dividends** (and, when she sells, a price that reflects the dividends the
next owner will receive). So why not value the share as the present value of its dividends? For a mature,
steadily growing company such as McDonald's, this gives a one-line formula. Read backwards, the same formula
turns the market price into something managers need: the **rate of return investors require** on the firm's
stock.
:::

## The discounted dividend model (DDM)

::: definition Discounted dividend model (L4 s.43)
The price of a share today is the present value of all **expected** future dividends, each discounted at a
risk-adjusted rate:
\[ P_0 = \sum_{t=1}^{\infty} \frac{D_t}{(1+r_t)^t} \]
- \(P_t\): stock price at date \(t\), **ex-dividend** (just after the dividend of date \(t\) has been paid). So
  \(P_0\) does **not** include a dividend paid today.
- \(D_t\): **expected** cash dividend at date \(t\). The first one, \(D_1\), arrives one period from now.
- \(r_t\): risk-adjusted discount rate for the cash flow at date \(t\). In this chapter, \(r_t = r\) for all \(t\).
:::

This is just the basic PV formula applied to an uncertain dividend stream. The two inputs are (1) **expected
future dividends** and (2) their **riskiness**, which sets the discount rate.

**"But I'll sell the stock in a few years. Why do dividends after that matter to me?"** They matter because
the price you sell at is set by the next buyer's expected dividends. If you plan to hold for one year:
\[ P_0 = \frac{D_1 + P_1}{1+r}, \quad\text{and}\quad P_1 = \frac{D_2 + P_2}{1+r} \;\Rightarrow\; P_0 = \frac{D_1}{1+r} + \frac{D_2}{(1+r)^2} + \frac{P_2}{(1+r)^2} = \dots \]
Keep substituting and you get the full DDM. **Your holding period does not change the value.**

### What about firms that pay no dividends? (L4 s.46)

Berkshire Hathaway has never paid a dividend, yet its class-A share trades around $756,000. Does the DDM say it is
worth zero? No. The DDM values **expected** payouts, and these need not have started yet. Berkshire reinvests
its earnings. Shareholders expect payouts later, through dividends, repurchases, or a sale of the company. Its
price reflects the present value of those future payouts. Compare **Bitcoin**: it is **not a claim on any cash
flows** at all, so the DDM (or any DCF) has nothing to discount. Its price depends only on what the next buyer will
pay.

<div data-q="stocks-dividend-discount-01"></div>

## A very useful special case: constant growth (Gordon growth model)

Forecasting dividends one by one forever is impossible. For a mature company, a natural simplification is that
dividends grow at a **constant rate \(g\)** forever:
\[ D_{t+1} = D_t \times (1+g) \quad\Rightarrow\quad D_t = D_1 (1+g)^{t-1} = D_0 (1+g)^t \]

Then the DDM is a **growing perpetuity**:
\[ P_0 = \frac{D_1}{1+r} + \frac{D_1(1+g)}{(1+r)^2} + \frac{D_1(1+g)^2}{(1+r)^3} + \dots \]

::: formula Gordon growth model (constant-growth DDM, L4 s.44)
\[ P_0 = \frac{D_1}{r - g} = \frac{D_0 \times (1+g)}{r - g}, \qquad \text{valid only if } g < r \]
\(D_1\) = dividend expected **one period from now**. \(D_0\) = dividend **just paid** (not included in \(P_0\)).
\(r\) = discount rate. \(g\) = constant growth rate of dividends, forever.
:::

**Why \(g < r\)?** The terms of the sum are \(\frac{D_1}{1+r}\left(\frac{1+g}{1+r}\right)^{t-1}\). If \(g < r\) the
ratio \((1+g)/(1+r)\) is below 1, the terms shrink, and the geometric series adds up to a finite number. Summing it
gives \(\frac{D_1/(1+r)}{1 - (1+g)/(1+r)} = \frac{D_1}{r-g}\). If \(g \ge r\), the terms do not shrink, the sum is
infinite, and the formula's "answer" (negative or undefined) is meaningless. Economically, no firm can grow faster
than the discount rate **forever**. Fast growth must be temporary, which is the subject of the
[multi-stage section](/ch/stocks/multi-stage/).

:::: example Pricing a utility (new example)
Riverbend Power has **just paid** a dividend of $3.00. Dividends are expected to grow 3% per year forever, and the
required return is 8%. a) What is the share price? b) What price do you expect one year from now? c) Split the
8% expected return into dividend yield and capital gain.

::: solution
a) The dividend just paid is \(D_0\). The formula needs \(D_1 = 3.00 \times 1.03 = \$3.09\):
\[ P_0 = \frac{D_1}{r-g} = \frac{3.09}{0.08 - 0.03} = \$61.80 \]
Using \(D_0\) by mistake gives \(3.00/0.05 = \$60.00\).

b) One year from now the same formula applies, shifted one period: \(P_1 = D_2/(r-g) = 3.09 \times 1.03/0.05 =
\$63.65\). That is exactly \(P_0 \times 1.03\). **In the Gordon model the price grows at rate \(g\)**, just like
dividends.

c) Over the year you receive \(D_1 = 3.09\) and a price rise from 61.80 to 63.65:
\[ \frac{D_1}{P_0} + \frac{P_1 - P_0}{P_0} = \frac{3.09}{61.80} + \frac{1.854}{61.80} = 5\% + 3\% = 8\% = r \]
:::
::::

<div data-q="stocks-dividend-discount-02"></div>

### The price is very sensitive to \(r - g\)

The denominator \(r - g\) is usually a small number, so small changes in \(r\) or \(g\) move the price a lot. With
\(D_1 = \$2\) and \(r = 8\%\):

| \(g\) | 2% | 3% | 4% | 5% | 6% |
|---|---:|---:|---:|---:|---:|
| \(r - g\) | 6% | 5% | 4% | 3% | 2% |
| \(P_0 = 2/(r-g)\) | $33.33 | $40.00 | $50.00 | $66.67 | $100.00 |

Raising \(g\) from 3% to 4% raises the price by 25%. Raising it from 5% to 6% raises it by 50%. Try it below. Move
\(g\) toward \(r\) and watch the price explode.

<div data-widget="stocks-gordon" data-title="Gordon growth model: price vs. growth"></div>

## Flipping the formula: the market-implied cost of capital

Managers usually do not know the right \(r\) for their stock. But the stock market reports the price every second.
If the firm is mature and growth is roughly constant, solve the Gordon formula for \(r\):

::: formula Implied cost of capital (L4 s.45)
\[ P_0 = \frac{D_1}{r-g} \iff r = \frac{D_1}{P_0} + g = \frac{D_0}{P_0}(1+g) + g \]
Expected return = **dividend yield** (\(D_1/P_0\)) + **growth** (expected capital gain rate \(g\)).
:::

:::: example McDonald's implied cost of capital (lecture, L4 s.45)
Yahoo! Finance reports McDonald's (MCD) **current dividend yield** as **2.97%**. Analysts expect dividends to grow
about **4%** per year. Treating 4% as constant growth forever, what discount rate is the market applying to MCD's
dividends?

::: solution
The quoted yield is the **trailing** yield, \(D_0/P_0\): last year's dividend over today's price. The formula needs
the forward yield \(D_1/P_0 = (D_0/P_0)(1+g)\):
\[ r = 2.97\% \times 1.04 + 4\% = 3.089\% + 4\% = 7.09\% \approx 7.1\% \]
So investors are pricing MCD as if they require about a **7.1%** annual return. A manager at McDonald's can use
this as a market-based estimate of the cost of equity, for example to evaluate projects as risky as the firm
itself. (The [CAPM chapter](/ch/capm/) gives a second, risk-based way to estimate \(r\).) Forgetting the \((1+g)\)
gives 6.97%, a small error here but a classic exam trap.
:::
::::

<div data-q="stocks-dividend-discount-03"></div>

::: intuition Reading \(r = D_1/P_0 + g\)
This says that the expected return on a stock comes from two sources: the cash it pays you now (**dividend yield**)
and the growth of its value (**capital gain**, at rate \(g\)). A stock with a high dividend yield does **not**
necessarily have a higher expected return. It may simply be growing more slowly. Two firms with the same risk
(same \(r\)) can have very different mixes of yield and growth.
:::

## Finite dividend streams: the annuity formulas

Sometimes dividends are expected for a fixed number of years only (for example, a firm that will be wound down).
Then use the annuity formulas from the review deck (L8 s.9) with \(A\) = first payment (at \(t = 1\)) and \(T\)
payments:

| Stream | PV |
|---|---|
| Annuity | \(\frac{A}{r}\left[1 - \frac{1}{(1+r)^T}\right]\) |
| Perpetuity | \(\frac{A}{r}\) |
| Growing annuity | \(\frac{A}{r-g}\left[1 - \left(\frac{1+g}{1+r}\right)^T\right]\) |
| Growing perpetuity | \(\frac{A}{r-g}\) |

A **preferred stock** with a fixed dividend and no maturity is a plain perpetuity: \(P_0 = D/r\).

::: pitfall Common mistakes
- **\(D_0\) vs. \(D_1\).** "Just paid" or "current" means \(D_0\). Multiply by \((1+g)\) before using the formula.
  Quoted dividend yields are trailing (\(D_0/P_0\)).
- **Using Gordon when \(g \ge r\).** The formula only works for \(g < r\). High growth must be handled with a
  multi-stage model.
- **Thinking a non-dividend payer is worthless.** The DDM values **expected** future payouts, not current ones.
- **Price at date \(t\):** \(P_t = D_{t+1}/(r-g)\), the next dividend after date \(t\), not \(D_t\).
- **Comparing dividend yields across firms** as if they were expected returns. Expected return = yield + growth.
:::

::: exam How this shows up on the exam
Expect: a Gordon price (watch \(D_0\) vs. \(D_1\)); a market-implied \(r\) from a quoted yield (the MCD
calculation); the future price \(P_t = P_0(1+g)^t\); T/F items such as "a stock that pays no dividends has zero
value under the DDM" (false) or "if \(g > r\) the Gordon model gives a negative price, so the stock is worthless"
(false: the model does not apply). The exam's formula page gives the growing-perpetuity formula, but you must know
which dividend goes in the numerator.
:::

::: recap Key takeaways
- **DDM:** \(P_0 = \sum_{t\ge1} D_t/(1+r)^t\). Price = PV of **expected** dividends. \(P_t\) is ex-dividend, and the
  holding period does not matter.
- **Gordon:** \(P_0 = D_1/(r-g) = D_0(1+g)/(r-g)\), only for \(g < r\). Price grows at \(g\).
- **Implied cost of capital:** \(r = D_1/P_0 + g = (D_0/P_0)(1+g) + g\). MCD: 2.97% × 1.04 + 4% ≈ 7.1%.
- Expected return = dividend yield + growth. Prices are very sensitive to \(r - g\).
- Non-dividend payers (Berkshire) have value from **future** payouts. Bitcoin has no cash flows to discount.
:::
