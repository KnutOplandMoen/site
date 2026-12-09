---
title: 'Risk and Return II: The CAPM in the Data'
short: 'CAPM Evidence'
lectures: 'L13–14 (Session 14)'
bmae: 'Ch. 8'
instructor: 'Prof. Taillard'
summary: 'How well does the CAPM work in real data? Where it succeeds (judging managers, spotting free lunches that are too good to be true), where it fails (flat SML, size and value effects), and what practitioners use instead or on top (Fama–French).'
objectives:
  - 'Compute a fund''s alpha from the SML, \(\alpha_p = \bar r_p - [r_f + \beta_p(\bar r_m - r_f)]\), before and after fees, and explain why equal Sharpe ratios do not imply equal skill.'
  - 'Build the index-plus-T-bill portfolio that copies a fund''s beta, and use it to explain what alpha means.'
  - 'Use Sharpe ratios, betas and alphas to spot performance that is too good to be true (Fairfield Sentry / Madoff).'
  - 'Compute the beta of long–short combinations (e.g. inverse-Cramer ETF + S&P 500) and their CAPM expected return.'
  - 'Explain why a high past alpha does not predict a high future alpha (manager-hiring evidence, Berk–Green, Carhart).'
  - 'Describe the evidence against the CAPM: the flatter-than-predicted SML for beta-sorted portfolios, Buffett, and the Fama–French size and value effects.'
  - 'Give the three interpretations of CAPM failures and explain the joint-test problem.'
  - 'Compute expected returns and costs of equity with the Fama–French three-factor model, and state what firms actually use (CAPM still the benchmark).'
---
In the previous chapter, [The CAPM](/ch/capm/), we derived one clean equation: an asset's expected return is the risk-free rate plus its **beta** times the market risk premium, \(E[r_i] = r_f + \beta_i(E[r_m]-r_f)\). Equivalently, every asset's **alpha** — its expected return beyond what its beta justifies — should be zero. That is a very strong claim, and Session 14 asks the obvious next question: **does it hold up in the data, and what should a manager or investor do with the answer?**

The answer is a two-sided one, and the exam tests both sides.

**Where the CAPM succeeds.** As a *benchmark*, the CAPM is extremely useful. Put a fund on the security market line and its alpha tells you whether the manager added anything beyond market exposure you could buy cheaply with an index fund and T-bills. Measured this way, the average active mutual fund has had an alpha near zero before fees and about −1% after fees (Jensen). This is one reason money has moved from active to passive funds. The CAPM's message, "no return without risk", would also have helped investors avoid Bernard Madoff. His feeder fund claimed a Sharpe ratio about six times the market's with a beta near zero. Jim Cramer's televised stock picks behave like the S&P 500, with zero or negative alpha. And managers with a great track record usually stop outperforming once they are hired: past alpha does not predict future alpha.

**Where the CAPM fails.** Taken literally as a model of expected returns, the CAPM has clear problems. Portfolios sorted on beta show that average returns rise with beta **much less** than predicted, so the empirical SML is too flat. Low-beta stocks have positive alphas and high-beta stocks negative ones, and Warren Buffett appears to have exploited this with leverage. Fama and French documented that **small** stocks and **value** (high book-to-market) stocks earned more than the CAPM predicts, even though growth stocks have *higher* betas.

**What to make of it.** A CAPM failure can mean that investors make mistakes, that the model is missing risk factors, or that the test itself is flawed. Because every test of market efficiency is also a test of a model of risk (the **joint-test problem**), you can never cleanly separate these explanations. The Fama–French three-factor model adds size and value factors and fits these portfolios much better. Even so, most CFOs still start from the CAPM when they estimate the cost of equity for the WACC, and the course treats it as **the benchmark**.

**Roadmap.**
1. [Evaluating fund managers](/ch/capm-evidence/evaluating-managers/): alpha as vertical distance to the SML, Sharpe ratio vs alpha, Jensen and Carhart, active vs passive.
2. [No free lunch](/ch/capm-evidence/no-free-lunch/): Madoff's impossible Sharpe ratio, Cramer's picks and the market-neutral inverse-Cramer trade, and why past alpha is not future alpha.
3. [Limits of the CAPM](/ch/capm-evidence/limits-of-capm/): Buffett, beta-sorted portfolios and the flat SML, and the Fama–French size and value effects.
4. [Factor models](/ch/capm-evidence/factor-models/): the three interpretations of CAPM failures, the joint-test problem, the Fama–French three-factor model, macro-announcement days, and what firms actually use.

**What the exam tends to ask.** The final-review deck (L20 s.28–32) recaps this session as follows: "alpha or missing risk factor?", the Fama–French formula, "tough to beat the market", and the CAPM inside the WACC. Expect:
- SML-alpha calculations for funds, and why the Sharpe ratio alone is not enough;
- the beta of a long–short combination;
- Fama–French expected returns from given loadings and premia;
- a plausibility check with Sharpe ratios;
- True/False items such as "a positive historical alpha proves mispricing" (false) or "value stocks have higher betas than growth stocks" (false).

Related material lives in the previous chapter: the beta-estimation mechanics and variance decomposition (Session 13) live in [Estimating beta](/ch/capm/estimating-beta/), and the CAPM → WACC mechanics live in [Cost of capital](/ch/capm/cost-of-capital/).
