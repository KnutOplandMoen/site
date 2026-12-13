---
title: "Cheat sheet: everything on two sheets"
eyebrow: "For the final"
lede: "The final allows two sheets of paper with writing on both sides. These are those four pages: the formulas, the step-by-step recipes for the question types that keep coming back, and the traps."
note: "Print the PDF double-sided at 100% scale on Letter paper (A4 also works with “fit to page”). Red text marks a common mistake. Lines that start with “Check” use numbers from past exams so you can test that you are using a formula the right way. Check with your instructor whether a printed sheet is allowed or whether it must be handwritten."
---

# First half: time value, projects, stocks, bonds, startups

## Time value of money

- **Timing rule.** Every stream formula gives the value **one period before the first payment**. First payment at \(k+1\) → value at \(k\), then \(PV_0 = V_k/(1+r)^k\). Payments from \(a\) to \(b\): there are \(b-a+1\).

<figure class="csf"><svg viewBox="0 0 240 34" role="img" aria-label="Timeline: payments at 3, 4 and 5 are valued at 2 by the formula, then discounted two periods to 0">
<line class="ax" x1="12" y1="20" x2="228" y2="20"/>
<g class="ax"><line x1="20" y1="17" x2="20" y2="23"/><line x1="60" y1="17" x2="60" y2="23"/><line x1="100" y1="17" x2="100" y2="23"/><line x1="140" y1="17" x2="140" y2="23"/><line x1="180" y1="17" x2="180" y2="23"/><line x1="220" y1="17" x2="220" y2="23"/></g>
<text x="20" y="31" text-anchor="middle">0</text><text x="60" y="31" text-anchor="middle">1</text><text x="100" y="31" text-anchor="middle">2</text><text x="140" y="31" text-anchor="middle">3</text><text x="180" y="31" text-anchor="middle">4</text><text x="220" y="31" text-anchor="middle">5 …</text>
<text class="nv" x="140" y="13" text-anchor="middle">C</text><text class="nv" x="180" y="13" text-anchor="middle">C(1+g)</text><text class="nv" x="220" y="13" text-anchor="middle">…</text>
<text class="rdt" x="100" y="13" text-anchor="middle">formula value</text>
<path class="rd" d="M92 6 H28" marker-end="url(#csarr)"/><text class="rdt" x="60" y="5" text-anchor="middle">÷ (1+r)²</text>
<defs><marker id="csarr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#a83c32"/></marker></defs>
</svg></figure>

- **Perpetuity** \(PV=\dfrac{C_1}{r}\). **Growing perpetuity** \(PV=\dfrac{C_1}{r-g}\), needs \(r>g\).
- **Annuity** (\(T\) payments of \(A\)) \(PV=\dfrac{A}{r}\Big[1-\dfrac{1}{(1+r)^T}\Big]\). Loan payment: \(A=\dfrac{PV\cdot r}{1-(1+r)^{-T}}\).
- **Growing annuity** (first payment \(A_1\)) \(PV=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]\). If \(r=g\): \(PV=T\,A_1/(1+r)\).
- **Future value** \(FV_T=PV\,(1+r)^T\). First payment today (annuity due): multiply the ordinary value by \((1+r)\).
- **APR and EAR.** Rate per period \(=APR/m\), number of periods \(=m\times\) years. \(EAR=(1+APR/m)^m-1\). Compare loans by EAR.
- **Real and nominal.** \(1+r_{real}=\dfrac{1+r_{nom}}{1+i}\). Real value of \(X_T\) is \(X_T/(1+i)^T\). *Nominal cash flows with the nominal rate, real with real. Never mix.*

## Saving for a target (retirement question)

1. Deposits at \(t=1..T\), first one \(A_1\), growing at \(g\), earning \(r\). Solve for \(A_1\): \(\dfrac{\text{Target}}{(1+r)^T}=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]\)
2. Real value of the target: \(\text{Target}/(1+i)^T\).
3. Keep the same real value when inflation is \(i'\) instead of \(i\): multiply both the target and \(A_1\) by \(\Big(\dfrac{1+i'}{1+i}\Big)^T\).

- Check: target 3M, \(T=40\), \(r=8\%\), \(g=3\%\) → \(A_1=8{,}124.58\). Inflation 2% → real value 1.359M. Inflation 3% instead → \(A_1\times 1.4773=12{,}002.8\).

## Free cash flow and project NPV

