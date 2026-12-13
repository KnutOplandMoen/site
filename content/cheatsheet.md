---
title: "Cheat sheet: everything on two sheets"
eyebrow: "For the final"
lede: "The final allows two sheets of paper with writing on both sides. These are those four pages: the formulas, the step-by-step recipes for the question types that keep coming back, and the traps."
note: "Print the PDF double-sided at 100% scale on A4 paper. Red text marks a common mistake. Lines that start with “Check” use numbers from past exams so you can test that you are using a formula the right way. Check with your instructor whether a printed sheet is allowed or whether it must be handwritten."
---

# First half: time value, projects, stocks, bonds, startups

## Time value of money

- **Timing rule.** Every annuity or perpetuity formula gives the value **one period before the first payment**. First payment at \(k+1\): the formula gives \(V_k\), then \({PV_0=V_k/(1+r)^k}\). Payments at dates 3 to 7: \({7-3+1=5}\) of them.

<figure class="csf"><svg viewBox="0 0 240 38" role="img" aria-label="Timeline: payments at 3, 4 and 5 are valued at 2 by the formula, then discounted two periods to 0">
<line class="ax" x1="12" y1="25" x2="228" y2="25"/>
<g class="ax"><line x1="20" y1="22" x2="20" y2="28"/><line x1="60" y1="22" x2="60" y2="28"/><line x1="100" y1="22" x2="100" y2="28"/><line x1="140" y1="22" x2="140" y2="28"/><line x1="180" y1="22" x2="180" y2="28"/><line x1="220" y1="22" x2="220" y2="28"/></g>
<text x="20" y="36" text-anchor="middle">0</text><text x="60" y="36" text-anchor="middle">1</text><text x="100" y="36" text-anchor="middle">2</text><text x="140" y="36" text-anchor="middle">3</text><text x="180" y="36" text-anchor="middle">4</text><text x="220" y="36" text-anchor="middle">5 …</text>
<text class="nv" x="140" y="19" text-anchor="middle">C₁</text><text class="nv" x="180" y="19" text-anchor="middle">C₁(1+g)</text><text class="nv" x="220" y="19" text-anchor="middle">…</text>
<circle class="rdf" cx="100" cy="25" r="1.8"/><text class="rdt" x="100" y="19" text-anchor="middle">formula value</text>
<path class="rd" d="M96 11 H26" marker-end="url(#csarr)"/><text class="rdt" x="60" y="7" text-anchor="middle">then ÷ (1+r)²</text>
<defs><marker id="csarr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#a83c32"/></marker></defs>
</svg></figure>

