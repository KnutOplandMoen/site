---
title: 'Returns, Expected Return, Variance and Standard Deviation'
summary: 'Define realized, expected and excess returns and the risk premium, then compute the mean, variance and standard deviation of a return from a table of scenarios.'
slides: 'L10 s.24–27; L20 s.24'
minutes: 20
---

::: motivation
You are about to buy a stock. You know today's price, but next year's dividend is uncertain and next year's price is very
uncertain. Before you can talk about whether the stock is "worth it," you need a precise language for **what you expect to earn**
and **how far the outcome can stray from that expectation**. That language is the return, its expected value, and its
variance and standard deviation. Every later topic (portfolios, CAPM, options) is written in it.
:::

## Returns: realized, expected, excess, premium

Consider buying a stock today (L10 s.24):

| Symbol | Meaning | Known today? |
|---|---|---|
| \(P_0\) | price today (\(t = 0\)) | known |
| \(D_1\) | dividend next period (\(t = 1\)) | uncertain |
| \(P_1\) | price next period | very uncertain |
| \(r_f\) | risk-free rate | known |

::: definition Four kinds of return
- **Realized return**: what you actually earned over the period, from dividends and the capital gain:
  \[ r_1 = \frac{D_1 + P_1}{P_0} - 1 = \underbrace{\frac{D_1}{P_0}}_{\text{dividend yield}} + \underbrace{\frac{P_1 - P_0}{P_0}}_{\text{capital gain}} \]
- **Expected return** \(\E[r_1]\) (often just \(\E[r]\)): the probability-weighted average of the possible returns, looking forward.
- **Excess return** \(r_1 - r_f\): the realized return minus the risk-free rate (backward-looking).
- **Risk premium** \(\E[r_1] - r_f\): the **expected** excess return, the extra return investors expect for bearing risk.
:::

The professor's annotation on the slide: realized returns are about the **past**, expected returns about the **future**, and
"actual (realized) returns generally differ from expected returns!"

:::: example Realized return (annotation on L10 s.24)
You buy at \(P_0 = \$100\). Over the year the stock pays \(D_1 = \$2\) and ends at \(P_1 = \$110\). What was your return?

::: solution
\[ r_1 = \frac{2 + 110}{100} - 1 = 0.12 = 12\%. \]
That is a 2% dividend yield plus a 10% capital gain. If the risk-free rate was 3%, the realized **excess** return was
\(12\% - 3\% = 9\%\). This tells you nothing certain about the **risk premium**: one good year does not reveal what investors
expected.
:::
::::

<div data-q="risk-statistics-return-moments-01"></div>

## When we know the scenarios: the probability distribution

Often we describe the future with a small set of **scenarios** \(s = 1, \dots, n\), each with a probability \(p_s\) (the
probabilities add up to 1) and a return \(r_s\). This is a *known* distribution; with historical data we will instead *estimate*
it ([next section](/ch/risk-statistics/historical-returns/)). The lecture puts it this way: future returns come with
**probabilities**; realized past returns come with **statistics**.

### Expected return: the probability-weighted average

::: formula Expected return
\[ \E[r] = \bar r = p_1 r_1 + p_2 r_2 + \dots + p_n r_n = \sum_{s=1}^{n} p_s\, r_s \]
\(p_s\): probability of scenario \(s\) (\(\sum_s p_s = 1\)); \(r_s\): return in scenario \(s\).
:::

The expected return need **not** be one of the possible outcomes. It is the long-run average if the same gamble were repeated
many times.

### Variance and standard deviation: how far outcomes stray

The mean alone hides risk. A stock that returns 10% for sure and one that returns either −40% or +60% (50/50) both have
\(\E[r] = 10\%\). To measure dispersion we look at how far each outcome is from the mean, square it (so that misses above and below
both count, and big misses count more), and average with the probabilities.

::: formula Variance and standard deviation (known distribution)
\[ \Var(r) = \sigma^2 = \E\big[(r - \E[r])^2\big] = \sum_{s=1}^{n} p_s\,(r_s - \E[r])^2 \]
\[ SD(r) = \sigma = \sqrt{\Var(r)} \]
- Compute with returns in **decimals** (5% = 0.05). Variance is then in "decimal squared" units (e.g. 0.0041).
- \(\sigma\), the **volatility**, is in the same units as returns, so it can be quoted in percent (e.g. 6.4%).
:::

For the 10%-for-sure stock, \(\sigma = 0\). For the −40%/+60% stock,
\(\sigma^2 = 0.5(-0.40-0.10)^2 + 0.5(0.60-0.10)^2 = 0.25\) and \(\sigma = 50\%\). Same mean, very different risk.

::: note A useful shortcut for checking your work
An equivalent formula is \(\Var(r) = \E[r^2] - (\E[r])^2 = \sum_s p_s r_s^2 - \bar r^{\,2}\). It gives the same number and is
a handy check on a calculator. The deviation form above is the one the slides use; it is less prone to rounding errors.
:::

:::: example Lecture example (L10 s.26–27)
Return forecasts: scenario A, 10% chance of a 0% return; B, 50% chance of 10%; C, 40% chance of 20%. Find \(\E[r]\), \(\Var(r)\)
and \(\sigma\).

::: solution
Work row by row in decimals:

| Scenario | \(p_s\) | \(r_s\) | \(p_s r_s\) | \(r_s - \bar r\) | \(p_s (r_s - \bar r)^2\) |
|---|---:|---:|---:|---:|---:|
| A | 0.10 | 0.00 | 0.000 | −0.13 | 0.00169 |
| B | 0.50 | 0.10 | 0.050 | −0.03 | 0.00045 |
| C | 0.40 | 0.20 | 0.080 | 0.07 | 0.00196 |
| **Sum** | 1.00 | | **0.130** | | **0.00410** |