- \(FCF=(1-\tau)\,EBITDA+\tau\,Dep-CapEx-\Delta WC\). Same thing: \((1-\tau)\,EBIT+Dep-CapEx-\Delta WC\). EBITDA = revenue − cash costs (COGS, SG&A). *No interest in FCF.*
- **Working capital** \(WC=\) inventory + receivables − payables, often a % of the same year's sales. The cash flow is the **change** \(WC_t-WC_{t-1}\) (a rise is an outflow). Project ends: WC comes back in the last year, untaxed. Runs forever: never.
- **Depreciation** is not a cash flow. Only the tax saving \(\tau\,Dep\) counts, and only during the tax life. Straight line: cost / years.
- **Selling the asset:** after-tax salvage \(=S-\tau\,(S-\text{book value})\).
- **Terminal value** \(TV_N=\dfrac{FCF_{N+1}}{r-g}=\dfrac{FCF_N(1+g)}{r-g}\). *It sits at \(N\): discount by \((1+r)^N\).*
- **Include:** opportunity cost of assets you own, lost sales of other products, CapEx, ΔWC. **Leave out:** sunk costs, overhead that does not change, interest.
- \(NPV=\sum_t \dfrac{FCF_t}{(1+r)^t}\). Accept if \(NPV>0\). Choosing one of several: highest NPV.
- **IRR** = the rate that makes NPV zero. *Do not rank projects by IRR (ignores size and timing).* If you receive cash first and pay later (a loan), a low IRR is good. Cash flows summing to zero → IRR = 0.
- **From firm to share:** equity = enterprise value + cash − debt. Price = equity / shares.
- Check: sales 2.0M growing 10%, costs 45% of sales, WC 10% of sales, Dep 50k, CapEx 150k, \(\tau=30\%\): \(0.7(1.21\text{M})+0.3(50\text{k})-150\text{k}-0.1(0.2\text{M})=692\text{k}\).

## Stocks

- **Gordon growth** \(P_0=\dfrac{Div_1}{r-g}\), with \(Div_1=Div_0(1+g)\). *“Just paid” means \(Div_0\).*
- **Growth from reinvestment** (\(b\) = share of earnings kept): \(EPS_1=ROE\times BV_0\), \(Div_1=(1-b)\,EPS_1\), \(g=b\times ROE\).
- Keeping more earnings raises the price only if \(ROE>r\). If \(ROE=r\): \(P_0=BV_0=EPS_1/r\) whatever \(b\) is.
- **Growth changes at \(N\):** \(P_0=\sum_{t=1}^{N}\dfrac{Div_t}{(1+r)^t}+\dfrac{1}{(1+r)^N}\cdot\dfrac{Div_{N+1}}{r-g_2}\).
- Check: \(EPS_1=5\), \(b=0.4\), \(ROE=15\%\), \(r=13\%\) → \(g=6\%\), \(Div_1=3\), \(P_0=42.86\).

## Bonds: spot rates and arbitrage

- **Discount factor** \(d_t=\dfrac{1}{(1+r_t)^t}\) = price today of 1 paid at \(t\). From a zero: \(r_t=(F/P)^{1/t}-1\).
- **Price** \(P=\sum_t CF_t\,d_t\). Coupon = coupon rate × face. Last cash flow = coupon + face.
- **Bootstrap** the next spot rate from a coupon bond: \(d_T=\dfrac{P-\sum_{t<T}CF_t\,d_t}{CF_T}\), then \(r_T=d_T^{-1/T}-1\).
- **Yield to maturity** \(y\): the one rate with \(P=\sum_t CF_t/(1+y)^t\). Coupon rate = \(y\) ⇔ price = face. Yield up ⇔ price down.
- **Expected future rate:** \((1+r_2)^2=(1+r_1)(1+E[\text{one-year rate next year}])\). Rising curve = rates expected to rise.

**Replicate and arbitrage**

1. Match the target's cash flows starting at the **last** date: units of the longest bond \(=CF^{target}_T/CF^{bond}_T\).
2. Go one date back. Fix what is left over with the shorter bond. A negative number means sell (short).
3. Cost of the copy \(=\sum n_i P_i\). This is the fair price.
4. Quote above cost: sell the target, buy the copy. Quote below: the reverse. Profit today = the gap. All later cash flows cancel.

- Check: zero A (1y) costs 95.238; bond B (2y, 4% coupon) costs 99.045. \(r_1=5\%\), \(r_2=4.5\%\). A 2y zero = \(\tfrac{100}{104}\) B − 0.03846 A = 91.57. Quoted at 92 → sell it, buy the copy, keep 0.43.

## Duration and interest-rate risk

- **Duration** \(Dur=\dfrac{1}{P}\sum_t t\cdot\dfrac{CF_t}{(1+y)^t}\): the average time of the cash flows, weighted by present value. Zero: \(Dur=T\). Higher coupon → shorter. Portfolio: value-weighted average.
- **Price change** \(\dfrac{\Delta P}{P}\approx-\dfrac{Dur}{1+y}\,\Delta y\). \(\dfrac{Dur}{1+y}\) is the modified duration. *Use \(\Delta y\) as a decimal. Good for small changes only.*
- **Immunize** (protect against rate moves): set \(Dur_A\,V_A=Dur_L\,V_L\). With two zeros \(T_1<T_2\), the weight in the long one is \(w_2=\dfrac{Dur^*-T_1}{T_2-T_1}\), where \(Dur^*=Dur_L V_L/V_A\).
- Assets shorter than liabilities (pension fund in T-bills): you lose when rates **fall**. Assets longer (bank with long loans): you lose when rates **rise**.
- Check: 2y bond, 5% coupon, face 1,000, \(y=4\%\): \(P=1{,}018.86\), \(Dur=1.95\), modified 1.88. Rates +2% → price about −3.76%.

