---
title: 'Levering and Unlevering Beta: From the CAPM to the WACC'
summary: 'Asset beta as a weighted average of debt and equity betas, how to unlever comparable firms and relever at a target capital structure, and how to turn the result into a cost of equity and a WACC.'
slides: 'L20 s.20, 32; PSet 3-3 Q6–Q8; L9 s.24 (MM II)'
minutes: 20
---
::: motivation
The CFO of an all-equity firm (PSet 3-3) knows her stock's beta and wants to move to 40% debt. What will her shareholders then require? A tougher case: Berkshire Hathaway wants to value Media General's newspapers as a stand-alone subsidiary with its own leverage (Buffett case). There is no stock price for "the newspaper division", so there is no beta to estimate. The trick in both cases is the market-value balance sheet. Strip leverage out of observed equity betas to get the beta of the **business** (the asset beta), then put back the leverage you actually plan to use. The final review slide on "CAPM and WACC" (L20 s.32) is entirely about this.
:::

## Beta of the assets = weighted average of debt and equity betas

A firm's assets are financed by debt and equity, so **owning all the debt and all the equity is the same as owning the assets**. The assets are a *portfolio* of the two claims. Portfolio betas are value-weighted averages of the component betas (see [risk statistics](/ch/risk-statistics/covariance-beta/)). So:

::: formula Unlevering beta (L20 s.32)
\[ \beta_A = \frac{D}{D+E}\,\beta_D + \frac{E}{D+E}\,\beta_E \]
- \(\beta_A\): **asset (unlevered) beta**, the systematic risk of the business itself, as if it were all-equity financed.
- \(\beta_E\): **equity (levered) beta**, the one you estimate from stock returns.
- \(\beta_D\): debt beta. It is **0** if the debt is (nearly) risk-free ("the firm can borrow at the risk-free rate"), and small and positive for risky debt.
- Market-value weights. With \(\beta_D = 0\): \(\beta_A = \frac{E}{V}\beta_E\).
:::

This is the beta version of \(r_A = \frac{D}{V}r_D + \frac{E}{V}r_E\) from [MM](../modigliani-miller/). Under MM, financing does not change the business, so **\(\beta_A\) does not depend on capital structure**.

## Relevering: the beta version of MM II

Rearrange the same identity for \(\beta_E\):

::: formula Relevering beta (L20 s.32)
\[ \beta_E = \beta_A + \frac{D}{E}\,(\beta_A - \beta_D) \qquad\text{and with } \beta_D = 0: \qquad \beta_E = \beta_A\left(1 + \frac{D}{E}\right) \]
:::

The equity beta rises linearly with \(D/E\), exactly like \(r_E\) in MM II. That is no coincidence. Plug each beta into the CAPM, \(r = r_f + \beta\,(\E[r_M] - r_f)\). Because the CAPM is linear in beta, the beta formula turns into \(r_E = r_A + \frac{D}{E}(r_A - r_D)\). **MM II and beta relevering are the same statement**, one in returns and one in betas.

::: note Course convention: no taxes in relevering
Some textbooks use a relevering formula with a \((1-\tau)\) factor (the "Hamada" formula), which assumes debt is fixed in dollars. This course uses the formulas above **without** a tax term, consistent with a constant \(D/V\) policy (L20 s.32, PSet 3-3). Taxes enter later, through the WACC.
:::

:::: example PSet 3-3 Q6–Q8: from beta to WACC
Firm A is 100% equity financed. Its stock has \(\Cov(r_A, r_M) = 0.0525\), and \(\Var(r_M) = 0.0625\). The risk-free rate is 3% and the expected market return is 10%.

**(a)** What is firm A's cost of capital today?
**(b)** The CFO moves to 40% debt and 60% equity, with debt at the risk-free rate (\(\beta_D = 0\)). What is the new cost of equity?
**(c)** With a 30% tax rate, what is the new WACC?

::: solution
**(a)** \(\beta = 0.0525/0.0625 = 0.84\). The firm is all-equity, so this is also the asset beta. CAPM:
\[ r_A = 3\% + 0.84 \times (10\% - 3\%) = 8.88\%. \]

