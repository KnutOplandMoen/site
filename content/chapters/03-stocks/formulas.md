## Equity markets

- **Seniority:** debt > preferred stock > common stock (residual claim). Limited liability: max loss = amount invested.
- **Primary market** (firm raises money): VC, IPO, SEO. **Secondary market** (investors trade): exchanges, OTC.
- **Market capitalization** = number of shares × price per share (= market value of equity).
- **Annual return incl. dividends** (realized return, L10–11): \( R = \dfrac{P_1 - P_0 + D_1}{P_0} \). U.S. stocks 1926–2024: mean ≈ 11.7%, SD ≈ 20%.

## DCF valuation of equity

| Formula | Meaning |
|---|---|
| \( FCF = (1-\tau)EBITDA + \tau \cdot Dep - CapEx - \Delta WC \) | Free cash flow (= \((1-\tau)EBIT + Dep - CapEx - \Delta WC\)) |
| \( CapEx_t = FA_t - FA_{t-1} + Dep_t \) | CapEx backed out from the fixed-asset path (Tesla) |
| \( TV_N = \dfrac{FCF_{N+1}}{r-g} = \dfrac{FCF_N(1+g)}{r-g} \) | Terminal value at date \(N\); discount by \((1+r)^N\); use a steady-state year |
| \( EV = \sum_{t=1}^{N} \dfrac{FCF_t}{(1+r)^t} + \dfrac{TV_N}{(1+r)^N} \) | Enterprise value = value of operations |
| \( \text{Equity} = EV + \text{non-operating assets (excess cash)} - \text{MV of debt} \) | Compare **equity** (not EV) with market cap |
| \( \text{Price per share} = \text{Equity} / \text{shares outstanding} \) | Tesla S1: 148.2 / 3.7 = $40.05 |

## Dividend discount model

| Formula | Meaning |
|---|---|
| \( P_0 = \sum_{t=1}^{\infty} \dfrac{D_t}{(1+r)^t} \) | DDM; \(P_t\) ex-dividend, \(D_t\) expected dividends |
| \( P_0 = \dfrac{D_1}{r-g} = \dfrac{D_0(1+g)}{r-g} \), \(g < r\) | Gordon growth model; \(D_0\) = just paid |
| \( P_t = \dfrac{D_{t+1}}{r-g} = P_0(1+g)^t \) | Price grows at \(g\) |
| \( r = \dfrac{D_1}{P_0} + g = \dfrac{D_0}{P_0}(1+g) + g \) | Implied cost of capital (MCD: 2.97% × 1.04 + 4% ≈ 7.1%) |
| Annuity \( \frac{A}{r}\left[1 - \frac{1}{(1+r)^T}\right] \); perpetuity \( \frac{A}{r} \) | First payment \(A\) at \(t = 1\) |
| Growing annuity \( \frac{A}{r-g}\left[1 - \left(\frac{1+g}{1+r}\right)^T\right] \); growing perpetuity \( \frac{A}{r-g} \) | |

## Growth, payout and ROE

| Formula | Meaning |
|---|---|
| \( p = D/EPS \), \( b = RE/EPS \), \( p + b = 1 \) | Payout and plowback ratios |
| \( ROE = EPS_t / BV_{t-1} \) | Earnings on beginning-of-year book value |
| \( D_t = (1-b)EPS_t = p \times ROE \times BV_{t-1} \) | Dividend |
| \( BV_t = BV_{t-1} + b \times EPS_t \) | Book value grows by retained earnings |
| \( g = b \times ROE \) | Sustainable growth (BV, EPS, \(D\) all grow at \(g\) if \(b\), ROE constant) |
| \( P_0 = \dfrac{ROE - g}{r - g} \times BV_0 \) | More growth raises price **iff ROE > r**; ROE = r ⇒ \(P_0 = BV_0\) |
| \( b = g/ROE \) | Plowback needed for a target growth rate |

## Multi-stage growth

| Formula | Meaning |
|---|---|
| \( P_0 = \sum_{t=1}^{N} \dfrac{D_t}{(1+r)^t} + \dfrac{P_N}{(1+r)^N} \), \( P_N = \dfrac{D_{N+1}}{r - g_2} \) | Two-stage DDM; \(g_1\) may exceed \(r\), \(g_2 < r\) |
| At the transition: \(b_2 = g_2/ROE\), \(D_{N+1} = (1 - b_2) \times ROE \times BV_N\) | Payout jumps when growth slows |
| World Granary: BV₀ = $150, ROE = r = 18% ⇒ \(P_0 = \$150\) for every plan | Growth at ROE = r creates no value |