## Startups

- **Post-money** = pre-money + investment \(I\). Investor's share \(=I/\text{post}\), so post \(=I/\text{share}\). *Pre = post − I, not \(I\)/share.*
- Share price = pre-money / old shares. New shares \(=I\)/price.
- **Dilution multiplies.** Founder's share after several rounds \(=\prod_k(1-s_k)\). Selling 10% twice leaves 81%; selling 20% once leaves 80%.
- **Staging:** raise a little now and more later at a higher value. Less dilution for founders, and the investor can stop.
- **Liquidation preference** (1×): at exit the investor takes the larger of \(I\) and share × exit value.

# Second half: capital structure and portfolios

## Leverage ratios

- \(V=D+E\) at market values. \(\dfrac{D}{V}=\dfrac{D/E}{1+D/E}\), \(\dfrac{E}{V}=\dfrac{1}{1+D/E}\), \(\dfrac{D}{E}=\dfrac{D/V}{1-D/V}\).
- *“Debt-to-equity 100%” means \(D/V=E/V=50\%\).*

## Does financing matter? (Modigliani–Miller)

- **No taxes, no frictions:** \(V_L=V_U\). Financing only decides who gets the cash flows.
- **Cost of assets** \(r_A=\dfrac{D}{V}r_D+\dfrac{E}{V}r_E\) does not move with leverage. **Cost of equity** \(r_E=r_A+\dfrac{D}{E}(r_A-r_D)\) rises with it.
- *“Debt is cheaper, so use more” is wrong:* more debt makes the equity riskier, \(r_E\) rises, and \(r_A\) stays the same.
- **With taxes:** \(V_L=V_U+PV(\text{interest tax shield})-PV(\text{distress costs})\). Tax shield each year \(=\tau\times r_D\times D\).
- **Trade-off:** add debt until the extra tax saving equals the extra expected distress cost. Distress costs: legal fees, lost customers and suppliers, forced asset sales, good projects skipped. Stable firms with hard assets can carry more debt.

<figure class="csf"><svg viewBox="0 0 240 72" role="img" aria-label="Firm value against debt ratio: flat without taxes, rising with the tax shield, hump-shaped once distress costs are included">
<path class="ax" d="M22 6 V62 H232"/>
<text x="230" y="70" text-anchor="end">debt ratio D/V →</text><text x="4" y="8">firm value</text>
<path class="ds" d="M22 46 H228"/><text x="27" y="56">no taxes: flat</text>
<path class="nvl" d="M22 46 L210 12"/><text class="nv" x="146" y="15" text-anchor="end">+ tax shield</text>
<path class="rd" d="M22 46 Q118 2 214 56"/><text class="rdt" x="234" y="30" text-anchor="end">− distress costs</text>
<path class="ds" d="M110 27 V62"/><text x="113" y="59">best D/V</text>
</svg></figure>

## Betas and leverage

- **Remove leverage** \(\beta_A=\dfrac{D}{V}\beta_D+\dfrac{E}{V}\beta_E\). With \(\beta_D=0\): \(\beta_A=\beta_E\cdot\dfrac{E}{V}\).
- **Add leverage** \(\beta_E=\beta_A+\dfrac{D}{E}(\beta_A-\beta_D)\). With \(\beta_D=0\): \(\beta_E=\beta_A\Big(1+\dfrac{D}{E}\Big)\).
- *No tax term in these formulas in this course.* \(\beta_A\) and \(r_A\) do not change when financing changes.
- \(\beta_D=0\) when the debt is safe. Use the \(r_D\) the question gives you in the WACC even if it is above \(r_f\).

## WACC

- \(WACC=\dfrac{E}{V}\,r_E+\dfrac{D}{V}\,r_D\,(1-\tau)\), market-value weights.
- Discount **unlevered** FCF with it: \(V=\dfrac{FCF_1}{WACC-g}\), \(FCF_1=FCF_0(1+g)\). Equity \(=V-D\).
- *Do not also add the tax shield to the cash flows: the \((1-\tau)\) already counts it.*
- No debt: \(WACC=r_E=r_A\).
- Only right if \(D/V\) stays constant and the project is as risky as the firm. *A project with different risk needs its own beta, not the firm's WACC.*

## Recipe: the firm changes its debt

1. Old cost of equity: \(r_E=r_f+\beta_E(E[r_M]-r_f)\). Turn \(D/E\) into \(D/V\).
2. Old WACC and value: \(V=FCF_0(1+g)/(WACC-g)\).
3. Asset beta at the **old** weights: \(\beta_A=\dfrac{D}{V}\beta_D+\dfrac{E}{V}\beta_E\).
4. New equity beta at the **new** \(D/E\) → new \(r_E\) from the CAPM.
5. New WACC at the new weights → new \(V\).
6. Explain: the value changes by the change in the PV of the tax shield. With no taxes it would not change.

