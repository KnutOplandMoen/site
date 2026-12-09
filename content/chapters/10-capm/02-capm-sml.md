---
title: 'The CAPM and the Security Market Line'
summary: 'Only market risk is rewarded: an asset''s expected return is the risk-free rate plus its beta times the market risk premium. All assets lie on the SML, and alpha measures any deviation.'
slides: 'L13–14 s.13–26; Recitation 9 Ex. 1–3; PSet 3-3 Q1–5, 3-4 Q1, 3-5; L20 s.26–27'
minutes: 30
---

::: motivation Which stock deserves the higher return?
In the lecture's chart (s.16), Apple has a higher volatility than Meta, yet a lower expected return. A CFO choosing a hurdle rate, or an investor deciding whether a stock is a good deal, needs a rule that says **how much expected return each asset must offer**. The previous section showed that in equilibrium everyone holds the market portfolio. This section turns that into the rule, the **Capital Asset Pricing Model**:

\[ E[r_i] = r_f + \beta_i\,(E[r_m] - r_f). \]

It is still the benchmark that most companies use to set the cost of equity.
:::

## Which risk should be rewarded?

Start from the investor's point of view. Under the CAPM every investor already holds the market portfolio. Ask what happens to *her* risk if she adds a little of stock \(i\).

- The stock's **idiosyncratic** wiggles (a failed drug trial, a CEO scandal) are independent of everything else in her portfolio. In a portfolio of thousands of stocks they average out. They add essentially **nothing** to her portfolio's risk, so she will not pay to avoid them and the stock earns no premium for them. Diversification removes them for free.
- The part of the stock that **moves with the market** does not average out. It adds to the risk she already bears. That risk must be compensated.

The professor's annotation on s.14: **"The rewarded risk is the portion of risk that moves with the market."** The measure of that portion is beta.

::: intuition Costs and benefits of tilting toward a stock (L13–14 s.17)
Imagine moving a small amount of wealth into stock \(i\), financed by borrowing at \(r_f\).
- **Benefit:** you earn the stock's risk premium, \(E[r_i] - r_f\), on that amount.
- **Cost:** your portfolio's variance rises in proportion to the stock's covariance with your portfolio, the market. That cost is **proportional to \(\beta_i\)**.

If some stock offered *more* premium per unit of beta than the others, everyone would tilt toward it and the market would no longer be the best portfolio. In equilibrium the **premium per unit of beta must be the same for every asset**. The market itself has \(\beta = 1\) and premium \(E[r_m] - r_f\), so every asset must satisfy \(\frac{E[r_i]-r_f}{\beta_i} = \frac{E[r_m]-r_f}{1}\). That is the CAPM.
:::

## The CAPM

::: definition Beta
Beta measures an asset's **exposure to systematic (market) risk**, its "quantity of risk":
\[ \beta_i = \frac{\Cov(r_i, r_m)}{\Var(r_m)} = \frac{\Corr(r_i, r_m)\,SD(r_i)}{SD(r_m)} = \rho_{im}\,\frac{\sigma_i}{\sigma_m}. \]
Interpretation (s.15): **when the market return is 1% higher, asset \(i\)'s return is \(\beta_i\)% higher on average.** It captures how the asset comoves with the market. (Beta as a statistic and the regression-slope view are in [covariance and beta](/ch/risk-statistics/covariance-beta/).)
:::

::: formula The Capital Asset Pricing Model (L13–14 s.14)
\[ E[r_i] = r_f + \beta_i \times (E[r_m] - r_f) \]
- \(E[r_i]\): the expected return on asset \(i\). This is the **required return**, the **cost of capital**, the **risk-adjusted discount rate** (three names for the same number, s.15).
- \(r_f\): the risk-free rate (T-bill yield), roughly inflation plus compensation for deferring consumption.
- \(E[r_m] - r_f\): the **market risk premium (MRP)**, the price of one unit of beta.
- \(\beta_i\,(E[r_m] - r_f)\): asset \(i\)'s **risk premium**.
- Annual rates; all three inputs must be in the same units.

Three messages: (1) optimal portfolios are combinations of the market and the risk-free asset; (2) **any** asset's expected return satisfies this equation; (3) the trade-off between expected return and risk (exposure to the market) is **linear**.
:::

