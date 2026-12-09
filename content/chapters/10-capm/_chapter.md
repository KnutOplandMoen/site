---
title: 'Risk and Return I: The CAPM'
short: 'CAPM'
lectures: 'L13–14 (Session 13)'
bmae: 'Ch. 8'
instructor: 'Prof. Taillard'
summary: 'What expected return must investors earn on a risky asset, and therefore what discount rate should a manager use for a risky project? The CAPM answers: the risk-free rate plus beta times the market risk premium.'
objectives:
  - 'Explain why, under the CAPM assumptions, every investor holds the risk-free asset plus the tangency portfolio, and why the tangency portfolio must be the market portfolio (supply = demand).'
  - 'Reconstruct the market portfolio from investors'' wealth, risk-free positions and tangency weights, and show that net borrowing is zero.'
  - 'State and apply the CAPM, \(E[r_i] = r_f + \beta_i(E[r_m]-r_f)\), with \(\beta_i = \Cov(r_i,r_m)/\Var(r_m) = \rho_{im}\sigma_i/\sigma_m\); interpret zero, unit and negative betas.'
  - 'Compute portfolio betas (including the risk-free asset) and use the CML and the SML to check whether data are consistent with the CAPM.'
  - 'Compute and interpret a CAPM alpha, and split total risk into systematic and idiosyncratic parts.'
  - 'Estimate beta by regression (Excel SLOPE/INTERCEPT), choose the right risk-free rate and market risk premium, and judge how reliable an estimate is (Apple, Tesla, Zoom).'
  - 'Turn betas into costs of capital: all-equity cost of capital, cost of equity after relevering a pure-play asset beta, and the WACC.'
---
Every valuation in this course ends with a discount rate. For a riskless cash flow the answer is easy, because you use the Treasury rate. A risky project is harder: the professor's handwritten note on the first slide of this session puts it as \(E(R) = r_f + \text{risk premium}\), where the risk premium is "compensation for bearing risk". **This chapter is about how large that premium should be.** If you get it wrong, every NPV, firm value and accept/reject decision built on it is wrong too.

The diversification chapters gave you the main ingredients. Investors should hold the risky portfolio with the highest Sharpe ratio (the **tangency portfolio**) and mix it with the risk-free asset along the **Capital Market Line**. Diversification removes firm-specific risk at no cost. The **Capital Asset Pricing Model (CAPM)** adds one assumption, that all investors agree on the inputs, and then asks what must be true in equilibrium. It gives two results that you will use for the rest of the course:

1. Everyone holds the same risky portfolio, so that portfolio must be **the market portfolio**.
2. The only risk that earns a premium is exposure to the market, measured by **beta**: \(E[r_i] = r_f + \beta_i\,(E[r_m] - r_f)\). A stock's own volatility does not matter. What matters is how much it moves with the market.

The lecture uses real examples. A stock with 25% volatility and zero correlation with the market earns only the risk-free rate. An "insurance-like" stock with negative beta has a negative expected return. Tesla's Yahoo beta of 1.91 implies a cost of equity near 20% (our calculation with the inputs of the Apple slide; the slide shows only the beta). A regression of ten years of Apple returns gives \(\hat\beta = 1.17\) and a cost of equity of 13.57%. Zoom's beta swung from 1.7 to −0.3 to 0.7 within two years, which is a warning about trusting a single estimate.

**Roadmap.**

- [The market portfolio](/ch/capm/market-portfolio/): the assumptions, why the tangency portfolio is the market, and the three-investor example.
- [The CAPM and the Security Market Line](/ch/capm/capm-sml/): the formula, what beta means, portfolio betas, CML vs SML, and alpha.
- [Estimating beta](/ch/capm/estimating-beta/): the three inputs, the regression, the Apple and Zoom examples, systematic vs idiosyncratic variance, and how to read an estimated alpha.
- [From CAPM to the cost of capital](/ch/capm/cost-of-capital/): all-equity cost of capital, pure-play betas, relevering, and the WACC (Problem Set 3-3, the Buffett case).

**How it connects.** Beta as a statistic was defined in [covariance and beta](/ch/risk-statistics/covariance-beta/). The tangency portfolio and the CML come from [the tangency portfolio](/ch/portfolios/tangency/). The mechanics of levering and unlevering betas are in [levering beta](/ch/capital-structure/levering-beta/), and the WACC is in [the WACC](/ch/capital-structure/wacc/). This chapter applies them.

**Notation.** This chapter and the next write the market as \(m\) (\(r_m\), \(\sigma_m\)); the slides use both \(m\) and \(M\), and chapters 7–9 write \(r_M\): same thing. Risk aversion is \(A\) in the L13–14 appendix and \(\gamma\) in [chapter 9](/ch/portfolios/efficient-frontier/). When a problem gives portfolio weights, check whether the weight is on the risky portfolio or on the risk-free asset.

The next chapter, [CAPM in the data](/ch/capm-evidence/), asks whether the CAPM actually holds: whether alphas are zero, what factor models add, and whether fund managers beat the market.

::: exam What the final tends to ask
The final is cumulative but weighted toward the second half, and the review session gives the CAPM several slides of its own. Expect: True/False items on why only systematic risk is priced and on CML vs SML; computing betas (from a covariance matrix, or from correlation × volatility ratio), portfolio betas and CAPM expected returns; a CAPM alpha and an idiosyncratic volatility (Problem Set 3-4); consistency checks with small tables (Problem Set 3-5); reading regression output; and the chain **beta → cost of equity → relevered beta → WACC** (Problem Set 3-3 Q6–8, the pure-play logic from the Buffett case).
:::