- Check: \(\beta_E=1.8\), \(D/E=1\), \(r_f=4\%\), \(E[r_M]=9\%\), \(r_D=5\%\), \(\tau=30\%\), \(FCF_0=100\), \(g=2\%\). \(r_E=13\%\), \(WACC=8.25\%\), \(V=1{,}632\). Pay off all debt: \(\beta_A=0.9\), \(r_E=8.5\%=WACC\), \(V=1{,}569\). Value falls 63: the tax shield is gone.

## Recipe: discount rate from comparable firms

1. For each comparable: \(\beta_E=\dfrac{E[r]-r_f}{E[r_M]-r_f}\) if you are given its expected return.
2. Remove **its own** leverage: \(\beta_A=\beta_E\cdot\dfrac{E}{V}\) (if \(\beta_D=0\)). *Never average equity betas.*
3. Average the asset betas.
4. Project financed with equity only: \(r=r_f+\beta_A(E[r_M]-r_f)\). With debt: add leverage at **your** \(D/E\) → \(r_E\) → WACC.
5. Discount the project's FCF and terminal value at that rate.

- Check: \(r_f=3\%\), premium 8%. Firm A: \(E[r]=19\%\), \(D/V=0.5\) → \(\beta_E=2\), \(\beta_A=1\). Firm B: 12.6%, \(D/V=0.25\) → \(\beta_E=1.2\), \(\beta_A=0.9\). Average 0.95 → \(r=10.6\%\).

## Return statistics

- \(E[r]=\sum_s p_s r_s\). \(\sigma^2=\sum_s p_s\,(r_s-E[r])^2\). \(\Cov(r_i,r_j)=\sum_s p_s\,(r_{is}-E[r_i])(r_{js}-E[r_j])\).
- \(\Cov(r_i,r_j)=\rho_{ij}\,\sigma_i\,\sigma_j\), with \(-1\le\rho\le1\).
- *Work in decimals: \(\sigma=20\%\) → \(\sigma^2=0.04\).*

## Portfolios of risky assets

- Weights sum to 1; a negative weight is a short sale. \(E[r_p]=\sum_i w_i\,E[r_i]\).
- **Two assets** \(\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2\,w_1w_2\,\rho_{12}\,\sigma_1\sigma_2\).
- **Many assets:** add \(w_i^2\sigma_i^2\) for every asset and \(2\,w_iw_j\Cov_{ij}\) for every pair.
- If \(\rho<1\), \(\sigma_p\) is below the weighted average of the \(\sigma\)'s. That is diversification.
- **Many stocks, equal weights:** \(\sigma_p^2=\dfrac{1}{n}\,\overline{\Var}+\Big(1-\dfrac{1}{n}\Big)\overline{\Cov}\to\overline{\Cov}\). Firm-specific risk disappears; market risk stays.
- **Target return \(\mu\) with two assets:** \(w_1=\dfrac{\mu-E[r_2]}{E[r_1]-E[r_2]}\).
- **Lowest-risk mix of two:** \(w_1=\dfrac{\sigma_2^2-\Cov_{12}}{\sigma_1^2+\sigma_2^2-2\,\Cov_{12}}\). If \(\rho=0\): \(w_1=\dfrac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}\).

## Adding the risk-free asset

- Put \(w\) in a risky portfolio \(P\), the rest in \(r_f\): \(E[r_p]=r_f+w\,(E[r_P]-r_f)\), \(\sigma_p=w\,\sigma_P\). \(w>1\) means borrowing.
- Target return \(\mu\): \(w=\dfrac{\mu-r_f}{E[r_P]-r_f}\). Target risk: \(w=\sigma_{target}/\sigma_P\).
- **Sharpe ratio** \(SR=\dfrac{E[r_P]-r_f}{\sigma_P}\) = slope of the line from \(r_f\) through \(P\). Mixing with \(r_f\) does not change it.
- **Which risky portfolio?** The one with the highest Sharpe ratio: its line beats every other at any level of risk. *Not the highest return or the lowest \(\sigma\).*
- **Best mix of two risky assets** (highest Sharpe ratio). With \(e_i=E[r_i]-r_f\):
  \(w_1=\dfrac{e_1\sigma_2^2-e_2\Cov_{12}}{e_1\sigma_2^2+e_2\sigma_1^2-(e_1+e_2)\Cov_{12}}\), \(w_2=1-w_1\). If the two expected returns are equal, this is the lowest-risk mix.
- Everyone holds the same risky mix \(T\) plus \(r_f\). Attitude to risk only decides how much goes in each.
- An asset with a poor return and high \(\sigma\) can still improve a portfolio if its correlation is low.
- Picture: blue curve = mixes of risky assets only. Red line = \(r_f\) mixed with \(T\); its slope is the Sharpe ratio of \(T\).

