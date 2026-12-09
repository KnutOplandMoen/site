---
title: 'Two-Asset Portfolios: Weights, Mean and Variance'
summary: 'How to describe a portfolio by its weights, and why its risk is less than the average risk of its parts whenever correlation is below one.'
slides: 'L11 s.63–70; L20 s.25'
minutes: 25
---

::: motivation
You own 10 IBM shares and 10 Merck shares. You know each stock's expected return and volatility. **How risky is the combination?** Simple averaging doesn't work. The lecture's IBM–Merck data show that a 50/50 mix has a monthly volatility of about 5.6%, below both IBM (7.7%) and Merck (7.0%). A second question comes up in Problem Set 3: if stock ABC has a higher expected return *and* lower risk than XYZ, should anyone hold XYZ at all? Both questions need the same tool: the mean and variance of a portfolio.
:::

## Describing a portfolio: weights

A portfolio is a list of holdings: \(N_i\) shares of security \(i\) at price \(P_i\). Its total value is

\[ V_p = N_1 P_1 + N_2 P_2 + \dots + N_n P_n = \sum_{i=1}^{n} N_i P_i . \]

We rarely care about share counts. What matters is **what fraction of your money sits in each asset**.

::: definition Portfolio weight
The weight of asset \(i\) is the share of portfolio value invested in it:
\[ w_i = \frac{N_i P_i}{V_p}, \qquad w_1 + w_2 + \dots + w_n = 1 . \]
Weights always sum to 1 (100%). A weight can be **negative** (a short position, or borrowing when the asset is the risk-free bond) or **larger than 1** (when other weights are negative). Both cases are covered in the [next section](/ch/portfolios/shorting-riskfree/).
:::

:::: example Weights (L11 s.63–64)
(a) 10 IBM shares at $120 and 10 Merck shares at $80.
(b) 200 shares of A at $50, 1,000 shares of B at $60, 750 shares of C at $40.

::: solution
(a) IBM: $1,200; Merck: $800; \(V_p = \$2{,}000\).
\(w_{IBM} = 1{,}200/2{,}000 = 60\%\) and \(w_{Merck} = 800/2{,}000 = 40\%\). They sum to 100%.

(b)

| Asset | Shares | Price | Dollar investment | Weight |
|---|---:|---:|---:|---:|
| A | 200 | $50 | $10,000 | 10% |
| B | 1,000 | $60 | $60,000 | 60% |
| C | 750 | $40 | $30,000 | 30% |
| **Total** | | | **$100,000** | **100%** |

Weights are computed with **market values** (shares × current price), not share counts. C has 750 shares, but they are only 30% of the money.
:::
::::

<div data-q="portfolios-two-asset-01"></div>

## The portfolio return is a weighted average

If you hold the portfolio for one period, each dollar earns that asset's return. So the portfolio return is the weighted average of the asset returns:

\[ r_p = w_1 r_1 + w_2 r_2 . \]

**Check with dollars.** In the IBM/Merck portfolio, suppose IBM rises 10% and Merck falls 5%. The IBM stake grows to $1,320 and the Merck stake shrinks to $760, so the total is $2,080, a 4% return. The weighted average gives the same: \(0.6(10\%) + 0.4(-5\%) = 4\%\).

Taking expectations of both sides gives the **expected portfolio return**. Expectations are linear, so the formula is just as simple.

::: formula Two-asset portfolio: expected return
\[ E[r_p] = w_1 E[r_1] + w_2 E[r_2] = w_1 E[r_1] + (1-w_1)E[r_2] \]
\(w_1, w_2\): portfolio weights (\(w_2 = 1-w_1\)); \(E[r_i]\): expected return of asset \(i\) over the same period (monthly with monthly, annual with annual).
:::

The same formula holds for realized returns, scenario-by-scenario returns, and historical sample means. The annotation on L11 s.66 says it works "for statistics and for probabilities".

## The portfolio variance is *not* a weighted average

Risk behaves differently. Write the portfolio's deviation from its mean as the weighted sum of the assets' deviations, \(r_p - \bar r_p = w_1(r_1-\bar r_1) + w_2(r_2 - \bar r_2)\). Square it and take the expectation:

