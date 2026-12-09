---
title: 'No Free Lunch: Madoff, Cramer and Fleeting Alpha'
summary: 'The CAPM says there is no reward without systematic risk. Applied to real investments, this rule flags frauds, unmasks TV stock tips, and explains why yesterday''s star manager is rarely tomorrow''s.'
slides: 'L13–14 s.53–63'
minutes: 22
---

::: motivation
A friend tells you about a fund that has returned about 11% a year for almost two decades. It has barely ever had a down month, and it has almost no correlation with the stock market. Would you invest? Thousands of sophisticated investors did, and lost billions: the fund was Fairfield Sentry, and the manager was Bernard Madoff. The CAPM's core message, **no return without risk**, gives you the tools to see that this was too good to be true. The same message tells you what to think of TV stock tips and of managers with great track records.
:::

## Success 2: "no return without risk" — the Fairfield Sentry case

Fairfield Sentry was a hedge fund that invested **all** its assets with Madoff Investment Securities. Madoff claimed to use complex option strategies that outperformed the efficient frontier you could reach with stocks. The fund's own tear sheet (L13–14 s.53) reported:

| Statistic | Fairfield Sentry |
|---|---:|
| Sharpe ratio (annualized) | **2.55** |
| Standard deviation (monthly) | 0.75% |
| Beta (vs. market) | **0.06** |
| Alpha | **0.91** |
| \(R^2\) | 0.09 |

On a chart of the 1990–2008 efficient frontier, Fairfield plots at about **10.8% a year with under 2% volatility**. The S&P 500 earned about 7.9% with about 20% volatility, and T-bills about 3.8%. Fairfield sits far **above** the frontier that any combination of stocks and T-bills could reach.

