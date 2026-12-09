---
title: 'Diversification I: Measuring Risk and Return'
short: 'Risk Statistics'
lectures: 'L10 (Session 10)'
bmae: 'Ch. 7'
instructor: 'Prof. Taillard'
summary: 'How do we measure what an investment is expected to earn, how risky it is, and how it moves with other investments, and why does that co-movement, not stand-alone volatility, decide the discount rate?'
objectives:
  - 'Explain with the SGS/URU example why diversifiable risk is not priced and why the discount rate depends on diversification.'
  - 'Compute realized return, expected return, excess return and risk premium, and tell realized (past) from expected (future).'
  - 'Compute the expected value, variance and standard deviation of a return from a scenario table.'
  - 'Estimate sample mean, variance and standard deviation from historical returns (dividing by \(T-1\)), and read the 1926–present asset-class record.'
  - 'Use the normal 68/95/99.7 rule to describe uncertainty, and recognize skewness and fat tails where it fails.'
  - 'Compute and interpret covariance, correlation and beta (from scenarios or data), and interpret autocorrelation.'
---
Every discount rate we used in the first half of the course was handed to us: "assume \(r = 10\%\)." Part C of the course asks
where that number comes from. The lecture's answer starts with a surprising example. A sunglasses shop and an umbrella shop each
pay a big dividend in one kind of weather and nothing in the other. On its own, each looks extremely risky; valued at a typical
stock's 10%, each is worth $5 million. But owning both pays the same amount whatever the weather, a risk-free perpetuity, so
together they are worth $100 million and **each** is worth $50 million: ten times the naive value. The risk of each firm disappears
in a portfolio, so nobody needs to be paid for bearing it. As the slide puts it: *to understand the discount rate, we first need to
understand diversification.*

To make that idea precise we need a vocabulary for risk and return. That is what this chapter builds:

1. [Why diversification sets the discount rate](/ch/risk-statistics/why-diversify/): Keynes vs Ecclesiastes, Bessembinder's
   finding that most single stocks are eventually wiped out, and the SGS/URU valuation.
2. [Returns and their moments](/ch/risk-statistics/return-moments/): realized, expected and excess returns, the risk premium, and the
   mean, variance and standard deviation of a scenario table.
3. [Historical returns](/ch/risk-statistics/historical-returns/): sample statistics (with \(T-1\)), a century of US stock and bond
   returns, skewness and kurtosis, the normal distribution and its fat-tailed failures.
4. [Covariance, correlation and beta](/ch/risk-statistics/covariance-beta/): how two returns move together, measured three ways,
   plus autocorrelation (how a return moves with its own past).

**How it connects.** The [portfolios chapter](/ch/portfolios/two-asset/) combines these statistics into portfolio risk
(where covariance becomes the star) and the efficient frontier. The [CAPM chapter](/ch/capm/market-portfolio/) then turns beta with
respect to the market into a discount rate, which feeds straight back into the WACC from the
[capital structure chapter](/ch/capital-structure/wacc/). Beta here is a **statistic** (a slope); in the CAPM it becomes **priced risk**.

**What the exam asks.** The final-review deck (L20 s.24) lists exactly this chapter's statistics: mean, variance, standard deviation,
covariance, correlation, beta. The classic problem gives a three- or four-scenario table for two variables (like the lecture's GDP
growth and S&P 500) and asks for \(\E\), \(\sigma\), Cov, \(\rho\) and \(\beta\), sometimes with a normal-distribution range. T/F items test
the intuition: stand-alone volatility is not what is priced, realized ≠ expected returns, fat tails, and reading correlations and
autocorrelations. Keep your units straight (decimals for variances) and show your table: partial credit depends on it.
