---
title: 'The Weighted Average Cost of Capital (WACC)'
summary: 'One discount rate that blends the costs of debt and equity and builds in the tax shield. How to compute it, when it is valid, and the WG Flower Farm mini-case.'
slides: 'L9 s.36–38, 43–50, 55–56 (optional); L10 s.6–8; L20 s.20'
minutes: 25
---
::: motivation
World Granary's VP of business development has found a farm that produces "the world's most beautiful flowers". It costs $200M (L9 s.43). The CFO proposes to finance it with 60% debt and 40% equity and to keep that mix forever. Should WG buy the farm, and does the financing plan matter? You need a discount rate that reflects both the risk of the farm and the tax benefit of the debt, without forecasting every future interest payment. That rate is the **weighted average cost of capital**, the workhorse discount rate of corporate finance. Most firm and project valuations you will ever see use it.
:::

## The formula

The WACC is the average return the firm must pay its investors, weighted by how much of the firm each group finances, **after** accounting for the tax deductibility of interest.

::: formula Weighted average cost of capital (L9 s.37)
\[ r_{WACC} = (1-\tau)\,r_D\,\frac{D}{D+E} + r_E\,\frac{E}{D+E} \]
- \(\tau\): **marginal** corporate tax rate.
- \(D, E\): **market** values of debt and equity, so \(\frac{D}{D+E}\) and \(\frac{E}{D+E}\) are market weights that sum to 1.
- \(r_D\): cost of debt (the expected return lenders require, roughly the current yield on the firm's debt). \((1-\tau)r_D\) is the **after-tax cost of debt**.
- \(r_E\): cost of equity. In practice it usually comes from the CAPM (see [Section 6](../levering-beta/)), or from MM II.
:::

<div data-q="capital-structure-wacc-01"></div>

### Valuation with the WACC

::: formula Firm (enterprise) value with a constant leverage ratio
\[ V_0 = D_0 + E_0 = \sum_{t=1}^{\infty} \frac{FCF_t}{(1 + r_{WACC})^t} \]
- \(FCF_t\) is the free cash flow **as if the firm were all-equity financed**: \((1-\tau)\text{EBITDA} + \tau\,\text{Dep} - \text{CapEx} - \Delta WC\). It contains **no** interest and **no** tax shield.
- Perpetuity: \(V_0 = \dfrac{FCF}{r_{WACC}}\). Growing perpetuity: \(V_0 = \dfrac{FCF_1}{r_{WACC} - g}\).
- Equity value \(= V_0 - D_0\). Project NPV \(= V_0 - \text{investment}\).
:::

The tax shield enters through the **discount rate**, via the \((1-\tau)\) on the cost of debt, and **not** through the cash flows. The slide annotation says it plainly: "the WACC takes into account the tax shield benefit of debt." The midterm review put it as "you also get a tax shield from interest, but can forget about it as long as you discount using the WACC".

### Why it works

Let's check the one-period logic (L9 s.55–56, optional). Next year the firm must pay its investors \(E(1+r_E) + D(1+r_D)\). It will have the unlevered free cash flow \(FCF_1\), the tax shield \(\tau r_D D\), and the firm's continuation value \(V_1\). Setting the two equal and moving the tax shield to the left:
\[ E(1+r_E) + D\big(1 + (1-\tau)r_D\big) = FCF_1 + V_1 \;\;\Rightarrow\;\; V_0(1 + r_{WACC}) = FCF_1 + V_1. \]
So \(V_0 = \frac{FCF_1 + V_1}{1 + r_{WACC}}\). Repeating this year after year (with \(D/V\), and so the WACC, constant) gives the DCF formula above. The tax shield has been "paid for" by lowering the after-tax cost of debt.

::: intuition The WACC is \(r_A\) minus a tax subsidy
This shortcut is not on the slides; it follows from L9 s.24 and s.37. Combine the WACC with \(r_A = \frac{D}{V}r_D + \frac{E}{V}r_E\) (the pre-tax average, as in MM):
\[ r_{WACC} = r_A - \tau\,r_D\,\frac{D}{V}. \]
Without taxes the WACC **is** \(r_A\), flat in leverage (MM). With taxes, each unit of leverage lowers it by the tax saving per dollar of value, \(\tau r_D\). Try it in the widget below with the Flower Farm numbers.
:::

<div data-widget="capital-structure-cost-of-capital" data-title="WACC vs. leverage (Flower Farm numbers)" data-ra="0.0945" data-rd="0.0775" data-tax="0.21" data-dv="0.6"></div>

Keep \(r_D\) fixed and raise the tax rate: the red WACC line tilts down more steeply. The green \(r_E\) line rises with leverage whatever the tax rate. The model has no distress costs, so here more debt always lowers the WACC. [Section 5](../distress-tradeoff/) explains why real firms stop.

## When can we use the WACC? (L9 s.38, L20 s.20)

1. **Constant leverage ratio \(D/V\).** A single discount rate for every future year requires the same weights every year. So the firm must **rebalance**, with debt rising and falling with firm value. Then the tax shields are as risky as the firm, and discounting at the WACC gives the same value as discounting at \(r_A\) and adding \(PV(\text{ITS})\) at \(r_A\). If debt is fixed in dollars, \(D/V\) drifts and a single WACC no longer works (APV is used instead; beyond this course).
2. **The cash flows have the same risk as the firm.** A firm's WACC is right for projects that look like the firm's average business. A project in a different industry needs its own cost of capital, built from that industry's asset beta (Section 6).
3. **The WACC captures taxes, not distress costs.** It reflects the benefit of debt but not the expected costs of financial distress, which you must judge separately (Section 5).
4. **The cost of equity is usually estimated with the CAPM** ([Chapter 10](/ch/capm/cost-of-capital/)).

## Mini-case: WG Flower Farm (L9 s.43–50)

:::: example Should World Granary buy the flower farm, and how should it finance it?
**Facts.**
- The farm costs **$200M** today. The price is not tax-deductible or depreciable, because it is mostly land.
- It will generate **EBIT of $22.5M per year in perpetuity**, with no working capital and no further investment.
- The marginal tax rate is **21%**.
- The farm will be an independent subsidiary financed with **60% debt and 40% equity** (as fractions of the project's value), and that ratio will be maintained forever.
- With this financing, investors require **\(r_D = 7.75\%\)** and **\(r_E = 12\%\)**.
- Financed with equity only, the required return would be **\(r_A = 9.45\%\)**.

Work through four steps: (1) compute the WACC; (2) find the free cash flow and the NPV with the WACC; (3) find the NPV under all-equity financing; (4) explain the difference.

::: solution
**Step 1 — WACC** (L9 s.47):
\[ r_{WACC} = 7.75\% \times (1 - 0.21) \times 0.6 + 12\% \times 0.4 = 3.67\% + 4.80\% = 8.47\%. \]

**Step 2 — free cash flow and NPV** (L9 s.48). With no depreciation, capex or working capital, \(FCF = (1-\tau)\text{EBIT} = 0.79 \times 22.5 = \$17.775\)M per year, forever. This is the all-equity FCF: no interest, no tax shield.
\[ \NPV = -200 + \frac{17.775}{0.084735} = -200 + 209.77 = +\$9.77\text{M}. \]
**Accept**, with the proposed financing. (The slide divides by the unrounded WACC, 8.4735%. If you divide by the rounded 8.47% you get 209.86 and an NPV of 9.86, which is fine on an exam.)

**Step 3 — all-equity financing.**
\[ \NPV = -200 + \frac{17.775}{0.0945} = -200 + 188.10 = -\$11.90\text{M}. \]
**Reject**, if financed with equity only. Where does \(r_A = 9.45\%\) come from? It is the pre-tax weighted average: \(0.6 \times 7.75\% + 0.4 \times 12\% = 4.65\% + 4.80\% = 9.45\%\).

**Step 4 — reconcile the $21.67M difference** (L9 s.49). The value with debt is \(V_L = 209.77\). Debt is 60% of it: \(D = 0.6 \times 209.77 = \$125.9\)M. (The slide shows 125.91 because at this step it uses the rounded WACC, \(0.6 \times 209.86\).) The annual interest tax shield is
\[ \text{ITS} = \tau\, r_D\, D = 0.21 \times 7.75\% \times 125.9 = \$2.05\text{M}. \]
With constant \(D/V\), discount it at \(r_A\): \(PV(\text{ITS}) = 2.05/0.0945 = \$21.67\)M. And indeed
\[ V_L = V_U + PV(\text{ITS}) = 188.10 + 21.67 = 209.77. \]
Check the identity: \(9.45\% - 0.21 \times 7.75\% \times 0.6 = 9.45\% - 0.98\% = 8.47\%\), the WACC.

**Conclusion** (L9 s.50). The farm is only worth buying because of the tax benefits of debt financing. But the case ends with a warning: with too much debt, WG could become the "Bankrupt Flower Farm". Distress costs are not in the WACC.
:::
::::

<div data-q="capital-structure-wacc-06"></div>

## A second example: a growing firm

:::: example Valuing equity with a growing perpetuity
Northwind Utilities expects free cash flow (all-equity basis) of $40M next year, growing at 2% per year forever. It keeps \(D/V = 30\%\). Its debt yields 5%, its cost of equity is 11% and its tax rate is 25%. It has 20 million shares. What are the firm value, the equity value and the price per share?

::: solution
\[ r_{WACC} = 0.3 \times 5\% \times 0.75 + 0.7 \times 11\% = 1.125\% + 7.70\% = 8.825\% \]
\[ V_0 = \frac{40}{0.08825 - 0.02} = \frac{40}{0.06825} = \$586.08\text{M} \]
Debt is 30% of value, \(D = \$175.82\)M, so \(E = 586.08 - 175.82 = \$410.26\)M, and the price per share is \(410.26/20 = \$20.51\).

Two checks: the pre-tax average is \(r_A = 0.3 \times 5\% + 0.7 \times 11\% = 9.2\%\), and \(9.2\% - 0.25 \times 5\% \times 0.3 = 8.825\%\) ✓. If you had discounted at \(r_A\), the value would be \(40/0.072 = \$555.6\)M. The roughly $30M difference is the PV of the tax shields.
:::
::::

<div data-q="capital-structure-wacc-11"></div>

::: pitfall What students get wrong on WACC questions
- **Book instead of market weights.** Use the market value of equity (shares × price) and of debt.
- **Forgetting \((1-\tau)\)** on the cost of debt, or applying it to the cost of equity. Dividends are not tax-deductible.
- **Double counting the tax shield.** With the WACC, discount the *unlevered* FCF. Never add \(\tau \times \text{Interest}\) to the cash flows as well.
- **Using \(D/E\) as a weight.** The weights are \(D/V\) and \(E/V\).
- **Using the firm's WACC for a project of different risk.** A low-risk utility evaluating a biotech venture needs a biotech discount rate.
- **Assuming leverage can always rescue a bad project.** The WACC ignores distress costs, and \(r_D\) and \(r_E\) both rise as leverage gets high.
:::

::: exam How this is tested
The WACC is among the most likely computations on the final. Typical items:

- compute the WACC from market values or from given weights;
- value a perpetuity or growing perpetuity, then the equity value and the share price;
- compare with the all-equity NPV and explain the gap as \(PV(\text{ITS})\) (Flower Farm);
- WACC at a target leverage after relevering beta (PSet 3-3 Q8, see Section 6).

True/False items target the caveats: constant \(D/V\), project vs firm risk, no distress costs, and no double counting. Also review the Buffett case, which computes the WACC at 10/20/30% leverage with rating-dependent yields.
:::

::: recap
- \(r_{WACC} = (1-\tau)r_D\frac{D}{V} + r_E\frac{E}{V}\), with market weights and the marginal tax rate.
- Value = all-equity FCF discounted at the WACC. The tax shield is in the rate, not in the cash flows.
- Valid when \(D/V\) is constant and the cash flows have the firm's risk. It ignores distress costs.
- Under the course's conventions, \(r_{WACC} = r_A - \tau r_D \frac{D}{V}\), and \(FCF/r_{WACC} = V_U + PV(\text{ITS})\), with the tax shields discounted at \(r_A\).
- Flower Farm: WACC 8.47%, NPV +$9.77M with debt vs −$11.90M all-equity. The $21.67M difference is \(PV(\text{ITS})\).
:::