:::: example Is Fairfield plausible? (L13–14 s.53)
Use the long-run U.S. data the course uses ("Recall" table, annualized since 1926): the S&P 500 has a mean return of 11.7%, a standard deviation of 19.7%, and an average **excess** return over T-bills of 8.4%. (a) What is the market's Sharpe ratio? (b) Compare it with Fairfield's 2.55. (c&#41; What does the CAPM predict for a fund with beta 0.06?

::: solution
**(a)** \(SR_m = 8.4/19.7 = 0.43\) (the lecture annotation rounds it to "≈ 0.5").

**(b)** Fairfield's Sharpe ratio of 2.55 is about **6 times** the market's (2.55/0.43 ≈ 6.0). In CAPM logic the market is the tangency portfolio, i.e. the **highest** Sharpe ratio you can get by combining risky assets. A fund that beats it six-fold would be the greatest free lunch in history. In fact, if the CAPM holds, a zero-alpha asset can never have a Sharpe ratio above the market's: its excess return is \(\beta \times \text{MRP}\), and its volatility is at least \(\beta\sigma_m\) (the variance decomposition from Session 13), so \(SR \le \text{MRP}/\sigma_m = SR_m\). A Sharpe ratio far above 0.43 therefore *is* a claim of large alpha.

**(c&#41;** With \(\beta = 0.06\), the CAPM required return is only a hair above the T-bill rate: about \(r_f + 0.06 \times 8.4\% \approx r_f + 0.5\%\). Fairfield claimed roughly 7 percentage points a year above T-bills with almost no market exposure and tiny volatility. Under the CAPM that is a **huge alpha with essentially no risk**. That should be a red flag that demands an explanation, not an invitation.
:::
::::

**How it ended.** Madoff was running a **Ponzi scheme**: he paid existing investors with money from new investors, and he did so for more than two decades. It collapsed in the 2008 crisis, when withdrawals exceeded new money. The analyst Harry Markopolos had sent the SEC three reports (2000, 2001 and 2005) arguing, largely on exactly this "too good to be true" logic, that the returns were impossible. His 2005 submission was titled "The World's Largest Hedge Fund is a Fraud". The fund's net asset value rose in an almost perfectly smooth line while the S&P 500 swung up and down.

::: intuition The lesson of s.56
"**No return without risk** … so assume that high returns are alpha at your own risk!" When you see a large alpha, first ask: what risk is this return compensating? If the answer is "none", the most likely explanations are mismeasurement (a missing risk, an illiquid asset whose price is not marked), luck in a short sample, or, as here, fraud. The [factor-models section](/ch/capm-evidence/factor-models/) develops this idea.
:::

<div data-q="capm-evidence-no-free-lunch-16"></div>

## Success 3: Jim Cramer's *Mad Money*

Jim Cramer hosts CNBC's *Mad Money*, a show with energetic buy/sell recommendations. Do his picks have alpha? Engelberg, Sasseville and Williams (*Management Science*, 2012) designed a clean test (L13–14 s.58–59). They buy each recommended stock at the market close at 4 pm, *before* the 6 pm show airs, and hold it for \(h\) = 50, 100, 150, 200 or 250 days. Then they run the CAPM regression

\[ r_{t+h} - r_{f,t} = \alpha + \beta\,(r_{m,t+h} - r_{f,t}) + \varepsilon_{t+h}. \]

Results for July 2005 – February 2009 (standard errors in brackets):

| Holding period | 50 days | 100 days | 150 days | 200 days | 250 days |
|---|---:|---:|---:|---:|---:|
| Alpha | 0.104 | −0.427 | −0.336 | −0.163 | 0.990 |
| [SE] | [3.882] | [3.208] | [2.249] | [1.902] | [1.729] |
| Beta | 0.893 | 0.882 | 0.954 | 1.004 | 1.022 |
| [SE] | [0.046] | [0.035] | [0.028] | [0.023] | [0.020] |
| \(R^2\) | 0.61 | 0.68 | 0.83 | 0.88 | 0.91 |

**How to read it.** Every alpha is tiny compared with its standard error (for example, 0.104 vs. 3.882), so the alphas are **statistically indistinguishable from zero**. The betas are close to **1**, and at longer horizons the \(R^2\) approaches 0.9. A portfolio of Cramer's picks behaves like the market with some noise added, so "you might as well just buy the S&P 500!" Later evidence is worse. Hartley and Olson (2018, L13–14 s.58–59), using his picks since 2001, find an alpha of about **−2.4% a year**, with beta still about 1.

::: note Reading a standard error
The course does not require formal t-tests. All you need is to compare an estimate with its standard error, as the lecture does: an alpha of 0.990 with a standard error of 1.729 is smaller than its own uncertainty, so it is "indistinguishable from zero". A beta of 1.004 with a standard error of 0.023 is very precisely estimated and very close to 1.
:::

::: note Beyond the course
Statisticians often use "more than about two standard errors from zero" as the cut-off for "significant". The course only compares an estimate with its standard error, and no question here needs the two-standard-error rule.
:::

<div data-q="capm-evidence-no-free-lunch-07"></div>

### The inverse-Cramer trade: building a zero-beta portfolio

In March 2023, Tuttle Capital launched two ETFs: the **Inverse Cramer Tracker (SJIM)**, which short-sells Cramer's buy recommendations (and buys what he pans), and the **Long Cramer Tracker (LJIM)**, which follows him. The lecture's question (s.62): **what if you combine the inverse ETF 50/50 with SPY (an S&P 500 ETF)?**

The portfolio beta is the weighted average of the component betas (see [the CAPM chapter](/ch/capm/capm-sml/)):

\[ \beta_p = \sum_k w_k\, \beta_k. \]

Cramer's picks have \(\beta \approx 1\), so shorting them gives \(\beta \approx -1\):

\[ \beta_p = 50\% \times (-1) + 50\% \times 1 = 0. \]

The combination is (approximately) **market-neutral**. Under the CAPM, a zero-beta portfolio should earn the **risk-free rate**, plus whatever alpha its parts carry. If Cramer's picks really have negative alpha, betting against them while hedging out the market isolates that alpha.

:::: example The market-neutral anti-Cramer portfolio (new)
Suppose Cramer's picks have \(\beta = 1\) and \(\alpha = -2.4\%\) a year (Hartley–Olson). An inverse ETF delivers the **opposite** of the picks' excess return (ignore fees and shorting costs). Let \(r_f = 4\%\) and MRP = 6%. (a) What are the beta and alpha of the inverse ETF? (b) What are the beta and expected return of a 50% inverse ETF / 50% SPY portfolio? (c&#41; Is this portfolio riskless?

::: solution
**(a)** The picks' excess return is \(-2.4\% + 1 \times (r_m - r_f) + \varepsilon\). The inverse ETF earns the negative of this: \(+2.4\% - 1 \times (r_m - r_f) - \varepsilon\). So \(\beta_{\text{inv}} = -1\) and \(\alpha_{\text{inv}} = +2.4\%\).

**(b)** \(\beta_p = 0.5 \times (-1) + 0.5 \times 1 = 0\). Alphas also average: \(\alpha_p = 0.5 \times 2.4\% + 0.5 \times 0 = 1.2\%\). Expected return:
\[ E[r_p] = r_f + \beta_p \times \text{MRP} + \alpha_p = 4\% + 0 + 1.2\% = 5.2\%. \]

**(c&#41;** No. The market risk cancels, but the idiosyncratic risk of Cramer's particular stocks (the \(-\varepsilon\) term) remains. Under the CAPM that risk is diversifiable and so earns no premium: the portfolio is expected to earn \(r_f\) plus its alpha, but its realized return will still vary.
:::
::::

<div data-q="capm-evidence-no-free-lunch-10"></div>

## Success 4: past alpha ≠ future alpha

"One consistent finding in line with the CAPM: it is **hard to find a free lunch served regularly**" (s.63). Suppose some managers did have alpha in the past. Can investors use that to pick winners for the future?

Goyal and Wahal (2008) studied **8,755 hiring decisions by 3,400 pension-plan sponsors** (1994–2003). Plan sponsors hire managers with strong track records, and the data show what happens next (excess return over benchmark, % per year, gross of fees):

| Year relative to hiring | −3 | −2 | −1 | +1 | +2 | +3 |
|---|---:|---:|---:|---:|---:|---:|
| Excess return | 3.4 | 3.6 | 3.4 | 0.4 | 0.7 | 0.75 |

Before being hired, managers beat their benchmarks by about **3.5% a year**. After being hired, they earn about **0.6%**, roughly what the average manager earns (0.64%, value-weighted). Fees of about 0.5–0.7% a year eat almost all of that. **Past alpha is not predictive of future alpha.** This is consistent with [Carhart's mutual-fund evidence](/ch/capm-evidence/evaluating-managers/) that winners revert to the mean.

::: intuition Why alpha disappears: Berk and Green (2004)
The lecture gives one reason (s.63). Success **increases fund size**: investors chase returns, so a fund with a good record attracts **inflows** and grows. With **diseconomies of scale** (large trades move prices, good ideas are limited), a bigger fund finds it harder to earn alpha, so "you would expect alpha to go away". Note that this works even if the manager is genuinely skilled: past alpha fails to predict future alpha because the fund's size changes, not because the skill was fake.
:::

::: note Beyond the course
In Berk and Green's full model, flows continue until investors' expected alpha net of fees is about zero, and the skilled manager collects the value of her skill as fees on a larger fund. This equilibrium detail is not on the slide and is not tested here.
:::

Two other reasons past alpha misleads: **luck** (with thousands of managers, some will have great track records purely by chance) and **noise** (alphas are estimated with large standard errors, as the Cramer table shows).

<div data-q="capm-evidence-no-free-lunch-13"></div>

<div data-q="capm-evidence-no-free-lunch-14"></div>

## Why this matters beyond investing

These "successes" are all applications of one principle. In a competitive market, **expected return is compensation for systematic risk**, not a reward for cleverness, effort, or a good story. This principle protects:

- **investors**, who should benchmark every manager against a cheap index-plus-T-bill portfolio with the same beta and treat unexplained alpha with suspicion;
- **corporate managers**, who should not assume they can earn more than their cost of capital on financial investments (e.g. investing excess cash in a "high-return, low-risk" product). The required return for a given beta is set by the market;
- **regulators and auditors**, for whom a Sharpe ratio far above the market's is a screening signal.

::: pitfall Common mistakes
- **"Low beta, so high returns are safe."** Low beta means the CAPM requires a *low* return (close to \(r_f\)). High returns plus a low beta mean a large alpha, which needs an explanation.
- **Reading a point estimate as a fact.** Cramer's 250-day alpha of 0.99 sounds positive, but with a standard error of 1.73 it is noise.
- **Thinking a zero-beta portfolio is riskless.** Beta 0 removes market risk, not idiosyncratic risk. Under the CAPM it earns \(r_f\) (plus any alpha), but it is not a T-bill.
- **Extrapolating track records.** Pre-hiring excess returns of about 3.5% became about 0.6% after hiring.
- **Mixing up the inverse ETF's sign.** Shorting an asset with beta \(\beta\) gives beta \(-\beta\) *and* flips its alpha.
:::

::: exam How this is tested
- **Sharpe-ratio plausibility check:** compute the market's Sharpe ratio (8.4/19.7 ≈ 0.43) and compare it with a fund's. Explain why a near-zero beta makes a high return *more* suspicious, not less.
- **Portfolio beta of long/short combinations:** 50% inverse-Cramer (β ≈ −1) + 50% SPY = 0; variants with other weights or betas; the CAPM expected return of the result.
- **Reading regression output:** alpha vs. its standard error, beta ≈ 1.
- **T/F:** "a manager with a strong 3-year record will probably keep outperforming" (false: Goyal–Wahal, Berk–Green, Carhart).
:::

::: recap Recap
- **No return without risk:** a fund with a Sharpe ratio about 6× the market's (Fairfield 2.55 vs 0.43) and \(\beta \approx 0.06\) claims a huge risk-free alpha. That was the Madoff Ponzi scheme.
- Cramer's picks: alpha ≈ 0 (statistically), β ≈ 1, i.e. the market with noise; since 2001, α ≈ −2.4%/yr.
- Portfolio betas add up with weights: 50% inverse-Cramer (β −1) + 50% SPY (β 1) ⇒ β = 0 ⇒ CAPM expected return \(r_f\) + any alpha.
- Past alpha does not predict future alpha: hired managers go from ≈ 3.5% to ≈ 0.6% over benchmark (Goyal–Wahal). Inflows plus diseconomies of scale erase alpha (Berk–Green).
:::
