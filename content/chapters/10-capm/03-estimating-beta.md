---
title: 'Estimating and Interpreting Beta'
summary: 'How to put numbers into the CAPM: the current T-bill rate, a historical market risk premium, and a regression beta. Then how to read the regression: systematic vs idiosyncratic risk, R², alpha, and why betas are noisy.'
slides: 'L13–14 s.27–41 (Apple s.35–37, interpretation s.38–39, Zoom s.40, summary s.41); PSet 3-4'
minutes: 30
---

::: motivation From formula to number
Apple's treasurer needs a cost of equity for a WACC calculation. The CAPM says \(E[r] = r_f + \beta(E[r_m] - r_f)\), but which \(r_f\)? Where does the market risk premium come from? And where does beta come from, given that nobody publishes "true" betas? This section turns the CAPM into a number. The lecture gets Apple's cost of equity, 13.57%, which the professor's note on s.37 labels "\(r_e\) in the WACC formula". The second half of the section is about how far to trust that number.
:::

## The three inputs

To implement \(E[r_i] = r_f + \beta_i(E[r_m] - r_f)\) you need three numbers (s.28–29):

| Input | What to use | Why |
|---|---|---|
| 1. Risk-free rate \(r_f\) | the **current** yield on T-bills (the lecture uses the 1-month T-bill, annualized: 3.7%) | We need today's opportunity cost of riskless money, not a historical average. |
| 2. Market risk premium \(E[r_m] - r_f\) | the **historical** average excess return of the S&P 500 over T-bills. 1926–2024: **8.44%** per year | Expected returns are not observable. A long history (about 100 years) averages out the noise of individual years. |
| 3. Beta \(\beta_i\) | a **regression** of the stock's returns on market returns (or a data provider's estimate) | Beta describes how the stock has comoved with the market. |

Once you have these, you can compute the CAPM's predicted expected return for any asset. You can also compare it with **actual** returns, or use it as a **performance benchmark** for an asset manager. That last use is the subject of [CAPM in the data](/ch/capm-evidence/).

<div data-q="capm-estimating-beta-01"></div>

## Option 1, "the lazy way": look it up

Financial websites report betas. On the lecture's Yahoo Finance screenshot (s.30), Tesla shows **Beta (5Y Monthly) = 1.91**. The label tells you the recipe: five years of monthly returns, regressed on the S&P 500.

::: example Tesla's cost of equity from its Yahoo beta
Using the inputs from the Apple example (\(r_f = 3.7\%\), MRP = 8.44%):
\[ E[r_{TSLA}] = 3.7\% + 1.91 \times 8.44\% = 3.7\% + 16.12\% = 19.82\%. \]
This calculation is not on the slide, but it is exactly the kind of question the exam asks. A beta near 2 means Tesla's stock amplifies market moves about twofold on average, so investors require a large premium.
:::

The lazy way is fine for a first look. Just remember that a provider's beta is itself a regression estimate, made with choices (window, frequency, index) you did not make.

## Option 2: estimate beta by regression

### The CAPM as a regression

Rewrite the CAPM in **realized** returns, with time subscripts (s.31):

::: formula The CAPM regression (security characteristic line)
\[ r_{i,t} - r_{f,t} = \alpha_i + \beta_i\,(r_{m,t} - r_{f,t}) + \varepsilon_{i,t} \]
- \(y\) variable: the stock's **excess** return in period \(t\). \(x\) variable: the market's excess return.
- \(\beta_i\): the **slope**. \(\alpha_i\): the **intercept**. \(\varepsilon_{i,t}\): the residual (the stock-specific surprise).
- Take expectations (\(E[\varepsilon] = 0\)): \(E[r_i] - r_f = \alpha_i + \beta_i(E[r_m] - r_f)\). **If the CAPM holds, \(\alpha_i = 0\).**
:::

Why include \(\alpha_i\) at all, if the CAPM says it is zero? Because it is the **regression intercept**. We let the data choose it, and the CAPM *predicts* that it will be (close to) zero. "Beta should completely explain excess returns; no reward for anything aside from comovement with the market portfolio." So **an equivalent way of stating the CAPM is "alpha is zero" (no free lunch)**.

### Finding the best-fitting line

Given data for \(t = 1, \dots, T\), ordinary least squares (OLS) picks \(\hat\alpha_i, \hat\beta_i\) (hats denote estimates) to minimize the **sum of squared errors**:
\[ SSE = \sum_{t=1}^{T} \varepsilon_{i,t}^2 = \sum_{t=1}^{T}\Big[(r_{i,t} - r_{f,t}) - \hat\alpha_i - \hat\beta_i\,(r_{m,t} - r_{f,t})\Big]^2. \]