Read the formula as "price × quantity": the risk premium = (quantity of systematic risk, \(\beta_i\)) × (price per unit, MRP). Two special cases anchor it (Recitation 9):

| Asset | \(\beta\) | CAPM expected return |
|---|---:|---|
| Risk-free asset | 0 | \(r_f + 0 \times \text{MRP} = r_f\) |
| Market portfolio | 1 | \(r_f + 1 \times \text{MRP} = E[r_m]\) |

### What different betas mean

| Beta | Behaviour | CAPM expected return |
|---|---|---|
| \(\beta > 1\) | amplifies market moves (an "aggressive" stock) | above \(E[r_m]\) |
| \(0 < \beta < 1\) | moves with the market, but less | between \(r_f\) and \(E[r_m]\) |
| \(\beta = 0\) | uncorrelated with the market, **however volatile** | exactly \(r_f\) |
| \(\beta < 0\) | rises when the market falls (insurance) | **below** \(r_f\), possibly negative |

:::: example CAPM "Your turn" (L13–14 s.18–24)
A stock has volatility \(\sigma_i = 25\%\). The market has \(E[r_m] = 10\%\) and \(\sigma_m = 20\%\), and \(r_f = 2\%\). Find the CAPM expected return if the stock's correlation with the market is (A) 0, (B) 0.8, (C&#41; −0.5.

::: solution
Use \(\beta_i = \rho_{im}\,\sigma_i/\sigma_m\) (the helpful fact: \(\Cov(r_i, r_m) = \rho_{im}\sigma_i\sigma_m\)). The MRP is \(10\% - 2\% = 8\%\).

| Case | \(\beta = \rho \times 25/20\) | \(E[r_i] = 2\% + \beta \times 8\%\) |
|---|---:|---:|
| A: \(\rho = 0\) | 0 | 2% |
| B: \(\rho = 0.8\) | 1 | 10% |
| C: \(\rho = -0.5\) | −0.625 | −3% |

