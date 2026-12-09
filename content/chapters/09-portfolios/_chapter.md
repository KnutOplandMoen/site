---
title: 'Diversification II: Portfolios and the Efficient Frontier'
short: 'Portfolios'
lectures: 'L11 s.61–99; L20 s.24–27'
bmae: 'Ch. 7–8'
instructor: 'Prof. Taillard'
summary: 'How combining assets changes risk and return, how much risk diversification can remove, and which portfolio a rational investor should hold once a risk-free asset is available.'
objectives:
  - 'Compute portfolio weights from holdings, including short positions and borrowing (negative weights).'
  - 'Compute the expected return and standard deviation of a two-asset portfolio, using the formula or the weighted covariance table.'
  - 'Explain why diversification reduces risk whenever \(\rho < 1\), and build the riskless portfolio when \(\rho = -1\).'
  - 'Combine a risky asset with the risk-free asset (lending and borrowing), and find weights for a target return or volatility.'
  - 'Show that an equally weighted portfolio''s variance tends to the average covariance, and distinguish systematic from idiosyncratic risk.'
  - 'Use mean–variance utility and indifference curves; define the minimum-variance frontier, the GMV portfolio and the efficient frontier.'
  - 'Compute Sharpe ratios, identify the tangency portfolio and the capital market line, and explain two-fund separation.'
---

In [Diversification I](/ch/risk-statistics/) you learned to measure the risk of **one** asset (variance, SD) and how two assets move together (covariance, correlation). The sunglasses-and-umbrellas example already gave the punchline: risk that can be diversified away should not be priced. This chapter makes that idea precise. It answers the questions every investor and every finance manager eventually faces:

- **How risky is a combination of assets?** A portfolio's expected return is a simple weighted average. Its risk is not, because correlations let part of the ups and downs cancel. A 50/50 mix of IBM and Merck is less volatile than either stock (L11 s.69–70).
- **How far can diversification go?** With many stocks, firm-specific (idiosyncratic) risk vanishes. What remains is the average covariance, the **systematic risk** that hits all firms at once: recessions, inflation, credit crunches. In 2008, the "diversified" mortgage pools found this out the hard way.
- **Which portfolio should you hold?** Investors like expected return and dislike variance. Only portfolios on the **efficient frontier** can be rational choices. Once you can borrow and lend at the risk-free rate, the answer becomes simple: everyone should hold the same risky portfolio, the one with the **highest Sharpe ratio** (the tangency portfolio). Each investor then mixes it with T-bills according to their risk tolerance.

Why does a manager care? Because the last step is the foundation of the **CAPM** ([next chapter](/ch/capm/)). If everyone holds the tangency portfolio, it must be the market portfolio. Then only an asset's contribution to *market* risk, its beta, determines its expected return, and therefore the **cost of capital** you use to discount a project's cash flows. Diversification is where discount rates come from.

## Roadmap

1. [Two-asset portfolios](/ch/portfolios/two-asset/): weights, the mean and variance formulas, the covariance table, the role of correlation, IBM–Merck, target returns (PSet 3-1).
2. [Short selling and the risk-free asset](/ch/portfolios/shorting-riskfree/): negative weights, margin, straight-line mixes with T-bills, leverage.
3. [Limits of diversification](/ch/portfolios/limits-of-diversification/): N assets, the equally weighted portfolio, systematic vs idiosyncratic risk (PSet 3-2).
4. [The efficient frontier](/ch/portfolios/efficient-frontier/): mean–variance utility, indifference curves, the GMV portfolio, why dominated assets can still be useful.
5. [Tangency portfolio and the CML](/ch/portfolios/tangency/): Sharpe ratio, two-fund separation, the bridge to the CAPM (PSet 3-2 bonus, PSet 3-5).

## What the exam asks

The final-review deck (L20 s.24–27) lists this material as core second-half content: the two-asset mean and variance formulas, systematic vs idiosyncratic risk, efficient portfolios, the Sharpe ratio, the tangency portfolio and the CML. Expect:

- **Numbers:** the SD of a two-asset (sometimes three- or four-asset) portfolio; weights for a target return; mixes with T-bills, including borrowing; Sharpe ratios; points on the CML (SD, weight, correlation = 1, beta).
- **True/False with explanation:** "diversification helps whenever \(\rho < 1\)", "a large portfolio's risk tends to the average covariance", "a dominated asset can still belong in an optimal portfolio", "leverage doesn't change the Sharpe ratio", "everyone holds the tangency portfolio".

Work in decimals for variances, always write down the covariance term, and say in one sentence *why* a result holds. The explanation earns the points.
