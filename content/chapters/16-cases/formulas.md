### Tottenham: valuing a firm and its projects

| Formula | Meaning |
|---|---|
| \(FCF_t = (1-\tau)\,EBITDA_t + \tau\,Dep_t - CapEx_t - \Delta WC_t\) | Free cash flow; interest is **not** subtracted |
| \(\Delta WC_t = w\,(\text{Rev}_t - \text{Rev}_{t-1})\), with \(w = -58\%\) in the case | Negative \(w\): growth **releases** cash, decline consumes it |
| \(TV_N = \dfrac{FCF_{N+1}}{r-g} = \dfrac{FCF_N(1+g)}{r-g}\), discounted by \((1+r)^N\) | Terminal value at the **end** of the forecast; needs \(g<r\) |
| \(EV = \sum_{t=1}^{N} \dfrac{FCF_t}{(1+r)^t} + \dfrac{TV_N}{(1+r)^N}\) | Value of operations (case: \(r = 10.25\%\)) |
| Equity = EV + cash − debt; price = equity / shares | Case 1 bridge; compare with £13.80 |
| \(\NPV(\text{project}) = \sum_t \Delta FCF_t/(1+r)^t\) | Incremental cash flows; no sunk costs, no financing flows |
| \(\NPV(A \,\&\, B) = \NPV(A) + \NPV(B \mid A)\) | Interacting projects (striker worth more with the stadium). Additivity (L1) still holds for cash flows: the cash flows of "both" are not the sum of the stand-alone cash flows, so the stand-alone NPVs do not add |
| \(E[\Delta\text{Rev}] = p \times \text{boost}\) | Use expected cash flows (injury risk) |

### Strava: start-up valuation and term sheets

| Formula | Meaning |
|---|---|
| Post-money = \(I/\alpha\); pre-money = post − \(I\) | \(4.595/0.3919 = \$11.72\)M post, \(\$7.13\)M pre |
| Price per share = \(I\) / new shares | \(4{,}595{,}000/14{,}210{,}232 = \$0.3234\) |
| Founders' share = 1 − VC stake − option pool (fully diluted) | The pool dilutes existing holders, not the VC |
| \(FCF = EBIAT - \Delta NOWC\) (no capex) | Deferred revenue makes \(\Delta NOWC < 0\) |
| Steady-state terminal FCF \(= EBIAT\,(1+g) + g\,\lvert NOWC\rvert\) (for negative NOWC) | Application of \(\Delta WC = w\,\Delta\text{Rev}\) at growth \(g\); do not capitalise a growth-driven WC inflow |
| Equity = PV(FCF) + TV PV + cash after financing; stake = \(\alpha \times\) equity | Case Q1 (WACC 16%) |
| Dividend: \(D/r\) (perpetuity) or \(\frac{D}{r}\left[1-(1+r)^{-T}\right]\) (annuity) | Upper bounds if non-cumulative; \(D = 4\% \times 4.595\)M |
| Liquidation preference (1×, non-participating): in a sale, the greater of the \$4.595M preference and the as-converted 39.19% | Definition (Strava term sheet footnote 1); payoff calculations beyond it are beyond the course |
| Effective pre-money = existing shares × price per share | Excludes the new option pool (Strava: \$6.25M vs headline \$7.13M) |


### Buffett / Media General: WACC, ratings, loan, warrants

| Formula | Meaning |
|---|---|
| \(FCF = (1-\tau)\,EBIT + D\&A - CapEx - \Delta NWC\) | \(\tau = 35\%\) |
| \(WACC = (1-\tau)\,r_D\,\frac{D}{V} + r_E\,\frac{E}{V}\) | Constant target D/V |
| Coverage = EBIT / (\(r_D \times D\)) → rating → \(r_D\) | Iterate until the rating reproduces itself |
| \(\beta_A = \frac{E}{V}\beta_E + \frac{D}{V}\beta_D\); \(\beta_E = \beta_A + (\beta_A - \beta_D)\frac{D}{E}\) | Pure-play betas (\(\beta_D = 0\): \(\beta_A = \beta_E(1 - D/V)\)) |
| \(r_E = r_f + \beta_E\,(E[r_m] - r_f)\) | CAPM cost of equity |
| Proceeds = face × (1 − discount) | \(400 \times 0.885 = \$354\)M |
| \(PV = \sum_{k=1}^{4T} \frac{cF/4}{(1+y/4)^k} + \frac{F}{(1+y/4)^{4T}}\); NPV = PV − proceeds | Loan at the market yield (CCC+ 10.26%), read as an APR because the case's payments are quarterly; if \(y\) is an annual effective yield (the Bonds convention), discount at \((1+y)^{k/4}\) instead (NPV ≈ +\$59M) |
| Penny warrants \(\approx N\,(P - 0.01)\) | \(4.65\text{M} \times (3.14 - 0.01) = \$14.6\)M |
| Deal NPV = (V − excluded assets − price) + loan NPV + warrants | Illustrative ≈ \(14 + 51 + 15 \approx \$80\)M |