\[ \begin{aligned} \Var(r_p) &= E\big[(w_1(r_1-\bar r_1) + w_2(r_2-\bar r_2))^2\big] \\ &= w_1^2 \underbrace{E[(r_1-\bar r_1)^2]}_{\Var(r_1)} + w_2^2 \underbrace{E[(r_2-\bar r_2)^2]}_{\Var(r_2)} + 2w_1w_2\underbrace{E[(r_1-\bar r_1)(r_2-\bar r_2)]}_{\Cov(r_1,r_2)} . \end{aligned} \]

This is the algebra \((a+b)^2 = a^2 + b^2 + 2ab\). The cross term is the **covariance**, which measures whether the two assets tend to be above their means at the same time. (Covariance and correlation are defined in [Diversification I](/ch/risk-statistics/covariance-beta/).)

::: formula Two-asset portfolio: variance and standard deviation
\[ \Var(r_p) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\sigma_{12}, \qquad \sigma_{12} = \Cov(r_1,r_2) = \rho_{12}\,\sigma_1\sigma_2 \]
\[ \sigma_p = SD(r_p) = \sqrt{w_1^2\sigma_1^2 + (1-w_1)^2\sigma_2^2 + 2w_1(1-w_1)\rho_{12}\sigma_1\sigma_2} \]
\(\sigma_i\): standard deviation (volatility) of asset \(i\); \(\sigma_i^2\): its variance; \(\rho_{12} \in [-1, 1]\): correlation. Work in **decimals** (\(20\% \to 0.20\), so \(\sigma^2 = 0.04\)) and take the square root at the end.
:::

### The covariance table: a bookkeeping trick

The lecture organizes the calculation as a table (L11 s.66). Rows and columns are the *weighted* returns \(w_1r_1\) and \(w_2r_2\). Each cell holds the covariance of its row and column. **The portfolio variance is the sum of all cells.**

| Covariance table | \(w_1 r_1\) | \(w_2 r_2\) |
|---|---:|---:|
| \(w_1 r_1\) | \(w_1^2\sigma_1^2\) | \(w_1w_2\sigma_{12}\) |
| \(w_2 r_2\) | \(w_1w_2\sigma_{12}\) | \(w_2^2\sigma_2^2\) |

The covariance appears **twice**, once above and once below the diagonal. That is where the "2" in the formula comes from. The table scales to any number of assets (section 3), which is why the lecture prefers it.

<div data-q="portfolios-two-asset-18"></div>

:::: example A two-stock portfolio (in the style of PSet 3-1)
ABC has \(E[r] = 20\%\) and \(\sigma = 20\%\). XYZ has \(E[r] = 15\%\) and \(\sigma = 25\%\). The correlation is \(\rho = 0.2\). Find the expected return and standard deviation of a portfolio with 60% in ABC and 40% in XYZ.

::: solution
**Expected return.** \(E[r_p] = 0.6(20\%) + 0.4(15\%) = 12\% + 6\% = 18\%\).

**Covariance.** \(\sigma_{12} = \rho\sigma_1\sigma_2 = 0.2 \times 0.20 \times 0.25 = 0.01\).

**Covariance table (decimals).**

| | \(0.6\,r_{ABC}\) | \(0.4\,r_{XYZ}\) |
|---|---:|---:|
| \(0.6\,r_{ABC}\) | \(0.36 \times 0.04 = 0.0144\) | \(0.24 \times 0.01 = 0.0024\) |
| \(0.4\,r_{XYZ}\) | \(0.0024\) | \(0.16 \times 0.0625 = 0.0100\) |

\[ \Var(r_p) = 0.0144 + 0.0100 + 2(0.0024) = 0.0292, \qquad \sigma_p = \sqrt{0.0292} = 17.09\% . \]

**Interpretation.** The weighted average of the two SDs is \(0.6(20\%) + 0.4(25\%) = 22\%\). The portfolio's SD is only 17.09%, lower even than ABC's 20%. Correlation 0.2 is well below 1, and that is the diversification benefit.
:::
::::

