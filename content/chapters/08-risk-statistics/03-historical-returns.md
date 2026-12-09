---
title: 'Historical Returns, Sample Statistics and Fat Tails'
summary: 'Estimate mean and volatility from past data (dividing by T − 1), read the long-run record of stocks and bonds, and use the normal distribution, while knowing where it fails.'
slides: 'L10 s.28–45'
minutes: 22
---

::: motivation
In the [previous section](/ch/risk-statistics/return-moments/) someone handed us the scenarios and their probabilities. Real life
rarely does. To say how risky Tesla, IBM or the S&P 500 are, we look at **what they actually did**: decades of monthly or annual
returns. This section covers how to turn a history of returns into estimates of the mean and volatility, what a century of US data
says about risk and return, and how to use (and not over-trust) the normal distribution to describe the range of outcomes.
:::

## Returns are noisy

The lecture shows monthly returns of IBM (1998–2025) and Tesla (2009–2025), and annual S&P 500 returns since 1926 (L10 s.28–30).
All three pictures look like static: months of +20% next to months of −20%, and index years ranging from about −40% to +50%. The
slide's verdict:

> Average annualized return is swamped by noise!

The **noise** is measured by the standard deviation. With a typical stock's volatility far larger than its average return, any
single year (or even a decade) tells you little about the expected return. That is why we need careful statistics, and why we
will eventually need a *model* of expected returns (the CAPM).

## Sample statistics: estimating mean and variance from data

The true moments \(\E[r]\) and \(\sigma^2\) are unknown, so we **estimate** them from a sample of \(T\) realized returns
\(r_1, r_2, \dots, r_T\) (L10 s.31). Each observation gets the same weight, \(1/T\), in place of a scenario probability.

::: formula Sample mean, variance and standard deviation
\[ \hat r = \bar r = \frac{1}{T}\sum_{t=1}^{T} r_t \qquad \text{(Excel: AVERAGE)} \]
\[ \hat\sigma^2 = \frac{1}{T-1}\sum_{t=1}^{T} (r_t - \bar r)^2 \qquad \text{(Excel: VAR.S)} \]
\[ \hat\sigma = \sqrt{\hat\sigma^2} \qquad \text{(Excel: STDEV.S)} \]
- \(T\): number of observations (years, months...). The statistics are in the same frequency as the data: monthly data give a
  monthly mean and monthly volatility.
- **Divide by \(T - 1\), not \(T\)**, for the sample variance. This is the course convention (it matches VAR.S / STDEV.S).
:::

::: intuition Why \(T - 1\)?
We measure deviations from the **sample** mean \(\bar r\), which was itself computed from the same data and sits, by construction,
right in the middle of them. Deviations from \(\bar r\) are therefore slightly smaller on average than deviations from the true
mean would be. Dividing by \(T - 1\) instead of \(T\) corrects that downward bias. (With one observation there is no information about
dispersion at all: \(T - 1 = 0\).) The difference matters for short samples and disappears for long ones.
:::

::: pitfall Scenario tables vs data
- **Scenario table (known probabilities):** weight by \(p_s\), no \(T - 1\): \(\sigma^2 = \sum_s p_s (r_s - \E[r])^2\).
- **Historical sample (equally weighted observations):** \(\hat\sigma^2 = \frac{1}{T-1}\sum_t (r_t - \bar r)^2\).
Do not divide a scenario-table variance by \(n - 1\), and do not use \(1/T\) for a historical sample unless the question says so.
:::

:::: example Five years of returns
A stock returned 18%, −12%, 25%, 9% and 5% in the last five years. Estimate its mean return and volatility.

::: solution
**Mean:** \(\bar r = (18 - 12 + 25 + 9 + 5)/5 = 45/5 = 9\%\).

**Deviations and squares** (in decimals):

| Year | \(r_t\) | \(r_t - \bar r\) | \((r_t - \bar r)^2\) |
|---|---:|---:|---:|
| 1 | 0.18 | 0.09 | 0.0081 |
| 2 | −0.12 | −0.21 | 0.0441 |
| 3 | 0.25 | 0.16 | 0.0256 |
| 4 | 0.09 | 0.00 | 0.0000 |
| 5 | 0.05 | −0.04 | 0.0016 |
| **Sum** | | 0 | **0.0794** |