<figure class="csf"><svg viewBox="0 0 240 112" role="img" aria-label="Expected return against standard deviation: curved frontier of risky assets, and the straight line from the risk-free rate that touches it at the tangency portfolio">
<path class="ax" d="M22 4 V100 H234"/>
<text x="232" y="109" text-anchor="end">risk σ →</text><text x="2" y="9">E[r]</text>
<path class="nvl" d="M175 95 Q40 62 190 18"/>
<path class="rd" d="M22 78 L225 4"/>
<circle cx="159.5" cy="27.8" r="2.4"/><text x="164" y="38">T = market M</text>
<circle cx="111" cy="59" r="1.8"/><text x="105" y="62" text-anchor="end">lowest risk</text>
<circle cx="152" cy="68" r="1.3"/><circle cx="182" cy="54" r="1.3"/><circle cx="205" cy="74" r="1.3"/><text x="236" y="86" text-anchor="end">single stocks</text>
<text x="5" y="81">r<tspan dy="1.5" font-size="5.5">f</tspan></text>
<text class="rdt" x="62" y="52" transform="rotate(-20 62 52)">lend</text><text class="rdt" x="192" y="8" text-anchor="end">borrow</text>
<text class="nv" x="146" y="97" text-anchor="end">risky assets only</text>
</svg></figure>

## Recipe: does a second fund help?

1. Mix \(P\) of the two funds: \(E[r_P]\) and \(\sigma_P\) from the two-asset formulas.
2. Weight in \(P\) to hit the target: \(w=(\mu-r_f)/(E[r_P]-r_f)\). Risk \(=w\,\sigma_P\).
3. Lower risk at the same target (or a higher Sharpe ratio) = better.
4. “Find the best mix”: maximise the Sharpe ratio over \(w_1\). Write the objective even if you cannot solve it.

- Check: \(r_f=5\%\); S&P 10%, \(\sigma=20\%\); EM 10%, \(\sigma=80\%\), \(\rho=0\). Target 7.5% with S&P only: \(w=0.5\), \(\sigma=10\%\). With a 90/10 mix: \(\sigma_P=19.70\%\), \(\sigma=9.85\%\). Better. Best mix: \(0.8^2/(0.8^2+0.2^2)=94.1\%\) S&P.

# Second half: CAPM, hedging, forwards and futures

## CAPM

- In equilibrium the tangency portfolio is the **market portfolio** \(M\).
- **Security market line (every asset):** \(E[r_i]=r_f+\beta_i\,(E[r_M]-r_f)\). The bracket is the market risk premium. *Check whether the question gives \(E[r_M]\) or the premium.*
- **Beta** \(\beta_i=\dfrac{\Cov(r_i,r_M)}{\sigma_M^2}=\rho_{iM}\,\dfrac{\sigma_i}{\sigma_M}\). *The stock's \(\sigma\) is on top.* \(\beta_M=1\), \(\beta_{r_f}=0\).
- **Portfolio beta** \(\beta_p=\sum_i w_i\,\beta_i\).
- **Capital market line (efficient portfolios only):** \(E[r_p]=r_f+\dfrac{E[r_M]-r_f}{\sigma_M}\,\sigma_p\). On this line \(w=\sigma_p/\sigma_M=\beta_p\) and \(\rho_{pM}=1\).
- Only market risk (\(\beta\)) earns a premium. A stock with a higher \(\sigma\) can have a lower expected return.
- \(\beta<0\) → \(E[r]<r_f\). Investors still hold it: it pays off when the market falls, like insurance.
- **Price today** \(P_0=\dfrac{E[P_1+Div_1]}{1+E[r_i]}\).

<figure class="csf"><svg viewBox="0 0 240 86" role="img" aria-label="Security market line: expected return against beta, starting at the risk-free rate and passing through the market at beta one">
<path class="ax" d="M12 76 H234 M60 78 V4"/>
<text x="232" y="85" text-anchor="end">beta β →</text><text x="64" y="9">E[r]</text>
<path class="nvl" d="M20 67.6 L228 7.5"/>
<circle cx="60" cy="56" r="2"/><text x="50" y="54" text-anchor="end">r<tspan dy="1.5" font-size="5">f</tspan></text>
<circle cx="150" cy="30" r="2.4"/><text x="153" y="40">M</text>
<path class="ds" d="M150 30 V76"/><text x="150" y="85" text-anchor="middle">1</text><text x="60" y="85" text-anchor="middle">0</text>
<circle class="rdf" cx="112" cy="20" r="2"/><text class="rdt" x="108" y="14" text-anchor="end">α &gt; 0: return too high, price too low</text>
<circle class="rdf" cx="196" cy="42" r="2"/><text class="rdt" x="232" y="52" text-anchor="end">α &lt; 0</text>
<text x="14" y="62">β &lt; 0</text>
<text class="nv" x="232" y="20" text-anchor="end">slope = market premium</text>
</svg></figure>