\[ \E[r] = 13\%, \qquad \Var(r) = 0.0041, \qquad \sigma = \sqrt{0.0041} = 0.0640 = 6.4\%. \]
Interpretation: the stock is expected to return 13%, and a typical deviation from that is about 6.4 percentage points.
:::
::::

<div data-q="risk-statistics-return-moments-05"></div>

Try it yourself: change the probabilities or the returns below, and open the work table to see each step.

<div data-widget="risk-statistics-scenario" data-assets="1" data-preset="lecture" data-title="Scenario table: expected return, variance, SD"></div>

:::: example A new example: from prices to return statistics
A biotech stock trades at \(P_0 = \$40\) and will pay a \(\$1\) dividend next year. Its price next year depends on a drug trial:

| Scenario | Probability | \(P_1\) |
|---|---:|---:|
| Trial fails | 0.10 | $26 |
| Delayed | 0.30 | $38 |
| Approved, small market | 0.40 | $44 |
| Approved, blockbuster | 0.20 | $53 |

The risk-free rate is 4%. Find the return in each scenario, then \(\E[r]\), \(\sigma\) and the risk premium.

::: solution
**Returns** with \(r = (D_1 + P_1)/P_0 - 1\):
fails \((1+26)/40 - 1 = -32.5\%\); delayed \(39/40 - 1 = -2.5\%\); small \(45/40 - 1 = 12.5\%\); blockbuster \(54/40 - 1 = 35\%\).

**Expected return:**
\[ \E[r] = 0.1(-0.325) + 0.3(-0.025) + 0.4(0.125) + 0.2(0.35) = -0.0325 - 0.0075 + 0.05 + 0.07 = 0.08 = 8\%. \]

**Variance:**
\[ \begin{aligned} \sigma^2 &= 0.1(-0.405)^2 + 0.3(-0.105)^2 + 0.4(0.045)^2 + 0.2(0.27)^2 \\ &= 0.0164025 + 0.0033075 + 0.00081 + 0.01458 = 0.0351 \end{aligned} \]
\(\sigma = \sqrt{0.0351} = 18.73\%\).

**Risk premium:** \(\E[r] - r_f = 8\% - 4\% = 4\%\).

Shortcut: you could also compute \(\E[P_1] = 0.1(26) + 0.3(38) + 0.4(44) + 0.2(53) = 42.2\), so
\(\E[r] = (1 + 42.2)/40 - 1 = 8\%\). Same answer, because the return is linear in \(P_1\).
:::
::::

<div data-q="risk-statistics-return-moments-12"></div>

## Reading the numbers

- \(\E[r]\) is the **center** of the distribution. It is what you earn on average, not what you will earn.
- \(\sigma\) is the **typical size of the surprise**. Under a bell-shaped distribution about two-thirds of outcomes fall within
  \(\pm 1\sigma\) of the mean (more on this in the [next section](/ch/risk-statistics/historical-returns/)).
- Variance is useful for algebra (variances of independent pieces add up; portfolio formulas are in variances), while
  \(\sigma\) is what you quote and interpret.
- Variance is also a special case of **covariance**, the measure of how two returns move together ([Section 4](/ch/risk-statistics/covariance-beta/)):
  \(\Var(r) = \Cov(r, r)\).

::: pitfall
- **Mixing percent and decimal units.** If you plug in 13 instead of 0.13, the variance comes out as 41 instead of 0.0041. Pick
  decimals and stay there; convert \(\sigma\) back to percent at the end.
- **Forgetting to square-root.** A variance of 0.0225 is a volatility of 15%, not 2.25%.
- **Probabilities that do not add up to 1.** Always check; a missing scenario is a common trap.
- **Confusing excess return and risk premium.** Excess return is realized (\(r - r_f\)); risk premium is expected (\(\E[r] - r_f\)).
- **Weighting deviations equally.** In a scenario table every squared deviation is weighted by its probability. You do not divide
  by the number of scenarios (that is the historical-data case, and there you divide by \(T - 1\)).
:::

::: exam How this shows up on the exam
The final-review deck lists mean, variance and standard deviation first among the return statistics (L20 s.24), and "given a
probability table, compute \(\E\), \(\sigma\), Cov, \(\rho\), \(\beta\)" is a classic multi-part problem. Expect:
- a 3- or 4-scenario table, asking for \(\E[r]\) and \(\sigma\) (often for two assets, followed by covariance and correlation);
- a realized-return computation from \(P_0, D_1, P_1\);
- T/F on realized vs expected return, e.g. "a negative excess return last year implies a negative risk premium" (False).
Show each line of the table; partial credit depends on it.
:::

::: recap
- Realized return \(r_1 = (D_1 + P_1)/P_0 - 1\) = dividend yield + capital gain; excess return \(r_1 - r_f\) is realized.
- Expected return \(\E[r] = \sum_s p_s r_s\); risk premium \(\E[r] - r_f\) is the expected excess return.
- Variance \(\sigma^2 = \sum_s p_s (r_s - \E[r])^2\) (decimals!), standard deviation \(\sigma = \sqrt{\sigma^2}\) in percent.
- Lecture example: probabilities 10/50/40% on returns 0/10/20% give \(\E[r] = 13\%\), \(\Var = 0.0041\), \(\sigma = 6.4\%\).
- Two assets with the same mean can have very different risk; the mean alone is never enough.
:::
