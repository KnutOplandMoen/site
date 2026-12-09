## Portfolio weights and returns

| Formula | Meaning |
|---|---|
| \(V_p = \sum_i N_iP_i\), \(\;w_i = \dfrac{N_iP_i}{V_p}\), \(\;\sum_i w_i = 1\) | Market-value weights, relative to your **net** investment. Negative = short sale, or borrowing if the asset is the risk-free bond. |
| \(r_p = \sum_i w_ir_i\), \(\;E[r_p] = \sum_i w_iE[r_i]\) | Realized and expected portfolio return: always a weighted average. |

## Two risky assets

| Formula | Meaning |
|---|---|
| \(\Var(r_p) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\sigma_{12}\) | Sum of the 4 cells of the weighted covariance table. |
| \(\sigma_{12} = \rho_{12}\sigma_1\sigma_2\) | Covariance from correlation. |
| \(\rho = 1 \Rightarrow \sigma_p = w_1\sigma_1 + w_2\sigma_2\); \(\;\rho < 1 \Rightarrow \sigma_p < w_1\sigma_1 + w_2\sigma_2\) | Diversification helps iff \(\rho < 1\) (long-only weights). |
| \(\rho = -1\): \(w_1 = \dfrac{\sigma_2}{\sigma_1 + \sigma_2} \Rightarrow \sigma_p = 0\) | Perfect hedge. A riskless portfolio must earn \(r_f\). |
| \(w_1 = \dfrac{\bar\mu - E[r_2]}{E[r_1] - E[r_2]}\) | Weight for a target expected return \(\bar\mu\). |
| GMV mix: the lowest \(\sigma_p\) in a table of computed mixes (L11 s.70) | How the course locates the minimum-variance portfolio (Solver with many assets). A closed form exists but is beyond the course. |

## Risk-free asset, short sales, leverage

| Formula | Meaning |
|---|---|
| \(E[r_p] = wE[r_1] + (1-w)r_f = r_f + w(E[r_1] - r_f)\) | \(w\) in the risky asset, \(1-w\) in T-bills. |
| \(\sigma_p = \lvert w\rvert\,\sigma_1\) | \(\sigma_f = 0\) and \(\Cov(r_1, r_f) = 0\). The mixes lie on a straight line. |
| \(w > 1\): borrowing (margin); \(\;0 < w < 1\): lending | A negative risk-free weight is a loan. |
| \(w = \dfrac{\bar\mu - r_f}{E[r_1] - r_f}\); \(\;w = \bar\sigma/\sigma_1\) | Weight for a target return / target volatility. |
| Short sale: cash flows \(+P_0\) now, \(-(P_1 + D_1)\) later | Return on a short position \(= -r\). |

## N assets and the limits of diversification

| Formula | Meaning |
|---|---|
| \(\sigma_p^2 = \sum_{i=1}^N\sum_{j=1}^N w_iw_j\sigma_{ij}\) | \(N^2\) cells: \(N\) variances, \(N^2 - N\) covariance cells, \(N(N-1)/2\) distinct pairs. |
| 3 assets: \(\sum_i w_i^2\sigma_i^2 + 2w_1w_2\sigma_{12} + 2w_1w_3\sigma_{13} + 2w_2w_3\sigma_{23}\) | Three-asset variance. |
| \(\sigma_p^2 = \frac1n\overline{\Var} + \big(1 - \frac1n\big)\overline{\Cov} \to \overline{\Cov}\) | Equal weights \(1/n\): risk tends to the average covariance (systematic risk). |
| Identical \(\sigma, \rho\): \(\sigma_p^2 = \sigma^2\big[\frac1n + (1-\frac1n)\rho\big]\), floor \(\sigma\sqrt\rho\) | Diversifiable share of a single stock's variance \(= 1 - \rho\). |
| Independent (\(\rho = 0\)): \(\sigma_p = \sigma/\sqrt n\) | No floor (megafund example, optional). |

## Preferences and the efficient frontier

| Formula | Meaning |
|---|---|
| \(U = E[R_p] - \frac{\gamma}{2}\Var(R_p)\) | Mean–variance utility (decimals). \(\gamma\) = risk aversion (\(A\) in L13–14). \(U\) = certainty equivalent (interpretation, not on slides). |
| Indifference curve: \(E = U + \frac{\gamma}{2}\sigma^2\) | Upward sloping and convex. Higher \(\gamma\) → steeper. |
| Efficient frontier = upper part of the minimum-variance frontier (above the GMV portfolio) | Highest \(E\) for each \(\sigma\). Adding assets moves it north-west. |

## Tangency portfolio and CML

| Formula | Meaning |
|---|---|
| \(SR_P = \dfrac{E[r_P] - r_f}{\sigma_P}\) | Sharpe ratio = slope of the line from \(r_f\) through \(P\). Unchanged by leverage. |
| \(T = \arg\max SR\) | Tangency portfolio: risky portfolio with the highest Sharpe ratio. |
| CML: \(E[r_p] = r_f + \dfrac{E[r_T] - r_f}{\sigma_T}\,\sigma_p\) | All mixes of \(r_f\) and \(T\). Nothing lies above it. |
| On the CML: \(y = \sigma_p/\sigma_T\) in \(T\); \(\rho(r_p, r_T) = 1\); \(\beta_p = y\,\beta_T\) | CML portfolios are scaled copies of \(T\). |
| Two-fund separation | Everyone holds \(T\) + the risk-free asset. \(\gamma\) only sets the split. If all agree, \(T\) = the market portfolio (CAPM). |
