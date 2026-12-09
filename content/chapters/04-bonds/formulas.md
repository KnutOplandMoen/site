Conventions: default-free (Treasury) bonds, **annual** coupons, **annual** compounding, \(t = 0\) today, cash flows at
the end of each year. \(F\) = face value, \(C\) = coupon = coupon rate × \(F\), \(T\) = maturity.

### Bond cash flows (4.1)

| Item | Formula | Note |
|---|---|---|
| Coupon bond | \(CF_t = C\) for \(t < T\); \(CF_T = C + F\) | coupon rate sets the payment, **not** the discount rate |
| Zero-coupon bond | \(CF_T = F\), nothing before | sells at a discount when rates > 0 |

### Zero-coupon bonds and spot rates (4.2)

| Formula | Meaning |
|---|---|
| \(P_t = \dfrac{1}{(1+r_t)^t}\) | price today of $1 paid at \(t\) = **discount factor** |
| \(r_t = \left(\dfrac{1}{P_t}\right)^{1/t} - 1\) | annualized \(t\)-year **spot rate** (works for \(t < 1\) too); prices per $100: use \(100/P_t\) |
| \(\PV(CF_t) = CF_t \times P_t = \dfrac{CF_t}{(1+r_t)^t}\) | any risk-free cash flow at \(t\) (law of one price) |
| \(\NPV = \sum_t CF_t\, P_t\) | risk-free project with a term structure: each date at its own spot rate |

### Coupon bonds: replication, bootstrapping, arbitrage (4.3)

| Formula | Meaning |
|---|---|
| \(P = \sum_{t=1}^{T} CF_t\, P_t^{ZC} = \sum_{t=1}^{T} \dfrac{CF_t}{(1+r_t)^t}\) | coupon bond = bundle of zeros (\(C\) zeros per coupon date, \(C+F\) at \(T\)) |
| \(P_T^{ZC} = \dfrac{P - \sum_{t<T} CF_t\, P_t^{ZC}}{CF_T}\) | **bootstrapping**: strip known early cash flows, solve for the last discount factor |
| Replicating portfolio | match cash flows date by date, **from the last date backward**; negative quantity = short sale |
| Arbitrage | price ≠ replication cost ⇒ buy the cheap one, sell the expensive one; profit today, zero future net cash flows |

### Yield to maturity (4.4)

| Formula | Meaning |
|---|---|
| \(P = \sum_{t=1}^{T} \dfrac{CF_t}{(1+y)^t}\) | YTM \(y\) = single rate at all horizons = bond's IRR |
| \(P = \dfrac{C}{y}\left[1 - \dfrac{1}{(1+y)^T}\right] + \dfrac{F}{(1+y)^T}\) | price given YTM (annuity + face) |
| ZCB: \(y = r_T = (F/P)^{1/T} - 1\) | YTM of a zero = spot rate |
| 2 periods: \(x = \dfrac{-C + \sqrt{C^2 + 4P(C+F)}}{2(C+F)}\), \(y = 1/x - 1\) | solves \(P = Cx + (C+F)x^2\), \(x = 1/(1+y)\) |
| Coupon = \(y\) ⇒ \(P = F\) (par); coupon > \(y\) ⇒ premium; coupon < \(y\) ⇒ discount | derived from the YTM formula (not on the slides); price and yield move **inversely** |
| Up-sloping curve: coupon-bond \(y\) slightly < \(r_T\); inverted: slightly > \(r_T\); flat: \(y = r\) | YTM = blend of spot rates, weighted toward big payments |

### Term structure and the Expectations Hypothesis (4.5)

| Formula | Meaning |
|---|---|
| \((1+r_{t,2})^2 = (1+r_{t,1})\bigl(1+E_t(r_{t+1,1})\bigr)\) | EH, 2 years: long rate = geometric average of expected short rates |
| \(r_{t,2} \approx \tfrac12\bigl(r_{t,1} + E_t(r_{t+1,1})\bigr)\) | arithmetic approximation |
| \((1+r_{t,n})^n = (1+r_{t,1})(1+E_t r_{t+1,1})\cdots(1+E_t r_{t+n-1,1})\) | EH, general |
| \(1 + E_t(r_{t+1,1}) = \dfrac{(1+r_{t,2})^2}{1+r_{t,1}} = \dfrac{P_1}{P_2}\) | implied expected 1-year rate next year; approx. \(2r_{t,2} - r_{t,1}\) |
| \(1 + E_t(r_{t+n-1,1}) = \dfrac{(1+r_{t,n})^n}{(1+r_{t,n-1})^{n-1}} = \dfrac{P_{n-1}}{P_n}\) | implied 1-year rate for year \(n\) |
| \((1+r_{t,2})^2 = (1+r_{t,1})(1+E_t r_{t+1,1}) + \text{Risk Premium}\) | modified EH (conceptual, L5 s.40): long rates also include a premium |

Reading the curve: under the EH, up-sloping ⇒ short rates expected to rise; inverted ⇒ expected to fall (inversions
have preceded U.S. recessions). With a risk premium the EH-implied rates **overstate** expected short rates.
