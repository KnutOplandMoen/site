### Leverage and risk
| Formula | Meaning |
|---|---|
| \(A = V = D + E\) | Market-value balance sheet (market values, not book). |
| \(\frac{D}{V} = \frac{D}{D+E}\) | Leverage ratio (debt-to-value), the course's default measure. |
| \(\frac{D}{E} = \frac{D/V}{1-D/V}\), \(\frac{D}{V} = \frac{D/E}{1+D/E}\) | Converting between the two. |
| \(\frac{A}{E} = 1 + \frac{D}{E}\); cushion \(= \frac{E}{A}\) | With safe debt, % change in equity = % change in assets × \(A/E\). Lehman: 30.7× gives a 3.26% cushion. |
| \(r_E = r_A + \frac{D}{E}(r_A - r_D)\) (realized) | Leverage amplifier, state by state, as long as the debt is paid in full. |
| \(\sigma_E = \left(1 + \frac{D}{E}\right)\sigma_A\) | Equity volatility with risk-free debt; the same as \(SD(r_p) = w \cdot SD(r_1)\) with borrowing (L11 s.72), with \(w = A/E\). |

### Modigliani–Miller (no taxes)
| Formula | Meaning |
|---|---|
| \(V_L = V_U\) | MM I: capital structure is irrelevant (no taxes, no distress costs, efficient and complete markets, fixed investment). |
| \(r_A = \frac{D}{V}r_D + \frac{E}{V}r_E\) | Cost of assets: value-weighted average, independent of leverage. Equal to the WACC when there are no taxes. |
| \(r_E = r_A + \frac{D}{E}(r_A - r_D)\) | MM II: the cost of equity rises linearly in \(D/E\). |
| Arbitrage: \(V(U) = E(U) = E(L) + B(L) = V(L)\) | Owning all of L's debt and equity replicates owning U. |

### Taxes
| Formula | Meaning |
|---|---|
| \(\text{ITS}_t = \tau \times \text{Interest}_t = \tau\, r_D D\) | Annual interest tax shield (marginal tax rate). |
| \(FCF^L = (1-\tau)\text{EBITDA} + \tau(\text{Dep} + \text{Int}) - \text{CapEx} - \Delta WC = FCF + \tau\,\text{Int}\) | Cash flow to all investors of a levered firm. |
| \(V_L = V_U + PV(\text{ITS})\) | MM 1963 with corporate taxes. |
| Constant \(D/V\): discount ITS at \(r_A\); perpetuity \(PV = \tau r_D D / r_A\) | Tax shields carry asset risk. (Fixed debt: at \(r_D\), APV, not in this course.) |
| Equity after a debt-financed payout \(= V_L - D\) | The shareholders gain \(PV(\text{ITS})\) (debt is fairly priced). |

### WACC
| Formula | Meaning |
|---|---|
| \(r_{WACC} = (1-\tau)\,r_D\frac{D}{V} + r_E\frac{E}{V}\) | After-tax WACC, with market weights. |
| \(V_0 = \sum_t \frac{FCF_t}{(1+r_{WACC})^t}\); \(\frac{FCF}{r_{WACC}}\); \(\frac{FCF_1}{r_{WACC} - g}\) | FCF on an **all-equity basis** (no interest, no ITS). Valid with constant \(D/V\) and the firm's risk. Equity \(= V - D\). |
| \(r_{WACC} = r_A - \tau\, r_D \frac{D}{V}\) | Derived, not on the slides: the same thing under the course's conventions (MM II without a tax term). |
| Flower Farm: 8.47%, FCF 17.775, NPV +9.77 vs −11.90, PV(ITS) 21.67 | L9 s.43–50 benchmark numbers. |

### Distress and the tradeoff theory
| Formula / fact | Meaning |
|---|---|
| \(V_L = V_U + PV(\text{ITS}) - PV(\text{distress costs})\) | Tradeoff theory. The optimum is where marginal ITS = marginal expected distress cost. |
| Direct costs ≈ 3–10% of pre-bankruptcy asset value | Plus indirect costs: customers, suppliers, employees, fire sales, gambling for resurrection. |
| Investment grade: AAA … BBB (Baa). Junk: BB (Ba) and below | A "fallen angel" is downgraded from BBB to BB. |
| CDS annual cost = spread × notional (1 bp = 0.01%) | 290 bp × $10M = $290,000 per year, paid quarterly. |

### Beta levering
| Formula | Meaning |
|---|---|
| \(\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E\) | Unlever (asset beta = portfolio of debt and equity). With \(\beta_D = 0\): \(\beta_A = \frac{E}{V}\beta_E\). |
| \(\beta_E = \beta_A + \frac{D}{E}(\beta_A - \beta_D)\); with \(\beta_D = 0\): \(\beta_A(1 + D/E)\) | Relever at the target \(D/E\) (no tax term in this course). |
| \(r = r_f + \beta(\E[r_M] - r_f)\) | CAPM for \(r_A\), \(r_E\), \(r_D\). |
| Pure play: unlever each comparable, average, relever, CAPM, WACC | Project or division cost of capital. |
| PSet 3-3: \(\beta = 0.84\), \(r_A = 8.88\%\), \(\beta_E = 1.40\), \(r_E = 12.8\%\), WACC \(= 8.52\%\) | Benchmark chain (\(r_f = 3\%\), \(\E[r_M] = 10\%\), 40% debt, \(\tau = 30\%\)). |