\[ \hat\sigma^2 = \frac{0.0794}{5 - 1} = 0.01985, \qquad \hat\sigma = \sqrt{0.01985} = 14.09\%. \]
(Dividing by \(T = 5\) would give 0.01588 and 12.60%, too low. The deviations always sum to zero, which is a handy check.)
:::
::::

<div data-q="risk-statistics-historical-returns-02"></div>

## Beyond mean and volatility: median, skewness, kurtosis

Two numbers do not describe every distribution. The lecture names three more (L10 s.32). You need to know what they mean, not
how to compute them.

| Statistic | Question it answers | Reading |
|---|---|---|
| **Median** | What is the middle observation (50% below, 50% above)? | If mean ≫ median, a few large outliers are pulling the mean up. |
| **Skewness** | Is the distribution symmetric? Are things more likely to go badly than well? | **Negative** skew: big losses more likely than big gains. **Positive** skew: big gains more likely than big losses. |
| **Kurtosis** | Does the distribution have fat tails? | **High** kurtosis: extreme outcomes (outliers) are more likely than under a normal distribution. |

Bessembinder's lifetime stock returns ([Section 1](/ch/risk-statistics/why-diversify/)) are an extreme case of **positive skew**:
median far below mean (putting the two s.32 bullets together: outliers pull the mean, and big gains are the outliers). Stock-market crashes are the classic example of **fat tails** and **negative skew** in index returns.

## A century of returns: risk and return go together

The lecture's table of annual US returns since 1926 (L10 s.33). Excess return = mean return minus the mean return on T-bills (3.3%).
L1 s.35 shows a slightly different vintage of this table (e.g. S&P 500 11.8% / 19.5%), used in [chapter 1](/ch/npv/time-value/);
the numbers below are the L10 s.33 version.

| Asset class | Mean | Standard deviation | Excess return over T-bills |
|---|---:|---:|---:|
| Short-term government debt (T-bills) | 3.3% | 3.1% | 0.0% |
| Long-term government bonds | 5.7% | 12.9% | 2.4% |
| Long-term corporate bonds | 6.6% | 8.5% | 3.3% |
| Large stocks | 11.2% | 18.9% | 7.9% |
| S&P 500 | 11.7% | 19.7% | 8.4% |
| Small stocks | 17.4% | 38.2% | 14.1% |

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Mean versus standard deviation of US asset classes since 1926">
  <line class="grid" x1="60" y1="195" x2="620" y2="195"/>
  <line class="grid" x1="60" y1="130" x2="620" y2="130"/>
  <line class="grid" x1="60" y1="65" x2="620" y2="65"/>
  <line class="axis" x1="60" y1="260" x2="620" y2="260"/>
  <line class="axis" x1="60" y1="20" x2="60" y2="260"/>
  <text x="52" y="264" text-anchor="end">0%</text>
  <text x="52" y="199" text-anchor="end">5%</text>
  <text x="52" y="134" text-anchor="end">10%</text>
  <text x="52" y="69" text-anchor="end">15%</text>
  <text x="60" y="276" text-anchor="middle">0%</text>
  <text x="200" y="276" text-anchor="middle">10%</text>
  <text x="340" y="276" text-anchor="middle">20%</text>
  <text x="480" y="276" text-anchor="middle">30%</text>
  <text x="620" y="276" text-anchor="middle">40%</text>
  <text x="340" y="295" text-anchor="middle">Standard deviation (annual)</text>
  <text x="16" y="140" text-anchor="middle" transform="rotate(-90 16 140)">Mean return (annual)</text>
  <circle class="f3" cx="103.4" cy="217.1" r="6"/><text x="112" y="232">T-bills</text>
  <circle class="f3" cx="240.6" cy="185.9" r="6"/><text x="250" y="200">LT gov. bonds</text>
  <circle class="f3" cx="179" cy="174.2" r="6"/><text x="120" y="162">LT corp. bonds</text>
  <circle class="f1" cx="324.6" cy="114.4" r="6"/><text x="250" y="102">Large stocks</text>
  <circle class="f1" cx="335.8" cy="107.9" r="6"/><text x="346" y="112">S&amp;P 500</text>
  <circle class="f4" cx="594.8" cy="33.8" r="6"/><text x="585" y="52" text-anchor="end">Small stocks</text>
