---
title: 'Covariance, Correlation and Beta'
summary: 'Measure how two returns move together (covariance), rescale it to a unit-free number between −1 and 1 (correlation) or to a slope (beta), and compute all three from a scenario table or from data.'
slides: 'L10 s.46–53; L20 s.24'
minutes: 25
---

::: motivation
Section 1 ended with a puzzle: SGS and URU were each very risky, yet together riskless, because they moved in **opposite**
directions. The lecture calls measuring the relationship *between* assets "just as important (if not more!)" than measuring each
asset's own risk (L10 s.46). Portfolio risk, the CAPM, the cost of capital and hedging all run on three numbers: **covariance**,
**correlation** and **beta**. This section defines them, shows how to compute them from a scenario table (a classic exam
problem) and from data, and explains how to read them.
:::

## Building the intuition: do the deviations line up?

Take two returns, \(r_i\) and \(r_j\). In each scenario (or each period), look at their **deviations from their own means**:

- If \(r_i\) tends to be **above** its mean when \(r_j\) is above its mean (and below when \(r_j\) is below), the product
  \((r_i - \bar r_i)(r_j - \bar r_j)\) is mostly **positive**.
- If they move in opposite directions, the product is mostly **negative**.
- If there is no systematic pattern, positive and negative products roughly cancel.

Averaging these products gives the covariance.

<figure class="fig">
<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Quadrants of deviation products">
  <rect class="soft1" x="330" y="20" width="250" height="100"/>
  <rect class="soft1" x="70" y="125" width="255" height="100"/>
  <rect class="soft2" x="70" y="20" width="255" height="100"/>
  <rect class="soft2" x="330" y="125" width="250" height="100"/>
  <line class="axis" x1="60" y1="122" x2="590" y2="122"/>
  <line class="axis" x1="327" y1="15" x2="327" y2="235"/>
  <text x="455" y="60" text-anchor="middle">both above their means</text>
  <text x="455" y="80" text-anchor="middle">product &gt; 0</text>
  <text x="197" y="165" text-anchor="middle">both below their means</text>
  <text x="197" y="185" text-anchor="middle">product &gt; 0</text>
  <text x="197" y="60" text-anchor="middle">rᵢ above its mean, rⱼ below</text>
  <text x="197" y="80" text-anchor="middle">product &lt; 0</text>
  <text x="455" y="165" text-anchor="middle">rᵢ below its mean, rⱼ above</text>
  <text x="455" y="185" text-anchor="middle">product &lt; 0</text>
  <text x="596" y="126">rⱼ</text>
  <text x="333" y="14">rᵢ</text>
</svg>
<figcaption>Covariance is the (probability-weighted) average of the deviation products. Points in the green quadrants push it up,
points in the gold quadrants push it down.</figcaption>
</figure>

## Covariance

::: definition Covariance
\[ \sigma_{ij} = \Cov(r_i, r_j) = \E\big[(r_i - \bar r_i)(r_j - \bar r_j)\big] \]
Positive if the two returns tend to move in the **same** direction, negative if they tend to move in **opposite** directions (L10 s.46).
:::

::: formula Computing covariance
**Scenario table** (probabilities \(p_s\)):
\[ \Cov(r_i, r_j) = \sum_{s} p_s\, (r_{i,s} - \bar r_i)(r_{j,s} - \bar r_j) \]
**Historical sample** (\(T\) observations, same convention as the sample variance, Excel COVARIANCE.S):
\[ \widehat{\Cov}(r_i, r_j) = \frac{1}{T-1}\sum_{t=1}^{T} (r_{i,t} - \bar r_i)(r_{j,t} - \bar r_j) \]
Returns in decimals; covariance is in "decimal squared" units, like a variance.
:::

::: note Variance is a covariance
\(\Var(r_i) = \Cov(r_i, r_i)\): the covariance of a return with itself (L10 s.46). Set \(j = i\) in the formula and you get
\(\sum_s p_s (r_{i,s} - \bar r_i)^2\).
:::