**(b)** Relever at \(D/E = 0.4/0.6 = 0.667\):
\[ \beta_E = 0.84 \times (1 + 0.667) = 1.40 \;\Rightarrow\; r_E = 3\% + 1.40 \times 7\% = 12.8\%. \]
Check with MM II: \(8.88\% + 0.667 \times (8.88\% - 3\%) = 12.8\%\). Same answer.

**(c)** \[ r_{WACC} = 0.4 \times 3\% \times (1 - 0.3) + 0.6 \times 12.8\% = 0.84\% + 7.68\% = 8.52\%. \]
This is below the 8.88% all-equity cost of capital. The difference, \(0.3 \times 3\% \times 0.4 = 0.36\%\), is the tax shield. Without taxes the WACC would stay at 8.88% (MM).
:::
::::

<div data-q="capital-structure-levering-beta-02"></div>

## The pure-play method: a cost of capital for a business you cannot observe

When the business you are valuing has no traded stock of its own (a division, a private firm, a new project in another industry), borrow the risk of **comparable "pure-play" firms**: firms that do only that business.

::: definition Pure-play (industry) beta procedure
1. Collect **equity betas** and **market** leverage ratios of several pure-play comparables.
2. **Unlever** each one with its *own* \(D/V\): \(\beta_A = \frac{E}{V}\beta_E + \frac{D}{V}\beta_D\).
3. **Average** the asset betas. This is the industry asset beta, and averaging reduces estimation noise.
4. **Relever** at the *target* capital structure of your firm or project: \(\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)\).
5. **CAPM**: \(r_E = r_f + \beta_E(\E[r_M] - r_f)\). The all-equity rate is \(r_A = r_f + \beta_A(\E[r_M] - r_f)\).
6. **WACC** at the target leverage, with the after-tax cost of debt.
:::

The reason for step 2: the comparables' equity betas mix **business risk** with **their own financing risk**. A heavily levered comparable has a high equity beta even if its business is no riskier. You must strip each firm's leverage out before averaging.

:::: example Cost of capital for a medical-devices division
A conglomerate is valuing its new medical-devices division. It plans to finance the division with \(D/V = 25\%\), borrowing at the risk-free rate of 4% (\(\beta_D = 0\)). The market risk premium is 6% and the tax rate is 21%. Three pure-play device makers:

| Comparable | \(\beta_E\) | \(D/V\) |
|---|---:|---:|
| MedA | 1.40 | 20% |
| MedB | 1.10 | 0% |
| MedC | 1.80 | 40% |

Find the division's asset beta, equity beta, cost of equity and WACC.

::: solution
**Unlever** each comparable (\(\beta_D = 0\), so \(\beta_A = \frac{E}{V}\beta_E\)):
- MedA: \(0.8 \times 1.40 = 1.12\)
- MedB: \(1.0 \times 1.10 = 1.10\)
- MedC: \(0.6 \times 1.80 = 1.08\)

**Average:** \(\beta_A = (1.12 + 1.10 + 1.08)/3 = 1.10\). Notice how different the equity betas looked (1.10 to 1.80), yet the businesses are about equally risky. The differences were mostly leverage.

**Relever** at \(D/E = 0.25/0.75 = 1/3\): \(\beta_E = 1.10 \times (1 + 1/3) = 1.467\).

**CAPM:** \(r_E = 4\% + 1.467 \times 6\% = 12.8\%\) (and \(r_A = 4\% + 1.10 \times 6\% = 10.6\%\)).

**WACC:** \(0.25 \times 4\% \times 0.79 + 0.75 \times 12.8\% = 0.79\% + 9.60\% = 10.39\%\).

Check: \(r_A - \tau r_D \frac{D}{V} = 10.6\% - 0.21 \times 4\% \times 0.25 = 10.39\%\) ✓.
:::
::::

<div data-q="capital-structure-levering-beta-06"></div>

::: case Media General's newspapers (Buffett case)
L20 s.32 cites the "newspaper beta in the Media General case" as the example of an industry beta. Two pure newspaper comparables in the case's Exhibit 12 are:

- A.H. Belo: \(\beta_E = 1.49\) with no debt, so \(\beta_A = 1.49\);
- Gannett: \(\beta_E = 2.11\) at \(D/V = 41\%\), so \(\beta_A = 0.59 \times 2.11 = 1.24\) (with \(\beta_D = 0\)).

Their average newspaper asset beta is about **1.37**. (Exhibit 12's \(D/V\) uses **book** debt over book debt plus market equity, so these leverage ratios only approximate market values. That is the best the case data allow.) Media General itself (\(\beta_E = 2.29\) at 84% debt) is a poor comparable: its equity is distorted by distress, and its debt is far from risk-free. The case then relevers at 10/20/30% target leverage. See [the case guide](/ch/cases/buffett/).
:::

## When debt is risky

At high leverage the debt carries some market risk, so \(\beta_D > 0\). The same formulas apply. Just do not set \(\beta_D\) to zero.

:::: example Unlevering and relevering with a debt beta
A firm's equity beta is 1.5 at \(D/V = 50\%\), and its debt has a beta of 0.3. It plans to reduce leverage to \(D/V = 30\%\), at which point its debt beta will be about 0.1. Find the asset beta and the new equity beta.

::: solution
\(\beta_A = 0.5 \times 0.3 + 0.5 \times 1.5 = 0.90\).

At the new leverage, \(D/E = 0.3/0.7 = 0.4286\):
\[ \beta_E = 0.90 + 0.4286 \times (0.90 - 0.10) = 0.90 + 0.343 = 1.24. \]

Setting \(\beta_D = 0\) would have given \(\beta_A = 0.75\) and \(\beta_E = 0.75 \times 1.4286 = 1.07\). Ignoring a substantial debt beta understates the risk of the business.
:::
::::

::: intuition Do firms really use betas this way?
L20 s.32 shows a scatter of **perceived cost of capital vs CAPM beta** (Gormsen & Huber, 2022). Firms with higher betas do report higher costs of capital, although many managers use a single company-wide hurdle rate. The pure-play method is what lets a firm give each division its own risk-appropriate rate, instead of using the firm's WACC everywhere ([Section 4](../wacc/)).
:::

::: pitfall Classic beta mistakes
- **Averaging equity betas** of comparables with different leverage. Unlever first, then average.
- **\(D/V\) vs \(D/E\).** Unlever with weights \(D/V\) and \(E/V\). Relever with the ratio \(D/E\).
- **Using the comparables' leverage when relevering.** Relever at *your* target capital structure.
- **Forgetting \(\beta_D\)** when the problem gives a debt beta or risky debt.
- **Book leverage.** As always, use market values.
- **Adding a tax factor** to the relevering formula. The course convention has none: taxes enter through the WACC.
:::

::: exam How this is tested
The PSet 3-3 chain is the template:

1. \(\beta\) from \(\Cov/\Var\);
2. \(r_A\) by CAPM;
3. relever to a target \(D/V\);
4. \(r_E\) by CAPM (cross-check with MM II);
5. WACC with taxes.

Variants include unlevering several comparables and averaging (Media General), debt with a nonzero beta, and T/F items such as "averaging comparables' equity betas gives the project beta" (false) or "a firm's asset beta changes when it issues debt" (false under MM). The CAPM itself is taught in [Chapter 10](/ch/capm/), and its cost-of-capital applications in [CAPM → cost of capital](/ch/capm/cost-of-capital/).
:::

::: recap
- Assets are a portfolio of debt and equity: \(\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E\). With safe debt, \(\beta_A = \frac{E}{V}\beta_E\).
- Relever: \(\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)\). With \(\beta_D = 0\), \(\beta_E = \beta_A(1 + D/E)\). This is MM II in beta form, with no tax term in the course convention.
- Pure-play method: unlever each comparable with its own leverage, average, relever at the target, apply the CAPM, then compute the WACC.
- PSet 3-3: \(\beta = 0.84\), \(r_A = 8.88\%\), \(\beta_E = 1.40\) at 40% debt, \(r_E = 12.8\%\), and WACC \(= 8.52\%\) with 30% taxes.
- Use a project's own (industry) asset beta, not the firm's WACC, when the project's risk differs from the firm's.
:::
