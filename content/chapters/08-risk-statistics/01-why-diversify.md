---
title: 'Why Diversification Sets the Discount Rate'
summary: 'Two weather-dependent firms show that the price of risk depends on the risk that is left after combining assets, not on how volatile each asset looks on its own.'
slides: 'L10 s.14–22'
minutes: 15
---

::: motivation
Since Chapter 1 we have discounted uncertain cash flows at "a rate \(r\) that reflects risk." But where does \(r\) come from? Is a stock with
wildly swinging dividends automatically worth less than a stock with smooth dividends? Part C of the course (risk management and
portfolio choice) answers this. The surprising answer, and the one idea this whole chapter builds toward, is that **the discount rate
depends on how much of an asset's risk survives once it sits inside a portfolio**. The lecture makes the point with two small firms:
a sunglasses shop and an umbrella shop.
:::

## Where we are in the course

The course has three parts, and each answers one big question:

| Part | Question | Tools |
|---|---|---|
| A. Valuing a project or company | What should we invest in? | NPV, capital budgeting |
| B. Raising capital | How should we finance that investment? | Bonds, stocks, capital structure, startups |
| C. Risk management and portfolio choice | How do we **measure** risk? What is the best **portfolio**? Where does the **discount rate** come from? | Statistics of returns, diversification, CAPM, futures and options |

This chapter supplies the measuring tools: expected return, variance, standard deviation, covariance, correlation and beta.
The [next chapter](/ch/portfolios/two-asset/) uses them to build portfolios, and the [CAPM chapter](/ch/capm/market-portfolio/) turns them
into a discount rate.

## Two views of putting eggs in baskets

The lecture opens with two famous opinions (L10 s.16):

- **Keynes (1937)** was skeptical: spreading your money over many baskets "without having time or opportunity to discover how many
  have holes in the bottom" is, in his view, a way to *increase* risk and loss. Diversification is "an admission of not knowing what to do."
- **Ecclesiastes** says the opposite: divide your investments among many places, because you do not know what misfortune lies ahead.

Keynes's view only makes sense for someone who can study a few firms closely and knows more about them than the market does.
Most investors, and most managers deciding on a discount rate, have no such edge. The rest of this chapter (and the next) shows why, for a typical investor, Ecclesiastes wins.

### How risky is it to hold just one stock?

Bessembinder (2018) studied the buy-and-hold returns of every US common stock since 1926 (L10 s.17). The slide's key finding:

- **Over a long enough window, most stocks are wiped out** (a −100% return). The histogram of **lifetime** buy-and-hold returns
  peaks at about **−100%** and has a long right tail of a few very large winners: the distribution is extremely **skewed**.
- Yet the stock market as a whole has earned far more than T-bills (S&P 500 11.7% vs T-bills 3.3% a year since 1926, L10 s.33).
  The two facts fit together only because the right tail of a few huge winners carries the average.

::: note Beyond the course: more from Bessembinder's paper
The paper itself goes further than the slide: it reports that most individual stocks earned less over their lifetime than
one-month Treasury bills, and that a small number of stocks account for almost all of the market's aggregate gains. These
details are not on L10 s.17 and are not tested here.
:::

<figure class="fig">
<svg viewBox="0 0 640 230" width="100%" role="img" aria-label="Stylized skewed distribution of lifetime stock returns">
  <line class="grid" x1="60" y1="40" x2="620" y2="40"/>
  <line class="grid" x1="60" y1="100" x2="620" y2="100"/>
  <line class="grid" x1="60" y1="160" x2="620" y2="160"/>
  <line class="axis" x1="60" y1="190" x2="620" y2="190"/>
  <line class="axis" x1="60" y1="20" x2="60" y2="190"/>
  <path class="s1" d="M70 30 L78 80 L86 120 L98 140 L115 150 L140 158 L180 166 L230 173 L300 179 L400 184 L520 187 L615 188"/>
  <circle class="f4" cx="70" cy="30" r="5"/>
  <text x="80" y="28">mode ≈ −100% (wiped out)</text>
  <text x="70" y="207" text-anchor="middle">−100%</text>
  <text x="118" y="207" text-anchor="middle">0%</text>
  <text x="359" y="207" text-anchor="middle">+500%</text>
  <text x="600" y="207" text-anchor="middle">+1000%</text>
  <text x="420" y="150">long right tail: a few huge winners</text>
  <text x="340" y="225" text-anchor="middle">Lifetime buy-and-hold return of an individual stock</text>
  <text x="30" y="110" text-anchor="middle" transform="rotate(-90 30 110)">Number of stocks</text>