<div data-q="portfolios-two-asset-04"></div>

## When does diversification help? The role of correlation

The lecture's key sentence (L11 s.67): **diversification reduces risk if the correlation between asset returns is less than 1.**

**Why.** If \(\rho = 1\), the variance formula becomes a perfect square:

\[ \sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\sigma_1\sigma_2 = (w_1\sigma_1 + w_2\sigma_2)^2 \;\Rightarrow\; \sigma_p = w_1\sigma_1 + w_2\sigma_2 . \]

With perfect correlation the portfolio SD is exactly the weighted average of the SDs, so nothing is gained. Lowering \(\rho\) shrinks only the cross term. For long-only weights (\(w_1, w_2 > 0\)) this gives

\[ \rho < 1 \;\Longrightarrow\; \sigma_p < w_1\sigma_1 + w_2\sigma_2 . \]

The expected return is still the weighted average. **Diversification reduces risk at no cost in expected return.** People sometimes call this a "free lunch"; careful, because the course uses "no free lunch" for a different idea, that alpha should be zero in the CAPM ([chapter 11](/ch/capm-evidence/no-free-lunch/)).

**Below the average is not the same as below the safer asset.** \(\rho < 1\) guarantees that the portfolio SD is below the *weighted average* of the SDs. It does **not** guarantee that a mix is safer than the *safer* asset on its own. The course's way to check is to compute and compare, as in the IBM–Merck table (L11 s.70). Example: a 20% stock and a 40% stock with \(\rho = 0.6\). The 90/10 mix has
\[ \sigma_p^2 = 0.81(0.04) + 0.01(0.16) + 2(0.9)(0.1)(0.6)(0.2)(0.4) = 0.04264, \qquad \sigma_p = 20.65\% > 20\%, \]
riskier than the 20% stock alone, even though it is below the weighted average (22%). With \(\rho = 0.3\) the same mix has \(\sigma_p = 19.58\%\), safer than the 20% stock.

::: note Beyond the course: a threshold for the correlation
Moving a small fraction \(\varepsilon\) from the safer asset 1 into asset 2 changes the variance by about \(-2\varepsilon(\sigma_1^2 - \sigma_{12})\), so some long-only mix beats asset 1 only if \(\rho < \sigma_1/\sigma_2\). This calculus shortcut is a corollary of the closed-form minimum-variance weight, which is not on the slides; it is not needed or tested. On the exam, compute the SDs and compare.
:::

<div data-q="portfolios-two-asset-19"></div>

::: example The lecture's picture (L11 s.67)
Two assets have the same expected return and the same SD of 15%. For a 50/50 portfolio,
\(\sigma_p^2 = 0.25(0.0225) + 0.25(0.0225) + 2(0.25)\rho(0.0225) = 0.01125(1+\rho)\):

