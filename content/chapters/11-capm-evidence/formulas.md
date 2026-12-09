## Evaluating managers (L13–14 s.51–52)

| Formula | Meaning |
|---|---|
| \( r_{p,t} - r_{f,t} = \alpha_p + \beta_p(r_{m,t} - r_{f,t}) + \varepsilon_{p,t} \) | Performance regression; intercept = alpha (per period of the data: monthly intercept × 12 ≈ annual) |
| \( \alpha_p = \bar r_p - [\,r_f + \beta_p(\bar r_m - r_f)\,] \) | Jensen's alpha = vertical distance to the SML; **CAPM ⇒ \(\alpha = 0\)** |
| \( \alpha^{\text{net}} = \alpha^{\text{gross}} - \text{expense ratio} \) | Fees come straight out of alpha |
| Copycat: \(\beta_p\) in index, \(1-\beta_p\) in T-bills | Same beta, expected return \(r_f + \beta_p(\bar r_m - r_f)\); alpha = what the fund adds beyond it |
| \( SR_p = \dfrac{\bar r_p - r_f}{\sigma_p} \) | Sharpe ratio: return per unit of **total** risk (whole portfolio); alpha/beta for a fund **added** to a diversified portfolio |
| \( \sigma_\varepsilon = \sqrt{\sigma_p^2 - \beta_p^2\sigma_m^2} \), \( R^2 = \beta_p^2\sigma_m^2/\sigma_p^2 \) | Idiosyncratic volatility and systematic share of variance |

Evidence: Jensen (115 funds, 1945–1964) α ≈ 0 before fees, ≈ −1.1% after; Carhart (1997) winners revert to the mean.

## No free lunch (s.53–63)

| Formula | Meaning |
|---|---|
| \( SR_m = 8.4\%/19.7\% \approx 0.43 \) | S&P 500 since 1926 (mean 11.7%, SD 19.7%, excess 8.4%) vs Fairfield 2.55 with \(\beta = 0.06\) |
| \( \beta_p = \sum_k w_k\beta_k,\ \ \alpha_p = \sum_k w_k\alpha_k \) | Portfolio beta and alpha are weighted averages |
| Short / inverse position: \(\beta \to -\beta,\ \alpha \to -\alpha\) | 50% inverse-Cramer (\(\beta \approx -1\)) + 50% SPY ⇒ \(\beta_p = 0\) |
| \( \beta_p = 0 \Rightarrow E[r_p] = r_f + \alpha_p \) | A zero-beta portfolio earns the risk-free rate under the CAPM (not riskless: idiosyncratic risk remains) |
| Market-neutral SPY weight: solve \(w \cdot 1 + (1-w)\beta_{\text{inv}} = 0\) | Just \(\beta_p = \sum_k w_k\beta_k = 0\) (s.62); no separate formula to memorize |

Evidence: Cramer α ≈ 0 (2005–09), −2.4%/yr since 2001, β ≈ 1. Hired managers: ≈ 3.5%/yr before vs ≈ 0.6% after (Goyal–Wahal). Berk–Green: inflows + diseconomies of scale kill alpha.

## Limits of the CAPM (s.64–69)

| Formula | Meaning |
|---|---|
| Excess-return SML: \( E[r_i] - r_f = \beta_i \times \text{MRP} \) | Through the origin, slope = MRP; data: much flatter (low β above, high β below) |
| Levering to \(\beta = 1\): weight \(1/\beta_L\); \( E[r] = r_f + (E[r_L] - r_f)/\beta_L \), \( \alpha = \alpha_L/\beta_L \) | Leverage scales beta **and** alpha (Buffett: leverage + low-β stocks) |
| B/M = book equity / market equity | High B/M = value, low B/M = growth; growth has **higher** β but lower returns |

## Factor models (s.70–78)

| Formula | Meaning |
|---|---|
| \( E(r_i) - r_f = \beta_{i,m}[E(r_m) - r_f] + \beta_{i,smb}E(r_{smb}) + \beta_{i,hml}E(r_{hml}) \) | Fama–French three-factor model; loadings from a multiple regression; SMB, HML are long–short ⇒ **no \(r_f\) subtracted** |
| \( r_{smb} \) = small − big; \( r_{hml} \) = high B/M − low B/M | Proxies for other systematic risks |
| FF alpha \(= \bar r_i - r_f - [\beta_{i,m}\text{MRP} + \beta_{i,smb}\bar r_{smb} + \beta_{i,hml}\bar r_{hml}]\) | A CAPM alpha may vanish once factor exposures are counted |
| \( SR = \text{mean excess} / \text{SD} \) on a-days vs n-days | Savor–Wilson: 1961–2014 a-days 0.54 vs n-days 0.20; 1997–2014 0.88 vs −0.04 |

Three interpretations of CAPM failures: investor mistakes · poor model (missing factors) · data issues. Joint-test problem: alpha is always relative to a risk model. CFOs: > 80% (large firms) use the CAPM for \(r_E\) in the WACC; CAPM = the benchmark.