## Recipe: find \(r_f\) and the market return from two stocks

1. Betas: \(\beta_i=\rho_{iM}\,\sigma_i/\sigma_M\).
2. Premium \(=\dfrac{E[r_A]-E[r_B]}{\beta_A-\beta_B}\).
3. \(r_f=E[r_A]-\beta_A\times\) premium. \(E[r_M]=r_f+\) premium. Check with stock B.
4. If \(r_f\) is given: \(E[r_M]=r_f+\dfrac{E[r_A]-r_f}{\beta_A}\).

- Check: A 6.6%, \(\sigma=12\%\), \(\rho=0.6\); B 5.4%, 24%, 0.2; \(\sigma_M=16\%\). \(\beta_A=0.45\), \(\beta_B=0.30\). Premium 8%, \(r_f=3\%\), \(E[r_M]=11\%\).

## Alpha and the two kinds of risk

- **Alpha** \(\alpha_i=E[r_i]-\big[r_f+\beta_i(E[r_M]-r_f)\big]\). CAPM says \(\alpha=0\). \(\alpha>0\): above the line, underpriced, or a risk the CAPM misses.
- **Regression** \(r_i-r_f=\alpha_i+\beta_i\,(r_M-r_f)+\varepsilon_i\). Slope = beta, intercept = alpha.
- **Total risk** \(\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_\varepsilon^2\) (market + firm-specific). \(\sigma_\varepsilon=\sqrt{\sigma_i^2-\beta_i^2\sigma_M^2}\). *Subtract variances, not \(\sigma\)'s.*
- \(R^2=\beta_i^2\sigma_M^2/\sigma_i^2=\rho_{iM}^2\) = the share of risk that is market risk.
- **Inputs in practice:** \(r_f\) = today's T-bill yield, premium = long-run average (about 8%), beta from 3 to 5 years of returns.

## Is this table consistent with the CAPM?

- Given betas: all assets on one line through \(r_f\). Higher beta ↔ higher return.
- Given \(\sigma\)'s: no asset or portfolio may have a higher Sharpe ratio than the market.
- A single stock sits **on** the security market line but **below** the capital market line.

## What the data say

- The line is flatter than the CAPM predicts: low-beta stocks earn more, high-beta stocks less.
- Small firms and “value” firms (high book-to-market) have earned more than their betas explain. Fama and French add a size and a value factor.
- A positive alpha is either a mistake by investors or pay for a risk the model leaves out.
- Fund managers on average: alpha about zero before fees, negative after.

## Why firms hedge

- With perfect markets hedging adds no value: investors can diversify themselves.
- It adds value when risk is costly: it avoids distress costs, keeps cash for good projects when outside money is expensive, lowers taxes, and protects people who cannot diversify (employees, owner-managers).

## Forwards and futures

- **Forward:** agree today on price \(F\) for delivery at \(T\). No cash today. Payoff at \(T\): buyer (long) \(S_T-F\), seller (short) \(F-S_T\).
- **Price** \(F=S_0\,(1+r_f)^T\). You can copy the forward by buying now with borrowed money.
- If the asset pays income before \(T\): \(F=(S_0-PV(\text{income}))(1+r_f)^T\). Storage costs: add their PV instead.
- *\(F\) is not a forecast of \(S_T\).* What people expect is already in \(S_0\).

| If \(F>S_0(1+r_f)^T\) | Today | At \(T\) |
|---|---|---|
| Sell forward | 0 | \(F-S_T\) |
| Borrow \(S_0\) | \(+S_0\) | \(-S_0(1+r_f)^T\) |
| Buy the asset | \(-S_0\) | \(+S_T\) |
| **Total** | **0** | \(F-S_0(1+r_f)^T>0\) |

- If \(F\) is too low: reverse every line (buy forward, sell the asset short, lend).
- Check: gold 2,000, \(r_f=5\%\), one year → \(F=2{,}100\), even if analysts expect 2,200.
- **Futures** = forwards traded on an exchange: standard contracts, gains and losses settled daily, a clearing house in the middle, margin required. Almost no default risk and easy to trade, but not tailored. Same pricing.

## Which way to hedge

| You are… | Your risk | Lock in the price | Keep the upside |
|---|---|---|---|
| Producer, owner (long) | price falls | sell forward / futures | buy a put |
| Buyer, user (short) | price rises | buy forward / futures | buy a call |

- A forward removes both bad and good outcomes at no cost. An option removes only the bad ones, for a premium.
- *Selling a call is not a hedge.* You only collect the premium and give up the upside.

## True or false: the reason earns the points