The solution (s.33):

::: formula OLS estimates
\[ \hat\beta_i = \frac{\Cov(r_{i,t} - r_{f,t},\; r_{m,t} - r_{f,t})}{\Var(r_{m,t} - r_{f,t})} \;\approx\; \frac{\Cov(r_{i,t}, r_{m,t})}{\Var(r_{m,t})}, \qquad \hat\alpha_i = (\bar r_i - \bar r_f) - \hat\beta_i\,(\bar r_m - \bar r_f) \]
- The approximation holds when \(r_f\) is constant or tiny over each period (daily, weekly, even monthly data). It is **the same formula as the CAPM beta**: the regression slope *is* the beta of the theory.
- Bars denote sample averages. The fitted line passes through the point of means.
- **Excel:** `=SLOPE(y_range, x_range)` with the **stock first** ("be careful, y variable goes first!") and `=INTERCEPT(y_range, x_range)`. You can also use the Data Analysis → Regression tool.
:::

::: pitfall Order matters in SLOPE
`=SLOPE(A1:A52, B1:B52)` with the stock in column A and the S&P 500 in column B gives \(\Cov/\Var(\text{market})\), which is beta. Reversing the arguments gives \(\Cov/\Var(\text{stock})\), a different number with no CAPM meaning.
:::

The professor's annotation on s.33 states the key caveat: **"Beta estimated via regression = beta of the CAPM, valid as long as the past is a good predictor of the future."**

:::: example Estimating beta by hand (new numbers)
Five months of excess returns (in %):

| Month | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| Market excess \(x\) | 2 | −2 | 4 | −4 | 5 |
| Stock excess \(y\) | 6.5 | −3.5 | 3.5 | −4.5 | 5.5 |

Estimate \(\hat\beta\) and \(\hat\alpha\). Then compute the CAPM cost of equity with \(r_f = 4\%\) and MRP = 6%.

::: solution
**Means:** \(\bar x = (2-2+4-4+5)/5 = 1.0\%\) and \(\bar y = (6.5-3.5+3.5-4.5+5.5)/5 = 1.5\%\).

**Deviations:** \(x - \bar x = 1, -3, 3, -5, 4\) and \(y - \bar y = 5, -5, 2, -6, 4\).

\[ \sum (x-\bar x)(y-\bar y) = 5 + 15 + 6 + 30 + 16 = 72, \qquad \sum (x-\bar x)^2 = 1 + 9 + 9 + 25 + 16 = 60 \]
\[ \hat\beta = \frac{72}{60} = 1.20, \qquad \hat\alpha = \bar y - \hat\beta\,\bar x = 1.5\% - 1.2 \times 1.0\% = 0.30\% \text{ per month}. \]
(Using sample covariance and variance, both divided by \(n-1 = 4\), gives the same ratio, \(18/15 = 1.2\).)

**Cost of equity:** use only beta. The historical alpha is *not* added: \(4\% + 1.2 \times 6\% = 11.2\%\).
:::
::::

<div data-q="capm-estimating-beta-02"></div>

## Real-world example: Apple (L13–14 s.35–37)

The lecture regresses **10 years of monthly returns (04/2016–03/2026)** of Apple on the S&P 500. The fitted line is
\[ \hat y = 0.0095 + 1.17\,x \]

| Estimate | Value | 95% confidence interval |
|---|---:|---|
| \(\hat\beta\) (slope) | 1.17 | [0.91, 1.41] |
| \(\hat\alpha\) (intercept) | 0.95% per month | [−0.2%, 2.0%] |

How to read this output:

- **Beta (slope) = 1.17.** When the S&P 500 was 1% higher, Apple was 1.17% higher on average over the sample. The regression used raw returns; with monthly data "it would be near-identical with excess returns".
- **The confidence interval [0.91, 1.41]** is a reminder that \(\hat\beta\) is an *estimate*, with real uncertainty, even from 120 observations.
- **Alpha = 0.95% per month** looks large (roughly 11% a year), but its interval **includes zero**. Statistically we cannot distinguish it from zero, so it is no evidence against the CAPM.
- **Yahoo shows Apple's beta as 1.11** (5Y monthly). It differs from 1.17 because the **estimation window** is different (5 vs 10 years). Both are reasonable estimates of the same thing.