- **Perpetuity** \(PV=\dfrac{C_1}{r}\), \(C_1\) = first payment. **Growing** at \(g\) per period: \(PV=\dfrac{C_1}{r-g}\), needs \(r>g\).
- **Annuity** (\(T\) payments of \(A\)): \({PV=\dfrac{A}{r}\Big[1-\dfrac{1}{(1+r)^T}\Big]}\)
- **Growing annuity** (first payment \(A_1\)): \({PV=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\). If \(r=g\): \({PV=T\,A_1/(1+r)}\)
- **Future value** \({FV_T=PV\,(1+r)^T}\). First payment today (annuity due): multiply the ordinary value by \((1+r)\).
- **APR and EAR.** \(m\) = compounding periods per year (12 if monthly). Rate per period \(=APR/m\). Number of periods \(=m\times\) years. \({EAR=(1+APR/m)^m-1}\). Compare loans by EAR: lower is cheaper.
- **Real and nominal.** \({1+r_{real}=\dfrac{1+r_{nom}}{1+i}}\), \({i=\text{inflation}}\). Real value (today's money) of \(X_T\) is \({X_T/(1+i)^T}\). Growth: \({1+g_{nom}=(1+g_{real})(1+i)}\). *Nominal cash flows with the nominal rate, real with real. Never mix.*

## Recipe: saving for a target (retirement)

1. Deposits at \(t=1..T\): first \(A_1\), growing at \(g\), earning \(r\). Solve for \(A_1\): \({\dfrac{\text{Target}}{(1+r)^T}=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\)
2. Real value of the target: \({\text{Target}/(1+i)^T}\).
3. Same real value at inflation \(i'\) instead of \({i\text{:}}\) multiply the target and \(A_1\) by \(\Big(\dfrac{1+i'}{1+i}\Big)^T\). *Only if \(r\) and \(g\) stay the same in nominal terms. If \(g\) is real growth: new target \({=\text{real value}\times(1+i')^T}\), \({1+g=(1+g_{real})(1+i')}\), redo step 1.*

> **Check:** target 3M, \(T=40\), \(r=8\%\), \(g=3\%\) → \(A_1=8{,}124.58\). Inflation 2% → real value \({3\text{M}/1.02^{40}=1.359\text{M}}\). Inflation 3% instead → \({A_1\times(1.03/1.02)^{40}=8{,}124.58\times1.4773=12{,}002.8}\).

## Free cash flow and project NPV

- \({FCF=(1-\tau)\,EBITDA+\tau\,Dep}\) \({-\,CapEx-\Delta WC}\). \(\tau\) = tax rate, \(Dep\) = depreciation, \(\Delta WC\) = change in working capital. EBITDA = revenue − cash costs. Same: \({(1-\tau)\,EBIT+Dep-CapEx-\Delta WC}\), \({EBIT=EBITDA-Dep}\). *No interest in FCF.*
- **Include:** opportunity cost of assets you own (what you could sell or rent them for), lost profit on other products the project takes sales from. **Leave out:** sunk costs, overhead that does not change, interest.
- **Working capital** \(WC=\) inventory + receivables − payables, often a % of the same year's sales. The cash flow is the **change** \({WC_t-WC_{t-1}}\). A rise is an outflow.
- **Depreciation** is not a cash flow. Only the tax saving \(\tau\,Dep\) counts, and only during the tax life. Straight line: cost / years.
- **Selling the asset** at price \(S\): after-tax salvage \({=S-\tau\,(S-\text{book value})}\); book value = cost − depreciation taken so far. *If the question already says “after-tax”, do not tax it again.*
- **Terminal value** \(TV_N=\dfrac{FCF_{N+1}}{r-g}\). *It sits at \(N\): discount it by \((1+r)^N\).* *Use \(FCF_N(1+g)\) only if nothing in \(FCF_N\) stops after \(N\) (CapEx, ΔWC, depreciation).*

| Line | Year 0 | Each year | Last year |
|---|---|---|---|
| \((1-\tau)\,EBITDA\) | | ✓ | ✓ |
| \(+\,\tau\,Dep\) (tax life) | | ✓ | ✓ |
| \(-\,CapEx\) | ✓ | if any | if any |
| \(-\,\Delta WC\) | ✓ | ✓ | + WC back (if it ends) |
| + after-tax salvage | | | ✓ |
| \(+\,TV_N\) (if it goes on) | | | ✓ |

- Add the lines in each year: that is \(FCF_t\). \({NPV=\sum_t FCF_t/(1+r)^t}\). Accept if \(NPV>0\). Choosing one of several: highest NPV. If the project runs forever, WC never comes back.
- **IRR** = the rate that makes NPV zero. *Do not rank projects by IRR: it ignores size and timing.* Cash in first and payments later (a loan): a low IRR is good. Cash flows that sum to zero → IRR = 0.
- **From firm to share:** equity = \(V\) (PV of the FCF) + cash − debt. Price = equity / number of shares.

> **Check (year-1 FCF):** sales 2.0M growing 10%, cost of sales 40% and SG&A 5% of year-1 sales, WC 10% of sales, Dep 50k, CapEx 150k, \(\tau=30\%\). \({EBITDA=2.2\text{M}\times(1-0.40-0.05)=1.21\text{M}}\). \({FCF=0.7(1.21\text{M})+0.3(50\text{k})}\) \({-150\text{k}-0.1(2.2\text{M}-2.0\text{M})=692\text{k}}\)

## Stocks: price from dividends

- **Gordon growth** \(P_0=\dfrac{Div_1}{r-g}\), with \({Div_1=Div_0(1+g)}\); \(r\) = required return, \(g\) = dividend growth forever. *“Just paid” means \(Div_0\).*
- **Growth from reinvestment.** \(b\) = share of earnings kept, \(BV_0\) = book value per share, \(ROE\) = earnings / book value. \({EPS_1=ROE\times BV_0}\), \({Div_1=(1-b)\,EPS_1}\), \({g=b\times ROE}\).
- Keeping more earnings raises the price only if \(ROE>r\). If \(ROE=r\): \({P_0=BV_0=EPS_1/r}\) whatever \(b\) is.

> **Check:** \(EPS_1=5\), \(b=0.4\), \(ROE=15\%\), \(r=13\%\) → \(g=6\%\), \(Div_1=3\), \(P_0=42.86\).

## Bonds: spot rates and arbitrage

- **Discount factor** \(d_t=\dfrac{1}{(1+r_t)^t}\) = price today of 1 paid at \(t\); \(r_t\) = spot rate, the yearly rate from today to \(t\). From a zero-coupon bond: \({r_t=(\text{face}/P)^{1/t}-1}\).
- **Price** \({P=\sum_t CF_t\,d_t}\). Coupon = coupon rate × face. Last cash flow = coupon + face.
- **Next spot rate from a coupon bond:** \({d_T=\dfrac{P-\sum_{t<T}CF_t\,d_t}{CF_T}}\), then \({r_T=d_T^{-1/T}-1}\).
- **Yield to maturity** \(y\): the one rate with \({P=\sum_t CF_t/(1+y)^t}\). Coupon rate \(=y\) ⇔ \({\text{price}=\text{face}}\). Yield up ⇔ price down.
- **Forward rate** \(f\) (next year's one-year rate): \({(1+r_2)^2=(1+r_1)(1+f)}\), so \({1+f=d_1/d_2}\). Expectations hypothesis: \(f\) = expected rate, so a rising curve = rates expected to rise.

**Recipe: copy a bond, find the arbitrage**

1. Match the target's cash flows starting at the **last** date: units of the longest bond \({=CF^{target}_T/CF^{bond}_T}\).
2. Go one date back. Gap = target's cash there − cash the bonds already bought pay there. Cover it with the next shorter bond: units = gap / (its cash per unit). Negative = sell short. Repeat back to date 1.
3. Cost of the copy \(=\sum n_i P_i\), \(n_i\) = units of bond \(i\). This is the fair price.
4. Market price above cost: sell the target, buy the copy. Below: the reverse. Profit today = the gap. All later cash flows cancel.

> **Check:** 1y zero costs 95.238; 2y bond B (4% coupon) costs 99.045. \(r_1=5\%\), \(r_2=4.5\%\). Copy of a 2y zero (face 100): buy \(\tfrac{100}{104}\) of B, short 0.03846 of the 1y zero. Cost \({0.9615(99.045)-0.03846(95.238)=91.57}\). Quoted at 92 → sell it, buy the copy, keep 0.43.

## Duration and interest-rate risk

- **Duration** \(Dur=\dfrac{1}{P}\sum_t t\cdot\dfrac{CF_t}{(1+y)^t}\): the average time of the cash flows, weighted by present value. With spot rates: weights \(CF_t\,d_t/P\).
- Zero-coupon bond: \(Dur=T\). Higher coupon → shorter duration → less rate risk. Portfolio: value-weighted average.
- **Price change** \(\dfrac{\Delta P}{P}\approx-\dfrac{Dur}{1+y}\,\Delta y\). \({Dur/(1+y)}\) is the modified duration. *Use \(\Delta y\) as a decimal. Good for small changes only.*
- **Immunize** (protect against rate moves): match \({Dur_A\,V_A=Dur_L\,V_L}\) (A = assets, L = liabilities). With two bonds, weight \(x\) in bond 1 solves \({x\,Dur_1+(1-x)\,Dur_2=Dur_A}\).
- Assets shorter than liabilities (pension fund in T-bills): you lose when rates **fall**. Assets longer (bank with long loans): you lose when rates **rise**.

> **Check:** 2y bond, 5% coupon, face 1,000, \(y=4\%\): \(P=1{,}018.86\), \(Dur=1.95\), modified 1.88. Rates +2% → price about −3.76%.

## Startups: pre/post-money and dilution

- **Post-money** = pre-money + investment \(I\). Investor's stake \(=I/\text{post}\), so post \(=I/\text{stake}\). *Then pre = post − \(I\). \(I\)/stake is post, not pre.*
- Price per share = pre-money / old shares. New shares \(=I\) / price.
- **Dilution multiplies.** Founder's stake after several rounds \({=\prod_k(1-s_k)}\), \(s_k\) = stake sold in round \(k\). Selling 10% twice leaves 81%; selling 20% once leaves 80%.

# Second half: capital structure, cost of capital, portfolios

## Leverage ratios

- \(V=D+E\) at market values. \(\dfrac{D}{V}=\dfrac{D/E}{1+D/E}\), \(\dfrac{E}{V}=\dfrac{1}{1+D/E}\), \(\dfrac{D}{E}=\dfrac{D/V}{1-D/V}\).
- *“Debt-to-equity 100%” means \({D/V=E/V=50\%}\).*

## Does financing matter? (Modigliani–Miller)

- **No taxes, no frictions:** \(V_L=V_U\) (value with debt = value without). Financing only decides who gets the cash flows.
- **Cost of assets** \(r_A=\dfrac{D}{V}r_D+\dfrac{E}{V}r_E\) does not move with leverage.
- **Cost of equity** \(r_E=r_A+\dfrac{D}{E}(r_A-r_D)\) rises with leverage.
<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Returns against debt-to-equity: cost of equity rises in a straight line, cost of assets stays flat, cost of debt is flat and lower, WACC with taxes falls slowly">
<path class="ax" d="M22 4 V58 H232"/>
<text x="232" y="66" text-anchor="end">debt-to-equity D/E →</text><text x="26" y="8">return</text>
<path class="nvl" d="M22 34 L190 8"/><text class="nv" x="194" y="10">r<tspan dy="1.5" class="sb">E</tspan><tspan dy="-1.5"> rises</tspan></text>
<path class="ax" d="M22 34 H190"/><text x="194" y="33">r<tspan dy="1.5" class="sb">A</tspan><tspan dy="-1.5"> flat</tspan></text>
<path class="rd" d="M22 34 L190 40"/><text class="rdt" x="194" y="43">WACC if taxed</text>
<path class="ds" d="M22 50 H190"/><text x="194" y="53">r<tspan dy="1.5" class="sb">D</tspan></text>
</svg></figure>

- *“Debt is cheaper, so use more” is wrong:* more debt makes the equity riskier, \(r_E\) rises, and \(r_A\) stays the same.
- **With taxes:** \({V_L=V_U+PV(\text{tax shield})}\) \({-\,PV(\text{distress costs})}\). Tax shield each year \({=\tau\times r_D\times D}\). Its PV is easiest as \(V_L-V_U\): value at the WACC minus value at \(r_A\).
- **Trade-off:** add debt until the extra tax saving equals the extra expected distress cost (lost customers, forced asset sales, legal fees). Firms with stable cash flows and physical assets can carry more debt.

<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Firm value against debt ratio: flat without taxes, rising with the tax shield, hump-shaped once distress costs are included">
<path class="ax" d="M22 6 V58 H232"/>
<text x="230" y="66" text-anchor="end">debt ratio D/V →</text><text x="26" y="8">firm value</text>
<path class="ds" d="M22 46 H228"/><text x="27" y="55">no taxes: flat</text>
<path class="nvl" d="M22 46 L210 12"/><text class="nv" x="146" y="15" text-anchor="end">with tax shield</text>
<path class="rd" d="M22 46 Q140 24.6 214 56"/><text class="rdt" x="234" y="36" text-anchor="end">after distress costs</text>
<path class="ds" d="M110 37 V58"/><text x="113" y="55">best D/V</text>
</svg></figure>

## Betas and leverage

<figure class="csf"><svg viewBox="0 0 240 38" role="img" aria-label="Market-value balance sheet: assets on the left equal debt plus equity on the right">
<rect class="bx" x="6" y="3" width="108" height="32"/><rect class="bx" x="126" y="3" width="108" height="14"/><rect class="bx" x="126" y="17" width="108" height="18"/>
<text x="60" y="16" text-anchor="middle">Assets V</text><text class="nv" x="60" y="27" text-anchor="middle">β<tspan dy="1.5" class="sb">A</tspan><tspan dy="-1.5">, r</tspan><tspan dy="1.5" class="sb">A</tspan></text>
<text x="180" y="13" text-anchor="middle">Debt D: <tspan class="nv">β</tspan><tspan class="nv sb" dy="1.5">D</tspan><tspan class="nv" dy="-1.5">, r</tspan><tspan class="nv sb" dy="1.5">D</tspan></text>
<text x="180" y="29" text-anchor="middle">Equity E: <tspan class="nv">β</tspan><tspan class="nv sb" dy="1.5">E</tspan><tspan class="nv" dy="-1.5">, r</tspan><tspan class="nv sb" dy="1.5">E</tspan></text>
<text x="120" y="22" text-anchor="middle">=</text>
</svg></figure>

- The left side is the value-weighted average of the right side. A change in debt changes only the right side; \(\beta_A\) and \(r_A\) stay.
- **Remove leverage** \(\beta_A=\dfrac{D}{V}\beta_D+\dfrac{E}{V}\beta_E\).
- **Add leverage** \(\beta_E=\beta_A+\dfrac{D}{E}(\beta_A-\beta_D)\).
- If \(\beta_D=0\): \({\beta_A=\beta_E\cdot E/V}\) and \({\beta_E=\beta_A(1+D/E)}\).
- *No tax term in these formulas in this course.*
- If the question says \(\beta_D=0\): use 0 here, and still use its \(r_D\) in the WACC, even if \(r_D>r_f\).
- Debt called risky and no \(\beta_D\) given: \({\beta_D=(r_D-r_f)/(E[r_M]-r_f)}\).

## WACC

- \({WACC=\dfrac{E}{V}\,r_E+\dfrac{D}{V}\,r_D\,(1-\tau)}\). *Market values, not book values.*
- Discount FCF (which has no interest in it) at the WACC: \(V=\dfrac{FCF_1}{WACC-g}\), \({FCF_1=FCF_0(1+g)}\). Equity \(=V-D\).
- *Do not also add the tax shield to the cash flows: the \((1-\tau)\) already counts it.*
- No debt: \(WACC=r_E\) = the CAPM return at \(\beta_A\).
- Use the WACC only if \(D/V\) stays constant and the project is as risky as the firm. *A project with different risk needs its own beta, not the firm's WACC.*

## Recipe: the firm changes its debt

1. Old cost of equity: \({r_E=r_f+\beta_E(E[r_M]-r_f)}\). Turn \(D/E\) into \(D/V\).
2. Old WACC, then old value \(V=\dfrac{FCF_0(1+g)}{WACC-g}\).
3. Asset beta at the **old** weights: \({\beta_A=\tfrac{D}{V}\beta_D+\tfrac{E}{V}\beta_E}\).
4. New equity beta at the **new** \(D/E\): \({\beta_E=\beta_A+\tfrac{D}{E}(\beta_A-\beta_D)}\), which is \({\beta_A(1+D/E)}\) if \(\beta_D=0\). Then the new \(r_E\) from the CAPM.
5. New WACC at the new weights → new \(V\).
6. Explain: the value changes by the change in the PV of the tax shield. With no taxes it would not change.

- *Get the new \(r_E\) from \(\beta_A\) and the CAPM. Do not average \(r_D\) and \(r_E\) to find \(r_A\): when \(\beta_D=0\) but \(r_D>r_f\) the two disagree (9% vs 8.5% in the check).*

> **Check:** \(\beta_E=1.8\), \(D/E=1\), \(\beta_D=0\) (given), \(r_f=4\%\), \(E[r_M]=9\%\), \(r_D=5\%\), \(\tau=30\%\), \(FCF_0=100\), \(g=2\%\). \({r_E=13\%}\), \({WACC=0.5(13\%)+0.5(5\%)(0.7)=8.25\%}\), \({V=102/0.0625=1{,}632}\). Pay off all debt: \({\beta_A=0.5\times1.8=0.9}\), \({r_E=8.5\%=WACC}\), \({V=102/0.065=1{,}569}\). Value falls 63: the tax shield is gone.

## Recipe: discount rate from comparable firms

1. For each comparable: \(\beta_E=\dfrac{E[r]-r_f}{E[r_M]-r_f}\) if you are given its expected return.
2. Remove **its own** leverage. If \(\beta_D=0\): \({\beta_A=\beta_E\cdot E/V}\), with \({E/V=1-D/V}\); else the full formula. *Never average equity betas.*
3. Average the asset betas.
4. Project financed with equity only: \({r=r_f+\beta_A(E[r_M]-r_f)}\). With debt: add leverage at **your** \(D/E\) → \(r_E\) → WACC.
5. Discount the project's FCF and terminal value at that rate.

> **Check:** \(r_f=3\%\), premium 8%. Firm A: 19%, \(D/V=0.5\) → \(\beta_E=2\), \(\beta_A=1\). Firm B: 12.6%, \(D/V=0.25\) → \(\beta_E=1.2\), \(\beta_A=0.9\). Average 0.95 → \(r=10.6\%\).

> **Check (project):** CapEx 5, Dep 2.5 in years 1–2, ΔWC 0.3 in years 0–2, EBITDA 0.9 from year 3 growing 1.5%, \(\tau=35\%\). FCF: \({-5-0.3=-5.3}\); years 1–2 \({0.35(2.5)-0.3=0.575}\); \({FCF_3=0.65(0.9)=0.585}\), so \({TV_2=0.585/(r-0.015)}\). NPV −1.09 at 15%, +0.95 at 10.6%.

## Portfolios of risky assets

- \({\Cov(r_1,r_2)=\rho_{12}\,\sigma_1\,\sigma_2}\), with \(-1\le\rho\le1\). *Work in decimals: \(\sigma=20\%\) → \(\sigma^2=0.04\).*
- Weights sum to 1; a negative weight is a short sale. \({E[r_P]=\sum_i w_i\,E[r_i]}\).
- **Two assets** \({\sigma_P^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2\,w_1w_2\,\rho_{12}\,\sigma_1\sigma_2}\)
- **More assets:** add \(w_i^2\sigma_i^2\) for every asset and \({2\,w_iw_j\Cov_{ij}}\) for every pair.
- If \(\rho<1\) and both weights are positive, \(\sigma_P\) is below the weighted average of the \(\sigma\)'s. That is diversification.
- **Many stocks:** \(\sigma_P^2\) falls toward the average covariance, not to zero. Firm-specific risk goes; market risk stays.
- **Target return \(\mu\) with two assets:** \({w_1=\dfrac{\mu-E[r_2]}{E[r_1]-E[r_2]}}\).
- **Lowest-risk (minimum-variance) mix of two:** \({w_1=\dfrac{\sigma_2^2-\Cov_{12}}{\sigma_1^2+\sigma_2^2-2\,\Cov_{12}}}\). If \(\rho=0\): \(w_1=\dfrac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}\).

# Second half: risk-free asset, CAPM, forwards, true/false

## Adding the risk-free asset

- Put \(w\) in a risky mix \(P\), the rest in \(r_f\). Your portfolio: \({E[r]=r_f+w\,(E[r_P]-r_f)}\), \({\sigma=w\,\sigma_P}\). \(w>1\) means borrowing.
- Target return \(\mu\): \(w=\dfrac{\mu-r_f}{E[r_P]-r_f}\). Target risk: \({w=\sigma_{target}/\sigma_P}\).
- **Sharpe ratio** \(SR=\dfrac{E[r_P]-r_f}{\sigma_P}\) = slope of the line from \(r_f\) through \(P\). Mixing with \(r_f\) does not change it.
- **Which risky portfolio?** The one with the highest Sharpe ratio. Call it \(T\), the tangency portfolio. Its line beats every other line at any level of risk. *Not the highest return or the lowest \(\sigma\).*
- **Tangency mix \(T\) of two risky assets.** With \({e_i=E[r_i]-r_f}\): \({w_1=\dfrac{e_1\sigma_2^2-e_2\Cov_{12}}{e_1\sigma_2^2+e_2\sigma_1^2-(e_1+e_2)\Cov_{12}}}\), \({w_2=1-w_1}\).
- Everyone holds the same \(T\) plus \(r_f\). Risk preferences only decide how much goes in each.
- An asset with a poor return and high \(\sigma\) can still improve a portfolio if its correlation is low.

<figure class="csf"><svg viewBox="0 0 240 112" role="img" aria-label="Expected return against standard deviation: curved frontier of risky assets, and the straight line from the risk-free rate that touches it at the tangency portfolio">
<path class="ax" d="M22 4 V100 H234"/>
<text x="232" y="109" text-anchor="end">risk σ →</text><text x="2" y="9">E[r]</text>
<path class="nvl" d="M175 95 Q40 62 190 18"/>
<path class="rd" d="M22 78 L225 4"/>
<circle cx="159.5" cy="27.8" r="2.4"/><text x="164" y="38">T (best Sharpe ratio)</text>
<circle cx="111" cy="61.3" r="1.8"/><text x="107" y="70" text-anchor="end">lowest risk</text>
<circle cx="152" cy="68" r="1.3"/><circle cx="182" cy="54" r="1.3"/><circle cx="205" cy="74" r="1.3"/><text x="236" y="86" text-anchor="end">single stocks</text>
<text x="5" y="81">r<tspan dy="1.5" class="sb">f</tspan></text>
<text class="rdt" x="50" y="62" transform="rotate(-20 50 62)">lend</text><text class="rdt" x="192" y="8" text-anchor="end">borrow</text>
<text class="rdt" x="70" y="51" transform="rotate(-20 70 51)">slope = Sharpe ratio of T</text>
<text class="nv" x="146" y="97" text-anchor="end">risky assets only</text>
</svg></figure>

## Recipe: does a second fund help?

1. Mix \(P\) of the two funds: \(E[r_P]\) and \(\sigma_P\) from the two-asset formulas.
2. Weight \(w\) in \(P\) for the target return (formula in the box above). Risk \(=w\,\sigma_P\).
3. Lower risk at the same target (or a higher Sharpe ratio) = better.
4. “Find the best mix”: choose \(w_1\) to maximize \(\dfrac{E[r_P]-r_f}{\sigma_P}\). Write this, then solve it with the tangency formula (box above). Equal expected returns: that gives the lowest-risk mix.

> **Check:** \(r_f=5\%\); S&P 10%, \(\sigma=20\%\); EM 10%, \(\sigma=80\%\), \(\rho=0\). Target 7.5% with S&P only: \({w=0.5}\), risk 10%. Mix 90% S&P, 10% EM: \(\sigma_P=19.70\%\), \(E[r_P]\) still 10%, so \(w=0.5\), risk 9.85%. Better. Best mix (equal returns → lowest-risk formula): \({0.8^2/(0.8^2+0.2^2)=94.1\%}\) S&P.

## CAPM

- In equilibrium the tangency portfolio \(T\) is the **market portfolio** \(M\).
- **Security market line (SML, every asset):** \({E[r_i]=r_f+\beta_i\,(E[r_M]-r_f)}\). The bracket is the market risk premium. *Check whether the question gives \(E[r_M]\) or the premium.*
- **Beta** \(\beta_i=\dfrac{\Cov(r_i,r_M)}{\sigma_M^2}=\rho_{iM}\,\dfrac{\sigma_i}{\sigma_M}\). *\(\sigma_i\) on top, \(\sigma_M\) below.* Backwards: \({\sigma_i=\beta_i\,\sigma_M/\rho_{iM}}\). \(\beta_M=1\), \(\beta_{r_f}=0\).
- **Portfolio beta** \({\beta_P=\sum_i w_i\,\beta_i}\).
- **Capital market line (CML, efficient portfolios only):** \(E[r]=r_f+\dfrac{E[r_M]-r_f}{\sigma_M}\,\sigma\). On this line the weight in \(M\) is \({w=\sigma/\sigma_M=\beta}\) and the correlation with \(M\) is 1.
- Only market risk (\(\beta\)) earns a premium. A stock with a higher \(\sigma\) can have a lower expected return.

<figure class="csf"><svg viewBox="0 0 240 86" role="img" aria-label="Security market line: expected return against beta, starting at the risk-free rate and passing through the market at beta one">
<path class="ax" d="M12 76 H234 M60 78 V4"/>
<text x="232" y="85" text-anchor="end">beta β →</text><text x="64" y="9">E[r]</text>
<path class="nvl" d="M20 67.6 L228 7.5"/>
<circle cx="60" cy="56" r="2"/><text x="50" y="54" text-anchor="end">r<tspan dy="1.5" class="sb">f</tspan></text>
<circle cx="150" cy="30" r="2.4"/><text x="153" y="40">M</text>
<path class="ds" d="M150 30 V76"/><text x="150" y="85" text-anchor="middle">1</text><text x="60" y="85" text-anchor="middle">0</text>
<circle class="rdf" cx="104" cy="26" r="2"/><text class="rdt" x="100" y="22" text-anchor="end">α &gt; 0</text>
<circle class="rdf" cx="196" cy="42" r="2"/><text class="rdt" x="200" y="46">α &lt; 0</text>
<text x="14" y="62">β &lt; 0</text>
<text class="nv" x="232" y="64" text-anchor="end">slope = E[r<tspan dy="1.5" class="sb">M</tspan><tspan dy="-1.5">] − r</tspan><tspan dy="1.5" class="sb">f</tspan></text>
</svg></figure>

## Recipe: find the risk-free rate and the market return from two stocks

1. Betas: \({\beta_i=\rho_{iM}\,\sigma_i/\sigma_M}\).
2. Market risk premium \({=\dfrac{E[r_1]-E[r_2]}{\beta_1-\beta_2}}\).
3. \({r_f=E[r_1]-\beta_1\times\text{premium}}\). \({E[r_M]=r_f+\text{premium}}\). Check with stock 2.
4. If \(r_f\) is given: \(E[r_M]=r_f+\dfrac{E[r_1]-r_f}{\beta_1}\).

> **Check:** stock 1: 6.6%, \(\sigma=12\%\), \(\rho=0.6\). Stock 2: 5.4%, \(\sigma=24\%\), \(\rho=0.2\). \(\sigma_M=16\%\). \(\beta_1=0.45\), \(\beta_2=0.30\). Premium 8%, \(r_f=3\%\), \(E[r_M]=11\%\).

## Alpha and the two kinds of risk

- **Alpha** \({\alpha_i=E[r_i]-\big[r_f+\beta_i(E[r_M]-r_f)\big]}\). The CAPM says \(\alpha=0\). \(\alpha>0\): above the line. Either the stock is underpriced, or it carries a risk the CAPM misses.
- **Regression** \({r_i-r_f=\alpha_i+\beta_i\,(r_M-r_f)+\varepsilon_i}\). Slope = beta, intercept = alpha.
- **Total risk** \({\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_\varepsilon^2}\): market (systematic) part + firm-specific (idiosyncratic) part. So \({\sigma_\varepsilon=\sqrt{\sigma_i^2-\beta_i^2\sigma_M^2}}\). *Subtract variances, not \(\sigma\)'s.*
- \({R^2=\beta_i^2\sigma_M^2/\sigma_i^2=\rho_{iM}^2}\) = the share of the variance that is market risk.

> **Check:** \(\beta=0.6\), \(\sigma_i=33\%\), \(\sigma_M=30\%\) → \({\sigma_\varepsilon=\sqrt{0.1089-0.0324}=27.66\%}\).

- In the data the line is flatter than the CAPM says, and small and “value” firms earn more than their betas explain.

## Is this table consistent with the CAPM?

- Given betas: \({(E[r_i]-r_f)/\beta_i}\) must be the same for every asset (the market premium). Then all lie on one line through \(r_f\).
- Given \(\sigma\)'s: compute each Sharpe ratio \({(E[r]-r_f)/\sigma}\). None may beat the market's.
- A single stock sits **on** the SML but **below** the CML (on it only if its correlation with \(M\) is 1).

## Forwards and futures

- **Forward:** agree today on price \(F\) for delivery at \(T\). No cash today. Payoff at \(T\): buyer (long) \(S_T-F\), seller (short) \(F-S_T\).
- **Price** \({F=S_0\,(1+r_f)^T}\). You can copy the forward by buying the asset now with borrowed money.
- If the asset pays income before \(T\): \({F=(S_0-PV(\text{income}))(1+r_f)^T}\).
- *\(F\) is not a forecast of \(S_T\).* What people expect is already in \(S_0\).

| If \(F>S_0(1+r_f)^T\) | Today | At \(T\) |
|---|---|---|
| Sell forward | 0 | \(F-S_T\) |
| Borrow \(S_0\) | \(+S_0\) | \(-S_0(1+r_f)^T\) |
| Buy the asset | \(-S_0\) | \(+S_T\) |
| **Total** | **0** | \(F-S_0(1+r_f)^T>0\) |

- If \(F\) is too low: reverse every line (buy forward, sell the asset short, lend).

> **Check:** gold 2,000, \(r_f=5\%\), one year → \({F=2{,}100}\), even if analysts expect 2,200.

- **Futures** = forwards traded on an exchange: standard contracts, settled daily, with a clearing house, so almost no default risk. Same pricing.

## Why firms hedge

- With perfect markets hedging adds no value: investors can diversify themselves.
- It adds value only when risk is costly. It avoids distress costs. It keeps cash for good projects when outside money is expensive. It protects people who cannot diversify (employees, owner-managers).

## True or false: give the reason

- *The reason earns the points: right reasoning with the wrong label still got 3 of 5; a bare True/False can get 0. Add a number if you can.*
- **“A portfolio of all stocks has almost no risk.”** False. Market risk cannot be diversified away.
- **“A risky asset cannot return less than \(r_f\).”** False. With a negative beta it does, and investors accept that because it insures them against bad markets.
- **“Remove debt and value is unchanged.”** False with taxes: the tax shield is lost. True only with no taxes and no distress costs.
- **“T-bills are safe for a pension fund.”** False. Its liabilities are long: if rates fall they grow and the assets do not.
- **“A knock-out call can cost more than the normal call.”** False. It never pays more, so it cannot cost more.

# Second half: hedging and options

## Which way to hedge

| You are… | Your risk | Lock in the price | Keep the upside |
|---|---|---|---|
| Producer, owner (long) | price falls | sell forward or futures | buy a put |
| Buyer, user (short) | price rises | buy forward or futures | buy a call |

- A forward removes both bad and good outcomes at no cost. An option removes only the bad ones, for a premium.
- **Collar** = cheaper protection, strikes \(K_1<K_2\). Producer: buy a put at \(K_1\), sell a call at \(K_2\). Buyer: buy a call at \(K_2\), sell a put at \(K_1\). The price you get (or pay) stays between \(K_1\) and \(K_2\).
- *Selling a call (producer) or a put (buyer) is not a hedge.* It protects against a bad outcome only by the premium received, and gives up the good one.

## Calls and puts

- **Call** = right to buy at \(K\): payoff \(\max(S_T-K,\,0)\). **Put** = right to sell at \(K\): payoff \(\max(K-S_T,\,0)\).
- **Profit** = payoff − premium for the buyer. The seller (writer) gets the mirror image.
- Break-even (\(C\), \(P\) = premiums paid): call \({S_T=K+C}\), put \({S_T=K-P}\).
- European: exercise only at \(T\). American: any time up to \(T\). Pictures: price \(S_T\) across, payoff at \(T\) up, dashed = zero.

<figure class="csf"><svg viewBox="0 0 240 46" role="img" aria-label="Payoff shapes: buy call, buy put, sell call, sell put">
<g transform="translate(4 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M2 24 H26 L46 4"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy call</text></g>
<g transform="translate(63 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M6 4 L26 24 H50"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy put</text></g>
<g transform="translate(122 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M2 10 H26 L46 30"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell call</text></g>
<g transform="translate(181 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M6 30 L26 10 H50"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell put</text></g>
</svg></figure>

## Option strategies (payoff shapes)

- **Slopes add.** Stock held: +1 everywhere. A call you buy adds +1 above its strike; a put you buy adds −1 below its strike. Selling flips the sign. Level at \(S_T=0\): \(+K\) per put bought, \(-K\) per put sold. Then shift down by premiums paid, up by premiums received.

<figure class="csf"><svg viewBox="0 0 240 94" role="img" aria-label="Payoff shapes of six combinations">
<g transform="translate(1 0)"><path class="ds" d="M16 27 L43 0"/><path class="nvl" d="M10 19 H24 L43 0"/><text x="39" y="36" text-anchor="middle">Protective put</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put: floor at K</text></g>
<g transform="translate(81 0)"><path class="ds" d="M32 11 L43 0"/><path class="nvl" d="M16 27 L32 11 H62"/><text x="39" y="36" text-anchor="middle">Covered call</text><text x="39" y="43" text-anchor="middle" class="sm">stock − call: capped at K</text></g>
<g transform="translate(161 0)"><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Collar</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put K₁ − call K₂</text></g>
<g transform="translate(1 49)"><path class="ds" d="M8 22 H66"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Bull spread</text><text x="39" y="43" text-anchor="middle" class="sm">buy K₁ call, sell K₂</text></g>
<g transform="translate(81 49)"><path class="ds" d="M8 6 H66"/><path class="rd" d="M10 6 H24 L40 22 H62"/><text x="39" y="36" text-anchor="middle">Bear spread</text><text x="39" y="43" text-anchor="middle" class="sm">sell K₁ call, buy K₂</text></g>
<g transform="translate(161 49)"><path class="ds" d="M8 24 H66"/><path class="nvl" d="M17 2 L39 24 L61 2"/><text x="39" y="36" text-anchor="middle">Straddle</text><text x="39" y="43" text-anchor="middle" class="sm">buy call + put, same K</text></g>
</svg></figure>

- **Protective put:** worst value at \(T\) is \(K\); net of the premium, \(K-P\). **Straddle:** a bet on a big move either way; break-even \({K\pm(C+P)}\).
- **Butterfly:** buy calls at \(K_1\) and \(K_3\), sell two at \(K_2\). A bet that the price stays near \(K_2\). Picture above: dashed = stock alone (top row), zero (bottom row).

## Recipe: “is this a hedge?” (draw it)

1. Start with what the firm already has: a producer receives \(S_T\) (plot revenue); a buyer pays \(S_T\) (plot cost; each option it holds subtracts its payoff).
2. Add the slope of each option in each region between strikes. Work out the level at each strike.
3. Shift by the net premium. Producer's revenue: + (received − paid). Buyer's cost: + (paid − received).
4. Draw it next to the unhedged line. A real hedge lifts the **bad** outcomes: a floor for a producer, a ceiling on cost for a buyer.

<figure class="csf"><svg viewBox="0 0 240 86" role="img" aria-label="Producer's revenue against the price: unhedged, with futures, and with the two calls">
<path class="ax" d="M30 4 V74 H232"/>
<g class="ax"><line x1="95" y1="72" x2="95" y2="76"/><line x1="160" y1="72" x2="160" y2="76"/><line x1="225" y1="72" x2="225" y2="76"/></g>
<text x="30" y="84" text-anchor="middle">2.5</text><text x="95" y="84" text-anchor="middle">3</text><text x="160" y="84" text-anchor="middle">3.5</text><text x="225" y="84" text-anchor="middle">4</text>
<text x="2" y="8">revenue</text>
<path class="ds" d="M30 74 L225 14"/><text x="196" y="13" text-anchor="end">unhedged</text>
<path class="nvl" d="M30 54 H225"/><text class="nv" x="232" y="51" text-anchor="end">sell futures at 3: fixed</text>
<path class="rd" d="M30 64 L95 44 H160 L225 24"/><text class="rdt" x="232" y="63" text-anchor="end">sell call 3 + buy call 3.5: not a hedge</text>
<text x="232" y="71" text-anchor="end">price at T →</text>
</svg></figure>

> **Check (picture):** gas price now 3.00. A producer sells a call \(K=3\) for 0.75 and buys a call \(K=3.5\) for 0.50, net +0.25. Below 3: \(S_T+0.25\). Between: 3.25. Above 3.5: \(S_T-0.25\). Low prices gain only 0.25 and the upside is given away. Not a hedge. Real hedges: sell futures, buy puts, a collar.

## Put–call parity

- European options, same \(K\) and \(T\): \({C+\dfrac{K}{(1+r_f)^T}=P+S_0}\). *Use \(PV(K)\), not \(K\).*
- Both sides pay \(\max(S_T,K)\) at \(T\), so they must cost the same today. Use it to get a put price from a call price.
- If the left side costs more: sell the call, borrow \(PV(K)\), buy the put and the stock. Keep the difference today; everything cancels at \(T\). Reverse if the right side costs more.

## Pricing on a tree: copy the option

- Find \(a\) shares and \(b\) dollars in the risk-free asset (the replicating portfolio). They must pay what the option pays one step later: \({a\,S_{up}+b\,(1+r_f)=C_{up}}\) and \({a\,S_{down}+b\,(1+r_f)=C_{down}}\).
- Solution: \(a=\dfrac{C_{up}-C_{down}}{S_{up}-S_{down}}\), \(b=\dfrac{C_{up}-a\,S_{up}}{1+r_f}\). **Value:** \({C_{now}=a\,S_{now}+b}\). *No \((1+r_f)\) on \(b\) in the value.*
- Normal call: \({0\le a\le1}\), \({b\le0}\) (you borrow). Normal put: \({-1\le a\le0}\), \({b\ge0}\). A dead node (pays 0 both ways) gives \(a=b=0\). *Barrier payoffs can break these signs; that is not an error.*
- The value does not use the probability of going up, the stock's expected return, or anyone's risk preferences.
- Use the rate for one step. Annual \(r_f\) and steps of \(\Delta t\) years: \((1+r_f)^{\Delta t}\).

<figure class="csf"><svg viewBox="0 0 240 92" role="img" aria-label="Two-period tree with four separate paths, solved from right to left">
<g class="ax"><path d="M30 50 L84 26 M30 50 L84 74 M108 26 L160 10 M108 26 L160 38 M108 74 L160 62 M108 74 L160 88"/></g>
<text x="4" y="48">S₀ = 50</text><text class="nv" x="4" y="57">C₀ = 6.88</text>
<text x="86" y="22">60</text><text class="nv" x="82" y="36">C = 11.92</text>
<text x="86" y="70">40</text><text class="nv" x="86" y="84">C = 0</text>
<text x="163" y="12">uu: 72 → 22</text><text x="163" y="40">ud: 50 → 0</text><text x="163" y="64">du: 50 → 0</text><text x="163" y="90">dd: 32 → 0</text>
<text x="238" y="26" text-anchor="end">1. payoffs</text>
<text x="120" y="54" text-anchor="middle">2. solve a, b</text>
<text x="4" y="70">3. solve a, b</text>
</svg></figure>

> **Check (picture):** call, \(K=50\), \(r_f=4\%\) per step. End labels: stock price → call payoff. Steps differ by node (60 → 72 or 50). Up node: \(a=1\), \(b=-48.08\), \(C_u=11.92\). Start: \(a=0.596\), \(b=-22.93\), \(C_0=6.88\).

**Recipe: two periods**

1. Draw the stock tree. Keep all **four paths** (uu, ud, du, dd) apart.
2. Write the option's payoff at the end of each path.
3. Up node: its “up” and “down” are the end points uu and ud. Solve for \(a\), \(b\). Then \({C_u=a\cdot S_u+b}\), with \(S_u\) the price **at** the up node (60, not 72). Same at the down node.
4. Start: solve again with \(C_u\), \(C_d\) and \(S_u\), \(S_d\). \({C_0=a\,S_0+b}\).
5. Show the equations: the setup earns most of the points.

- *Solve node by node. The up and down steps may differ between nodes.*
- Quick check of a node with the risk-neutral probability \(q=\dfrac{S_{now}(1+r_f)-S_{down}}{S_{up}-S_{down}}\): value \(=\dfrac{q\,C_{up}+(1-q)\,C_{down}}{1+r_f}\). New \(q\) at every node.

## Unusual payoffs on the tree

- The payoff depends on the **path**, not only on the final price. *ud and du can pay differently.* The backward steps do not change.
- **Barrier, knock-out:** payoff 0 on every path that crossed the barrier at any node (down-and-out: fell below it; up-and-out: rose above it). **Knock-in:** pays only on paths that crossed. Knock-in + knock-out = normal option.
- **Asian (average price):** payoff \(\max(\bar S-K,\,0)\), with \(\bar S\) the average of the prices named in the question.
- **Cheaper or more expensive than the normal option?** Compare payoffs path by path. Never more and sometimes less → cheaper.
- An Asian option can pay more on one path and less on another, so that test fails. It is usually cheaper, because an average moves less than the price. Price both to be sure.
- An American call on a stock without dividends is never exercised early. An American put: at each node take the larger of the tree value and \(K-S\), and use that value in the step before.
- Check (tree above, average of \(t=1\) and \(t=2\)): averages 66, 55, 45, 36 → payoffs 16, 5, 0, 0. \(C_u=10.77\), \(C_d=0\), \(C_0=6.21\), below the normal call's 6.88.

> **Check (knock-out below 90):** \(S_0=100\), up 30%, down 15%, \(r_f=5\%\), \(K=100\). Prices 130 / 85, then 169, 110.5, 110.5, 72.25. Down first: 85 < 90, dead. Payoffs 69, 10.5, 0, 0. \(C_u=34.76\), \(C_d=0\), \(C_0=14.71\). Normal call 17.07, so the knock-in is worth 2.35.

## What moves an option's value

| When this rises | Call | Put |
|---|---|---|
| Stock price \(S\) | up | down |
| Strike \(K\) | down | up |
| Volatility \(\sigma\) | up | up |
| Interest rate \(r_f\) | up | down |
| Time to expiry \(T\) | up | usually up |

- Volatility helps both: the loss is limited, the gain is not.
- **Black–Scholes** uses \(S\), \(K\), \(T\), \(r_f\) and \(\sigma\), not the stock's expected return. You will not compute it.

## Options hidden in other things

- **Equity** of a firm with debt of face value \(D\) due at \(T\) = a call on the firm's assets with strike \(D\): it pays \(\max(V-D,\,0)\). **Risky debt** = safe debt − a put on the assets.
- **Real options:** the right to wait or expand is a call; the right to abandon is a put. Project value = NPV + option value. The option is worth more when uncertainty is high.