| Correlation \(\rho\) | +1 | 0.5 | 0 | −0.5 | −0.75 | −1 |
|---|---:|---:|---:|---:|---:|---:|
| \(\sigma_p\) of the 50/50 portfolio | 15.00% | 12.99% | 10.61% | 7.50% | 5.30% | 0.00% |
:::

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img">
<line class="grid" x1="56" x2="620" y1="256.0" y2="256.0"/><text x="50" y="260.0" text-anchor="end">0%</text>
<line class="grid" x1="56" x2="620" y1="181.0" y2="181.0"/><text x="50" y="185.0" text-anchor="end">5%</text>
<line class="grid" x1="56" x2="620" y1="106.0" y2="106.0"/><text x="50" y="110.0" text-anchor="end">10%</text>
<line class="grid" x1="56" x2="620" y1="31.0" y2="31.0"/><text x="50" y="35.0" text-anchor="end">15%</text>
<text x="56.0" y="272" text-anchor="middle">0%</text>
<text x="168.8" y="272" text-anchor="middle">20%</text>
<text x="281.6" y="272" text-anchor="middle">40%</text>
<text x="394.4" y="272" text-anchor="middle">60%</text>
<text x="507.2" y="272" text-anchor="middle">80%</text>
<text x="620.0" y="272" text-anchor="middle">100%</text>
<line class="axis" x1="56" x2="620" y1="256" y2="256"/><line class="axis" x1="56" x2="56" y1="16" y2="256"/>
<text x="338" y="294" text-anchor="middle">Weight w in asset 1</text><text x="14" y="136" text-anchor="middle" transform="rotate(-90 14 136)">Portfolio SD</text>
<path class="s4" d="M56.0 31.0 L84.2 31.0 L112.4 31.0 L140.6 31.0 L168.8 31.0 L197.0 31.0 L225.2 31.0 L253.4 31.0 L281.6 31.0 L309.8 31.0 L338.0 31.0 L366.2 31.0 L394.4 31.0 L422.6 31.0 L450.8 31.0 L479.0 31.0 L507.2 31.0 L535.4 31.0 L563.6 31.0 L591.8 31.0 L620.0 31.0"/>
<path class="s2" d="M56.0 31.0 L84.2 36.4 L112.4 41.4 L140.6 45.8 L168.8 49.8 L197.0 53.2 L225.2 56.0 L253.4 58.2 L281.6 59.8 L309.8 60.8 L338.0 61.1 L366.2 60.8 L394.4 59.8 L422.6 58.2 L450.8 56.0 L479.0 53.2 L507.2 49.8 L535.4 45.8 L563.6 41.4 L591.8 36.4 L620.0 31.0"/>
<path class="s3" d="M56.0 31.0 L84.2 42.0 L112.4 52.3 L140.6 61.8 L168.8 70.5 L197.0 78.1 L225.2 84.6 L253.4 89.9 L281.6 93.8 L309.8 96.1 L338.0 96.9 L366.2 96.1 L394.4 93.8 L422.6 89.9 L450.8 84.6 L479.0 78.1 L507.2 70.5 L535.4 61.8 L563.6 52.3 L591.8 42.0 L620.0 31.0"/>
<path class="s1" d="M56.0 31.0 L84.2 47.6 L112.4 63.8 L140.6 79.2 L168.8 93.8 L197.0 107.2 L225.2 119.1 L253.4 129.2 L281.6 136.9 L309.8 141.8 L338.0 143.5 L366.2 141.8 L394.4 136.9 L422.6 129.2 L450.8 119.1 L479.0 107.2 L507.2 93.8 L535.4 79.2 L563.6 63.8 L591.8 47.6 L620.0 31.0"/>
<path class="muted" d="M56.0 31.0 L84.2 53.5 L112.4 76.0 L140.6 98.5 L168.8 121.0 L197.0 143.5 L225.2 166.0 L253.4 188.5 L281.6 211.0 L309.8 233.5 L338.0 256.0 L366.2 233.5 L394.4 211.0 L422.6 188.5 L450.8 166.0 L479.0 143.5 L507.2 121.0 L535.4 98.5 L563.6 76.0 L591.8 53.5 L620.0 31.0"/>
<path class="s2 dash" d="M56.0 31.0 L84.2 50.6 L112.4 69.8 L140.6 88.6 L168.8 106.8 L197.0 124.1 L225.2 140.2 L253.4 154.4 L281.6 166.0 L309.8 173.7 L338.0 176.5 L366.2 173.7 L394.4 166.0 L422.6 154.4 L450.8 140.2 L479.0 124.1 L507.2 106.8 L535.4 88.6 L563.6 69.8 L591.8 50.6 L620.0 31.0"/>
<text x="338.0" y="26.5" text-anchor="middle">ρ = +1 (no diversification)</text>
<text x="338.0" y="48" text-anchor="middle">ρ = 0.5</text>
<text x="338.0" y="84" text-anchor="middle">ρ = 0</text>
<text x="338.0" y="130" text-anchor="middle">ρ = −0.5</text>
<text x="338.0" y="166" text-anchor="middle">ρ = −0.75</text>
<text x="374" y="252" text-anchor="start">ρ = −1: zero risk at w = 50%</text>
</svg>
<figcaption>Portfolio SD as a function of the weight in asset 1, for two assets with σ = 15% each (L11 s.67). Only with ρ = +1 is there no diversification. The lower the correlation, the deeper the "smile". With ρ = −1 a 50/50 mix is riskless.</figcaption>
</figure>