**Interpretation.**
- **A:** a stock with 25% volatility earns only the risk-free rate. All of its risk is diversifiable, and **volatility per se is not priced**.
- **B:** it moves one-for-one with the market on average, so it earns the market return. (Its volatility is higher than the market's, 25% vs 20%, but the extra is idiosyncratic.)
- **C:** how can a risky asset have a **negative** expected return? An asset with negative beta provides **insurance**: it pays off when the market is low, when you need money most. Investors accept a low (here negative) expected return for that protection, just as you expect to "lose" on your home-insurance premium.
:::
::::

<div data-q="capm-capm-sml-01"></div>

:::: example Recitation 9, Example 1: CAPM and pricing
Stock ABC has \(\beta = 0.4\), \(r_f = 5\%\), MRP = 6%. (1) What is its CAPM expected return? (2) If \(\sigma_m = 15\%\) and ABC's correlation with the market is 0.3, what is ABC's volatility? (3) You expect ABC to trade at \$150 in one year and it pays no dividend. What should its price be today?

::: solution
1. \(E[r] = 5\% + 0.4 \times 6\% = 7.4\%\).
2. \(\beta = \rho\,\sigma_i/\sigma_m \Rightarrow \sigma_i = \beta\,\sigma_m/\rho = 0.4 \times 15\%/0.3 = 20\%\). The stock is more volatile than the market (20% vs 15%) yet has a low beta, because its correlation is low.
3. The CAPM return is the discount rate: \(P_0 = \frac{E[P_1]}{1 + E[r]} = \frac{150}{1.074} = \$139.66\).
:::
::::

## Portfolio betas

Covariance is linear in portfolio weights, so beta is too (s.25). If \(r_p = w_1 r_1 + \dots + w_n r_n\):
\[ \Cov(r_p, r_m) = w_1\Cov(r_1, r_m) + \dots + w_n\Cov(r_n, r_m) \quad\Longrightarrow\quad \text{divide by } \Var(r_m). \]

::: formula Portfolio beta
\[ \beta_p = w_1\beta_1 + w_2\beta_2 + \dots + w_n\beta_n, \qquad E[r_p] = r_f + \beta_p\,(E[r_m] - r_f) \]
The portfolio beta is the **weighted average of the betas** of the holdings. The weights sum to 1 and can be negative (short or borrowed positions). The risk-free asset has \(\beta = 0\), and the market has \(\beta = 1\).
:::

This is the property that makes beta so convenient. Unlike volatility, you never need covariances between the holdings to get the portfolio's beta. It also means **the CAPM holds for portfolios** whenever it holds for each asset.

**Derived (not on the slides): a zero-beta position.** Because betas add up, you can combine long and short positions so that \(\beta_p = 0\) (the course's closest example is the inverse-Cramer fund plus SPY on L13–14 s.62). If a stock's expected return is off the SML, shorting it and buying a mix of on-the-line assets with the **same beta** gives a zero-investment, zero-beta position whose expected profit is the stock's \(-\alpha\). Questions that use this trade are labelled as a derived extension.

:::: example Betas from a covariance matrix (Problem Set 3-3, Q1–5)
Variance–covariance data: \(\Var(A) = 0.0933\), \(\Var(B) = 0.1225\), \(\Cov(A, M) = 0.0525\), \(\Cov(B, M) = 0.0427\), \(\Var(M) = 0.0625\). Find \(\beta_A\), \(\beta_B\), the beta of 60% A + 40% risk-free, and the beta of 60% A + 40% B. Under the CAPM, must A have a higher expected return than B?

::: solution
- \(\beta_A = 0.0525/0.0625 = 0.84\). \(\beta_B = 0.0427/0.0625 = 0.6832\).
- 60% A + 40% risk-free: \(0.6 \times 0.84 + 0.4 \times 0 = 0.504\).
- 60% A + 40% B: \(0.6 \times 0.84 + 0.4 \times 0.6832 = 0.504 + 0.2733 = 0.7773\).
- **True:** \(\beta_A > \beta_B\) and MRP > 0, so \(E[r_A] > E[r_B]\). This holds even though B has the larger *total* variance (0.1225 vs 0.0933): the extra variance of B is idiosyncratic and unpriced.

(\(\Cov(A, B)\) was given in the problem set but is not needed for any beta.)
:::
::::

<div data-q="capm-capm-sml-02"></div>

## The Security Market Line (SML)

Plot expected return against **beta** and the CAPM is a straight line, the **Security Market Line**. It has intercept \(r_f\) (at \(\beta = 0\)), passes through the market at \(\beta = 1\), and has **slope = MRP**. If the CAPM holds, **every asset and every portfolio lies on the SML**.

<figure class="fig">
<svg viewBox="0 0 640 340" width="100%" role="img" aria-label="Security market line with an underpriced and an overpriced stock">
<line class="grid" x1="60" y1="230" x2="620" y2="230"/><line class="grid" x1="60" y1="160" x2="620" y2="160"/><line class="grid" x1="60" y1="90" x2="620" y2="90"/><line class="grid" x1="60" y1="20" x2="620" y2="20"/>
<line class="axis" x1="60" y1="300" x2="620" y2="300"/><line class="axis" x1="60" y1="20" x2="60" y2="300"/>
<text x="60" y="316" text-anchor="middle">0</text><text x="200" y="316" text-anchor="middle">0.5</text><text x="340" y="316" text-anchor="middle">1.0</text><text x="480" y="316" text-anchor="middle">1.5</text><text x="620" y="316" text-anchor="middle">2.0</text>
<text x="52" y="304" text-anchor="end">0%</text><text x="52" y="234" text-anchor="end">4%</text><text x="52" y="164" text-anchor="end">8%</text><text x="52" y="94" text-anchor="end">12%</text><text x="52" y="24" text-anchor="end">16%</text>
<text x="340" y="336" text-anchor="middle">Beta</text>
<text x="16" y="160" text-anchor="middle" transform="rotate(-90 16 160)">Expected return</text>
<line class="s1" x1="60" y1="247.5" x2="620" y2="37.5"/>
<line class="muted" x1="340" y1="300" x2="340" y2="142.5"/>
<circle class="f2" cx="60" cy="247.5" r="5"/><text x="68" y="264">r<tspan dy="3" font-size="9">f</tspan> = 3%</text>
<circle class="f1" cx="340" cy="142.5" r="6"/><text x="350" y="158">M (β = 1, 9%)</text>
<line class="s3" x1="284" y1="125" x2="284" y2="163.5"/><circle class="f3" cx="284" cy="125" r="5"/><text x="180" y="118">U: α = +2.2%</text>
<line class="s4" x1="480" y1="125" x2="480" y2="90"/><circle class="f4" cx="480" cy="125" r="5"/><text x="490" y="140">O: α = −2%</text>
<text x="420" y="235">SML: slope = MRP = 6% per unit of β</text>
</svg>
<figcaption>SML with \(r_f = 3\%\) and MRP = 6%. Stock U (\(\beta = 0.8\), expected return 10%) lies <b>above</b> the line: it offers 2.2% more than its required 7.8%, so it is underpriced. Stock O (\(\beta = 1.5\), 10%) lies <b>below</b>: it should offer 12%, so it is overpriced.</figcaption>
</figure>

### CML vs SML: two graphs, two different jobs

Students confuse these two lines more than anything else in this chapter (s.16, L20 s.27, Recitation 9).

| | Capital Market Line (CML) | Security Market Line (SML) |
|---|---|---|
| x-axis | standard deviation \(\sigma\) (total risk) | beta \(\beta\) (systematic risk) |
| Slope | \(\frac{E[r_m]-r_f}{\sigma_m}\) = market Sharpe ratio | \(E[r_m]-r_f\) = MRP |
| Comes from | optimal diversification | CAPM equilibrium |
| Who lies on it | only **efficient** portfolios (T-bills + market) | **every** asset and portfolio (if the CAPM holds) |
| Individual stocks | **below / to the right** (they carry idiosyncratic risk) | **on** the line |

Apple illustrates both. On the CML graph it lies far to the right, because "Apple has a lot of firm-specific risk that will be diversified away" (annotation). On the SML it sits on the line with \(\beta \approx 0.85\) (an illustrative chart; the s.35 regression in [section 3](/ch/capm/estimating-beta/) gives 1.17 from different data). **What matters for an individual stock's expected return is its beta.**

Play with the two graphs below. Keep beta fixed and raise the stock's idiosyncratic volatility: the dot moves right on the CML graph but **does not move** on the SML.

<div data-widget="capm-cml-sml" data-title="CML vs SML: total risk vs systematic risk"></div>

:::: example Recitation 9, Example 2: a portfolio on the CML
\(r_f = 6\%\), \(E[r_m] = 15\%\), \(\sigma_m = 20\%\). A portfolio lies on the CML with \(E[r_p] = 16\%\). Find its beta, its volatility, and its correlation with the market.

::: solution
**Beta.** By the CAPM, \(16\% = 6\% + \beta_p(15\% - 6\%) \Rightarrow \beta_p = 10/9 = 1.11\).

**Volatility.** A CML portfolio is \(w\) in the risk-free asset and \(1-w\) in the market: \(16\% = 6\% \cdot w + 15\% \cdot (1-w) \Rightarrow w = -0.111\). So you **borrow** 11.1% and put 111.1% in the market. \(\sigma_p = 1.111 \times 20\% = 22.2\%\).

**Correlation.** \(\beta_p = \rho\,\sigma_p/\sigma_m \Rightarrow 1.111 = \rho \times 22.2/20 \Rightarrow \rho = 1\). Every CML portfolio is just a scaled market portfolio, so it is **perfectly correlated** with the market. For a CML portfolio \(\beta_p = \sigma_p/\sigma_m\) = the weight in the market.
:::
::::

:::: example Recitation 9, Example 3: backing out the risk-free rate
Security A has \(E[r] = 21\%\) and \(\beta = 1.6\). The market has \(E[r_m] = 15\%\). If the CAPM holds, what is \(r_f\)?

::: solution
\[ 21\% = r_f + 1.6\,(15\% - r_f) = 24\% - 0.6\,r_f \;\Rightarrow\; r_f = 5\%. \]
Two points determine the SML. Here they are A and M, and the intercept is \(r_f\).
:::
::::

## Is the data consistent with the CAPM?

Two tests come from the two lines.

- **SML test (betas given):** all assets must line up on one straight line through \(r_f\) and \(M\). In particular, **a higher beta must mean a higher expected return**.
- **CML test (volatilities given):** no asset or portfolio can have a higher Sharpe ratio than the market, because \(M\) is the tangency portfolio. Individual assets must lie on or **below** the CML.

**Derived (not on the slides):** substituting \(\beta_i = \rho_{im}\sigma_i/\sigma_m\) into the CAPM gives \(\frac{E[r_i]-r_f}{\sigma_i} = \rho_{im}\,\frac{E[r_m]-r_f}{\sigma_m}\): a stock's Sharpe ratio is its correlation with the market times the market's Sharpe ratio. Since \(\rho_{im} \le 1\), this is the algebra behind "individual assets lie below the CML" (s.16).

:::: example Consistency checks (Problem Set 3-5)
For each scenario, decide whether it is consistent with the CAPM (A, B arbitrary securities; M market; F risk-free).

1. A: \(E[r] = 9\%\), \(\beta = 1.2\); B: \(E[r] = 14\%\), \(\beta = 0.7\).
2. A: \(E[r] = 9\%\), \(\sigma = 35\%\); M: \(E[r] = 7\%\), \(\sigma = 35\%\).
3. A: \(E[r] = 11\%\), \(\sigma = 35\%\); M: 12%, \(\sigma = 20\%\); F: 2%.
4. A: \(E[r] = 11\%\), \(\beta = 0.9\); M: 12%, \(\beta = 1\); F: 2%.

::: solution
1. **Inconsistent.** A has the higher beta but the *lower* expected return. Both cannot lie on an upward-sloping SML.
2. **Inconsistent.** At the same volatility A offers more than M, so for any \(r_f\) A's Sharpe ratio exceeds the market's. But M must have the highest Sharpe ratio.
3. **Consistent.** Sharpe(M) \(= (12-2)/20 = 0.50\) and Sharpe(A) \(= (11-2)/35 = 0.257\). A lies below the CML, as an individual asset should.
4. **Consistent.** SML: \(2\% + 0.9 \times (12\% - 2\%) = 11\% = E[r_A]\). A lies exactly on the SML.
:::
::::

<div data-q="capm-capm-sml-03"></div>

## Alpha: deviations from the SML

::: definition Alpha (ex ante)
**Alpha** is the expected return beyond the compensation for risk exposure:
\[ \alpha_i = E[r_i] - \big[r_f + \beta_i\,(E[r_m] - r_f)\big]. \]
It is the vertical distance between the asset and the SML. **The CAPM says \(\alpha_i = 0\) for every asset: no free lunch** (s.26).
:::

- **\(\alpha > 0\), above the SML:** the asset is expected to earn more than its risk requires. It is **underpriced**, a "good deal".
- **\(\alpha < 0\), below the SML:** it offers too little for its beta. It is **overpriced**.

Why can't this last in the CAPM world? If a stock offered positive alpha, every investor would want more of it than its market weight. Its price would be bid **up**, and a higher price for the same expected payoff means a **lower** expected return, until it falls back onto the SML. (This is the same price-adjustment logic as in [the market portfolio](/ch/capm/market-portfolio/).) Whether real-world alphas are zero is the empirical question of [CAPM in the data](/ch/capm-evidence/).

:::: example CAPM alpha (Problem Set 3-4, Q1)
Stock ABC: \(\beta = 0.6\), expected return 4.7% per year. \(r_f = 1\%\), \(E[r_m] = 8\%\). What is ABC's CAPM alpha?

::: solution
Required return: \(1\% + 0.6 \times (8\% - 1\%) = 5.2\%\). Alpha \(= 4.7\% - 5.2\% = -0.50\%\).
ABC lies 0.5 percentage points **below** the SML. It is overpriced relative to its market risk, by the CAPM's standard.
:::
::::

Drag the asset in the widget to see how alpha is read off the SML.

<div data-widget="capm-sml-alpha" data-title="The SML and alpha: drag the asset"></div>

## The CAPM as a discount rate: zero NPV at the required return

The CAPM gives the return investors require, so it is the discount rate for cash flows with that risk. The section-D annotation on s.15 makes the point with a small project:

:::: example A project that earns exactly its required return (L13–14 s.15 annotation)
An all-equity firm invests \$100M today in a project that pays an expected \$112M in one year. The CAPM required return for its risk is \(E(R) = 12\%\). What is the NPV?

::: solution
\[ \NPV = -100 + \frac{112}{1.12} = -100 + 100 = 0. \]
A project whose expected return equals the CAPM required return has **zero NPV**. It earns exactly what investors could get elsewhere for the same beta. "All-equity financed: this is your cost of capital." A project with positive NPV is one that lies *above* the SML, offering a positive alpha. Applying this to real firms is the topic of [the cost-of-capital section](/ch/capm/cost-of-capital/).
:::
::::

::: details Optional: the formal derivations (L13–14 appendix s.44–47, not examined)
The appendix derives the CAPM two ways. **With calculus:** start from the optimal portfolio (weight \(w\) in the market), add a small \(\epsilon\) in stock \(i\) financed at \(r_f\), and maximize mean-variance utility \(E[R_p] - \tfrac12 A\,\Var[R_p]\). At the optimum, adding \(i\) cannot help, so \(\epsilon = 0\). The two first-order conditions then give \(w = \frac{E[R_m - R_f]}{A\Var[R_m]}\) and \(E[R_i - R_f] = A\,w\,\Cov[R_m, R_i]\), and combining them gives \(E[R_i - R_f] = \frac{\Cov[R_m, R_i]}{\Var[R_m]}E[R_m - R_f]\). **Without calculus:** build a portfolio with the same expected return as the market by replacing a little of the market with a scaled position in \(i\). Since the market has the maximum Sharpe ratio, that portfolio cannot have lower variance, so at the margin the variance *benefit* of holding less market exactly offsets the variance *cost* of adding \(i\), which yields the same equation. Only the intuition (benefit = risk premium, cost ∝ beta) is examinable.
:::

::: pitfall Common mistakes
- **Using volatility instead of beta.** A higher \(\sigma\) does not mean a higher expected return. Compute \(\beta = \rho\sigma_i/\sigma_m\).
- **Multiplying beta by \(E[r_m]\) instead of the MRP.** \(r_f + \beta E[r_m]\) is wrong; it is \(r_f + \beta(E[r_m] - r_f)\). Read the question carefully: is "8%" the expected market return or the market risk premium?
- **Mixing up the slopes.** The CML slope is a Sharpe ratio (unitless). The SML slope is the MRP (a return).
- **Calling an above-SML stock "overpriced".** Above the line = too much expected return for its risk = **underpriced** (positive alpha).
- **Forgetting that the risk-free asset has \(\beta = 0\)** when computing a portfolio beta, or forgetting that borrowing gives it a negative weight (e.g., 150% market − 50% T-bills has \(\beta = 1.5\)).
:::

::: exam How this shows up
This is the core of the CAPM part of the final. Typical items: beta from \(\rho\), \(\sigma_i\), \(\sigma_m\) or from a covariance matrix; CAPM expected returns; portfolio betas including the risk-free asset; T/F items such as "under the CAPM a stock with higher variance must have higher expected return" (false) or "a stock with negative beta can have an expected return below \(r_f\)" (true); PSet 3-5-style consistency tables; alpha computations; and pricing a stock with its CAPM discount rate. Always state the reason in one sentence. The reason earns the points on T/F items.
:::

::: recap
- \(E[r_i] = r_f + \beta_i(E[r_m] - r_f)\). Only **systematic** risk is rewarded, because idiosyncratic risk is diversifiable at no cost.
- \(\beta_i = \Cov(r_i, r_m)/\Var(r_m) = \rho_{im}\sigma_i/\sigma_m\). \(\beta = 0\) earns \(r_f\) whatever its volatility; \(\beta < 0\) is insurance and earns less than \(r_f\).
- Portfolio beta = weighted average of betas (risk-free \(\beta = 0\), market \(\beta = 1\)).
- SML (E[r] vs \(\beta\), slope MRP): every asset lies on it. CML (E[r] vs \(\sigma\), slope = Sharpe ratio): only efficient portfolios lie on it.
- Alpha = vertical distance to the SML. The CAPM says \(\alpha = 0\) (no free lunch). Above the line = underpriced.
- The CAPM return is the discount rate: a project earning exactly it has NPV = 0.
:::
