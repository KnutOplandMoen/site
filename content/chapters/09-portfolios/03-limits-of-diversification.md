---
title: 'Many Assets and the Limits of Diversification'
summary: 'With many stocks, the variance terms wash out and the average covariance remains. That leftover is systematic risk, and no amount of diversification removes it.'
slides: 'L11 s.73–80, 95–98 (optional); L20 s.25'
minutes: 25
---

::: motivation
If two stocks already lower risk, do 500 stocks remove it completely? Index investors hold thousands of stocks, yet the index still falls sharply in a crash such as 2008. Before the crisis, banks also believed that pooling thousands of mortgages into mortgage-backed securities had "diversified away" default risk. They found out otherwise when house prices fell **everywhere at once**. This section shows exactly how much risk diversification can remove and what is left. The leftover risk is the reason [the CAPM](/ch/capm/) prices beta, not volatility.
:::

## Portfolios of N assets

The two-asset formulas generalize directly (L11 s.73–74). With weights \(w_1, \dots, w_N\) summing to 1:

::: formula N-asset portfolio
\[ E[r_p] = \sum_{i=1}^{N} w_i\,E[r_i] \qquad\qquad \sigma_p^2 = \sum_{i=1}^{N}\sum_{j=1}^{N} w_i w_j \Cov(r_i, r_j) = \sum_{i=1}^{N}\sum_{j=1}^{N} w_i w_j \sigma_{ij} \]
with \(\sigma_{ii} = \sigma_i^2\) (an asset's covariance with itself is its variance) and \(\sigma_{ij} = \rho_{ij}\sigma_i\sigma_j\).
:::

The mean is still easy. The variance is "much less straightforward" (L11 s.73). It needs **every** pairwise covariance. The weighted covariance table now has \(N \times N\) cells:

| Weighted | \(w_1r_1\) | \(w_2r_2\) | \(\cdots\) | \(w_Nr_N\) |
|---|---:|---:|---:|---:|
| \(w_1r_1\) | \(w_1^2\sigma_1^2\) | \(w_1w_2\sigma_{12}\) | \(\cdots\) | \(w_1w_N\sigma_{1N}\) |
| \(w_2r_2\) | \(w_1w_2\sigma_{12}\) | \(w_2^2\sigma_2^2\) | \(\cdots\) | \(w_2w_N\sigma_{2N}\) |
| \(\vdots\) | \(\vdots\) | \(\vdots\) | \(\ddots\) | \(\vdots\) |
| \(w_Nr_N\) | \(w_1w_N\sigma_{1N}\) | \(w_2w_N\sigma_{2N}\) | \(\cdots\) | \(w_N^2\sigma_N^2\) |

**Portfolio variance = sum of all \(N^2\) cells.** Of these, \(N\) are variance terms (the diagonal) and \(N^2 - N\) are covariance terms (off-diagonal). Each pair appears twice, so there are \(N(N-1)/2\) *distinct* covariances to estimate. For 500 stocks that is 500 variances and 124,750 covariances: "be careful: many terms to estimate…" (L11 s.74).

For three assets (L11 s.86):

\[ \Var(r_p) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + w_3^2\sigma_3^2 + 2w_1w_2\sigma_{12} + 2w_1w_3\sigma_{13} + 2w_2w_3\sigma_{23} . \]

:::: example A three-asset portfolio
Weights 50% / 30% / 20%; expected returns 8% / 12% / 16%; SDs 20% / 30% / 40%; correlations \(\rho_{12} = 0.5\), \(\rho_{13} = 0.2\), \(\rho_{23} = 0\). Find \(E[r_p]\) and \(\sigma_p\).

::: solution
\(E[r_p] = 0.5(8\%) + 0.3(12\%) + 0.2(16\%) = 4\% + 3.6\% + 3.2\% = 10.8\%\).

Weighted covariance table (decimals):

| | \(0.5r_1\) | \(0.3r_2\) | \(0.2r_3\) |
|---|---:|---:|---:|
| \(0.5r_1\) | \(0.25(0.04) = 0.0100\) | \(0.15(0.5)(0.2)(0.3) = 0.0045\) | \(0.10(0.2)(0.2)(0.4) = 0.0016\) |
| \(0.3r_2\) | 0.0045 | \(0.09(0.09) = 0.0081\) | 0 |
| \(0.2r_3\) | 0.0016 | 0 | \(0.04(0.16) = 0.0064\) |

Sum: \(0.0100 + 0.0081 + 0.0064 + 2(0.0045 + 0.0016 + 0) = 0.0367\), so \(\sigma_p = \sqrt{0.0367} = 19.16\%\). That is barely more than the least risky asset (20%), with an expected return of 10.8% instead of 8%.
:::
::::

<div data-q="portfolios-limits-of-diversification-09"></div>

## The equally weighted portfolio: where diversification stops

To see what happens as \(N\) grows, the lecture uses the simplest portfolio: \(n\) assets with weight \(1/n\) each (L11 s.77–78). Split the double sum into the diagonal (\(i = j\)) and the off-diagonal (\(i \ne j\)):

\[ \sigma_p^2 = \sum_{i=1}^{n}\Big(\frac{1}{n}\Big)^2\sigma_i^2 + \sum_{i=1}^{n}\sum_{j\ne i}\Big(\frac{1}{n}\Big)^2\sigma_{ij} = \frac{1}{n}\underbrace{\Big(\frac{1}{n}\sum_{i}\sigma_i^2\Big)}_{\text{average variance}} + \frac{n^2-n}{n^2}\underbrace{\Big(\frac{1}{n^2-n}\sum_{i}\sum_{j\ne i}\sigma_{ij}\Big)}_{\text{average covariance}} . \]

::: formula Equally weighted portfolio of n assets
\[ \sigma_p^2 = \frac{1}{n}\,\overline{\Var} + \Big(1 - \frac{1}{n}\Big)\overline{\Cov} \;\xrightarrow{\;n\to\infty\;}\; \overline{\Cov} \]
\(\overline{\Var}\): average variance of the individual assets; \(\overline{\Cov}\): average covariance across all distinct pairs. The expected return is the simple average \(\frac{1}{n}\sum E[r_i]\).
:::

As \(n\) grows:

- the **variance term** \(\frac{1}{n}\overline{\Var}\) goes to zero. Each stock's own ups and downs are diluted to nothing;
- the **covariance term** goes to \(\overline{\Cov}\). Covariances are \(n^2 - n\) of the \(n^2\) cells, so they dominate the table.

**The risk of a well-diversified portfolio is the average covariance**, not the average variance. The lower the average covariance, the bigger the benefit of diversification. If the average covariance is positive, as it is for stocks, the portfolio's risk never reaches zero.

::: example Identical stocks (the simulation on L11 s.75)
Suppose every stock has \(\sigma = 40\%\) and every pair has \(\rho = 0.3\). Then \(\overline{\Var} = 0.16\) and \(\overline{\Cov} = 0.3 \times 0.16 = 0.048\), so
\[ \sigma_p^2 = \sigma^2\Big[\frac{1}{n} + \Big(1 - \frac{1}{n}\Big)\rho\Big] . \]

| n | 1 | 2 | 5 | 10 | 30 | 100 | ∞ |
|---|---:|---:|---:|---:|---:|---:|---:|
| \(\sigma_p\) | 40.00% | 32.25% | 26.53% | 24.33% | 22.74% | 22.16% | 21.91% |

The floor is \(\sqrt{\rho}\,\sigma = \sqrt{0.048} = 21.91\%\). Most of the achievable reduction comes from the first 10–20 stocks. After that, each extra stock helps less and less.
:::

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img">
<line class="grid" x1="56" x2="620" y1="256.0" y2="256.0"/><text x="50" y="260.0" text-anchor="end">0%</text>
<line class="grid" x1="56" x2="620" y1="198.9" y2="198.9"/><text x="50" y="202.9" text-anchor="end">10%</text>
<line class="grid" x1="56" x2="620" y1="141.7" y2="141.7"/><text x="50" y="145.7" text-anchor="end">20%</text>
<line class="grid" x1="56" x2="620" y1="84.6" y2="84.6"/><text x="50" y="88.6" text-anchor="end">30%</text>
<line class="grid" x1="56" x2="620" y1="27.4" y2="27.4"/><text x="50" y="31.4" text-anchor="end">40%</text>
<text x="70.1" y="272" text-anchor="middle">1</text>
<text x="126.5" y="272" text-anchor="middle">5</text>
<text x="197.0" y="272" text-anchor="middle">10</text>
<text x="338.0" y="272" text-anchor="middle">20</text>
<text x="479.0" y="272" text-anchor="middle">30</text>
<text x="620.0" y="272" text-anchor="middle">40</text>
<line class="axis" x1="56" x2="620" y1="256" y2="256"/><line class="axis" x1="56" x2="56" y1="16" y2="256"/>
<text x="338" y="294" text-anchor="middle">Number of stocks n (equally weighted)</text><text x="14" y="136" text-anchor="middle" transform="rotate(-90 14 136)">Portfolio SD</text>
<path class="muted" d="M70.1 27.4 L620.0 27.4"/>
<path class="s4" d="M70.1 130.8 L620.0 130.8"/>
<path class="s1" d="M70.1 27.4 L84.2 71.7 L98.3 89.1 L112.4 98.5 L126.5 104.4 L140.6 108.5 L154.7 111.4 L168.8 113.7 L182.9 115.5 L197.0 117.0 L211.1 118.2 L225.2 119.2 L239.3 120.0 L253.4 120.8 L267.5 121.4 L281.6 122.0 L295.7 122.5 L309.8 122.9 L323.9 123.3 L338.0 123.7 L352.1 124.0 L366.2 124.3 L380.3 124.6 L394.4 124.9 L408.5 125.1 L422.6 125.3 L436.7 125.5 L450.8 125.7 L464.9 125.9 L479.0 126.0 L493.1 126.2 L507.2 126.3 L521.3 126.5 L535.4 126.6 L549.5 126.7 L563.6 126.8 L577.7 126.9 L591.8 127.0 L605.9 127.1 L620.0 127.2"/>
<circle class="f1" cx="70.1" cy="27.4" r="3.5"/>
<circle class="f1" cx="84.2" cy="71.7" r="3.5"/>
<circle class="f1" cx="126.5" cy="104.4" r="3.5"/>
<circle class="f1" cx="197.0" cy="117.0" r="3.5"/>
<circle class="f1" cx="479.0" cy="126.0" r="3.5"/>
<text x="338.0" y="38.9" text-anchor="middle">Total risk of a typical stock (σ = 40%)</text>
<text x="366.2" y="78.9" text-anchor="middle">Diversifiable (idiosyncratic) risk</text>
<text x="366.2" y="150.3" text-anchor="middle">Floor = √(average covariance) = 21.9%: systematic risk</text>
</svg>
<figcaption>Equally weighted portfolios of identical stocks (σ = 40%, ρ = 0.3). Risk falls quickly at first, then levels off at the systematic-risk floor, the square root of the average covariance (cf. L11 s.76 and s.78).</figcaption>
</figure>

<div data-q="portfolios-limits-of-diversification-03"></div>

<div data-widget="portfolios-diversification" data-title="How many stocks do you need?"></div>

## Systematic vs idiosyncratic risk

The floor in the figure divides risk into two kinds (L11 s.76):

::: definition Two kinds of risk
- **Idiosyncratic risk** (also called *firm-specific*, *diversifiable* or *unsystematic* risk) is news that affects one firm: a failed drug trial, a factory fire, a CEO scandal, a lost lawsuit. These shocks are unrelated across firms. In a large portfolio, good and bad surprises cancel out, so this risk can be **diversified away at no cost**.
- **Systematic risk** (also called *market*, *common* or *non-diversifiable* risk) comes from factors that hit **many firms at once**. The lecture lists the **business cycle, inflation, volatility (uncertainty) shocks, credit conditions and liquidity**. These shocks create the positive covariances between stocks, so they survive any amount of diversification.
:::

The average covariance in the formula measures systematic risk. The average variance minus the average covariance measures the part that is idiosyncratic. For one typical stock, the fraction of its variance that diversification can remove is \(1 - \overline{\Cov}/\overline{\Var}\). With identical stocks that is \(1 - \rho\). In the example above, 70% of a single stock's variance is idiosyncratic.

::: intuition Why this matters for pricing
Investors can get rid of idiosyncratic risk for free by holding many stocks. So the market won't pay them for bearing it. **Only systematic risk should earn a risk premium.** That is the sunglasses/umbrella lesson of [Diversification I](/ch/risk-statistics/why-diversify/) in general form, and it is the starting point of the [CAPM](/ch/capm/capm-sml/). There, a stock's systematic risk is measured by its beta, and its idiosyncratic risk earns nothing.
:::

## Problem Set 3-2: an equally weighted portfolio of four stocks

:::: example Four stocks, equal weights (PSet 3-2 Q1–2)
| Stock | \(E[r]\) | \(\sigma\) |
|---|---:|---:|
| A | 11% | 25% |
| B | 14.5% | 35% |
| C | 9% | 30% |
| D | 11.5% | 32% |

Correlations: AB 0.30, AC 0.15, AD 0.40, BC 0.45, BD 0.20, CD 0.25. Compute the expected return and SD of the equally weighted portfolio.

::: solution
**Expected return:** \((11 + 14.5 + 9 + 11.5)/4 = 11.5\%\).

**Variances** (diagonal): 0.0625, 0.1225, 0.0900, 0.1024. Their sum is 0.3774.

**Covariances** \(\rho_{ij}\sigma_i\sigma_j\): AB \(= 0.3(0.25)(0.35) = 0.02625\); AC \(= 0.01125\); AD \(= 0.032\); BC \(= 0.04725\); BD \(= 0.0224\); CD \(= 0.024\). Their sum is 0.16315. Each appears twice in the table.

Every cell carries the factor \(w_iw_j = 1/16\):
\[ \sigma_p^2 = \frac{0.3774 + 2(0.16315)}{16} = \frac{0.7037}{16} = 0.04398, \qquad \sigma_p = 20.97\% . \]

**Check with the formula.** \(\overline{\Var} = 0.3774/4 = 0.09435\) and \(\overline{\Cov} = 0.3263/12 = 0.02719\):
\(\frac14(0.09435) + \frac34(0.02719) = 0.04398\). ✓

**Interpretation.** The average stock has an SD of 30.5%. The portfolio's is 20.97%, with the same 11.5% average expected return. Even with only four stocks, the covariance cells already contribute 46% of the portfolio variance.
:::
::::

<div data-q="portfolios-limits-of-diversification-08"></div>

## International diversification and other limits

- **International markets** (L11 s.79): correlations of international bond markets were near zero before 1985 but are around 0.7 today, and international stock-market correlations are around 0.6–0.8. Integrated markets share the same global shocks, so going abroad diversifies **less** than it used to.
- **Systematic shocks hit everything at once.** The 2008 house-price drop was systematic (L11 optional MBS slides), so pooling mortgages did not diversify it away. (A general observation, not on the slides: correlations tend to rise in crises, exactly when diversification is needed most.)

::: note Optional material (L11 s.95–98), not tested
**Mortgage-backed securities.** An MBS pools thousands of mortgages so that individual defaults diversify away. In 2007–08 house prices fell nationwide. Defaults turned out to be highly *correlated* (systematic housing risk), so the pools did not behave like diversified portfolios. MBS defaulted or lost value, which hit Bear Stearns, Lehman, AIG, Fannie Mae and Freddie Mac.

**The cancer megafund (Fagnan, Lo and Stein 2013).** A single drug project costs $200M, pays off with 5% probability after 10 years, and has an expected return of 11.9% with an SD of 423%. Nobody wants to finance that alone. With 150 **independent** projects (\(\rho = 0\)), the formula above gives \(\sigma_p = \sigma/\sqrt{n} \approx 423\%/\sqrt{150} \approx 34.5\%\) (the slide shows 34.6%). Same expected return, a fraction of the risk, and the fund becomes financeable. Independence matters: with zero covariance there is no floor.
:::

::: pitfall Common mistakes
- **"Enough stocks eliminate all risk."** Only if the average covariance is zero. For stocks it is positive, so risk levels off at systematic risk.
- **Average covariance ≠ average correlation.** The floor for variance is \(\overline{\Cov}\). With identical stocks that is \(\rho\sigma^2\), and the SD floor is \(\sigma\sqrt{\rho}\), not \(\rho\sigma\).
- **Diversification does not lower expected return.** Equal weighting gives the average expected return, but the risk falls much faster than the simple average of SDs.
- **Counting cells.** \(N^2\) cells, \(N\) variances, \(N^2 - N\) covariance cells, \(N(N-1)/2\) distinct pairs.
:::

::: exam How this is tested
The L20 review lists "systematic vs idiosyncratic risk" and "diversification reduces non-systematic risk" as core content. Expect True/False items: the risk of a large portfolio approaches the average covariance; idiosyncratic risk is not rewarded; adding stocks can't remove market risk. You may also get a three- or four-asset variance computed with the covariance table (PSet 3-2 style), or an equally weighted portfolio with given average variance and covariance. Classifying risks (fire, lawsuit vs recession, inflation) is a common short question.
:::

::: recap
- \(\sigma_p^2 = \sum_i\sum_j w_iw_j\sigma_{ij}\): the sum of all \(N^2\) cells of the weighted covariance table (\(N\) variances, \(N^2-N\) covariance cells).
- Equal weights: \(\sigma_p^2 = \frac1n\overline{\Var} + (1-\frac1n)\overline{\Cov} \to \overline{\Cov}\).
- Idiosyncratic (firm-specific) risk diversifies away. Systematic (market) risk from the business cycle, inflation, volatility, credit and liquidity does not.
- With identical stocks the SD floor is \(\sigma\sqrt{\rho}\). Most of the benefit comes from the first 10–20 stocks.
- Only systematic risk should be priced, which leads to the CAPM.
:::
