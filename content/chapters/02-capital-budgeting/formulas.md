### NPV rule (L2 s.24)

| Situation | Rule |
|---|---|
| Single project | Accept if \(\NPV > 0\) |
| Independent projects | Accept **all** with \(\NPV > 0\) |
| Mutually exclusive | Accept the **highest positive** \(\NPV\) |

\[ \NPV = CF_0 + \sum_{t=1}^{T} \frac{CF_t}{(1+r)^t} \]

**Which cash flows** (with vs without the project): incremental, after-tax; **exclude** sunk costs, unchanged allocated overhead, interest/financing; **include** opportunity costs of owned assets, side effects (cannibalization, complementary sales), CapEx, working capital.

### Accounting to free cash flow (L2 s.29–31, 40; L8 s.15)

- \(\text{EBITDA} = \text{Revenues} - \text{Operating expenses (excl. depreciation)}\); \(\text{EBIT} = \text{EBITDA} - \text{Dep}\)
- Taxes (no interest) \(= \tau\,(\text{EBITDA} - \text{Dep})\)
- Straight-line depreciation \(= (\text{Cost} - \text{Salvage value})/n\); book value after \(k\) years \(= \text{Cost} - k \times \text{Dep}\)
- Depreciation tax shield \(= \tau \times \text{Dep}\) per year of the **tax** life; PV of level shields \(= \tau\,\text{Dep} \times \frac{1}{r}\left[1 - (1+r)^{-n}\right]\)

\[ CF = (1-\tau)\,\text{EBITDA} + \tau \times \text{Dep} - \text{CapEx} - \Delta \text{WC} = (1-\tau)\,\text{EBIT} + \text{Dep} - \text{CapEx} - \Delta \text{WC} \]

Unlevered: no interest subtracted (financing is in the discount rate).

### Working capital (L2 s.34–39)

- \(\text{WC} = \text{Inventory} + \text{AR} - \text{AP}\) (alt.: operating current assets − current liabilities, excluding cash and short-term debt)
- \(\Delta \text{WC}_t = \text{WC}_t - \text{WC}_{t-1}\); increase = cash **outflow**, decrease = inflow
- WC as a % of sales: \(\text{WC}_t = k \times \text{Sales}_t\), the **same year's** sales (course default: Tesla L4 s.38, Tottenham), unless a problem says WC must be in place before the sales.
- Finite project: \(-\text{WC}\) at start, \(+\text{WC}\) recovered at end (not taxed). Perpetual project: never recovered.
- Cost of tying up \(W\) for \(n\) years: \(W - W/(1+r)^n\)

### Terminal items

- After-tax salvage \(= S - \tau\,(S - \text{BV})\): no tax if \(S = \text{BV}\); tax saving if \(S < \text{BV}\)
- Terminal value at \(N\): \(TV_N = CF_{N+1}/(r-g)\) (perpetuity: \(CF_{N+1}/r\)), discounted by \((1+r)^N\)
- Perpetual level project: \(\NPV = -\text{CapEx} - \text{WC}_0 + \frac{(1-\tau)\,\text{EBITDA}}{r} + \text{PV}(\text{tax shields})\)

### IRR (L3 s.28–37)

\[ CF_0 + \sum_{t=1}^{T} \frac{CF_t}{(1+\IRR)^t} = 0 \]

- Accept if \(\IRR > \IRR^*\) (hurdle). Agrees with NPV for a single conventional project (outflow first) with constant \(r\) and hurdle \(= r\).
- One period: \(\IRR = CF_1/I_0 - 1\). Perpetuity: \(C/I_0\). Growing perpetuity: \(C/I_0 + g\). Otherwise **bracket**: NPV > 0 at \(a\) and < 0 at \(b\) ⇒ IRR between \(a\) and \(b\) (conventional project). IRR above or below \(r\)? Check the sign of \(\NPV(r)\).
- Pitfalls: may not exist; several IRRs (when outflows also come later); ignores scale; ignores horizon. Fix: incremental cash flows, or just use NPV. Cash flows not "outflow first, then inflows" (later outflows, or an inflow first): compute the NPV.
- **Incremental IRR** = IRR of (project 2 − project 1) = the rate at which the two NPVs are equal (L3 s.35, s.42). Cost of capital below it (increment = outlay, then inflows): the bigger/longer project has the higher NPV.
- *Beyond the course (not examined):* textbooks' reversed rule for borrowing-type flows (accept if \(\IRR < r\)); exact two-period IRR from a quadratic in \(x = 1/(1+\IRR)\).
- Good use: breakeven discount rate; gap \(\IRR - r\) = sensitivity of the decision.

### Payback and PI (L3 s.38–42; L8 s.16)

- Payback: minimum \(k\) with \(CF_1 + \dots + CF_k \ge I_0 = -CF_0\); accept if \(k \le t^*\). Ignores time value and CFs after \(k\).
- Discounted payback: minimum \(k\) with \(\sum_{t=1}^{k} CF_t/(1+r)^t \ge I_0\). Still ignores CFs after \(k\).
- \(\text{PI} = \text{PV}(CF_1, \dots, CF_T)/I_0\); accept if \(\text{PI} > 1\) (\(\Leftrightarrow \NPV > 0\)). Ignores scale for mutually exclusive projects.