</svg>
<figcaption>Annual US returns since 1926 (L10 s.33). Asset classes with higher average returns have higher volatility. Notice the
exception: long-term government bonds were more volatile than corporate bonds yet earned less, a first hint that total volatility
is not exactly what gets rewarded.</figcaption>
</figure>

The lessons:

1. **Higher average return comes with higher volatility** at the level of broad asset classes: T-bills → bonds → large stocks → small
   stocks.
2. **Stocks have earned a large risk premium**: about 8 percentage points per year over T-bills for the S&P 500.
3. **The relation is not perfect.** Long-term government bonds were more volatile than corporate bonds but earned less. Volatility on
   its own is not what investors are paid for; what matters is risk they cannot diversify away (Sections 1 and 4, and the CAPM).
4. **Individual stocks are more volatile than the index** (Pfizer and Genentech vs the S&P 500, L10 s.37–39). In the lecture's words,
   "the higher the volatility, the more jagged the time series."

<div data-q="risk-statistics-historical-returns-23"></div>

## The normal distribution: a ruler for volatility

Many random variables are well approximated by the bell-shaped **normal distribution**, and many are not. It is still a useful way to
translate a standard deviation into a range of likely outcomes (L10 s.40).

::: formula The 68–95–99.7 rule (normal distribution)
If \(r\) is normal with mean \(\bar r\) and standard deviation \(\sigma\):
- about **68%** of outcomes fall within \(\bar r \pm 1\sigma\);
- about **95%** fall within \(\bar r \pm 2\sigma\);
- about **99.7%** fall within \(\bar r \pm 3\sigma\).

By symmetry, the 32% outside \(\pm 1\sigma\) splits into 16% below and 16% above; the 5% outside \(\pm 2\sigma\) splits into 2.5% in each tail.
:::

:::: example S&P 500 ranges from the century table
Annual S&P 500 returns have mean 11.7% and SD 19.7%. If returns were normal, what range covers 68% and 95% of years?

::: solution
- 68%: \(11.7\% \pm 19.7\% = [-8.0\%, \; 31.4\%]\).
- 95%: \(11.7\% \pm 2 \times 19.7\% = [-27.7\%, \; 51.1\%]\).

So in roughly one year out of six (16%) the S&P 500 would return less than −8%, and in one year out of forty (2.5%) less than
−27.7%. The width of these ranges is the "noise" that swamps the average.
:::
::::

### Fat tails: where the normal fails

The lecture fits a normal distribution with the same mean and standard deviation to monthly S&P 500 returns from 1988 to 2024
(L10 s.41–42) and counts how often returns actually fell in each band:

| Band | Normal predicts | S&P 500 actual |
|---|---:|---:|
| within \(\pm 1\sigma\) | 68% | 72.3% |
| within \(\pm 2\sigma\) | 95% | 94.4% |
| within \(\pm 3\sigma\) | 99.7% | 99.3% |
| **beyond** \(\pm 3\sigma\) | 0.3% | **0.7%** |

Two departures, both signs of **fat tails** (high kurtosis):

