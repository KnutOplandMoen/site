Conventions: \(t = 0\) is today; cash flows at the end of each period; \(r\) is the rate **per period** (same period as the
cash flows).

## Time value and NPV

| Formula | Meaning |
|---|---|
| \(r = \dfrac{\text{increase in wealth}}{\text{amount invested}}\) | Rate of return |
| \(\PV = \dfrac{CF_t}{(1+r)^t}\) | Today's value of a cash flow at \(t\); \(1/(1+r)^t\) is the discount factor |
| \(\FV_T = CF_0(1+r)^T\) | Value at \(T\) of a cash flow today |
| \(r = r_f + \text{risk premium}\) | Discount rate = expected = required return = cost of capital |
| \(r = (CF_t/\PV)^{1/t} - 1\) | Implied rate (as in L5 s.12) |
| \(t = \ln(CF_t/\PV)/\ln(1+r)\) | Implied horizon: a derived convenience, not in the course (trying values of \(t\) works too) |
| \(\NPV = \sum_{t=0}^{T} \dfrac{CF_t}{(1+r)^t}\) | Accept if \(> 0\); mutually exclusive: highest NPV |
| \(\NPV(aCF) = a\NPV(CF)\); \(\NPV(X+Y) = \NPV(X)+\NPV(Y)\) | Scaling, additivity (no arbitrage) |
| \(\NPV(CF_1..CF_T) = \NPV(CF_1..CF_j) + \NPV(CF_{j+1}..CF_T)\) | Breaking up by time (both in today's dollars) |
| \(\FV_T = \NPV \times (1+r)^T\) | FV of a stream |

## Compounding

| Formula | Meaning |
|---|---|
| \(r_{\text{period}} = \text{APR}/m\) | APR = per-period rate × periods per year |
| \(\text{EAR} = (1 + \text{APR}/m)^m - 1\) | Effective annual rate, to compare rates with different compounding (L1 s.66; lower priority) |

## Perpetuities and annuities (first payment at \(t = 1\); value at \(t = 0\))

| Stream | PV |
|---|---|
| Perpetuity | \(\dfrac{A}{r}\) |
| Growing perpetuity (\(r > g\)) | \(\dfrac{A}{r - g}\), with \(A\) = **next** period's cash flow |
| Annuity, \(T\) payments | \(\dfrac{A}{r}\left(1 - \dfrac{1}{(1+r)^T}\right)\); \(\FV_T = A\dfrac{(1+r)^T - 1}{r}\) |
| Growing annuity | \(\dfrac{A}{r-g}\left(1 - \left(\dfrac{1+g}{1+r}\right)^T\right)\); \(\FV_T = A\dfrac{(1+r)^T - (1+g)^T}{r-g}\) |
| Growing annuity, \(r = g\) | \(\PV = \dfrac{T A}{1+r}\); \(\FV_T = T A (1+r)^{T-1}\) |
| Arithmetic growth (\(C\) at \(t=1\), \(+G\) per year) | \(\dfrac{C}{r} + \dfrac{G}{r^2}\) |

- **Timing:** each formula values the stream **one period before its first payment**.
- **Annuity due** (first payment at \(t = 0\)): \(\PV_{\text{due}} = (1+r)\PV_{\text{ordinary}}\) = \(A\) + ordinary annuity of \(T-1\).
- **Deferred** (first payment at \(t = k+1\)): \(\PV_0 = V_k/(1+r)^k\). Number of payments from \(t = a\) to \(t = b\): \(b - a + 1\).
- **Payment from PV:** \(A = \dfrac{\PV \cdot r}{1 - (1+r)^{-T}}\).

## Mortgages and loans

| Formula | Meaning |
|---|---|
| \(r = \text{APR}/12\), \(T = 12 \times \text{years}\) | Monthly units |
| \(\text{Interest}_m = r \cdot B_{m-1}\); \(\text{Principal}_m = A - \text{Interest}_m\); \(B_m = B_{m-1} - \text{Principal}_m\) | Amortization |
| \(B_k = \dfrac{A}{r}\left(1 - (1+r)^{-(N-k)}\right)\) | Balance = PV of remaining payments at the loan rate |
| \(\NPV_{\text{refi}} = \PV_{\text{new rate}}(A_{old} - A_{new}) - \text{costs}\) | Refinance the current balance over the remaining term |

## Real vs nominal

| Formula | Meaning |
|---|---|
| \(i = \text{CPI}_{t+1}/\text{CPI}_t - 1\) | Inflation |
| \(1 + r_{real} = \dfrac{1 + r_{nom}}{1 + i}\), \(r_{real} \approx r_{nom} - i\) | Real vs nominal returns (L6 s.38; textbooks call it the Fisher relation) |
| \(X_T/(1+i)^T\); \(Y(1+i)^T\) | Real value of nominal \(X_T\); nominal amount keeping real value \(Y\) |
| \(1 + g_{nom} = (1 + g_{real})(1 + i)\) | Growth rates |
| Nominal CFs at nominal \(r\); real CFs at real \(r\) | Same PV either way (derived from the L6 s.38 relation; not stated on the slides) |

## Valuing a business

| Formula | Meaning |
|---|---|
| \(V_0 = \sum_{t=1}^{N}\dfrac{CF_t}{(1+r)^t} + \dfrac{TV_N}{(1+r)^N}\) | Explicit forecast (≈5 yrs) + terminal value |
| \(TV_N = \dfrac{CF_{N+1}}{r - g} = \dfrac{CF_N(1+g)}{r - g}\) | Value **at \(N\)** of cash flows from \(N+1\) on |
| Equity = EV + excess cash − debt; price = equity/shares | EV = PV of free cash flows |
