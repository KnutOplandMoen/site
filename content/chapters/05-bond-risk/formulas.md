### Interest-rate risk (L6 s.10–13)

| Quantity | Formula | Notes |
|---|---|---|
| ZCB price ($1 face) | \(P_{t,n} = \dfrac{1}{(1+r_{t,n})^n}\) | \(r_{t,n}\) = \(n\)-year spot rate at \(t\) (= YTM of the ZCB) |
| Hold-to-maturity return | \(R_{t,t+n} = \dfrac{1}{P_{t,n}} - 1 = (1+r_{t,n})^n - 1 \approx n\,r_{t,n}\) | Locked in at purchase (no default) |
| One-period return | \(R_{t,t+1} = \dfrac{P_{t+1,n-1} - P_{t,n}}{P_{t,n}}\), \(P_{t+1,n-1} = \dfrac{1}{(1+r_{t+1,n-1})^{n-1}}\) | Negative if rates rise enough; equals \(r\) if a flat curve is unchanged |

### Duration (L6 s.15–26)

| Quantity | Formula | Notes |
|---|---|---|
| Duration (Macaulay) | \(D = \displaystyle\sum_{t=1}^{T} \frac{PV(CF_t)}{P}\,t = \frac{1}{P}\sum_{t=1}^{T}\frac{CF_t\,t}{(1+y)^t}\) | Years; PV-weighted average time of cash flows |
| Modified duration | \(MD = \dfrac{D}{1+y}\) | % price change per 1.00 change in \(y\) |
| Price change | \(\dfrac{\Delta P}{P} \approx -MD\,\Delta y\); \(\Delta P \approx -MD\,\Delta y\,P\) | Small, **parallel** shifts; \(\Delta y\) in decimals |
| Zero-coupon bond | \(D = T\) | |
| Coupon bond | \(D < T\); higher coupon ⇒ lower \(D\) | Longer maturity ⇒ (generally) higher \(D\). Derived (not on the slides): higher \(y\) ⇒ lower \(D\) |
| Perpetuity | \(D = \dfrac{1+y}{y}\) | e.g. 21 years at 5% |
| Portfolio | \(D_{A+B} = \dfrac{B_A}{B_A+B_B}D_A + \dfrac{B_B}{B_A+B_B}D_B\) | Market-value weights |

With spot rates, use \(PV(CF_t) = CF_t/(1+r_t)^t\) as the weights (Spring 2026 Q4c). Convexity: qualitative only. The
true price lies **above** the MD line, so the approximation is poor for large \(\Delta y\).

### Immunization (L6 s.29–34; L8 s.37)

| Quantity | Formula | Notes |
|---|---|---|
| Value changes | \(\Delta P^{A} \approx -\dfrac{D^{A}}{1+y}\Delta y\,P^{A}\); \(\Delta P^{L} \approx -\dfrac{D^{L}}{1+y}\Delta y\,P^{L}\) | |
| Surplus change | \(\Delta S \approx -\dfrac{\Delta y}{1+y}\left(D^{A}P^{A} - D^{L}P^{L}\right)\) | \(S = P^{A} - P^{L}\) |
| Immunization | \(D^{A}P^{A} = D^{L}P^{L}\) (if \(P^{A} = P^{L}\): \(D^{A} = D^{L}\)) | Local; rebalance as rates and time change |
| Two-bond weight | \(w_{long} = \dfrac{D^{*} - D_{short}}{D_{long} - D_{short}}\), \(D^{*} = \dfrac{D^{L}P^{L}}{P^{A}}\) | For ZCBs, \(D\) = maturity |

\(D^{A} > D^{L}\): lose if rates rise (SVB, S&Ls). \(D^{A} < D^{L}\): lose if rates fall (GM pension, pension in T-bills).

### Inflation risk (L6 s.37–42)

| Quantity | Formula | Notes |
|---|---|---|
| Inflation | \(i = \dfrac{CPI_{t+1}}{CPI_t} - 1\) | |
| Real return | \(1 + r_{real} = \dfrac{1+r_{nom}}{1+i}\); \(r_{real} \approx r_{nom} - i\) | Approximation only for small \(i\) |
| TIPS | Principal and coupons indexed to the CPI | Risk-free in real terms; TIPS yield is a real yield |
| Breakeven inflation | \(\approx y_{nominal} - y_{TIPS}\) (same maturity) | Expect inflation above it ⇒ buy TIPS, sell nominals |

### Default risk (L6 s.44–47)

| Quantity | Formula | Notes |
|---|---|---|
| Defaultable 1-year ZCB | \(P = \dfrac{p\times \$1 + (1-p)\times 0}{1+r}\) | PV of the **expected** payoff |
| Promised yield | \(\dfrac{\$1}{P} - 1 = \dfrac{1+r}{p} - 1 > r\) | Derived from the slide formula and \(y = 1/P - 1\) (not on the slides). Expected return = \(r\) in this model |
| Implied default probability | \(1 - p = 1 - P(1+r)\) | Derived (the slide formula run backwards; not on the slides) |
| Ratings | Investment grade: Aaa–Baa / AAA–BBB; junk: Ba / BB and below | Moody's / S&P, Fitch |