- More months than predicted are **close to the mean** (a tall, narrow center).
- Extreme months **beyond 3σ happen more than twice as often** as the normal predicts. The extra outliers in the chart are crash months
  on the left (the professor's annotation points at them).

So the normal distribution **understates the probability of extreme events**, especially large losses. Risk measures that assume
normality look reassuring right up to the crash.

Compare the two shapes yourself. The fat-tailed curve below has exactly the same mean and standard deviation as the normal one:

<div data-widget="risk-statistics-tails" data-title="Normal vs fat-tailed returns with the same mean and SD"></div>

<div data-q="risk-statistics-historical-returns-11"></div>

:::: example "Your turn" from the lecture: GDP growth (L10 s.43–45)
Economists see three scenarios for GDP growth over the next 12 months: bad recession (10% chance) −10%; low but positive growth
(60%) 1%; higher growth (30%) 5%. Find the expected growth rate and its standard deviation, and describe the uncertainty using the
normal distribution as an approximation.

::: solution
\[ \E[g] = 0.1(-10\%) + 0.6(1\%) + 0.3(5\%) = -1\% + 0.6\% + 1.5\% = 1.1\% \]
\[ \sigma^2 = 0.1(-0.10 - 0.011)^2 + 0.6(0.01 - 0.011)^2 + 0.3(0.05 - 0.011)^2 = 0.0012321 + 0.0000006 + 0.0004563 = 0.00169 \]
\[ \sigma = \sqrt{0.00169} = 4.1\% \]
Using the normal approximation:
- 68% chance GDP growth is between \(1.1\% - 4.1\% = -3.0\%\) and \(1.1\% + 4.1\% = 5.2\%\);
- 95% chance it is between \(1.1\% - 8.2\% = -7.1\%\) and \(1.1\% + 8.2\% = 9.3\%\).

The slide's caveat: these ranges "aren't quite right" here, because a three-point distribution is not normal. For example, the
true probability of growth below −7.1% is 10% (the recession scenario), not 2.5%. The normal approximation is a convenient way to
*describe* uncertainty, not a fact about the distribution.
:::
::::

::: pitfall
- Using \(1/T\) instead of \(1/(T-1)\) for a sample variance (or the reverse in a scenario table).
- Reading a \(\pm 1\sigma\) range as "the outcome will be in here." It is roughly a 2-in-3 chance, so one year in three falls outside.
- Putting **all** of the 5% outside \(\pm 2\sigma\) in one tail. The chance of falling *below* \(\bar r - 2\sigma\) is only 2.5%.
- Trusting the normal for extreme events. Real returns have **fat tails**: crashes happen more often than a normal distribution
  predicts.
- Confusing **excess return** (mean minus the T-bill mean) with the mean itself when reading the century table.
:::

::: note Beyond the course: why a century of data still leaves the mean uncertain
A standard statistics result says the uncertainty of a sample mean is about \(\sigma/\sqrt{T}\). With \(\sigma \approx 20\%\) per
year and \(T = 25\) years, that is \(\pm 4\%\) around the estimate: as large as half of the equity premium. This is the precise sense in
which "average return is swamped by noise." You will not be asked to compute it.
:::

::: exam How this shows up on the exam
- **Ranges with the normal rule:** "mean 8%, SD 20%: what range covers 95% of outcomes?" or "what is the probability of a return
  below \(\bar r - 1\sigma\)?" (16%).
- **Reading the asset-class table:** compute excess returns, compare risk and return, explain the exceptions.
- **T/F** on fat tails, skewness, or "higher volatility always means higher average return."
- **Sample statistics** from a short series of returns (use \(T - 1\)), often as the first step before covariance and beta.
:::

::: recap
- Realized returns are very noisy; the standard deviation measures that noise.
- Sample mean \(\bar r = \frac1T\sum r_t\); sample variance \(\hat\sigma^2 = \frac{1}{T-1}\sum (r_t - \bar r)^2\) (VAR.S, STDEV.S).
- Median, skewness (asymmetry) and kurtosis (fat tails) describe what mean and SD miss.
- Since 1926: T-bills 3.3% / 3.1%, S&P 500 11.7% / 19.7%, small stocks 17.4% / 38.2% (mean / SD); higher return comes with higher risk, but not perfectly.
- Normal rule 68/95/99.7% within 1/2/3 σ; S&P 500 data show fat tails (0.7% beyond 3σ vs 0.3%).
- GDP example: \(\E = 1.1\%\), \(\sigma = 4.1\%\), 68% range −3.0% to 5.2%, 95% range −7.1% to 9.3% (approximate only).
:::