- **“A portfolio of all stocks has almost no risk.”** False. Market risk cannot be diversified away.
- **“A risky asset cannot return less than \(r_f\).”** False. Negative beta: it insures against bad markets.
- **“Higher \(\sigma\) means higher expected return.”** False. Only beta is paid.
- **“The forward price is the expected price.”** False. \(F=S_0(1+r_f)^T\), otherwise there is an arbitrage.
- **“Remove debt and value is unchanged.”** Only without taxes. With taxes the tax shield is lost.
- **“Two small rounds dilute more than one big one.”** False. \(0.9\times0.9=0.81>0.80\).
- **“Pick the project with the highest IRR.”** False. IRR ignores size; use NPV.
- **“Higher coupon, less rate risk.”** True. Cash arrives earlier, so duration is shorter.
- **“T-bills are safe for a pension fund.”** False. Liabilities are long: if rates fall, they grow and the assets do not.
- **“We already spent 3M, so we must go on.”** False. Sunk costs do not count.
- **“This option can never pay more than that one.”** Then it cannot cost more.

# Second half: options

## Calls and puts

- **Call** = right to buy at \(K\): payoff \(\max(S_T-K,\,0)\). **Put** = right to sell at \(K\): payoff \(\max(K-S_T,\,0)\).
- **Profit** = payoff − premium for the buyer. The seller (writer) gets the mirror image.
- Break-even: call \(S_T=K+C\), put \(S_T=K-P\).
- European: exercise only at \(T\). American: any time up to \(T\).

<figure class="csf"><svg viewBox="0 0 240 46" role="img" aria-label="Payoff shapes: buy call, buy put, sell call, sell put">
<g transform="translate(4 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M2 24 H26 L46 4"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy call</text></g>
<g transform="translate(63 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M6 4 L26 24 H50"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy put</text></g>
<g transform="translate(122 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M2 10 H26 L46 30"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell call</text></g>
<g transform="translate(181 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M6 30 L26 10 H50"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell put</text></g>
</svg></figure>

## Combinations

- **Slopes add.** Left of every strike, calls are flat. Each call bought adds +1 to the slope above its strike; each put bought adds −1 below its strike. Selling flips the sign. Then shift the whole line down by premiums paid and up by premiums received.

<figure class="csf"><svg viewBox="0 0 240 94" role="img" aria-label="Payoff shapes of six combinations">
<g transform="translate(1 0)"><path class="ds" d="M16 27 L43 0"/><path class="nvl" d="M10 19 H24 L43 0"/><text x="39" y="36" text-anchor="middle">Protective put</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put: floor at K</text></g>
<g transform="translate(81 0)"><path class="ds" d="M32 11 L43 0"/><path class="nvl" d="M16 27 L32 11 H62"/><text x="39" y="36" text-anchor="middle">Covered call</text><text x="39" y="43" text-anchor="middle" class="sm">stock − call: capped at K</text></g>
<g transform="translate(161 0)"><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Collar</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put K₁ − call K₂</text></g>
<g transform="translate(1 49)"><path class="ds" d="M8 22 H66"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Bull spread</text><text x="39" y="43" text-anchor="middle" class="sm">buy call K₁, sell call K₂</text></g>
<g transform="translate(81 49)"><path class="ds" d="M8 6 H66"/><path class="rd" d="M10 6 H24 L40 22 H62"/><text x="39" y="36" text-anchor="middle">Bear spread</text><text x="39" y="43" text-anchor="middle" class="sm">sell call K₁, buy call K₂</text></g>
<g transform="translate(161 49)"><path class="ds" d="M8 24 H66"/><path class="nvl" d="M17 2 L39 24 L61 2"/><text x="39" y="36" text-anchor="middle">Straddle</text><text x="39" y="43" text-anchor="middle" class="sm">buy call + put, same K</text></g>
</svg></figure>

- **Protective put:** worst case \(K-P\). **Collar:** between \(K_1\) and \(K_2\); the call sold pays for the put.
- **Straddle:** a bet on a big move either way. Break-even \(K\pm(C+P)\).
- **Butterfly:** buy calls at \(K_1\) and \(K_3\), sell two at \(K_2\). A bet that the price stays near \(K_2\).

## Recipe: “is this a hedge?” (draw it)

1. Start with what the firm already has: a producer earns \(+S_T\), a buyer pays \(-S_T\).
2. Add the slope of each option in each region between strikes. Work out the level at each strike.
3. Shift by the net premium (received − paid).
4. Draw it next to the unhedged line. A real hedge lifts the **bad** outcomes (a floor for a producer, a ceiling on cost for a buyer).

- Check: gas producer at 3.00 sells a call \(K=3\) for 0.75 and buys a call \(K=3.5\) for 0.50 (net +0.25). Below 3: \(S_T+0.25\). Between: 3.25. Above 3.5: \(S_T-0.25\). Low prices are barely helped, the upside is given away. Not a hedge. Real hedges: sell futures, buy puts, a collar.

## Put–call parity

- European options, same \(K\) and \(T\): \(C+\dfrac{K}{(1+r_f)^T}=P+S_0\). *Use the present value of \(K\).*
- Both sides pay \(\max(S_T,K)\) at \(T\), so they must cost the same today. Use it to get a put price from a call price.
- If the left side is dearer: sell the call, borrow \(PV(K)\), buy the put and the stock. Pocket the gap today; everything cancels at \(T\). Reverse if the right side is dearer.

