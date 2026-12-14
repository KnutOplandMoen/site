---
title: "Cheat sheet: everything on two sheets"
eyebrow: "For the final"
lede: "The final allows two sheets of paper with writing on both sides. These are those four pages: the formulas, the step-by-step recipes for the question types that keep coming back, and the traps."
note: "Print the PDF double-sided at 100% scale on A4 paper. Red text marks a common mistake. Lines that start with “Check” or “Example” use numbers from past exams, problem sets and lectures so you can test that you are using a formula the right way. Check with your instructor whether a printed sheet is allowed or whether it must be handwritten."
---

# First half: time value, projects, stocks, bonds

## Time value of money

- **What it is:** money later is worth less. Bring every cash flow to one date before adding: \(PV=CF_t/(1+r)^t\).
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

- **Perpetuity** \(PV=C_1/r\), \(C_1\) = first payment. **Growing** at \(g\) per period: \(PV=C_1/(r-g)\), needs \(r>g\).
- **Annuity** (\(T\) payments of \(A\)): \({PV=\dfrac{A}{r}\Big[1-\dfrac{1}{(1+r)^T}\Big]}\)
- **Growing annuity** (first payment \(A_1\)): \({PV=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\). If \(r=g\): \({PV=T\,A_1/(1+r)}\)

> **Example: delayed growing stream (M25).** Salary 200k at \(t=3..40\), growing 5%, \(r=6\%\); tuition 80k at \(t=1,2\) → \({40-3+1=38}\) payments; value at \(t=2\): \({\tfrac{200\text{k}}{0.01}\big[1-(\tfrac{1.05}{1.06})^{38}\big]=6.049\text{M}}\); today \({6.049/1.06^2=5.384\text{M}}\); tuition \({80/1.06+80/1.06^2=146.7\text{k}}\) → **NPV = 5.237M** (the job now: 100k growing 4% for 40 years = 2.666M).

- **Future value** \({FV_T=PV\,(1+r)^T}\). First payment today (annuity due): multiply the ordinary value by \((1+r)\).
- **FV of an annuity** (last payment at \(T\)): \({FV=A\,[(1+r)^T-1]/r}\); growing: \({FV=A_1[(1+r)^T-(1+g)^T]/(r-g)}\).
- **Arithmetic growth** \(C_t=C_1+(t-1)G\): \({PV=C_1/r+G/r^2}\). **Difference stream** (lease buy-back: market rent − your rent): value only the difference.

- **APR and EAR.** \(m\) = compounding periods per year (12 if monthly). Rate per period \(=APR/m\). Number of periods \(=m\times\) years. \({EAR=(1+APR/m)^m-1}\). Compare loans by EAR: lower is cheaper.
- **Real and nominal.** \({1+r_{real}=\dfrac{1+r_{nom}}{1+i}}\), \({i=\text{inflation}}\). Real value (today's money) of \(X_T\) is \({X_T/(1+i)^T}\). Growth: \({1+g_{nom}=(1+g_{real})(1+i)}\). *Nominal cash flows with the nominal rate, real with real. Never mix.*

> **Example: rates (M25, M26, F23).** 15% APR monthly → \({EAR=1.0125^{12}-1=16.08\%}\), so a 16% EAR loan is cheaper. 10% APR semiannual → 10.25% > 10% EAR. Nominal 8%, inflation 2% → **real \({1.08/1.02-1=5.88\%}\)**, not 6%.

- **NPV adds up:** value each cash flow or block on its own, then add. With spot rates, use each date's own \(r_t\).

## Loans and mortgages

- **Payment** on a loan \(L\), rate \(r\) per period, \(N\) payments: \({A=\dfrac{L\,r}{1-(1+r)^{-N}}}\) (the annuity formula solved for \(A\)). Mortgage: \(r=APR/12\), \(N=12\times\) years, \(L\) = price − down payment. Each period interest \(=r\times\) balance; the rest repays principal. **Balance** after \(k\) payments = PV of the \(N-k\) still to come.

> **Example: mortgage.** Price 700k, 300k down, 30 years at 4.129% APR → \(L=400\)k, \(r=0.344\%\), \(N=360\) → **1,939.53 a month**. Still owed after 10 years: 316,503.

## Recipe: saving for a target (retirement)

- **Use for:** “how much must I save each year to reach X” (F23 Q8, M26 Q2, 25 pts each).

1. Deposits at \(t=1..T\): first \(A_1\), growing at \(g\), earning \(r\). Solve for \(A_1\): \({\dfrac{\text{Target}}{(1+r)^T}=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\)
2. Real value of the target: \({\text{Target}/(1+i)^T}\).
3. Same real value at inflation \(i'\) instead of \({i\text{:}}\) multiply the target and \(A_1\) by \(\Big(\dfrac{1+i'}{1+i}\Big)^T\). *Only if \(r\) and \(g\) stay the same in nominal terms. If \(g\) is real growth: new target \({=\text{real value}\times(1+i')^T}\), \({1+g=(1+g_{real})(1+i')}\), redo step 1.*

- Why: step 1 puts both sides at \(t=0\). Step 3 works because, with \(r\) and \(g\) fixed in nominal terms, every nominal amount in step 1 scales by the same factor.

> **Check:** target 3M, \(T=40\), \(r=8\%\), \(g=3\%\): \(3\text{M}/1.08^{40}=138{,}093\); bracket\(/0.05=16.997\) → \(A_1=8{,}124.58\). Inflation 2% → real value \({3\text{M}/1.02^{40}=1.359\text{M}}\). Inflation 3% instead → \({A_1\times(1.03/1.02)^{40}=8{,}124.58\times1.47735=12{,}002.8}\).

## Free cash flow and project NPV

- \({FCF=(1-\tau)\,EBITDA+\tau\,Dep}\) \({-\,CapEx-\Delta WC}\). \(\tau\) = tax rate, \(Dep\) = depreciation, \(\Delta WC\) = change in working capital. EBITDA = revenue − cash costs. Same: \({(1-\tau)\,EBIT+Dep-CapEx-\Delta WC}\), \({EBIT=EBITDA-Dep}\). *No interest in FCF.*
- **Include:** opportunity cost of assets you own (what you could sell or rent them for), lost profit on other products the project takes sales from. **Leave out:** sunk costs, overhead that does not change, interest.
- **Working capital** \(WC=\) inventory + receivables − payables, often a % of the same year's sales. The cash flow is the **change** \({WC_t-WC_{t-1}}\). A rise is an outflow.

- *One-year forecast: use the \(t=1\) column (next year's % of sales, next year's CapEx). This year's SG&A % and CapEx are distractors; this year's sales enter only through \(\Delta WC\).*
- **Depreciation** is not a cash flow. Only the tax saving \(\tau\,Dep\) counts, and only during the tax life. Straight line: cost / tax life, down to 0 unless told otherwise. If the firm has other profits, the saving counts even in a loss year.

- **Selling the asset** at price \(S\): after-tax salvage \({=S-\tau\,(S-\text{book value})}\); book value = cost − depreciation taken so far. *If the question already says “after-tax”, do not tax it again.*
- **Terminal value** \(TV_N=\dfrac{FCF_{N+1}}{r-g}\). *It sits at \(N\): discount it by \((1+r)^N\).* *Use \(FCF_N(1+g)\) only if nothing in \(FCF_N\) stops after \(N\) (CapEx, ΔWC, depreciation).*

| Line | 0 | 1…N−1 | N |
|---|---|---|---|
| \((1-\tau)\,EBITDA\) | | ✓ | ✓ |
| \(+\,\tau\,Dep\) (tax life) | | ✓ | ✓ |
| \(-\,CapEx\) | ✓ | if any | if any |
| \(-\,\Delta WC\) | ✓ | ✓ | + WC back (if it ends) |
| + after-tax salvage | | | ✓ |
| \(+\,TV_N\) (if it goes on) | | | ✓ |

- Add the lines in each year: that is \(FCF_t\). \({NPV=\sum_t FCF_t/(1+r)^t}\). Accept if \(NPV>0\); of several, take the highest NPV.
- **From firm to share:** equity = \(V\) (PV of the FCF) + cash − debt. Price = equity / number of shares.

> **Check (year-1 FCF):** sales 2.0M growing 10%, cost of sales 40% and SG&A 5% of year-1 sales, WC 10% of sales, Dep 50k, CapEx 150k, \(\tau=30\%\). \({EBITDA=2.2\text{M}\times(1-0.40-0.05)=1.21\text{M}}\). \({FCF=0.7(1.21\text{M})+0.3(50\text{k})}\) \({-150\text{k}-0.1(2.2\text{M}-2.0\text{M})=692\text{k}}\)

> **Example: project that ends (M26).** CapEx 50 at 0, depreciated over 5 years (Dep 10); EBITDA \(20-5=15\) in years 1–5; \(\tau=20\%\); WC 5 at 0, back at 5; sold at 5 for 5 after tax; a study cost 3 last year; \(r=10\%\) → \({FCF_0=-50-5=-55}\), \({FCF_{1..4}=0.8(15)+0.2(10)=14}\), \({FCF_5=14+5+5=24}\); the 3 is sunk → **NPV = +4.28: build**.

- **Project that runs forever, short tax life:** value the pieces apart. \({NPV=-CapEx-WC_0+(1-\tau)EBITDA/r}\) \({+\,\tau\,Dep\cdot\tfrac1r\big[1-(1+r)^{-n}\big]}\), \(n\) = years of depreciation. WC never comes back.

> **Example: data center (M25).** CapEx 100 depreciated over 3 years (Dep 33.3); WC 1 at 0; EBITDA \(20-1-3-1=15\) forever (revenue less labor, energy, other); \(\tau=14\%\), \(r=10\%\) → \({-101+0.86(15)/0.1=-101+129}\); shield \(0.14(33.3)=4.67\) a year for 3 years × 2.487 (3-year annuity factor at 10%) \(=11.61\) → **NPV = +39.61**.

## IRR, payback and PI

- **IRR** = the rate that makes NPV zero. *Do not rank projects by it:* it ignores size and timing (use NPV, or the IRR of the difference). Signs that flip → no IRR or several. Cash in first (a loan) → a low IRR is good. Cash flows that sum to zero → IRR = 0. IRR agrees with NPV for one project with a single outflow at \(t=0\).
- **Payback** (years until the cash flows repay the investment) ignores time value and all cash after the cutoff. **Profitability index** \({PI=PV(CF_1..CF_T)/I_0}\) (\(I_0\) = investment): accept if \(PI>1\); ignores size.

<figure class="csf"><svg viewBox="0 0 240 70" role="img" aria-label="NPV against the discount rate for a small and a big project: the small one has the higher IRR, but the big one has the higher NPV at 10%; the lines cross at 60%">
<path class="ax" d="M26 4 V64 M26 50.8 H232"/>
<text x="4" y="9">NPV</text><text x="232" y="47" text-anchor="end">rate r</text>
<path class="nvl" d="M26.0 6.0 L35.0 10.8 L44.0 15.2 L53.0 19.1 L62.0 22.8 L71.0 26.2 L80.0 29.3 L89.0 32.1 L98.0 34.8 L107.0 37.3 L116.0 39.6 L125.0 41.8 L134.0 43.8 L143.0 45.7 L152.0 47.5 L161.0 49.2 L170.0 50.8 L179.0 52.3 L188.0 53.7 L197.0 55.1 L206.0 56.4 L215.0 57.6 L224.0 58.8"/>
<path class="rd" d="M26.0 22.8 L35.0 25.5 L44.0 27.9 L53.0 30.1 L62.0 32.1 L71.0 34.0 L80.0 35.7 L89.0 37.3 L98.0 38.8 L107.0 40.2 L116.0 41.5 L125.0 42.7 L134.0 43.8 L143.0 44.9 L152.0 45.9 L161.0 46.8 L170.0 47.7 L179.0 48.5 L188.0 49.3 L197.0 50.1 L206.0 50.8 L215.0 51.5 L224.0 52.1"/>
<path class="ds" d="M44 15.2 V50.8 M134 43.8 V50.8"/>
<circle cx="44" cy="15.2" r="1.6"/><circle cx="44" cy="27.9" r="1.6"/><circle cx="170" cy="50.8" r="1.6"/><circle cx="206" cy="50.8" r="1.6"/>
<text x="44" y="66" text-anchor="middle">10%</text><text x="134" y="66" text-anchor="middle">60%</text><text class="nv" x="170" y="66" text-anchor="middle">80%</text><text class="rdt" x="206" y="66" text-anchor="middle">100%</text>
<text class="nv" x="56" y="14">big</text><text class="rdt" x="50" y="46">small</text>
<text class="nv" x="232" y="10" text-anchor="end">big: −20k, then +36k</text>
<text class="rdt" x="232" y="18" text-anchor="end">small: −10k, then +20k</text>
<text class="sm" x="232" y="27" text-anchor="end">IRR picks small; NPV at 10% picks big</text>
</svg></figure>

> **Example: size.** \(r=10\%\). Small: −10k, then +20k → IRR 100%, NPV 8,182. Big: −20k, then +36k → IRR 80%, NPV 12,727. The extra 10k returns 16k: IRR 60% > 10% → **take the big one**.

> **Example: no IRR, two IRRs.** −105, +250, −150: NPV < 0 at every rate (best −0.83 at 20%). −1,100, then +1,000 three times, then −2,000: **IRRs 7.2% and 33.7%**.

## Stocks: price from dividends

- **Gordon growth** \(P_0=\dfrac{Div_1}{r-g}\), with \({Div_1=Div_0(1+g)}\); \(r\) = required return, \(g\) = dividend growth forever. *“Just paid” means \(Div_0\).*
- **Growth from reinvestment.** \(b\) = share of earnings kept, \(BV\) = book value per share, \(ROE\) = earnings / book value. One year:

<figure class="csf"><svg viewBox="0 0 240 48" role="img" aria-label="Book value times ROE gives earnings; earnings split into the dividend and the retained part, which adds to book value; growth g equals b times ROE">
<defs><marker id="csark" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#000"/></marker></defs>
<rect class="bx" x="4" y="36" width="26" height="11"/><text x="17" y="44" text-anchor="middle">BV₀</text>
<path class="ax" d="M30 37 L60 27" marker-end="url(#csark)"/><text x="27" y="30" text-anchor="end">× ROE</text>
<rect class="bx" x="62" y="19" width="70" height="11"/><text class="nv" x="97" y="27" text-anchor="middle">EPS₁ = ROE × BV₀</text>
<path class="ax" d="M97 19 V12.5" marker-end="url(#csark)"/>
<rect class="bx" x="62" y="1" width="70" height="11"/><text class="nv" x="97" y="9" text-anchor="middle">Div₁ = (1 − b) EPS₁</text>
<path class="ax" d="M132 28 L152 39" marker-end="url(#csark)"/><text x="138" y="25">retained b × EPS₁</text>
<rect class="bx" x="154" y="36" width="72" height="11"/><text class="nv" x="190" y="44" text-anchor="middle">BV₁ = BV₀ + b × EPS₁</text>
<text x="228" y="44">…</text>
<text class="nv" x="92" y="44" text-anchor="middle">g = BV₁/BV₀ − 1 = b × ROE</text>
<text class="sm" x="236" y="33" text-anchor="end">then again from BV₁</text>
</svg></figure>

- Keeping more raises the price only if \(ROE>r\): a dollar kept earns \(ROE\) a year, worth \(ROE/r\) once kept. Same idea: \({P_0=EPS_1/r+PVGO}\) (no-growth value + growth opportunities). If \(ROE=r\): \({P_0=BV_0=EPS_1/r}\) whatever \(b\) is.

> **Check:** \(EPS_1=5\), \(b=0.4\), \(ROE=15\%\), \(r=13\%\) → \(g=6\%\), \(Div_1=3\), \(P_0=42.86\).

> **Example: plowback (M25).** \(EPS_1=7.5\text{M}/2\text{M}=3.75\), \(BV_0=70\text{M}/2\text{M}=35\) → \(ROE=10.71\%\). For \(g=5\%\): \({b=5\%/10.71\%=46.67\%}\), payout 53.33%. **\(ROE>r=7.3\%\): keeping more raises the price.**

- **Required return from the price:** \({r=Div_1/P_0+g}\). High P/E = big growth opportunities or low risk.

## Bonds: spot rates and arbitrage

- **What it is:** a risk-free bond is a bundle of zeros; each date has its own spot rate.
- **Discount factor** \(d_t=1/(1+r_t)^t\) = price today of 1 paid at \(t\). \(r_t\) = spot rate, the yearly rate from today to \(t\). From a zero-coupon bond: \({r_t=(\text{face}/P)^{1/t}-1}\).
- **Price** \({P=\sum_t CF_t\,d_t}\). Coupon = coupon rate × face. Last cash flow = coupon + face.

- **Next spot rate from a coupon bond:** \({d_T=\dfrac{P-\sum_{t<T}CF_t\,d_t}{CF_T}}\), then \({r_T=d_T^{-1/T}-1}\).
- **Yield to maturity** \(y\): the one rate with \({P=\sum_t CF_t/(1+y)^t}\). Coupon rate \(=y\) ⇔ \({\text{price}=\text{face}}\). Yield up ⇔ price down.
- **Premium, par, discount:** coupon rate \(>y\) → price above face; \(=y\) → at face; \(<y\) → below face. A zero's YTM is its spot rate; a coupon bond's YTM is a blend of the spot rates.

- **Forward rate** \(f\) (next year's one-year rate): \({(1+r_2)^2=(1+r_1)(1+f)}\), so \({1+f=d_1/d_2}\). Expectations hypothesis: \(f\) = expected rate, so a rising curve = rates expected to rise. A risk premium on long bonds can tilt the curve up even with no change expected. Zeros of 1 and 2 years both at 0.97 (M26): \(r_1=1/0.97-1=3.09\%\), \(1+f=d_1/d_2=1\), so rates are expected to fall (\(f=0<r_1\)). F23 data: \(f=1.045^2/1.05-1=4.0\%\).

**Recipe: copy a bond, find the arbitrage**

1. Match the target's cash flows starting at the **last** date: units of the longest bond \({=CF^{target}_T/CF^{bond}_T}\).
2. Go one date back. Gap = target's cash there − cash the bonds already bought pay there. Cover it with the next shorter bond: units = gap / (its cash per unit). Negative = sell short. Repeat back to date 1.
3. Cost of the copy \(=\sum n_i P_i\), \(n_i\) = units of bond \(i\). This is the fair price.
4. Market price above cost: sell the target, buy the copy. Below: the reverse. Profit today = the gap. All later cash flows cancel.

> **Check (F23 Q2a–b):** 1-year zero 95.238 → \(r_1=5\%\). Bond B (2-year, 4%) at 99.045 → \({d_2=(99.045-4/1.05)/104=0.9157}\) → \(r_2=0.9157^{-1/2}-1=4.5\%\); a 2-year zero is worth 91.57.

| F23 Q2c: zero quoted 92 | Today | \(t=1\) | \(t=2\) |
|---|---|---|---|
| Sell the 2-year zero | +92 | 0 | −100 |
| Buy \(100/104=0.9615\) of B | −95.236 | +3.85 | +100 |
| Short \(3.846/100=0.03846\) of the 1-year zero | +3.663 | −3.85 | 0 |
| **Total** | **+0.427** | 0 | 0 |

- Quoted **below** 91.57 (say 91): buy the zero, sell 0.9615 of B, buy 0.03846 of the 1-year zero → \(-91+95.236-3.663=+0.57\) today.

> **Example: copy with zeros (M26).** Buy \(CF_t/\text{face}\) of each \(t\)-year zero. Zeros (face 100) cost 99, 90.7, 88.9 for 1, 2, 3 years. Bond D: face 2,000, coupon 10% → pays 200, 200, 2,200 → buy 2, 2 and 22 zeros → **price \({2(99)+2(90.7)+22(88.9)=2{,}335.2}\)**. Spot rates 1.0%, 5.0%, 4.0%; the YTM solves \({2{,}335.2=\tfrac{200}{1+y}+\tfrac{200}{(1+y)^2}+\tfrac{2{,}200}{(1+y)^3}}\) → \(y=3.96\%\), near the 3-year rate, where most of the cash is.

# First half end and capital structure: duration, startups, MM, WACC

## Duration and interest-rate risk

- **What it is:** the PV-weighted average wait for a bond's cash; it also gives the price move when yields change. Longer duration → bigger move.
- **Duration** \(Dur=\dfrac{1}{P}\sum_t t\cdot\dfrac{CF_t}{(1+y)^t}\). With spot rates: weights \(CF_t\,d_t/P\).

- Zero-coupon bond: \(Dur=T\); coupon bond: \(Dur<T\). Higher coupon → more of the value comes early → shorter duration → less rate risk. Longer maturity → usually longer duration. Portfolio: value-weighted.
- **Perpetuity:** \({Dur=(1+y)/y}\) (21 years at 5%). **Level annuity:** \({Dur=\tfrac{1+y}{y}-\tfrac{T}{(1+y)^T-1}}\) (9.21 years for 20 years at 4%).
- **Price change** \(\dfrac{\Delta P}{P}\approx-\dfrac{Dur}{1+y}\,\Delta y\). \({Dur/(1+y)}\) is the modified duration. *Use \(\Delta y\) as a decimal. Good for small changes only.*
- Price against yield (10-year, 5% coupon): price = face where yield = coupon rate. The duration line touches the curve and lies below it, so it overstates falls and understates rises.

<figure class="csf"><svg viewBox="0 0 240 72" role="img" aria-label="Price of a 10-year 5% bond against its yield: a falling curve, bowed toward the origin, that crosses face value where the yield equals the coupon rate; the straight duration line touches it there and lies below it">
<path class="ax" d="M26 4 V62 H232"/>
<text x="4" y="9">price</text><text x="232" y="70" text-anchor="end">yield y →</text>
<path class="ds" d="M26 36.8 H222 M106 36.8 V62"/><text x="4" y="39">face</text><text x="106" y="70" text-anchor="middle">y = coupon rate</text>
<path class="nvl" d="M26.0 8.8 L34.0 12.3 L42.0 15.6 L50.0 18.7 L58.0 21.7 L66.0 24.5 L74.0 27.2 L82.0 29.8 L90.0 32.3 L98.0 34.6 L106.0 36.8 L114.0 38.9 L122.0 40.9 L130.0 42.8 L138.0 44.7 L146.0 46.4 L154.0 48.1 L162.0 49.7 L170.0 51.2 L178.0 52.6 L186.0 54.0 L194.0 55.3 L202.0 56.6 L210.0 57.8 L218.0 58.9"/>
<path class="rd" d="M42 19.5 L170 54.1"/><circle cx="106" cy="36.8" r="1.8"/>
<text class="nv" x="232" y="12" text-anchor="end">10-year 5% bond</text>
<text x="32" y="33">premium</text><text x="146" y="43">discount</text>
<text class="rdt" x="30" y="50">duration line</text><text class="sm" x="30" y="57">true price is above it</text>
</svg></figure>

> **Check:** 2y bond, 5% coupon, face 1,000, \(y=4\%\): \(P=1{,}018.86\), \(Dur=1.95\), modified 1.88. Rates +2% → price about −3.76%. Exact repricing at 6%: 981.67, −3.65%: the duration line overstates the fall.

- **Immunize** (protect against rate moves): match \({Dur_A\,V_A=Dur_L\,V_L}\) (A = assets, L = liabilities). With two bonds, weight \(x\) in bond 1 solves \({x\,Dur_1+(1-x)\,Dur_2=Dur_LV_L/V_A}\), which is \(Dur_L\) if \(V_A=V_L\).

> **Example: GM pension.** Owes 100M in 15 years, rates 6% → \(V_L=41.73\)M, \(Dur_L=15\). Assets 41.73M in 1- and 30-year zeros (prices 94.34, 17.41) → **\({w_{30}=(15-1)/(30-1)=48.3\%}\)**: 20.14M in the 30-year, 21.58M in the 1-year.

- Assets shorter than liabilities (pension fund in T-bills): you lose when rates **fall**, because the long liabilities gain value and the T-bills barely do. So T-bills are not safe for a pension fund. Assets longer (bank with long loans): you lose when rates **rise**.

## Startups: pre/post-money and dilution

- **Use for:** what a VC's money buys and how much the founders keep after each round.
- **Post-money** = pre-money + investment \(I\). Investor's stake \(=I/\text{post}\), so post \(=I/\text{stake}\). *Then pre = post − \(I\). \(I/\text{stake}\) is post, not pre.*
- Price per share = pre-money / old shares. New shares \(=I\) / price.
- **Dilution multiplies.** Founder's stake after several rounds \({=\prod_k(1-s_k)}\), \(s_k\) = stake sold in round \(k\). Selling 10% twice leaves 81%; selling 20% once leaves 80%.
- An earlier investor is diluted by later rounds too: 20% after round A, round B sells 25% → \({20\%\times0.75=15\%}\).

> **Example: pre and post (F23).** Raise 2M for 20% → post \({2/0.2=10}\)M, **pre 8M**. With 4M old shares: price \({8\text{M}/4\text{M}=2}\), new shares \({2\text{M}/2=1\text{M}}\) = 20% of 5M.

> **Example: staging.** Founders own 100%; the firm needs 8M. All now at 10M pre: founders keep \({10/18=55.6\%}\). All later at 20M pre: \({20/28=71.4\%}\). 2M now at 10M pre, 6M later at 20M pre: \({\tfrac{10}{12}\times\tfrac{20}{26}=64.1\%}\). **If value rises, raising later or in stages dilutes less.**

## Leverage ratios

- \(V=D+E\) at market values. \(\dfrac{D}{V}=\dfrac{D/E}{1+D/E}\), \(\dfrac{E}{V}=\dfrac{1}{1+D/E}\), \(\dfrac{D}{E}=\dfrac{D/V}{1-D/V}\).
- *“Debt-to-equity 100%” means \({D/V=E/V=50\%}\).*
- Weights (WACC, removing leverage) use \(D/V\) and \(E/V\); adding leverage uses \(D/E\). \(D/V=40\%\) → \(D/E=0.667\); \(D/E=1/3\) → \(D/V=25\%\).

## Does financing matter? (Modigliani–Miller)

- **The question:** can the debt–equity mix change firm value? Only through frictions: taxes, distress costs.
- **No taxes, no frictions:** \(V_L=V_U\) (value with debt = value without). Financing only decides who gets the cash flows.
- Why: investors can borrow on their own, so they pay nothing extra for a firm that borrows for them; debt only slices the same \(V\). Equity then carries all the asset risk on a smaller base, so \(r_E\) rises while \(r_A\) stays.
- **Cost of assets** \(r_A=\tfrac{D}{V}r_D+\tfrac{E}{V}r_E\) does not move with leverage. *If told \(\beta_D=0\) but \(r_D>r_f\), take \(r_A\) from \(\beta_A\) and the CAPM instead.*
- **Cost of equity** \(r_E=r_A+\tfrac{D}{E}(r_A-r_D)\) rises with leverage.
<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Returns against debt-to-equity: cost of equity rises in a straight line, cost of assets stays flat, cost of debt is flat and lower, WACC with taxes falls slowly">
<path class="ax" d="M22 4 V58 H232"/>
<text x="232" y="66" text-anchor="end">debt-to-equity D/E →</text><text x="26" y="8">return</text>
<path class="nvl" d="M22 34 L190 8"/><text class="nv" x="194" y="10">r<tspan dy="1.5" class="sb">E</tspan><tspan dy="-1.5"> rises</tspan></text>
<path class="ax" d="M22 34 H190"/><text x="194" y="33">r<tspan dy="1.5" class="sb">A</tspan><tspan dy="-1.5"> flat</tspan></text>
<path class="rd" d="M22 34 L190 40"/><text class="rdt" x="194" y="43">WACC if taxed</text>
<path class="ds" d="M22 50 H190"/><text x="194" y="53">r<tspan dy="1.5" class="sb">D</tspan></text>
</svg></figure>

- *“Debt is cheaper, so use more” is wrong:* more debt makes the equity riskier, \(r_E\) rises, and \(r_A\) stays the same.

> **Example: “cheap” debt.** Project costs 90, pays 150 or 50 (even odds), \(r_A=16\%\) → \({NPV=-90+100/1.16=-3.8}\). Borrow 49 risk-free at 2.04% (repay 50); equity puts in 41. At 16% the equity NPV looks like \({-41+50/1.16=+2.1}\): wrong. (All equity risks 90 for +67% or −44%; with debt the equity risks 41 for +144% or −100%: riskier, so a higher \(r_E\).) Equity is worth \({86.2-49=37.2}\), so \({r_E=16\%+\tfrac{49}{37.2}(16\%-2.04\%)=34.4\%}\) → \({-41+50/1.344=-3.8}\). **Same NPV: without taxes financing adds nothing.**

- **With taxes:** \({V_L=V_U+PV(\text{tax shield})}\) \({-\,PV(\text{distress costs})}\). Tax shield each year \({=\tau\times r_D\times D}\). Its PV \(=V_L-V_U\): the same FCF valued at the WACC minus valued at \(r_A\). Year by year (constant \(D/V\)): discount \(\tau\,r_D\,D\) at \(r_A\).

> **Example: tax shield (Flower Farm).** Cost 200, FCF 17.775 a year forever, \(D/V=60\%\), \(r_D=7.75\%\), \(r_E=12\%\), \(\tau=21\%\) → \({WACC=0.6(7.75\%)(0.79)+0.4(12\%)=8.47\%}\), \(V_L=209.77\), NPV +9.77. At \({r_A=0.6(7.75\%)+0.4(12\%)=9.45\%}\): \(V_U=188.10\), NPV −11.90. Check: \({D=0.6(209.77)=125.86}\), shield \({0.21(7.75\%)(125.86)=2.0484}\) a year, \({2.0484/0.0945=21.68=V_L-V_U}\). **Debt makes this project worth doing.**

- **Trade-off:** add debt until the extra tax saving equals the extra expected distress cost (lost customers, forced asset sales, legal fees). Firms with stable cash flows and physical assets can carry more debt. Direct distress costs (fees) are about 3–10% of asset value; indirect ones (lost customers, fire sales) are larger.

<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Firm value against debt ratio: flat without taxes, rising with the tax shield, hump-shaped once distress costs are included">
<path class="ax" d="M22 6 V58 H232"/>
<text x="230" y="66" text-anchor="end">debt ratio D/V →</text><text x="26" y="8">firm value</text>
<path class="ds" d="M22 46 H228"/><text x="27" y="55">no taxes: flat</text>
<path class="nvl" d="M22 46 L210 12"/><text class="nv" x="146" y="15" text-anchor="end">with tax shield</text>
<path class="rd" d="M22 46 Q140 24.6 214 56"/><text class="rdt" x="234" y="36" text-anchor="end">after distress costs</text>
<path class="ds" d="M110 37 V58"/><text x="113" y="55">best D/V</text>
</svg></figure>

## Betas and leverage

- **Use for:** moving between the equity beta (what the market shows) and the asset beta (the business).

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

- **What it is:** the return all investors require, net of the tax saving on interest.
- \({WACC=\dfrac{E}{V}\,r_E+\dfrac{D}{V}\,r_D\,(1-\tau)}\). *Market values, not book values.*
- Why \((1-\tau)\): interest is paid before tax, so each dollar of interest costs the firm only \(1-\tau\). That is how the WACC counts the tax shield.
- Discount FCF (which has no interest in it) at the WACC: \(V=\dfrac{FCF_1}{WACC-g}\), \({FCF_1=FCF_0(1+g)}\). \({\text{Equity}=V+\text{cash}-D}\).
- *Do not also add the tax shield to the cash flows: the \((1-\tau)\) already counts it.*
- No debt: \(WACC=r_E\) = the CAPM return at \(\beta_A\).
- Use the WACC only if \(D/V\) stays constant and the project is as risky as the firm. *A project with different risk needs its own beta, not the firm's WACC.*

## Recipe: the firm changes its debt

- **Use for:** “the firm pays down or adds debt: new \(r_E\), WACC, value?” (F23 Q6, 25 pts).

1. Old cost of equity: \({r_E=r_f+\beta_E(E[r_M]-r_f)}\). Turn \(D/E\) into \(D/V\).
2. Old WACC, then old value \(V=\dfrac{FCF_0(1+g)}{WACC-g}\).
3. Asset beta at the **old** weights: \({\beta_A=\tfrac{D}{V}\beta_D+\tfrac{E}{V}\beta_E}\).
4. New equity beta at the **new** \(D/E\): \({\beta_E=\beta_A+\tfrac{D}{E}(\beta_A-\beta_D)}\), which is \({\beta_A(1+D/E)}\) if \(\beta_D=0\). Then the new \(r_E\) from the CAPM.
5. New WACC at the new weights → new \(V\).
6. Explain: the value changes by the change in the PV of the tax shield. With no taxes it would not change.

- *Get the new \(r_E\) from \(\beta_A\) and the CAPM. Here averaging gives \(0.5(13\%)+0.5(5\%)=9\%\), but the CAPM at \(\beta_A=0.9\) gives 8.5%: the data say \(\beta_D=0\) yet \(r_D=5\%>r_f\). Use 8.5%.*

**F23 Q6:** \(r_f=4\%\), premium 5%, \(r_D=5\%\), \(\beta_D=0\), \(\tau=30\%\), \(FCF_0=100\), \(g=2\%\) → \(FCF_1=102\). \(r_E=4\%+5\%\,\beta_E\); \(V=102/(WACC-2\%)\).

| | Before: \(D/E=1\) | After: no debt |
|---|---|---|
| \(D/V\) | 0.5 | 0 |
| \(\beta_E\) | 1.8 (given) | \(=\beta_A=0.9\) |
| \(r_E\) | 13% | 8.5% |
| WACC | \(0.5(13\%)+0.5(5\%)(0.7)=8.25\%\) | \(=r_E=8.5\%\) |
| \(V\) | **1,632** | **1,569** |

- Value falls 63: the PV of the tax shield is gone. With no taxes it would not move.
- More debt instead: the same steps in reverse; \(V\) rises by the PV of the tax shield (1,569 → 1,632).

> **Variant: to \(D/E=0.5\) instead.** \(\beta_E=0.9(1.5)=1.35\), \(r_E=10.75\%\); \(D/V=1/3\): \(WACC=\tfrac23(10.75\%)+\tfrac13(5\%)(0.7)=8.33\%\) → \(V=102/0.0633=1{,}611\).

> **Example: add debt to an all-equity firm.** \(\beta_A=0.84\), \(r_f=3\%\), \(E[r_M]=10\%\) → \(r_A=8.88\%\). Move to \(D/V=40\%\) (\({D/E=0.4/0.6=2/3}\)), \(\beta_D=0\), borrow at \(r_D=3\%\), \(\tau=30\%\) → \({\beta_E=0.84(1+2/3)=1.40}\), \({r_E=3\%+1.4(7\%)=12.8\%}\) → **\({WACC=0.6(12.8\%)+0.4(3\%)(0.7)=8.52\%}\)**, below \(r_A\) because of the tax shield.

## Recipe: discount rate from comparable firms

- **Use for:** a project unlike the firm: borrow the asset beta of firms that do only that (Review Q3, 20 pts).

1. For each comparable: \(\beta_E=\dfrac{E[r]-r_f}{E[r_M]-r_f}\) if you are given its expected return.
2. Remove **its own** leverage. If \(\beta_D=0\): \({\beta_A=\beta_E\cdot E/V}\), with \({E/V=1-D/V}\); else the full formula. *Never average equity betas.*
3. Average the asset betas.
4. Project financed with equity only: \({r=r_f+\beta_A(E[r_M]-r_f)}\). With debt: add leverage at **your** \(D/E\) → \(r_E\) → WACC.
5. Discount the FCF and terminal value at that rate.

- Why remove leverage first: comparables' equity betas differ partly because of their debt. \(\beta_A\) is the risk of the business alone, which your project shares.

> **Check:** \(r_f=3\%\), premium 8%. Firm A: 19%, \(D/V=0.5\) → \(\beta_E=2\), \(\beta_A=1\). Firm B: 12.6%, \(D/V=0.25\) → \(\beta_E=1.2\), \(\beta_A=0.9\). Average 0.95 → \(r=10.6\%\).

**Review Q3:** \(\tau=35\%\); CapEx 5 at 0, Dep 2.5 in years 1–2, ΔWC 0.3 in years 0–2; EBITDA 0.9 from year 3, growing 1.5%; \(TV_2=0.585/(r-0.015)\).

| | 0 | 1 | 2 | 3 on |
|---|---|---|---|---|
| \((1-\tau)EBITDA\) | | | | 0.585 |
| \(+\tau\,Dep\) | | 0.875 | 0.875 | |
| \(-CapEx-\Delta WC\) | −5.3 | −0.3 | −0.3 | |
| \(FCF\) | −5.3 | 0.575 | 0.575 | in \(TV_2\) |
| \(TV_2\) at 15% | | | 4.333 | |
| PV (FCF + TV) at 15% | −5.3 | 0.500 | 3.711 | |

> **Example: project NPV (Review Q3a/c, 30 pts).** Own \(\beta_A=1.5\) → \(r=15\%\) → **NPV −1.09: reject**. Comparables' \(\beta_A=0.95\) → \(r=10.6\%\): \(TV_2=6.429\), \({-5.3+0.575/1.106+7.004/1.106^2=+0.95}\) → **build**.

> **With debt:** the same project at \(D/E=0.5\), \(\beta_D=0\), \(r_D=3\%\): \(\beta_E=0.95(1.5)=1.425\), \(r_E=3\%+1.425(8\%)=14.4\%\), \(WACC=\tfrac23(14.4\%)+\tfrac13(3\%)(0.65)=10.25\%\).

# Second half: portfolios, CAPM, forwards

## Portfolios of risky assets

- **What diversification does:** each firm's own news (a fire, a lawsuit) is offset by other firms' news and averages out. Moves that hit all firms together (recessions, rates) do not. A big portfolio keeps only the second kind.
- \({\Cov(r_1,r_2)=\rho_{12}\,\sigma_1\,\sigma_2}\), with \(-1\le\rho\le1\). *Work in decimals: \(\sigma=20\%\) → \(\sigma^2=0.04\).*
- Weights sum to 1; a negative weight is a short sale. \({E[r_P]=\sum_i w_i\,E[r_i]}\).
- **From scenarios:** \({E[r]=\sum_s p_s r_s}\), \({\sigma^2=\sum_s p_s\,(r_s-E[r])^2}\), \({\Cov=\sum_s p_s(r_{1s}-E r_1)(r_{2s}-E r_2)}\). E.g. 0, 10, 20% with chances 10, 50, 40% → 13%, \(\sigma=6.4\%\).
- **Two assets** \({\sigma_P^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2\,w_1w_2\,\rho_{12}\,\sigma_1\sigma_2}\)

> **Example: two-asset risk (Review Q4).** ABC: 6%, \(\sigma=9\%\). PQR: 10%, \(\sigma=20\%\). \(\rho=0.2\) → \({\Cov=0.2(0.09)(0.20)=0.0036}\). 50/50: \({\sigma_P^2=0.25(0.0081)+0.25(0.04)}\) \({+\,2(0.25)(0.0036)=0.0138}\) → \(\sigma_P=11.76\%\), below the average 14.5%, with \(E[r_P]=8\%\). Lowest-risk mix: **\(w_{ABC}=89.0\%\)**.

> **Example: a “dominated” stock still helps.** ABC 20%, \(\sigma=20\%\); XYZ 15%, \(\sigma=25\%\); \(\rho=0.2\) → \(\Cov=0.01\). 60/40: \(\sigma=17.09\%\). Target 19.5% (90/10): \(\sigma=18.66\%<20\%\) for ABC alone: low \(\rho\) makes a worse stock useful.

- **More assets:** add \(w_i^2\sigma_i^2\) for every asset and \({2\,w_iw_j\Cov_{ij}}\) for every pair.

- If \(\rho<1\) and both weights are positive, \(\sigma_P\) is below the weighted average of the \(\sigma\)'s. That is diversification.

<figure class="csf"><svg viewBox="0 0 240 72" role="img" aria-label="Expected return against risk for mixes of two assets: a straight line when the correlation is 1, a curve bending left when it is 0, and two lines reaching zero risk when it is minus 1">
<path class="ax" d="M22 4 V62 H234"/>
<text x="234" y="70" text-anchor="end">risk σ →</text><text x="26" y="9">E[r]</text>
<path class="ds" d="M84.5 52.2 L209.5 12.9"/>
<path class="nvl" d="M84.5 52.2 L82.1 50.2 L81.3 48.3 L82.1 46.3 L84.5 44.3 L93.3 40.4 L105.9 36.5 L120.8 32.5 L137.2 28.6 L154.6 24.7 L172.5 20.8 L190.9 16.8 L209.5 12.9"/>
<path class="rd" d="M84.5 52.2 L22 42.4 L209.5 12.9"/>
<circle cx="84.5" cy="52.2" r="2"/><text x="89" y="59">asset 1</text>
<circle cx="209.5" cy="12.9" r="2"/><text x="205" y="9" text-anchor="end">asset 2</text>
<text x="234" y="42" text-anchor="end">ρ = 1 (dashed): no gain</text>
<text class="nv" x="234" y="50" text-anchor="end">ρ = 0: bends left</text>
<text class="rdt" x="234" y="58" text-anchor="end">ρ = −1: can reach σ = 0</text>
</svg></figure>

- **Many stocks:** \(\sigma_P^2\) falls toward the average covariance, not to zero. Firm-specific risk goes; market risk stays, so even a portfolio of all stocks is risky. Equal weights, all \(\sigma\) and \(\rho\) alike: \({\sigma_P^2=\sigma^2\big[\tfrac1N+(1-\tfrac1N)\rho\big]}\), floor \(\sigma\sqrt\rho\).

- **Target return \(\mu\) from two risky assets (no \(r_f\)):** \({w_1=\dfrac{\mu-E[r_2]}{E[r_1]-E[r_2]}}\).
- **Lowest-risk (minimum-variance) mix of two:** \({w_1=\dfrac{\sigma_2^2-\Cov_{12}}{\sigma_1^2+\sigma_2^2-2\,\Cov_{12}}}\). If \(\rho=0\): \(w_1=\dfrac{\sigma_2^2}{\sigma_1^2+\sigma_2^2}\).

## Adding the risk-free asset

- Put \(w\) in a risky mix \(P\), the rest in \(r_f\). Your portfolio: \({E[r]=r_f+w\,(E[r_P]-r_f)}\), \({\sigma=|w|\,\sigma_P}\). \(w>1\) means borrowing.
- Target return \(\mu\): \(w=\dfrac{\mu-r_f}{E[r_P]-r_f}\). Target risk: \({w=\sigma_{target}/\sigma_P}\).
- **Sharpe ratio** \(SR=\dfrac{E[r_P]-r_f}{\sigma_P}\) = slope of the line from \(r_f\) through \(P\) (the capital allocation line, CAL). Mixing with \(r_f\) does not change it.

> **Example: which stock to mix with \(r_f\) (Review Q4a).** \(r_f=2\%\). \(SR_{ABC}=4/9=0.444\), \(SR_{PQR}=8/20=0.40\) → **choose ABC**. At ABC's 9% risk, PQR with \(r_f\) gives \(w=0.45\) and only \(2+0.45(8)=5.6\%<6\%\).

- **Which risky portfolio?** The one with the highest Sharpe ratio. Call it \(T\), the tangency portfolio. Its line beats every other line at any level of risk. *Not the highest return or the lowest \(\sigma\).*
- **Tangency mix \(T\) of two risky assets.** With \({e_i=E[r_i]-r_f}\): \({w_1=\dfrac{e_1\sigma_2^2-e_2\Cov_{12}}{e_1\sigma_2^2+e_2\sigma_1^2-(e_1+e_2)\Cov_{12}}}\), \({w_2=1-w_1}\).

> **Example: tangency mix (Review Q4).** \(e_1=4\%\), \(e_2=8\%\): \(w_{ABC}=\tfrac{0.04(0.04)-0.08(0.0036)}{0.04(0.04)+0.08(0.0081)-0.12(0.0036)}=\tfrac{0.001312}{0.001816}=72.2\%\), \(E[r_T]=7.11\%\), \(\sigma_T=9.36\%\), \(SR=0.546\), above either stock alone (0.444, 0.40).

> **Example: use \(T\) for a target (Review Q4).** Target 6%: \(w=(6-2)/5.11=0.783\) in \(T\) → \({\sigma=w\,\sigma_T=7.32\%}\), against 9% for ABC alone: same return, about a fifth less risk.

- **Formulate the best mix:** \(\max_{w}\ \big(w\,E[r_1]+(1-w)E[r_2]-r_f\big)\big/\sqrt{w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2}\). Then mix \(T\) with \(r_f\) for the target.
- Everyone holds the same \(T\) plus \(r_f\). Risk preferences only decide how much goes in each.

> **Example: three investors.** \(T\) = 25% A, 50% B, 25% C. Wealth 500, 1,000, 1,500, with 100, 200 and −300 in \(r_f\) (the last one borrows). Their A holdings \({0.25(400+800+1{,}800)=750}\) of 3,000 = **25%**; B 50%, C 25%. Lending nets to 0: together they hold \(T\), so \(T\) is the market.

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

- **Does adding asset \(j\) help?** A small amount raises the Sharpe ratio if \({SR_j>\rho_{jP}\,SR_P}\) (quick test; the exam way is to compute \(\sigma_P\) as in the second-fund recipe). With \(\rho=0\), any asset with \(E[r_j]>r_f\) helps, however volatile (F23: the EM fund, \(SR=0.0625>0\)).

## Recipe: does a second fund help?

1. Mix \(P\) of the two funds: \(E[r_P]\) and \(\sigma_P\) from the two-asset formulas.
2. Weight \(w\) in \(P\) for the target return (formula in the box above). Risk \(=w\,\sigma_P\).
3. Lower risk at the same target (or a higher Sharpe ratio) = better.
4. “Find the best mix”: write the max-Sharpe problem (box above) and solve it with the tangency formula. Equal expected returns: that is the lowest-risk mix.

> **Example: second fund (F23 Q5, 25 pts).** \(r_f=5\%\); S&P 10%, \(\sigma=20\%\); EM 10%, \(\sigma=80\%\), \(\rho=0\). (a) Target 7.5% with S&P: \(w=0.5\), \(\sigma=10\%\). (b) 90/10 mix: \({\sigma_P=\sqrt{0.81(0.04)+0.01(0.64)}=19.70\%}\), \(E[r_P]=10\%\); Sharpe \(0.254>0.25\); at 7.5% \(\sigma=0.5(19.70)=9.85\%<10\%\): **it helps**. (c) Equal returns → max Sharpe = min variance: \({\min_w w^2(0.04)+(1-w)^2(0.64)}\) → \({w=0.64/0.68=94.1\%}\) S&P; then mix with T-bills to the target.

## CAPM

- **What it is:** the required return from market risk alone; use it as the discount rate (cost of capital).
- In equilibrium the tangency portfolio \(T\) is the **market portfolio** \(M\). Why: everyone holds the same \(T\), and together investors hold every stock, so \(T\) must be all stocks at market weights.

- **Security market line (SML, every asset):** \({E[r_i]=r_f+\beta_i\,(E[r_M]-r_f)}\). The bracket is the market risk premium. *Check whether the question gives \(E[r_M]\) or the premium.*
- **Price today:** \(P_0=E[P_1+Div_1]/(1+E[r_i])\), \(E[r_i]\) from the SML.

> **Example: cost of equity (Apple).** Regression \(\beta=1.17\), T-bill 3.7%, historical premium 8.44% → **\(3.7+1.17(8.44)=13.57\%\)**.

> **Example: price from the CAPM.** \(\beta=0.4\), \(r_f=5\%\), premium 6% → \(E[r]=7.4\%\). Expected price plus dividend next year 150 → **\(P_0=150/1.074=139.66\)**. With \(\rho=0.3\), \(\sigma_M=15\%\): \({\sigma_i=0.4(0.15)/0.3=20\%}\).

> **Example: the sign of \(\rho\) sets the return.** \(\sigma_i=25\%\), \(\sigma_M=20\%\), \(E[r_M]=10\%\), \(r_f=2\%\). \(\rho=0\) → \(\beta=0\) → 2%. \(\rho=0.8\) → \(\beta=1\) → 10%. \(\rho=-0.5\) → \(\beta=-0.625\) → **\(E[r]=-3\%\)**, below \(r_f\): it pays off in crashes, like insurance.

- **Portfolio beta** \({\beta_P=\sum_i w_i\,\beta_i}\); \(r_f\) counts with \(\beta=0\): 60% in a stock and 40% in \(r_f\) → \(0.6\,\beta\). A short position counts with \(-\beta\).

> **Example: betas from a covariance table.** \(\Cov(A,M)=0.0525\), \(\Cov(B,M)=0.0427\), \(\sigma_M^2=0.0625\) → \(\beta_A=0.84\), \(\beta_B=0.683\). 60% A + 40% \(r_f\): 0.504. 60% A + 40% B: **0.777**. B is more volatile (\(\sigma\) 35% vs 30.5%) but has the lower beta, so under the CAPM **A must earn more**.

- **Capital market line (CML, efficient portfolios only):** \(E[r]=r_f+\dfrac{E[r_M]-r_f}{\sigma_M}\,\sigma\). On this line the weight in \(M\) is \({w=\sigma/\sigma_M=\beta}\) and the correlation with \(M\) is 1.

> **Example: a CML portfolio.** \(r_f=6\%\), \(E[r_M]=15\%\), \(\sigma_M=20\%\). Target 16% → \(w=10/9=1.11\) in \(M\) (borrow 11%) → **\(\beta=1.11\), \(\sigma=22.2\%\), \(\rho=1\)**.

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
<text class="nv" x="196" y="13" text-anchor="end">SML</text>
</svg></figure>

## Recipe: find the risk-free rate and the market return from two stocks

- **Use for:** two stocks given with \(\sigma\), \(\rho\), \(E[r]\): find \(r_f\) and \(E[r_M]\) (F23 Q4, Review Q5).

1. Betas: \({\beta_i=\rho_{iM}\,\sigma_i/\sigma_M}\).
2. Market risk premium \({=\dfrac{E[r_1]-E[r_2]}{\beta_1-\beta_2}}\).
3. \({r_f=E[r_1]-\beta_1\times\text{premium}}\). \({E[r_M]=r_f+\text{premium}}\). Check with stock 2.
4. If \(r_f\) is given: \(E[r_M]=r_f+\dfrac{E[r_1]-r_f}{\beta_1}\).
5. If \(E[r_M]\) is given but not \(r_f\): solve \({E[r_1]=r_f+\beta_1(E[r_M]-r_f)}\) for \(r_f\). E.g. A 21%, \(\beta=1.6\), \(M\) 15%: \({21=r_f+1.6(15-r_f)}\) → \(r_f=5\%\).

> **Check:** stock 1: 6.6%, \(\sigma=12\%\), \(\rho=0.6\). Stock 2: 5.4%, \(\sigma=24\%\), \(\rho=0.2\). \(\sigma_M=16\%\). \(\beta_1=0.45\), \(\beta_2=0.30\). Premium 8%, \(r_f=3\%\), \(E[r_M]=11\%\).

> **Example: \(E[r_M]\) when \(r_f\) is given (F23 Q4).** \(\sigma_A=20\%\), \(\rho=0.6\); \(\sigma_B=10\%\), \(\rho=0.3\); \(\sigma_M=15\%\) → \(\beta_A=0.8\), \(\beta_B=0.2\). \(r_f=2\%\), \(E[r_A]=6.8\%\) → **\({E[r_M]=2+4.8/0.8=8\%}\)**. Stock B (3.2%) agrees: \(2+1.2/0.2\).

## Alpha and the two kinds of risk

- **Alpha** \({\alpha_i=E[r_i]-\big[r_f+\beta_i(E[r_M]-r_f)\big]}\). The CAPM says \(\alpha=0\). \(\alpha>0\): above the line. Either the stock is underpriced, or it carries a risk the CAPM misses. Or it is luck: past winners tend to fall back.
- **Why only \(\beta\) is paid:** firm-specific risk cancels out across many stocks at no cost, so no one pays you to bear it. What is left is each stock's share of market risk, and \(\beta\) measures it.
- **Regression** \({r_i-r_f=\alpha_i+\beta_i\,(r_M-r_f)+\varepsilon_i}\). Slope = beta, intercept = alpha.
- **Total risk** \({\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_\varepsilon^2}\): market (systematic) part + firm-specific (idiosyncratic) part. So \({\sigma_\varepsilon=\sqrt{\sigma_i^2-\beta_i^2\sigma_M^2}}\). *Subtract variances, not \(\sigma\)'s.*

> **Example: alpha and firm-specific risk.** \(\beta=0.6\), \(E[r]=4.7\%\), \(r_f=1\%\), \(E[r_M]=8\%\) → **\({\alpha=4.7-(1+0.6\times7)=-0.5\%}\)**. \(\sigma_i=33\%\), \(\sigma_M=30\%\) → **\({\sigma_\varepsilon=\sqrt{0.1089-0.0324}=27.66\%}\)**.

- In the data the line is flatter than the CAPM says, and small and “value” firms earn more than their betas explain.

## Is this table consistent with the CAPM?

- Given betas: \({(E[r_i]-r_f)/\beta_i}\) must be the same for every asset (the market premium). Then all lie on one line through \(r_f\).
- Given \(\sigma\)'s: compute each Sharpe ratio \({(E[r]-r_f)/\sigma}\). None may beat the market's.
- A single stock sits **on** the SML but **below** the CML (on it only if its correlation with \(M\) is 1).

> **Example: consistent?** A: 9%, \(\beta=1.2\); B: 14%, \(\beta=0.7\) → **no**: the higher beta earns less. A: 11%, \(\beta=0.9\); \(M\): 12%; \(r_f=2\%\) → \({2+0.9(10)=11\%}\) → **yes**.

## Forwards and futures

- **Forward:** agree today on price \(F\) for delivery at \(T\). No cash today. Payoff at \(T\): buyer (long) \(S_T-F\), seller (short) \(F-S_T\).
- **Short sale:** borrow a share, sell it now, buy it back later to return it. You gain if the price falls. A short forward does the same with no cash today.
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

> **Check:** gold 2,000, \(r_f=5\%\), one year → \({F=2{,}100}\), even if analysts expect 2,200. Quoted at 2,200: borrow 2,000, buy the gold, sell it forward → **+100** at \(T\) (F23 Q1d).

> **Check (too low):** \(S_0=50\), \(r_f=5\%\), one year → \(F=52.5\). Quoted 51: buy forward, short the share, lend 50 → at \(T\) receive 52.5, pay 51 for a share and return it → **+1.5**.

- **Futures** = forwards traded on an exchange: standard contracts, settled daily, with a clearing house, so almost no default risk. Same pricing.

# Second half: hedging and options

## Calls and puts

- **Call** = right to buy at \(K\): payoff \(\max(S_T-K,\,0)\). **Put** = right to sell at \(K\): payoff \(\max(K-S_T,\,0)\).
- **At the money:** \(K=S_0\). **In the money:** exercising now would pay (call \(S>K\), put \(S<K\)). **Out of the money:** it would not.
- **Profit** = payoff at \(T\) − premium (the price paid today) for the buyer. The seller (writer) gets the mirror image.
- Break-even (\(C\), \(P\) = premiums paid): call \({S_T=K+C}\), put \({S_T=K-P}\).
- European: exercise only at \(T\); American: any time. Pictures: \(S_T\) across, payoff up, dashed = zero.

> **Example: payoff and profit.** \(K=100\), premium 10 (ignore interest). Call: \(S_T=90\) → payoff 0, profit −10; \(S_T=110\) → 10, 0; \(S_T=120\) → 20, **+10**; break-even 110. Put, same \(K\) and premium: \(S_T=70\) → payoff 30, profit **+20**; \(S_T\ge100\) → 0, −10; break-even 90.

<figure class="csf"><svg viewBox="0 0 240 46" role="img" aria-label="Payoff shapes: buy call, buy put, sell call, sell put">
<g transform="translate(4 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M2 24 H26 L46 4"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy call</text></g>
<g transform="translate(63 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M6 4 L26 24 H50"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy put</text></g>
<g transform="translate(122 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M2 10 H26 L46 30"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell call</text></g>
<g transform="translate(181 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M6 30 L26 10 H50"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell put</text></g>
</svg></figure>

## Option strategies (payoff shapes)

- **Slopes add.** Stock held: +1 everywhere. A call you buy adds +1 above its strike; a put you buy adds −1 below its strike. Selling flips the sign. Level at \(S_T=0\): \(+K\) per put bought, \(-K\) per put sold. Then shift down by premiums paid, up by premiums received. Pictures: dashed = stock alone (top row), zero (bottom row).

<figure class="csf"><svg viewBox="0 0 240 94" role="img" aria-label="Payoff shapes of six combinations">
<g transform="translate(1 0)"><path class="ds" d="M16 27 L43 0"/><path class="nvl" d="M10 19 H24 L43 0"/><text x="39" y="36" text-anchor="middle">Protective put</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put: floor at K</text></g>
<g transform="translate(81 0)"><path class="ds" d="M32 11 L43 0"/><path class="nvl" d="M16 27 L32 11 H62"/><text x="39" y="36" text-anchor="middle">Covered call</text><text x="39" y="43" text-anchor="middle" class="sm">stock − call: capped at K</text></g>
<g transform="translate(161 0)"><path class="ds" d="M17 29 L46 0"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Collar</text><text x="39" y="43" text-anchor="middle" class="sm">stock + put K₁ − call K₂</text></g>
<g transform="translate(1 49)"><path class="ds" d="M8 22 H66"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Bull spread</text><text x="39" y="43" text-anchor="middle" class="sm">buy K₁ call, sell K₂</text></g>
<g transform="translate(81 49)"><path class="ds" d="M8 6 H66"/><path class="rd" d="M10 6 H24 L40 22 H62"/><text x="39" y="36" text-anchor="middle">Bear spread</text><text x="39" y="43" text-anchor="middle" class="sm">sell K₁ call, buy K₂</text></g>
<g transform="translate(161 49)"><path class="ds" d="M8 24 H66"/><path class="nvl" d="M17 2 L39 24 L61 2"/><text x="39" y="36" text-anchor="middle">Straddle</text><text x="39" y="43" text-anchor="middle" class="sm">buy call + put, same K</text></g>
</svg></figure>

- **Protective put:** worst value at \(T\) is \(K\); net of the premium, \(K-P\). **Straddle:** a bet on a big move either way; break-even \({K\pm(C+P)}\).

> **Example: strategy profits.** Buy a share at 100. Covered call (sell a call \(K=110\) for 4): profit \({S_T-100+4-\max(S_T-110,0)}\): \(S_T=80\) → −16; 110 → **+14**; 130 → +14 (capped).
- **Butterfly:** buy calls at \(K_1\) and \(K_3\), sell two at \(K_2\). A bet that the price stays near \(K_2\).

> **Example: butterfly.** Calls at 20, 30, 40 cost 5, 2, 1; \(r=0\). Cost \({5-2(2)+1=2}\). Payoff peaks at 10 when \(S_T=30\) → **profit if \(22<S_T<38\)**, at most 8.

- **Chart → positions:** where the slope rises by \(n\) at \(K\), buy \(n\) options at \(K\); where it falls, sell. If the line slopes down at the far left, one option at the lowest kink is a put.

> **Example: read a chart.** Payoff \(30-S_T\) up to 30, flat at 0 from 30 to 40, \(S_T-40\) above. Slopes −1, 0, +1: down at the far left → **buy a put at 30**; the slope rises by 1 at 40 → **buy a call at 40**. Check the level: at \(S_T=0\) the put pays 30.

## Why firms hedge

- With perfect markets hedging adds no value: investors can diversify themselves.
- It adds value only when risk is costly. It avoids distress costs. It keeps cash for good projects when outside money is expensive. It protects people who cannot diversify (employees, owner-managers).

> **Example: fire insurance.** Plant 15M, 10% chance of fire, rebuilding 10M, fair premium 1M: worth 14M either way. If the firm cannot raise 10M after a fire: \({0.9(15)=13.5\text{M}}\) uninsured, 14M insured → **insurance adds 0.5M**.

## Which way to hedge

- **Use for:** “how should X hedge?” First ask: do you gain or lose when the price rises?
- **Hedge:** a position that gains when your business loses, so the total moves less.

| You are… | Your risk | Lock in the price | Keep the upside |
|---|---|---|---|
| Producer, owner (long) | price falls | sell forward or futures | buy a put |
| Buyer, user (short) | price rises | buy forward or futures | buy a call |

- A forward removes both bad and good outcomes at no cost. An option removes only the bad ones, for a premium.
- **Collar** = cheaper protection, strikes \(K_1<K_2\). Producer: buy a put at \(K_1\), sell a call at \(K_2\). Buyer: buy a call at \(K_2\), sell a put at \(K_1\). The price you get (or pay) stays between \(K_1\) and \(K_2\).

> **Check:** producer buys a put at 90 for 4 and sells a call at 110 for 4: costs 0; revenue stays between 90 and 110.

> **Example: futures hedge.** A farmer will harvest 10,000 bushels and sells futures on 10,000 at 5. \(S_T=4\): crop 40,000 + futures \({10{,}000(5-4)}\) = 50,000. \(S_T=6\): 60,000 − 10,000 = **50,000**. Locked in both ways.

- *Selling a call (producer) or a put (buyer) is not a hedge.* It protects against a bad outcome only by the premium received, and gives up the good one.

> **Example: forward or put?** Oil producer: forward at 100, or a put at \(K=100\) for 10. \(S_T=70\): unhedged 70, forward 100, put **90** (floor \(K-P\)). \(S_T=130\): 130, 100, put **120**. The put costs 10 and keeps the upside. Airline (buyer): forward at 100 → pays 100; a call at \(K=100\) for 10 → pays \({70+10=80}\) at \(S_T=70\), at most **\(K+C=110\)**.

<figure class="csf"><svg viewBox="0 0 240 62" role="img" aria-label="Left: producer revenue with a put at 100 bought for 10 has a floor of 90. Right: airline fuel cost with a call at 100 bought for 10 has a cap of 110">
<path class="ax" d="M8 12 V52 H112 M132 12 V52 H236"/>
<text x="8" y="8">producer revenue, put 100 for 10</text><text x="132" y="8">airline cost, call 100 for 10</text>
<path class="ds" d="M8 47.5 L108 11.5 M132 47.5 L232 11.5"/>
<path class="nvl" d="M8 34 H58 L108 16"/><text class="nv" x="10" y="31">floor 90</text>
<path class="nvl" d="M132 43 L182 25 H232"/><text class="nv" x="200" y="32">cap 110</text>
<text x="58" y="59" text-anchor="middle">100</text><text x="182" y="59" text-anchor="middle">100</text>
<text x="112" y="59" text-anchor="end">S<tspan dy="1.5" class="sb">T</tspan></text><text x="236" y="59" text-anchor="end">S<tspan dy="1.5" class="sb">T</tspan></text>
<text class="sm" x="62" y="47">dashed = unhedged</text>
</svg></figure>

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
- Both sides pay \(\max(S_T,K)\) at \(T\), so they must cost the same today. Use it to get a put price from a call price (or back).
- If the left side costs more: sell the call, borrow \(PV(K)\), buy the put and the stock. Keep the difference today; everything cancels at \(T\). Reverse if the right side costs more.

> **Example: parity arbitrage (tree in the next box).** \(C=6.88\), \(S_0=K=50\), \(PV(K)=50/1.04^2=46.23\). A put quoted at 4 gives \({P+S_0=54>C+PV(K)=53.11}\). Sell the put, short the stock, buy the call, lend 46.23 → **+0.89 today**. At \(T\) the positions cancel in every state.

- **Synthetics:** call − put (same \(K\)) = long forward at \(K\). Stock + put = call + bond (protective put).

## Pricing on a tree: copy the option

- Find \(a\) shares and \(b\) dollars in the risk-free asset (the replicating portfolio). They must pay what the option pays one step later: \({a\,S_{up}+b\,(1+r_f)=C_{up}}\) and \({a\,S_{down}+b\,(1+r_f)=C_{down}}\).
- **Why it works:** the copy pays exactly what the option pays in both states, so it must cost the same today. If the prices differ, sell the dear one and buy the cheap one.
- Solution: \(a=\dfrac{C_{up}-C_{down}}{S_{up}-S_{down}}\), \(b=\dfrac{C_{up}-a\,S_{up}}{1+r_f}\). **Value:** \({C_{now}=a\,S_{now}+b}\). *No \((1+r_f)\) on \(b\) in the value.*
- Normal call: \({0\le a\le1}\), \({b\le0}\) (you borrow). Normal put: \({-1\le a\le0}\), \({b\ge0}\). A node that pays 0 both ways gives \(a=b=0\).
- The value does not use the probability of going up, the stock's expected return, or anyone's risk preferences.
- Use the rate for one step. Annual \(r_f\) and steps of \(\Delta t\) years: \((1+r_f)^{\Delta t}\).

> **Example: one step (Intel).** \(S_0=50\) → 75 or 25, \(K=50\), \(r_f=10\%\). Call: \({75a+1.1b=25}\), \({25a+1.1b=0}\) → \(a=0.5\), \(b=-11.36\) → **\(C_0=0.5(50)-11.36=13.64\)**: buy half a share, borrow 11.36. Put: \({75a+1.1b=0}\), \({25a+1.1b=25}\) → \(a=-0.5\), \(b=34.09\) → **\(P_0=9.09\)**. Parity: \({13.64+50/1.1-50=9.09}\).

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

> **Example: normal call on the tree above (Review Q8a, 10 pts).** \(K=50\), \(r_f=4\%\) per step; end labels: stock price → call payoff. Up node: \({72a+1.04b=22}\), \({50a+1.04b=0}\) → \(a=1\), \(b=-48.08\), \({C_u=60-48.08=11.92}\). Down node: all payoffs 0 → \(C_d=0\). Start: \({60a+1.04b=11.92}\), \({40a+1.04b=0}\) → \(a=0.5962\), \(b=-22.93\) → **\(C_0=50a+b=6.88\)**.

1. **Two periods:** draw the stock tree. Keep all **four paths** (uu, ud, du, dd) apart and write the option's payoff at the end of each.
2. Each \(t=1\) node: its “up” and “down” are its two end points. Solve \(a\), \(b\); then \(C=a\,S_{node}+b\), with \(S\) **at** the node (60, not 72).
3. Start: solve again with \(C_u\), \(C_d\), \(S_u\), \(S_d\) → \(C_0=a\,S_0+b\). Show the equations: the setup earns most of the points.

- *Solve node by node. The up and down steps may differ between nodes.*
- Quick check with the risk-neutral probability \(q=\dfrac{S_{now}(1+r_f)-S_{down}}{S_{up}-S_{down}}\): value \(=\dfrac{q\,C_{up}+(1-q)\,C_{down}}{1+r_f}\). *New \(q\) at every node:* tree above \(q_u=(62.4-50)/22=0.564\) → 11.92; \(q_0=(52-40)/20=0.6\) → 6.88. *One \(q=0.6\) everywhere gives 7.32: wrong.*

> **Example: put on the tree above.** \(K=50\), 4% a step. Payoffs uu, ud, du 0, dd 18. Down node: \(a=-1\), \(b=48.08\) → \(P_d=8.08\). Up node: 0. Start: \(a=-0.4038\), \(b=23.30\) → **\(P_0=3.11\)**. Parity agrees: \({6.88+50/1.04^2-50=3.11}\).

<figure class="csf"><svg viewBox="0 0 240 92" role="img" aria-label="The 2023 exam tree as a normal call: stock price and call value at each node, solved from right to left">
<g class="ax"><path d="M42 50 L84 26 M42 50 L84 74 M108 26 L160 10 M108 26 L160 38 M108 74 L160 62 M108 74 L160 88"/></g>
<text x="4" y="48">S₀ = 100</text><text class="nv" x="4" y="57">C₀ = 17.07</text>
<text x="86" y="22">130</text><text class="nv" x="80" y="36">C = 34.76</text>
<text x="86" y="70">85</text><text class="nv" x="86" y="84">C = 4.44</text>
<text x="163" y="12">uu: 169 → 69</text><text x="163" y="40">ud: 110.5 → 10.5</text>
<text x="163" y="64">du: 110.5 → 10.5</text><text x="163" y="90">dd: 72.25 → 0</text>
<text x="4" y="12">2023 exam tree: up 30%, down 15%, K = 100</text>
</svg></figure>

> **Example: the 2023 exam tree, normal call and put (F23 Q7 tree).** \(r_f=5\%\) a step. Call, up node: \({169a+1.05b=69}\), \({110.5a+1.05b=10.5}\) → \(a=1\), \(b=-95.24\), \(C_u=34.76\). Down node: \({110.5a+1.05b=10.5}\), \({72.25a+1.05b=0}\) → \(a=0.2745\), \(b=-18.89\), \(C_d=4.44\). Start: \({130a+1.05b=34.76}\), \({85a+1.05b=4.44}\) → \(a=0.6737\), \(b=-50.31\) → **\(C_0=17.07\)**. Put: only dd pays (27.75). \(P_u=0\); \(P_d=14.68\) (\(a=-0.7255\), \(b=76.35\)); start \(a=-0.3263\), \(b=40.40\) → **\(P_0=7.77\)**. Parity: \({17.07+100/1.05^2-100=7.77}\).

## American options

- An American call on a stock without dividends is never exercised early: keeping it is worth more (2023 tree: exercising at the up node pays 30; keeping the call is worth 34.76).
- An American put may be: at each node take the larger of the tree value and \(K-S\), and use that value in the step before.

> **Example: American put (review tree, \(K=50\)).** At the down node (40) exercising pays 10 > 8.08, so use 10. Up node: 0. Start: \({60a+1.04b=0}\), \({40a+1.04b=10}\) → \(a=-0.5\), \(b=28.85\) → **\(P_0=3.85\)** > European 3.11.

## What moves an option's value

| When this rises | Call | Put |
|---|---|---|
| Stock price \(S\) | up | down |
| Strike \(K\) | down | up |
| Volatility \(\sigma\) | up | up |
| Interest rate \(r_f\) | up | down |
| Time to expiry \(T\) | up | usually up |

- Volatility helps both: payoff floored at 0, so swings only add. \(r_f\) up lowers \(PV(K)\): good for a call (pays \(K\) later), bad for a put. Longer \(T\): more room to move, but a lower \(PV(K)\) for a put, hence “usually”.

## Options hidden in other things

- **Equity** (debt of face value \(D\) due at \(T\)) = a call on the firm's assets \(V\), strike \(D\): pays \(\max(V-D,0)\). **Risky debt** = safe debt − a put on \(V\), strike \(D\).