### Perfect negative correlation: building a riskless portfolio

If \(\rho = -1\), the variance is again a perfect square: \(\sigma_p^2 = (w_1\sigma_1 - w_2\sigma_2)^2\). Choose weights so that the bracket is zero:

\[ w_1\sigma_1 = (1-w_1)\sigma_2 \;\Longrightarrow\; w_1 = \frac{\sigma_2}{\sigma_1 + \sigma_2}, \qquad \sigma_p = 0 . \]

This is the **sunglasses-and-umbrellas** logic from [Diversification I](/ch/risk-statistics/why-diversify/). One firm does well exactly when the other does badly, so the right mix pays the same in every state. A riskless portfolio must earn the risk-free rate. If it earned more, you could borrow at \(r_f\), buy it, and pocket a sure profit.

<div data-q="portfolios-two-asset-17"></div>

::: intuition Where correlation enters
Expected returns tell you *where* the portfolio is on the return axis. Variances and correlation tell you *how much of the ups and downs cancel*. When one asset zigs while the other zags, part of each swing is offset inside the portfolio. Correlation is the only ingredient that can make a portfolio safer than its safest component.
:::

## A real example: IBM and Merck (L11 s.69–70)

The lecture uses monthly return statistics:

| Monthly statistics | IBM | Merck |
|---|---:|---:|
| Variance | 0.0059 | 0.0048 |
| Covariance with the other stock | 0.000848 | 0.000848 |
| Mean | 0.96% | 0.90% |
| SD | 7.69% | 6.98% |

:::: example IBM–Merck portfolios
(a) Compute the correlation between IBM and Merck. (b) Compute the mean and SD of a 50/50 portfolio.

::: solution
(a) \(\rho = \dfrac{\sigma_{12}}{\sigma_1\sigma_2} = \dfrac{0.000848}{0.0769 \times 0.0698} = 0.158 \approx 15.8\%\).

(b) \(E[r_p] = 0.5(0.96\%) + 0.5(0.90\%) = 0.93\%\) per month. Using the SDs in the table (\(0.0769^2 = 0.005914\), \(0.0698^2 = 0.004872\)):
\[ \sigma_p^2 = 0.25(0.005914) + 0.25(0.004872) + 2(0.25)(0.000848) = 0.0031205, \quad \sigma_p = 5.59\% . \]
This matches the lecture's table (5.58%) up to rounding. If you use the rounded variances 0.0059 and 0.0048 you get 5.57%. Both are fine.
:::
::::

::: note Slide discrepancy
Slide 70 states the answer to "compute the correlation" as 11.97%. That number is inconsistent with the slide's own inputs. The covariance 0.000848 and the SDs 7.69% and 6.98% give \(\rho \approx 15.8\%\), and the slide's portfolio table (e.g. 5.58% at 50/50) is consistent with that covariance. Slide 69 also prints Merck's variance as 0.0049 instead of 0.0048. On this site we use \(\rho \approx 0.158\).
:::

The full table from the slide shows the typical shape:

| Weight in IBM | 0% | 20% | 40% | 50% | 60% | 80% | 100% |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mean (monthly) | 0.90% | 0.91% | 0.92% | 0.93% | 0.94% | 0.95% | 0.96% |
| SD (monthly) | 6.98% | 6.02% | 5.57% | 5.58% | 5.76% | 6.52% | 7.69% |

The mean moves in a straight line with the weight. The SD first **falls** below both stocks' SDs, reaches a minimum near 40–45% IBM (the lowest SD in the table, 5.57% at 40%), and then rises again. Reading the minimum off a table like this is how the course locates the minimum-variance mix. In a mean–SD diagram the combinations trace a curve that bulges to the left (a hyperbola). [Section 4](/ch/portfolios/efficient-frontier/) builds on this curve.