::: example Apple's CAPM expected return (s.36–37)
Market proxy: S&P 500. MRP: historical excess return of the S&P 500 over T-bills, 1926–2024, \(\approx 8.44\%\) per year. Risk-free rate: current 1-month T-bill, annualized, 3.7%.
\[ E[r_{Apple}] = r_f + \beta_{Apple}(E[r_M] - r_f) = 3.7\% + 1.17 \times 8.44\% = 13.57\%. \]
This is Apple's **cost of equity**, the \(r_E\) that goes into Apple's WACC. Note what is *not* in it: the 0.95%/month historical alpha. The CAPM required return uses beta only.
:::

<div data-widget="capm-beta-regression" data-title="Beta regression: how noisy is estimated beta?"></div>

## Interpreting beta: systematic vs idiosyncratic risk (s.38)

Because \(\hat\beta\) is an OLS slope, the residuals automatically satisfy two facts. The professor calls them the two key assumptions of linear regressions:

1. **The errors are uncorrelated with the market:** \(\Cov(\varepsilon_{i,t}, r_{m,t}) = 0\).
2. **The errors have mean zero:** \(E[\varepsilon_{i,t}] = 0\).

(So the "go deeper" exercise of s.34 has a ready answer: the correlation between Apple's systematic component \(\hat\beta\,r_{m,t}\) and its residuals is **zero by construction**.)

**Implication 1: total risk splits into two pieces.** Take the variance of both sides of the regression (with \(r_f\) constant). The cross term vanishes because of fact 1:

::: formula Variance decomposition and \(R^2\)
\[ \underbrace{\Var(r_{i})}_{\text{total risk}} = \underbrace{\beta_i^2\,\Var(r_{m})}_{\text{systematic risk}} + \underbrace{\Var(\varepsilon_{i})}_{\text{idiosyncratic risk}}, \qquad R^2 = \frac{\beta_i^2\,\Var(r_m)}{\Var(r_i)} \]
- Idiosyncratic volatility: \(\sigma_\varepsilon = \sqrt{\sigma_i^2 - \beta_i^2\sigma_m^2}\).
- \(R^2\) = the share of total variance that is systematic (it equals \(\rho_{im}^2\)).
- **Single stocks have a low \(R^2\)**. A **well-diversified portfolio has \(R^2 \approx 1\)**, because its idiosyncratic risk has been diversified away.
:::

**Implication 2: only the systematic part is priced.** Since \(E[\varepsilon] = 0\), nothing about \(\varepsilon\) affects expected returns. Comparing \(E[r_i] - r_f = \alpha_i + \beta_i(E[r_m] - r_f)\) with the CAPM shows again that **CAPM ⇔ \(\alpha = 0\)**. Only exposure to systematic risk matters, because idiosyncratic risk is **diversifiable**.

:::: example Alpha and idiosyncratic volatility (Problem Set 3-4)
Stock ABC: \(\beta = 0.6\), expected return 4.7%, volatility 33%. \(r_f = 1\%\), \(E[r_m] = 8\%\), \(\sigma_m = 30\%\). Compute (1) the CAPM alpha and (2) the volatility of ABC's idiosyncratic return.

::: solution
1. \(\alpha = 4.7\% - [1\% + 0.6 \times 7\%] = 4.7\% - 5.2\% = -0.50\%\).
2. Systematic variance: \(0.6^2 \times 0.30^2 = 0.36 \times 0.09 = 0.0324\). Total variance: \(0.33^2 = 0.1089\).
\[ \sigma_\varepsilon = \sqrt{0.1089 - 0.0324} = \sqrt{0.0765} = 27.66\%. \]
\(R^2 = 0.0324/0.1089 = 29.8\%\): about 70% of ABC's variance is idiosyncratic, and none of it is rewarded.

Work with **variances**, not volatilities: \(33\% - 0.6 \times 30\% = 15\%\) is wrong.
:::
::::

<div data-q="capm-estimating-beta-03"></div>

## Interpreting alpha (s.39)

::: definition Alpha
**Alpha** is the excess return beyond the compensation for risk exposure. According to the CAPM, \(\alpha_i = 0\) for every asset. There is **no free lunch**: no expected return higher than the asset's exposure to market risk justifies.
:::

The professor's analogy: you get two outside job offers.
- **Twice the pay for exactly the same role.** That is **alpha** compensation, a genuinely better deal.
- **Twice the pay, but twice the hours.** That is **beta** compensation, more pay for bearing more of something unpleasant.

High-return assets usually look like the second offer. The CAPM says they earn more *only* because they are more exposed to undesirable market risk.

**Your regression shows a positive \(\hat\alpha\). Does that mean a free lunch?** Not necessarily. The lecture lists four interpretations:

1. **Small-sample noise**, or a **poor proxy for the market portfolio**. Alphas are estimated imprecisely (Apple's interval includes zero), and the S&P 500 is not the entire market (annotation: "S&P500 ≠ entire market").
2. **Past alpha may not predict future alpha.** The CAPM is a theory about expected *future* returns.
3. **Compensation for other risks.** The world is more complicated than the CAPM, and a positive alpha may be a reward for a systematic risk the market factor misses.
4. **Or… genuine mispricing.**

Which of these explains the alphas we see in real data (for mutual funds, value stocks, small stocks) is the subject of [CAPM in the data](/ch/capm-evidence/), where the Fama–French model and the evidence on fund managers come in.

<div data-q="capm-estimating-beta-04"></div>

## Think critically: Zoom (s.40)

The lecture regresses Zoom's returns on the S&P 500 over three windows:

| Window | Fitted line | \(\hat\beta\) | \(\hat\alpha\) per period |
|---|---|---:|---:|
| Apr 2019 – Feb 2020 (before COVID) | \(y = 1.7122x + 0.0008\) | 1.71 | +0.08% |
| Mar 2020 – Apr 2020 (COVID crash) | \(y = -0.3378x + 0.0108\) | −0.34 | +1.08% |
| Oct 2020 – Sep 2021 | \(y = 0.7421x - 0.0027\) | 0.74 | −0.27% |

Within two years the estimated beta went from 1.7 to *negative* to 0.7. During the crash, Zoom soared as the market collapsed (everyone moved to video calls), so the two-month window shows a negative beta and a large alpha. **Neither is a forecast.** What beta should you use for Zoom's cost of capital going forward? The professor's answer:

- **Best practice: use 3–5 years of weekly or monthly data.** Very short windows are dominated by noise and one-off events. Very long windows may describe a company that no longer exists.
- **Add economics:** look at the **sector (industry) beta** of comparable firms, and ask whether the business model has changed. A two-month crash beta of −0.34 does not mean Zoom is an insurance asset.

That sector-beta idea leads straight to the pure-play method in [From CAPM to the cost of capital](/ch/capm/cost-of-capital/).

::: pitfall Common mistakes
- **Using the historical average T-bill rate as \(r_f\).** Use the **current** T-bill yield. The MRP, by contrast, is a **historical** average. The exam likes this asymmetry.
- **Adding the regression alpha to the cost of capital.** The CAPM required return is \(r_f + \beta\,\text{MRP}\). A historical alpha is not a required return. It is either noise or something the CAPM does not explain.
- **Reading a positive \(\hat\alpha\) as proof of mispricing.** Check its confidence interval, and remember the other three explanations.
- **Subtracting volatilities instead of variances** in the decomposition. Always \(\sigma_\varepsilon^2 = \sigma_i^2 - \beta^2\sigma_m^2\).
- **Treating one beta estimate as the truth.** Different windows give different betas (Apple: 1.17 vs 1.11; Zoom: 1.71 / −0.34 / 0.74). Check the estimate with economic judgment and industry betas.
:::

::: exam How this shows up
Expect to: compute a CAPM expected return from a given beta (Tesla, Apple style), choosing the right \(r_f\) and MRP; read regression output (slope = beta, intercept = alpha, is the CI around zero?); compute alpha and idiosyncratic volatility (PSet 3-4); compute an \(R^2\) or the systematic share of variance; and answer conceptual T/F items: "a stock with a positive historical alpha is a good buy" (false, or at least not necessarily), "regression residuals are uncorrelated with the market" (true, by construction), "beta estimates are stable over time" (false, Zoom). With raw data, compute \(\hat\beta = \Cov/\Var\) from deviations from the means.
:::

::: recap
- Inputs: **current** T-bill yield for \(r_f\); **historical** MRP (≈ 8.44% for 1926–2024); **regression** beta.
- Regression: \(r_{i,t} - r_{f,t} = \alpha_i + \beta_i(r_{m,t} - r_{f,t}) + \varepsilon_{i,t}\). Slope = beta = \(\Cov/\Var\), and Excel `SLOPE(y, x)` takes the stock first.
- Apple: \(\hat\beta = 1.17\), \(\hat\alpha = 0.95\%\)/month (not significant). Cost of equity \(3.7\% + 1.17 \times 8.44\% = 13.57\%\).
- \(\Var(r_i) = \beta^2\Var(r_m) + \Var(\varepsilon)\). \(R^2\) is low for single stocks and ≈ 1 for diversified portfolios.
- The CAPM says \(\alpha = 0\). A positive estimated alpha may be noise or a bad proxy, may not persist, may be a reward for other risks, or may be mispricing.
- Betas are noisy and unstable (Zoom). Use 3–5 years of weekly or monthly data, plus economic judgment and sector betas.
:::