</svg>
<figcaption>Stylized shape of Bessembinder's (2018) histogram (L10 s.17): most single stocks end near −100%, while a thin right tail of superstar
stocks carries the market. Holding one stock is a lottery ticket; holding the market gets you the tail too.</figcaption>
</figure>

::: intuition
If you pick one stock, you will most likely pick one of the many losers. If you hold all of them, you are guaranteed to own the few
superstars too. Diversification is the only way to be sure you own the winners.
:::

<div data-q="risk-statistics-why-diversify-06"></div>

## The basic idea: Sunglass Shack and Umbrellas-R-Us

The lecture's central example (L10 s.18–22) goes back to the intro lecture:

| | Sunny period | Rainy period |
|---|---:|---:|
| **Sunglass Shack (SGS)** dividend | $1 million | $0 |
| **Umbrellas-R-Us (URU)** dividend | $0 | $1 million |

- Each period (forever, starting at \(t = 1\)) it is sunny or rainy with probability 50% each.
- A "typical stock" has an expected return of 10%; the risk-free rate is \(r_f = 1\%\).
- The two events are perfectly negatively related: when it rains it is not sunny, and vice versa.

How much is each company worth, and what discount rate should we use?

### Step 1: The naive answer (each stock on its own)

Each period the expected dividend of either firm is
\[ \E[D] = 0.5 \times \$1\text{M} + 0.5 \times \$0 = \$0.5\text{M}. \]
The dividend does not grow (\(g = 0\)), so each firm is a perpetuity: \(V = \E[D]/r\). Looking at either stock in isolation, its
dividend is very risky (all or nothing), so it is tempting to use the "typical stock" rate of 10%:
\[ V_{SGS} = V_{URU} = \frac{\$0.5\text{M}}{0.10} = \$5\text{M}. \]

### Step 2: Look at the portfolio

Now buy **50% of each firm**. Each period you receive half of whatever the two firms pay:

| | Sunny | Rainy |
|---|---:|---:|
| 50% of SGS | $0.5M | $0 |
| 50% of URU | $0 | $0.5M |
| **Portfolio** | **$0.5M** | **$0.5M** |

The portfolio pays $0.5M **every period, rain or shine**. All the risk is gone. A riskless perpetuity must be discounted at the
risk-free rate, so this half-and-half portfolio is worth \(0.5/0.01 = \$50\)M. Owning **100% of both** firms pays a riskless $1M per
period and is worth
\[ V_{SGS} + V_{URU} = \frac{\$1\text{M}}{0.01} = \$100\text{M}. \]
This is a **no-arbitrage** argument: the two firms together are the same thing as a risk-free perpetuity, so they must cost the same.

### Step 3: Value each firm

The two firms are mirror images, so by symmetry each is worth half:
\[ V_{SGS} = V_{URU} = \frac{\$0.5\text{M}}{0.01} = \$50\text{M}. \]
That is **ten times** the naive $5M. The right discount rate for *each* firm is the risk-free rate of 1%, even though each firm's
dividend, on its own, is as risky as a dividend can be.

:::: example Why the naive prices cannot survive
Suppose the market priced each firm at the naive $5M.

::: solution
Buy 100% of both for $10M. You receive $1M every period, sunny or rainy, with no risk at all. That is a riskless return of
\(1/10 = 10\%\) per period when the risk-free rate is only 1%. Everyone would do this, bidding up both prices until the combination
yields 1%, i.e. until \(V_{SGS} + V_{URU} = \$100\)M. Free money is not an equilibrium.
:::
::::

<div data-q="risk-statistics-why-diversify-02"></div>