The trouble with covariance is its **units**. A covariance of 0.005 could be a strong relation between two calm series or a weak one
between two wild series. That is why the lecture introduces two rescaled versions: "correlation and beta measure the same thing as
covariance but with helpful scaling" (L10 s.46).

## Correlation: covariance on a −1 to +1 scale

::: definition Correlation
\[ \rho_{ij} = \Corr(r_i, r_j) = \frac{\Cov(r_i, r_j)}{\sigma_i\, \sigma_j}, \qquad -1 \le \rho_{ij} \le 1 \]
- \(\rho = +1\): perfect positive (linear) co-movement; \(\rho = -1\): perfect negative (SGS and URU);
- \(\rho = 0\): no **linear** relation.
- Unit-free, so correlations of different pairs can be compared directly.
:::

The lecture's simulated scatter plots (L10 s.47) show the shapes: \(\rho = -0.5\) is a cloud tilted downward, \(\rho = 0\) a round
cloud, \(\rho = 0.5\) a cloud tilted upward, \(\rho = 0.8\) a tight cigar. Play with it here:

<div data-widget="risk-statistics-scatter" data-title="Scatter: correlation, covariance and beta"></div>

### Real-world correlations

Correlations between US asset classes (L10 s.47):

| | Inflation | T-bills | Gov. bonds | Corp. bonds | S&P 500 |
|---|---:|---:|---:|---:|---:|
| Inflation | 1.00 | 0.42 | 0.05 | −0.06 | 0.01 |
| T-bills | | 1.00 | 0.51 | 0.20 | −0.02 |
| US gov. bonds | | | 1.00 | 0.71 | −0.02 |
| US corp. bonds | | | | 1.00 | 0.36 |
| S&P 500 | | | | | 1.00 |

Reading it:
- **Government and corporate bonds** move together strongly (0.71): both are hit by changes in interest rates.
- **T-bill rates track inflation** (0.42): short rates adjust as inflation changes.
- **Stocks are nearly uncorrelated with government bonds and T-bills** (−0.02), and only moderately correlated with corporate bonds
  (0.36, since corporate bonds carry some default risk that rises in bad times). This is why stocks-plus-bonds portfolios diversify well.

<div data-q="risk-statistics-covariance-beta-14"></div>

## Beta: covariance as a slope

::: definition Beta
\[ \beta_{ij} = \frac{\Cov(r_i, r_j)}{\sigma_j^2} = \frac{\Cov(r_i, r_j)}{\Var(r_j)} \]
"When \(r_j\) increases by 1%, \(r_i\) increases by \(\beta_{ij}\)% on average" (L10 s.46). Beta is the **slope** of the best-fit
line through the scatter plot of \(r_i\) (vertical axis) against \(r_j\) (horizontal axis): "slope of the scatter plot gives the
beta" (L10 s.47).
:::

Notice the **order**: \(\beta_{ij}\) divides by the variance of \(j\), the variable on the horizontal axis. Beta is not symmetric:
\(\beta_{ij} \neq \beta_{ji}\) unless the two variances are equal. In the CAPM chapter \(j\) will be the market portfolio, and
\(\beta_i = \Cov(r_i, r_M)/\Var(r_M)\) will be *the* measure of an asset's systematic risk. Here it is simply a statistic.

::: formula How the three are linked
\[ \Cov(r_i, r_j) = \rho_{ij}\,\sigma_i\,\sigma_j \qquad\qquad \beta_{ij} = \frac{\Cov(r_i, r_j)}{\sigma_j^2} = \rho_{ij}\,\frac{\sigma_i}{\sigma_j} \]
- Correlation says **how tightly** the points hug a line; beta says **how steep** the line is.
- A high-volatility stock can have a large beta with a modest correlation, and a low-volatility one a small beta with a high correlation.
- Beta and correlation always have the **same sign** as the covariance.
:::

