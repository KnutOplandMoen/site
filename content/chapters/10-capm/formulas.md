### The market portfolio and the CML

| Formula | Meaning |
|---|---|
| \(\text{Risky money}_j = W_j - b_j\) | Investor \(j\)'s risky investment = wealth − risk-free position (\(b_j<0\) means borrowing). Holdings = risky money × tangency weights. |
| \(\sum_j b_j = 0\) | The risk-free asset is in zero net supply: total borrowing = total lending. |
| \(w^{M}_k = \dfrac{\text{market value}_k}{\sum \text{market values}} = w^{T}_k\) | Market (value) weights equal tangency weights (supply = demand). |
| \(E[r_p] = r_f + w(E[r_m]-r_f)\), \(\sigma_p = w\,\sigma_m\) | CML portfolio with fraction \(w\) in the market (\(w>1\) means levered). |
| \(E[r_p] = r_f + \dfrac{E[r_m]-r_f}{\sigma_m}\,\sigma_p\) | CML: efficient portfolios only. Slope = market Sharpe ratio. CML portfolios have \(\rho_{pm}=1\) and \(\beta_p = w\). |

### The CAPM and the SML

| Formula | Meaning |
|---|---|
| \(E[r_i] = r_f + \beta_i\,(E[r_m]-r_f)\) | CAPM: required return = cost of capital = risk-adjusted discount rate. \(E[r_m]-r_f\) = MRP. |
| \(\beta_i = \dfrac{\Cov(r_i,r_m)}{\Var(r_m)} = \rho_{im}\dfrac{\sigma_i}{\sigma_m}\) | Exposure to systematic risk. \(\Cov(r_i,r_m) = \rho_{im}\sigma_i\sigma_m\). |
| \(\beta_{r_f}=0\), \(\beta_m = 1\) | Risk-free asset earns \(r_f\); market earns \(E[r_m]\). \(\beta<0\) gives \(E[r]<r_f\) (insurance). |
| \(\beta_p = \sum_k w_k\beta_k\) | Portfolio beta = weighted average (weights sum to 1, may be negative). \(E[r_p] = r_f+\beta_p\,\text{MRP}\). |
| SML: \(E[r]\) vs \(\beta\), slope = MRP | Every asset lies on it if the CAPM holds. (CML: \(E[r]\) vs \(\sigma\), slope = Sharpe ratio; only efficient portfolios.) |
| \(\alpha_i = E[r_i] - [r_f + \beta_i(E[r_m]-r_f)]\) | Alpha: vertical distance to the SML. CAPM ⇔ \(\alpha=0\). Above the SML means underpriced. |
| \(P_0 = \dfrac{E[P_1 + D_1]}{1 + E[r_i]}\) | Price with the CAPM discount rate. A project earning exactly \(E[r_i]\) has NPV = 0. |
| Consistency checks | Betas given: higher \(\beta\) ⇒ higher \(E[r]\), all on one line through \(r_f\). Volatilities given: no asset may have a higher Sharpe ratio than \(M\). |

### Estimating beta

| Formula | Meaning |
|---|---|
| \(r_{i,t}-r_{f,t} = \alpha_i + \beta_i(r_{m,t}-r_{f,t}) + \varepsilon_{i,t}\) | CAPM regression. Slope = beta, intercept = alpha. |
| \(\hat\beta_i = \dfrac{\Cov(r_i-r_f,\,r_m-r_f)}{\Var(r_m-r_f)} \approx \dfrac{\Cov(r_i,r_m)}{\Var(r_m)}\) | OLS slope (minimizes \(SSE=\sum\varepsilon_t^2\)). Excel: `=SLOPE(y, x)` with the stock first. |
| \(\hat\alpha_i = (\bar r_i-\bar r_f) - \hat\beta_i(\bar r_m - \bar r_f)\) | OLS intercept. Excel: `=INTERCEPT(y, x)`. |
| Inputs | \(r_f\) = **current** T-bill yield (e.g. 3.7%); MRP = **historical** S&P 500 − T-bills (8.44%, 1926–2024); \(\beta\) from 3–5 years of weekly/monthly data. |
| \(\Var(r_i) = \beta_i^2\Var(r_m) + \Var(\varepsilon_i)\) | Total = systematic + idiosyncratic risk (because \(\Cov(\varepsilon,r_m)=0\) and \(E[\varepsilon]=0\)). |
| \(\sigma_\varepsilon = \sqrt{\sigma_i^2 - \beta_i^2\sigma_m^2}\) | Idiosyncratic volatility (subtract variances, not volatilities). |
| \(R^2 = \dfrac{\beta_i^2\Var(r_m)}{\Var(r_i)} = \rho_{im}^2\) | Systematic share of variance. Low for single stocks, ≈ 1 for diversified portfolios. |
| Apple (L13–14) | \(\hat\beta = 1.17\), \(\hat\alpha = 0.95\%\)/month (CI includes 0). \(E[r] = 3.7\% + 1.17\times 8.44\% = 13.57\%\). |

### From CAPM to the cost of capital

| Formula | Meaning |
|---|---|
| \(r_A = r_f + \beta_A(E[r_m]-r_f)\) | All-equity (unlevered) cost of capital. |
| \(\beta_A = \dfrac{D}{V}\beta_D + \dfrac{E}{V}\beta_E\) | Unlever (market values). With \(\beta_D=0\): \(\beta_A = \beta_E\,E/V\). |
| \(\beta_E = \beta_A + (\beta_A-\beta_D)\dfrac{D}{E}\) | Relever. With \(\beta_D=0\): \(\beta_E = \beta_A(1+D/E)\). No tax term in the course's version. |
| \(r_E = r_A + \dfrac{D}{E}(r_A - r_D)\) | MM II, the same relation in returns. |
| \(r_D = r_f + \beta_D(E[r_m]-r_f)\) | CAPM for debt. \(\beta_D = 0\) if the firm borrows at \(r_f\). |
| \(r_{WACC} = \dfrac{E}{V}r_E + \dfrac{D}{V}(1-\tau)\,r_D\) | WACC. Discount all-equity after-tax FCF; requires constant D/V. |
| Pure-play recipe | Comparables' \(\beta_E\) → unlever each → average \(\beta_A\) → relever at target D/E → CAPM \(r_E\) → WACC. Use the **project's** beta, not the firm's. |
| PSet 3-3 chain | \(\beta_A = 0.84\) → \(r_A = 8.88\%\) → 40% debt: \(\beta_E = 1.4\), \(r_E = 12.8\%\) → WACC (τ = 30%) = 8.52%. |