## Pricing on a tree: copy the option

- Find \(a\) shares and \(b\) dollars in the risk-free asset that pay the same as the option next period:
  \(a\,S_u+b\,(1+r_f)=C_u\) and \(a\,S_d+b\,(1+r_f)=C_d\).
- Solution: \(a=\dfrac{C_u-C_d}{S_u-S_d}\), \(b=\dfrac{C_u-a\,S_u}{1+r_f}\). **Value \(=a\,S+b\).** *No \((1+r_f)\) on \(b\) in the value.*
- Call: \(0\le a\le1\) and \(b<0\) (you borrow). Put: \(-1\le a\le0\) and \(b>0\).
- The value does not use the probability of going up, the stock's expected return, or anyone's attitude to risk.

<figure class="csf"><svg viewBox="0 0 240 98" role="img" aria-label="Two-period tree with four separate paths, solved from right to left">
<g class="ax"><path d="M30 50 L84 26 M30 50 L84 74 M108 26 L160 10 M108 26 L160 38 M108 74 L160 62 M108 74 L160 88"/></g>
<text x="4" y="48">S₀ = 50</text><text class="nv" x="4" y="57">C₀ = 6.88</text>
<text x="86" y="22">60</text><text class="nv" x="82" y="36">C = 11.92</text>
<text x="86" y="70">40</text><text class="nv" x="86" y="84">C = 0</text>
<text x="163" y="12">uu: 72 → 22</text><text x="163" y="40">ud: 50 → 0</text><text x="163" y="64">du: 50 → 0</text><text x="163" y="90">dd: 32 → 0</text>
<text class="rdt" x="238" y="26" text-anchor="end">1. payoffs</text>
<text class="rdt" x="120" y="54" text-anchor="middle">2. solve a, b</text>
<text class="rdt" x="4" y="70">3. solve a, b</text>
<text class="sm" x="4" y="96">K = 50, interest 4% per period. Top node: a = 1, b = −48.08. Start: a = 0.596, b = −22.93.</text>
</svg></figure>

**Recipe: two periods**

1. Draw the stock tree. Keep all **four paths** (uu, ud, du, dd) apart.
2. Write the option's payoff at the end of each path.
3. At the up node, solve for \(a\) and \(b\) from its two end points. \(C_u=a\,S_u+b\). Same at the down node.
4. At the start, solve again using \(C_u\) and \(C_d\). \(C_0=a\,S_0+b\).
5. Show the equations: the setup earns most of the points.

- *Solve node by node. The up and down steps may differ between nodes.*
- Quick check of any node: \(q=\dfrac{S(1+r_f)-S_d}{S_u-S_d}\), value \(=\dfrac{q\,C_u+(1-q)\,C_d}{1+r_f}\). Compute \(q\) again at every node.

## Unusual payoffs on the tree

- The payoff depends on the **path**, not only on the final price. *ud and du can pay differently.*
- **Barrier (knock-out):** payoff is 0 on every path that crossed the barrier at any node. Otherwise the normal payoff.
- **Asian (average price):** payoff \(\max(\bar S-K,\,0)\), with \(\bar S\) the average of the prices named in the question.
- The backward steps are the same as before.
- **Cheaper or dearer than the normal option?** Compare payoffs path by path. Never more and sometimes less → cheaper.
- **American put:** at each node take the larger of the value from the tree and the payoff from exercising now, \(K-S\). An American call on a stock without dividends is never exercised early.
- Check (tree above, average of \(t=1\) and \(t=2\)): averages 66, 55, 45, 36 → payoffs 16, 5, 0, 0. \(C_u=10.77\), \(C_d=0\), \(C_0=6.21\), below the normal call's 6.88.
- Check (knock-out below 90): \(S_0=100\), up 30%, down 15%, \(r_f=5\%\), \(K=100\). Payoffs 69, 10.5, 0, 0 (down first → dead). \(C_u=34.76\), \(C_d=0\), \(C_0=14.71\).

## What moves an option's value

| When this rises | Call | Put |
|---|---|---|
| Stock price \(S\) | up | down |
| Strike \(K\) | down | up |
| Volatility \(\sigma\) | up | up |
| Interest rate \(r_f\) | up | down |
| Time to expiry \(T\) | up | usually up |

- Volatility helps both: the loss is limited, the gain is not.
- **Black–Scholes** gives the call price from \(S\), \(K\), \(T\), \(r_f\) and \(\sigma\); the stock's expected return is not needed. **Implied volatility** is the \(\sigma\) that makes the formula match the market price.

## Options hidden in other things

- **Equity** of a firm with debt \(D\) = a call on the firm's assets with strike \(D\): it pays \(\max(V-D,\,0)\). **Risky debt** = safe debt − a put on the assets.
- **Real options:** the right to wait or expand is a call; the right to abandon is a put. Project value = NPV + option value, and the option is worth more when uncertainty is high.