<div data-q="risk-statistics-covariance-beta-05"></div>

:::: example Same correlation, different betas
Stocks A and B both have correlation 0.5 with the market. The market's volatility is 20%; A's is 40%, B's is 10%. Find each stock's
covariance with the market and its beta.

::: solution
\[ \Cov_{A,M} = 0.5 \times 0.40 \times 0.20 = 0.04, \qquad \beta_A = \frac{0.04}{0.20^2} = 1.0 \]
\[ \Cov_{B,M} = 0.5 \times 0.10 \times 0.20 = 0.01, \qquad \beta_B = \frac{0.01}{0.04} = 0.25 \]
Check with \(\beta = \rho\,\sigma_i/\sigma_M\): \(0.5 \times 0.40/0.20 = 1.0\) and \(0.5 \times 0.10/0.20 = 0.25\). Same correlation,
betas four times apart: A's swings are bigger, so for each 1% market move A moves 1% on average, B only 0.25%.
:::
::::

::: note Beyond the course: the two betas of a pair
Since \(\beta_{ij} = \Cov/\sigma_j^2\) and \(\beta_{ji} = \Cov/\sigma_i^2\), multiplying them gives \(\Cov^2/(\sigma_i^2\sigma_j^2) = \rho_{ij}^2\).
A neat check, but not a course formula and never needed in the questions. To convert between the statistics, use
\(\beta_{ij} = \rho_{ij}\,\sigma_i/\sigma_j\).
:::

## The lecture's example: GDP growth and the S&P 500 (L10 s.49–52)

Three scenarios for the next 12 months:

| Scenario | Probability | GDP growth | S&P 500 return |
|---|---:|---:|---:|
| A (bad recession) | 10% | −10% | −40% |
| B (slow growth) | 60% | 1% | 0% |
| C (high growth) | 30% | 5% | 5% |

Find the expected S&P 500 return, its variance and SD, and the covariance, correlation and beta between GDP growth and the S&P 500.

:::: example Full solution, step by step
Use the scenario calculator right after this example (two-asset mode, GDP preset) to check each line.

::: solution
**Step 1: means.**
\[ \E[r_{S\&P}] = 0.1(-40\%) + 0.6(0\%) + 0.3(5\%) = -4\% + 0 + 1.5\% = -2.5\% \]
\[ \E[g] = 0.1(-10\%) + 0.6(1\%) + 0.3(5\%) = 1.1\% \quad\text{(from the previous section)} \]

**Step 2: deviations** (decimals).

| Scenario | \(p\) | \(g - \bar g\) | \(r - \bar r\) | \(p (r - \bar r)^2\) | \(p (g - \bar g)(r - \bar r)\) |
|---|---:|---:|---:|---:|---:|
| A | 0.1 | −0.111 | −0.375 | 0.0140625 | 0.0041625 |
| B | 0.6 | −0.001 | 0.025 | 0.000375 | −0.000015 |
| C | 0.3 | 0.039 | 0.075 | 0.0016875 | 0.0008775 |
| **Sum** | | | | **0.016125** | **0.005025** |

**Step 3: S&P 500 variance and SD.** \(\sigma^2_{S\&P} = 0.016125\), \(\sigma_{S\&P} = \sqrt{0.016125} = 12.7\%\).
(GDP: \(\sigma^2_{GDP} = 0.00169\), \(\sigma_{GDP} = 4.1\%\).)

**Step 4: covariance.** \(\Cov(GDP, S\&P) = 0.005025\). Positive: stocks do well when the economy does well.

**Step 5: correlation.**
\[ \Corr(GDP, S\&P) = \frac{0.005025}{0.041 \times 0.127} = 0.96 \]
(0.963 with unrounded SDs). Almost perfectly positively correlated **in this model**.