<div data-widget="portfolios-two-asset" data-title="Two-asset frontier: play with the correlation"></div>

Start from the IBM–Merck preset and move the correlation slider. At \(\rho = 1\) the curve becomes a straight line between the two stocks. As \(\rho\) falls, the curve bulges further left. At \(\rho = -1\) it touches the vertical axis, which is the riskless portfolio.

## Hitting a target expected return

Because \(E[r_p]\) is linear in the weight, the weight that delivers a target expected return \(\bar\mu\) comes from one equation:

\[ \bar\mu = w_1E[r_1] + (1-w_1)E[r_2] \;\Longrightarrow\; w_1 = \frac{\bar\mu - E[r_2]}{E[r_1] - E[r_2]} . \]

:::: example Target return (PSet 3-1 Q4–6 style)
With ABC (20%, 20%) and XYZ (15%, 25%), \(\rho = 0.2\), what weights give an expected return of 19.5%, and what is the portfolio's SD?

::: solution
\(w_{ABC} = (19.5 - 15)/(20 - 15) = 0.9\), so 90% ABC and 10% XYZ.

\[ \begin{aligned} \sigma_p^2 &= 0.81(0.04) + 0.01(0.0625) + 2(0.9)(0.1)(0.01) \\ &= 0.0324 + 0.000625 + 0.0018 = 0.034825, \qquad \sigma_p = 18.66\% . \end{aligned} \]
Putting 10% in XYZ, the "worse" stock, gives a portfolio *less* risky than ABC alone (18.66% < 20%) while losing only 0.5 percentage points of expected return.
:::
::::

<div data-q="portfolios-two-asset-09"></div>

## Is the stock–bond correlation a constant? (L11 s.68)

The classic 60/40 allocation (60% equities, 40% bonds) assumes that bonds diversify stocks. The lecture shows Antolin-Diaz (2025): the correlation between global stock and bond returns **has not been stable**. It was mostly positive from the late 1960s to the late 1990s, mostly negative from about 2000 to 2020, and positive again after 2022. The annotation reads "ρ is not stable!!". Diversification benefits depend on correlations, and correlations estimated from the past can change when you need them most.

::: pitfall Common mistakes
- **Averaging SDs.** \(\sigma_p = w_1\sigma_1 + w_2\sigma_2\) holds **only** if \(\rho = 1\). Otherwise you must go through the variance.
- **Forgetting the 2** in \(2w_1w_2\sigma_{12}\), or forgetting to square the weights.
- **Mixing correlation and covariance.** The formula needs \(\Cov = \rho\sigma_1\sigma_2\). If a table gives covariances, do not multiply by the SDs again.
- **Percent vs decimals.** \(0.20^2 = 0.04\), not \(20^2 = 400\) mixed with decimals. Square root at the end.
- **Mixing horizons.** Monthly statistics give a monthly SD.
:::

::: exam How this is tested
The L20 review deck lists the two-asset mean and variance formulas as core final-exam material. Typical problems (PSet 3-1 style) give two assets' \(E[r]\), \(\sigma\) and \(\rho\) and ask for the mean and SD of a given mix, the weight that hits a target return, the SD at that weight, and a True/False on whether diversification helps when \(\rho < 1\). Show the covariance-table cells or the formula with numbers. Partial credit depends on it.
:::

::: recap
- Weights \(w_i = N_iP_i/V_p\) are market-value shares and sum to 1.
- \(E[r_p] = w_1E[r_1] + w_2E[r_2]\): a weighted average.
- \(\Var(r_p) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2\). Equivalently, sum the cells of the weighted covariance table.
- If \(\rho < 1\), the portfolio SD is below the weighted average of SDs: diversification reduces risk at no cost in expected return. (Whether a mix beats the *safer* asset: compute and compare.) If \(\rho = -1\), the mix \(w_1 = \sigma_2/(\sigma_1+\sigma_2)\) is riskless.
- Target return: \(w_1 = (\bar\mu - E[r_2])/(E[r_1]-E[r_2])\).
:::