::: definition Diversifiable risk
Risk that disappears when an asset is combined with other assets is **diversifiable** (also called *idiosyncratic* or
*firm-specific*). Because any investor can remove it at no cost by holding a portfolio, nobody needs to be paid for bearing it.
Risk that remains even in a well-diversified portfolio is **systematic** (market) risk. The [portfolios chapter](/ch/portfolios/limits-of-diversification/)
makes this split precise.
:::

::: formula Valuation logic of the example
\[ V = \frac{\E[D]}{r} \quad\text{(level perpetuity, first dividend at } t=1\text{)} \]
- \(\E[D] = \sum_s p_s D_s\): probability-weighted dividend per period.
- \(r\): the discount rate for the risk that **cannot** be diversified away. If all of the risk can be diversified away, \(r = r_f\).
:::

## The lesson: to understand the discount rate, first understand diversification

The slide's closing banner (L10 s.22) is the thesis of Part C:

> To understand the discount rate, we first need to understand diversification.

Three takeaways from the example:

1. **An asset's own volatility is not what gets priced.** SGS alone is extremely volatile, yet its fair discount rate is the risk-free rate.
2. **What matters is how the asset moves with everything else.** SGS and URU move in exactly opposite directions, so each one
   cancels the other's risk. That co-movement is what we will measure with **covariance, correlation and beta** in
   [Section 4](/ch/risk-statistics/covariance-beta/).
3. **The example is extreme on purpose.** In reality, stocks tend to move *together* (recessions hurt most firms), so
   diversification removes only part of the risk. The part it cannot remove is what earns a risk premium.

::: pitfall
- **Discounting a volatile cash flow at a high rate just because it is volatile.** The question is always: *volatile relative to
  what the investor already holds?*
- **Thinking that a 50/50 split always removes all risk.** It does here only because the payoffs are perfectly negatively related.
  If the weather in the two firms' cities were unrelated, the combination would be safer than either firm but still risky
  (see the practice questions).
- **Mixing up per-period dividends and value.** \(\$0.5\)M is a cash flow per period; $50M is a present value.
:::

<div data-q="risk-statistics-why-diversify-05"></div>

:::: example A new example: unequal payoffs
A ski resort (SKI) pays $3M in a snowy winter and $0 otherwise. A golf course (GLF) pays $2M in a dry winter and $0 otherwise. Each
winter is either snowy or dry. You already own 100% of GLF. What fraction of SKI should you buy to make your total income riskless,
and what is that riskless income worth if \(r_f = 2\%\)?

::: solution
Let \(a\) be the fraction of SKI. Snowy winter: income \(= a \times 3\). Dry winter: income \(= 2\). Riskless means equal in both states:
\[ 3a = 2 \;\Rightarrow\; a = \tfrac{2}{3} = 66.7\%. \]
You then receive $2M every winter for sure, worth \(2 / 0.02 = \$100\)M. The point: you do not need equal stakes; you need the
payoffs to **offset** state by state. Under no arbitrage, 100% of GLF plus two-thirds of SKI must cost $100M.
:::
::::

::: exam How this shows up on the exam
- **T/F items** on the intuition: "A stock with very volatile cash flows must have a high discount rate" (False: only non-diversifiable
  risk is priced); "over a long window, most individual stocks are wiped out" (True, Bessembinder, L10 s.17).
- **Short numericals** in the SGS/URU style: expected dividend, naive perpetuity value, value of the riskless combination, no-arbitrage
  value of one firm given the other's price.
- The final-review deck (L20 s.24–25) lists diversification right before CAPM: expect the "diversifiable risk is not priced" logic to be
  used again when you justify a discount rate.
:::

::: recap
- Part C asks where the discount rate comes from; the answer starts with diversification.
- Single stocks are lottery-like: over a long window most are wiped out (lifetime returns peak near −100%, with a long right tail of a few big winners; Bessembinder 2018, L10 s.17).
- SGS/URU: each firm alone looks very risky (naive value $5M at 10%), but together they form a riskless perpetuity ($100M at 1%), so each is worth $50M.
- Risk that can be diversified away is not priced; each firm is discounted at \(r_f\) in this extreme example.
- What matters is how an asset moves **with other assets**, which is why we next learn to measure returns, volatility and co-movement.
:::