**Step 6: beta** (slide's definition, \(j\) = S&P 500):
\[ \beta_{GDP,\,S\&P} = \frac{\Cov(GDP, S\&P)}{\sigma^2_{S\&P}} = \frac{0.005025}{0.016125} = 0.31 \]
When the S&P 500 return is 1 percentage point higher, GDP growth is on average 0.31 points higher.

The reverse slope, the beta of the S&P 500 **on** GDP growth, divides by GDP's variance instead:
\(\beta_{S\&P,\,GDP} = 0.005025/0.00169 = 2.97\). Stocks move about 3 points per point of GDP growth. Check with \(\beta = \rho\,\sigma_i/\sigma_j\):
\(0.963 \times 12.7/4.11 = 2.97\) ✓ and \(0.963 \times 4.11/12.7 = 0.31\) ✓.
:::
::::

<div data-widget="risk-statistics-scenario" data-assets="2" data-preset="gdp" data-title="Two-asset scenario table: covariance, correlation, beta"></div>

::: note Slide typo (L10 s.52)
The slide writes the beta as \(0.005025 / 0.0016125 = 0.31\). The denominator should be \(\sigma^2_{S\&P} = 0.016125\) (one zero
fewer); \(0.005025/0.016125 = 0.31\) is the correct result, so only the printed denominator is off.
:::

**Model vs reality.** The slide asks how 0.96 compares with history: the historically observed correlation between annual GDP growth
and stock returns is only about **0.14** (yearly data over roughly 100 years). The three-scenario model makes stocks and the economy
move in lockstep. In reality stock prices react to news *before* GDP moves, and many other forces drive both. A simple scenario
model can badly overstate co-movement.

<div data-q="risk-statistics-covariance-beta-10"></div>

## From data: sample covariance, correlation and beta

With historical returns we use the same \(T - 1\) convention as for the sample variance.

:::: example Estimating a stock's beta from five years of data
| Year | Market | Stock |
|---|---:|---:|
| 1 | 10% | 14% |
| 2 | −5% | −10% |
| 3 | 15% | 20% |
| 4 | 20% | 30% |
| 5 | 10% | 6% |

Estimate the covariance, the stock's beta with respect to the market, and the correlation.

::: solution
Means: market \(\bar r_M = 50/5 = 10\%\); stock \(\bar r_i = 60/5 = 12\%\).

| Year | \(r_M - \bar r_M\) | \(r_i - \bar r_i\) | product | \((r_M - \bar r_M)^2\) | \((r_i - \bar r_i)^2\) |
|---|---:|---:|---:|---:|---:|
| 1 | 0.00 | 0.02 | 0.0000 | 0.0000 | 0.0004 |
| 2 | −0.15 | −0.22 | 0.0330 | 0.0225 | 0.0484 |
| 3 | 0.05 | 0.08 | 0.0040 | 0.0025 | 0.0064 |
| 4 | 0.10 | 0.18 | 0.0180 | 0.0100 | 0.0324 |
| 5 | 0.00 | −0.06 | 0.0000 | 0.0000 | 0.0036 |
| **Sum** | | | **0.0550** | **0.0350** | **0.0912** |

Divide each sum by \(T - 1 = 4\): \(\widehat{\Cov} = 0.01375\), \(\hat\sigma_M^2 = 0.00875\), \(\hat\sigma_i^2 = 0.0228\).
\[ \hat\beta_{i,M} = \frac{0.01375}{0.00875} = 1.57, \qquad \hat\rho = \frac{0.01375}{\sqrt{0.00875}\sqrt{0.0228}} = \frac{0.01375}{0.0935 \times 0.1510} = 0.97. \]
The stock moves about 1.57% for every 1% move of the market, and the points lie very close to a line.

Note: the \(T - 1\) (or \(T\)) cancels in beta and correlation, since numerator and denominator are divided by the same number, so
\(\hat\beta = 0.0550/0.0350\) directly. It matters only for the covariance and variances themselves. This beta is also exactly
the slope that Excel's SLOPE function (a regression of the stock on the market) would return.
:::
::::

<div data-q="risk-statistics-covariance-beta-17"></div>

## Correlation across time: autocorrelation

The same tool can compare a series with **its own past**. **Autocorrelation** is \(\Corr(r_{t}, r_{t+1})\): does this period's return
predict the next one? (L10 s.48)

| Series (monthly, CRSP) | Autocorrelation |
|---|---:|
| Inflation | 0.48 |
| Treasury bills | 0.97 |
| US gov. bonds (10 yr) | 0.05 |
| US corp. bonds (AAA) | 0.12 |
| S&P 500 | 0.14 |

- **T-bill rates (0.97)** are extremely persistent: this month's rate is an excellent guess for next month's.
- **Inflation (0.48)** is fairly persistent.
- **Bond and stock returns** have small autocorrelations. For the S&P 500, 0.14 is slightly positive (a hint of momentum) but
  essentially zero in practical terms: the scatter of this month vs next month is a round cloud. "Hard to use today's return to predict
  future returns."

So asset returns are often correlated **with each other**, but mostly **uncorrelated across time**: that is the summary of L10.

::: pitfall
- **Reversing beta.** \(\beta_{ij}\) divides by the variance of \(j\) (the horizontal-axis variable). \(\beta_{GDP,S\&P} = 0.31\) is not
  the same as \(\beta_{S\&P,GDP} = 2.97\).
- **Comparing covariances across pairs.** A larger covariance does not mean a stronger relation; compare correlations.
- **Equating high correlation with high beta.** Beta \(= \rho\,\sigma_i/\sigma_j\) also scales with relative volatility.
- **Dividing by \(\sigma_i \sigma_j\) for beta or by \(\sigma_j^2\) for correlation.** Correlation uses both SDs; beta uses the variance of the
  explanatory variable.
- **Reading \(\rho = 0\) as "independent."** Zero correlation means no *linear* relation.
- **Rounding too early.** Corr \(= 0.005025/(0.041 \times 0.127) = 0.965\) vs 0.963 unrounded: small differences are fine, but keep 4 significant digits.
:::

::: exam How this shows up on the exam
- The **GDP/S&P-style table**: compute \(\E\), \(\sigma\) for two variables, then Cov, \(\rho\), \(\beta\) (L20 s.24 lists exactly these
  statistics). Past exams use short sub-parts of about 5 points each; show the deviation table.
- **Conversions**: \(\beta\) from \(\rho\) and the two SDs, \(\sigma_i\) from \(\beta\), \(\rho\) and \(\sigma_M\), or \(\beta\) from a covariance matrix
  (Problem Set 3-3: \(\beta_A = \Cov_{A,M}/\Var_M\)).
- **T/F / interpretation**: what a correlation of −1 implies for diversification, why the scenario-model correlation (0.96) differs
  from history (0.14), what autocorrelation of 0.14 means for predicting returns.
:::

::: recap
- Covariance \(\sigma_{ij} = \E[(r_i - \bar r_i)(r_j - \bar r_j)]\): sign tells the direction of co-movement; \(\Var(r) = \Cov(r, r)\).
- Correlation \(\rho_{ij} = \sigma_{ij}/(\sigma_i\sigma_j) \in [-1, 1]\): unit-free strength of the linear relation.
- Beta \(\beta_{ij} = \sigma_{ij}/\sigma_j^2 = \rho_{ij}\sigma_i/\sigma_j\): slope of \(r_i\) on \(r_j\); order matters.
- Lecture example: \(\E[r_{S\&P}] = -2.5\%\), \(\sigma = 12.7\%\), Cov \(= 0.005025\), \(\rho = 0.96\), \(\beta_{GDP,S\&P} = 0.31\); historical \(\rho \approx 0.14\).
- With data, use \(T - 1\) for covariance as for variance; it cancels in \(\beta\) and \(\rho\).
- Autocorrelation: T-bills 0.97 (persistent), S&P 500 0.14 (nearly unpredictable).
:::
