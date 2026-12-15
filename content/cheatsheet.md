---
title: "Cheat sheet: everything on two sheets"
eyebrow: "For the final"
lede: "The final allows two sheets of paper with writing on both sides. These are those four pages, written in plain sentences: the idea behind each topic, the formulas with every symbol explained, and step-by-step examples for the questions that keep coming back."
note: "Print the PDF double-sided at 100% scale on A4 paper. Red text marks a common mistake. Grey blocks are worked examples, and the tables under them show each step next to its numbers. Check with your instructor whether a printed sheet is allowed or whether it must be handwritten."
---

# First half: time value, stocks, bonds, startups

## Time value of money

**The idea.** Money later is worth less than money today, because today's money can earn interest. So move all amounts to the same date (usually today) before you add them.

- **Value today of one amount** (present value, PV): \({PV=CF_t/(1+r)^t}\). \(CF_t\) is the amount paid at date \(t\), and \(r\) is the interest rate per period. Future value, the other way: \({FV=PV(1+r)^T}\).
- **Net present value** (NPV): the value today of all money in minus that of all money out. Value each part alone, then add.
- **Timing rule.** Every stream formula below gives the value **one period before the first payment**. If the first payment is at date 3, you get the value at date 2, so divide by \((1+r)^2\) to reach today.

<figure class="csf"><svg viewBox="0 0 240 38" role="img" aria-label="Timeline: payments at 3, 4 and 5 are valued at 2 by the formula, then discounted two periods to 0">
<line class="ax" x1="12" y1="25" x2="228" y2="25"/>
<g class="ax"><line x1="20" y1="22" x2="20" y2="28"/><line x1="60" y1="22" x2="60" y2="28"/><line x1="100" y1="22" x2="100" y2="28"/><line x1="140" y1="22" x2="140" y2="28"/><line x1="180" y1="22" x2="180" y2="28"/><line x1="220" y1="22" x2="220" y2="28"/></g>
<text x="20" y="36" text-anchor="middle">0 (today)</text><text x="60" y="36" text-anchor="middle">1</text><text x="100" y="36" text-anchor="middle">2</text><text x="140" y="36" text-anchor="middle">3</text><text x="180" y="36" text-anchor="middle">4</text><text x="220" y="36" text-anchor="middle">5 …</text>
<text class="nv" x="140" y="19" text-anchor="middle">C₁</text><text class="nv" x="180" y="19" text-anchor="middle">C₁(1+g)</text><text class="nv" x="220" y="19" text-anchor="middle">…</text>
<circle class="rdf" cx="100" cy="25" r="1.8"/><text class="rdt" x="100" y="19" text-anchor="middle">formula value</text>
<path class="rd" d="M96 11 H26" marker-end="url(#csarr)"/><text class="rdt" x="60" y="7" text-anchor="middle">then ÷ (1+r)²</text>
<defs><marker id="csarr" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#a83c32"/></marker></defs>
</svg></figure>

- **Forever** (perpetuity): \(PV=C_1/r\), where \(C_1\) is the first payment. **Growing by \(g\) a period:** \(PV=C_1/(r-g)\). This needs \(r>g\), or the total has no limit.
- **\(T\) equal payments of \(A\)** (annuity): \({PV=\dfrac{A}{r}\Big[1-\dfrac{1}{(1+r)^T}\Big]}\). With \(A=1\) this is the **annuity factor**. A loan payment is the loan ÷ that factor.
- **\(T\) growing payments,** first one \(A_1\) (growing annuity): \({PV=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\).
- First payment today, not in one period: multiply by \((1+r)\), since every payment comes a period sooner.

> **Example (2025 midterm Q3).** A degree costs 80k of tuition at dates 1 and 2. It brings a salary of 200k from date 3 to date 40, growing 5% a year. The rate is 6%. What is the degree worth today?

| What you do | With the numbers |
|---|---|
| 1. Count the salary payments: last − first + 1 | \(40-3+1=38\) |
| 2. Growing annuity, \(r-g=0.06-0.05=0.01\). First payment at date 3, so this is the value at date 2 | \(200\text{k}/0.01\times\) \(\big[1-(1.05/1.06)^{38}\big]\) \(=6.049\text{M}\) |
| 3. Move the step-2 value to today | \(6.049/1.06^2=5.384\text{M}\) |
| 4. Subtract the tuition's value today, \(80/1.06+80/1.06^2=147\)k | \(5.384-0.147=5.237\text{M}\) |

**The degree is worth 5.237M today.**

- **APR and EAR.** APR is the quoted yearly rate, charged \(m\) times a year (12 if monthly). The rate you really pay is \({EAR=(1+APR/m)^m-1}\). Compare loans by EAR.

> **Example (2025 midterm Q1d).** Which is cheaper: 15% APR charged monthly, or 16% EAR? Per month \(0.15/12=0.0125\), so \(EAR=1.0125^{12}-1=16.08\%\). **The 16% EAR loan.**

- **Real and nominal.** Nominal amounts are in the money of their own date; real amounts are in today's money. With inflation \(i\): \({1+r_{real}=(1+r_{nom})/(1+i)}\), and the real value of \(X_T\) is \(X_T/(1+i)^T\). 8% nominal at 2% inflation is \(1.08/1.02-1=5.88\%\) real, not 6%.
- *Discount nominal cash flows at the nominal rate and real ones at the real rate. Never mix them.*

## Recipe: saving for a target (retirement)

**When to use it.** "How much must I save each year to have X when I retire?", then "what is X worth today?" and "what if inflation changes?" (2023 final Q8, 25 points; 2026 midterm Q2).

**The idea.** Bring the target back to today, then find the first deposit whose stream is worth the same.

- **The equation:** \({\dfrac{\text{Target}}{(1+r)^T}=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\). Deposits come at dates 1 to \(T\), start at \(A_1\) and grow by \(g\) a year; savings earn \(r\).

> **Example (2023 final Q8).** You want 3M in 40 years. Savings earn 8% and your deposit grows 3% a year; inflation is 2%. (a) First deposit? (b) What is 3M in today's money? (c) If inflation is 3%, what target keeps the same buying power, and what first deposit?

| What you do | With the numbers |
|---|---|
| 1. Target back to today | \(3\text{M}/1.08^{40}=138{,}092.8\) |
| 2. Value today of the deposits if \(A_1=1\) | \(\big[1-(1.03/1.08)^{40}\big]\) \(/(0.08-0.03)\) \(=16.99691\) |
| 3. (a) Step 1 ÷ step 2 | \(A_1=138{,}092.8/16.99691\) \(=8{,}124.58\) |
| 4. (b) Real value at 2% inflation | \(3\text{M}/1.02^{40}=1.359\text{M}\) |
| 5. (c) Same real value at 3% | \(3\text{M}\times(1.03/1.02)^{40}\) \(=4.432\text{M}\) |
| 6. (c) \(r\), \(g\) unchanged: grow the deposit by the target's factor | \((1.03/1.02)^{40}=1.47735\); \(8{,}124.58\times1.47735\) \(=12{,}002.8\) |

**First deposit 8,124.58. With 3% inflation the target is 4.432M and the first deposit 12,002.8.**

- *If the deposits grow at a real rate (say 3% above inflation), \(g\) changes too: \(1+g=(1+g_{real})(1+i)\) with the new \(i\). Then redo steps 1 to 3.*

## IRR and why NPV wins

**The idea.** The internal rate of return (IRR) is the interest rate that makes NPV zero. It says how fast money grows, not how much you make.

- *Do not choose between projects by IRR: it ignores size. Choose the highest NPV.* For one project that costs money first, an IRR above the discount rate does mean NPV > 0.

> **Example.** The rate is 10% and you can do one project. Small: pay 10k, get 20k in a year. NPV \({-10+20/1.1=8.18\text{k}}\), IRR \(20/10-1=100\%\). Big: pay 20k, get 36k. NPV \({-20+36/1.1=12.73\text{k}}\), IRR \(36/20-1=80\%\). **Take the big one, though its IRR is lower.**

- **Cash in first, out later** (a loan): the IRR is the interest you pay, so a low IRR is good. Example (2023 final Q1a): get 20,000 now, pay 1,000 a year for 20 years. You repay exactly 20,000, so the IRR is 0%.
- If the cash flows change sign more than once (out, in, out), there can be no IRR or several. **Payback** (years to repay the cost) and the **profitability index** (PV of later cash ÷ cost) ignore time value or size. Use NPV.

## Stocks: price from dividends

**The idea.** A share is worth the value today of all its future dividends. A dividend that grows at a steady rate forever is a growing perpetuity.

- **Gordon growth:** \({P_0=\dfrac{Div_1}{r-g}}\). \(P_0\) is the price today, \(Div_1\) next year's dividend, \(r\) the return investors require, \(g\) the growth forever. Turned around: \({r=Div_1/P_0+g}\).
- *"Just paid 2" means \(Div_0=2\). The formula needs next year's: \(Div_1=Div_0(1+g)\).*
- **Where growth comes from.** Book value per share \(BV\) is what owners have put in. It earns the return on equity (ROE), so earnings per share are \(EPS_1=ROE\times BV_0\). The firm keeps a share \(b\) of earnings, pays out \(1-b\), and the kept part earns ROE too. So \({g=b\times ROE}\).

<figure class="csf"><svg viewBox="0 0 240 48" role="img" aria-label="Book value times ROE gives earnings; earnings split into the dividend and the kept part, which adds to book value; growth g equals b times ROE">
<defs><marker id="csark" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#000"/></marker></defs>
<rect class="bx" x="4" y="36" width="26" height="11"/><text x="17" y="44" text-anchor="middle">BV₀</text>
<path class="ax" d="M30 37 L60 27" marker-end="url(#csark)"/><text x="27" y="30" text-anchor="end">× ROE</text>
<rect class="bx" x="62" y="19" width="70" height="11"/><text class="nv" x="97" y="27" text-anchor="middle">EPS₁ = ROE × BV₀</text>
<path class="ax" d="M97 19 V12.5" marker-end="url(#csark)"/>
<rect class="bx" x="62" y="1" width="70" height="11"/><text class="nv" x="97" y="9" text-anchor="middle">Div₁ = (1 − b) EPS₁</text>
<path class="ax" d="M132 28 L152 39" marker-end="url(#csark)"/><text x="138" y="25">kept: b × EPS₁</text>
<rect class="bx" x="154" y="36" width="72" height="11"/><text class="nv" x="190" y="44" text-anchor="middle">BV₁ = BV₀ + b × EPS₁</text>
<text x="228" y="44">…</text>
<text class="nv" x="92" y="44" text-anchor="middle">g = BV₁/BV₀ − 1 = b × ROE</text>
<text class="sm" x="236" y="33" text-anchor="end">then again from BV₁</text>
</svg></figure>

- **Keeping more raises the price only if \(ROE>r\),** because a kept dollar earns ROE while investors could earn \(r\) elsewhere. If \(ROE=r\), \(P_0=BV_0\) for any \(b\).

> **Example (2025 midterm Q5).** A firm with 2M shares will earn 7.5M next year on book equity of 70M; investors require 7.3%. What share must it keep to grow 5%? Should it keep more?
> 1. \(EPS_1=7.5/2=3.75\) and \(BV_0=70/2=35\), so \(ROE=3.75/35=10.71\%\).
> 2. \(b=g/ROE=5\%/10.71\%=46.67\%\); it pays out \(53.33\%\).
>
> **ROE 10.71% is above 7.3%, so keeping more raises the price.**

## Bonds: spot rates and arbitrage

**The idea.** A safe bond is a list of fixed payments, and each payment is valued with the rate for its own date. A zero-coupon bond (a "zero") pays one amount, its face value, at the end.

- **Spot rate** \(r_t\): the yearly rate from today to date \(t\). **Discount factor** \({d_t=1/(1+r_t)^t}\): the price today of 1 paid at \(t\). From a zero that costs \(P\): \({r_t=(\text{face}/P)^{1/t}-1}\).
- **Price** \({P=\sum_t CF_t\,d_t}\): each payment times its date's factor. The coupon is coupon rate × face; the last payment is coupon + face.
- **Next spot rate from a coupon bond.** From the price, subtract the payments you can already value; what is left buys the last payment: \({d_T=\dfrac{P-\sum_{t<T}CF_t\,d_t}{CF_T}}\).
- **Yield to maturity** \(y\): the single rate for all dates that gives the price, \({P=\sum_t CF_t/(1+y)^t}\). Yield up means price down. Coupon rate \(=y\) means price = face; a coupon rate above \(y\) means a price above face.
- **Forward rate** \(f\): the rate from date 1 to 2, fixed today. Two years at \(r_2\) must equal a year at \(r_1\), then a year at \(f\): \({(1+r_2)^2=(1+r_1)(1+f)}\), so \({1+f=d_1/d_2}\). If \(f\) is the expected rate, rising spot rates mean rates are expected to rise.

> **Example (2026 midterm Q1e).** 1- and 2-year zeros both cost 0.97 per 1 of face. Are rates expected to rise? \(r_1=1/0.97-1=3.09\%\) and \({1+f=0.97/0.97=1}\). **No: \(f=0\%\) is below 3.09%, so rates are expected to fall.**

### Recipe: copy a bond, find the arbitrage

**When to use it.** A bond's price does not fit the others: "find an arbitrage" (2023 final Q2). Arbitrage is a trade that pays today, with no risk and nothing owed later.

1. Start at the **last** date. Buy the longest bond to match the target's last payment: units \({=CF^{target}_T/CF^{bond}_T}\).
2. One date back, find the cash still missing: the target's cash minus what your bonds pay there. Cover it with the next shorter bond. Negative units: sell short (sell a bond you borrowed). Repeat to date 1.
3. The copy costs \(\sum n_iP_i\) (\(n_i\) units of bond \(i\)): the fair price.
4. Market price above it: sell the target and buy the copy. Below: the reverse. You keep the difference today; later cash flows cancel.

> **Example (2023 final Q2).** A 1-year zero (face 100) costs 95.238. Bond B pays 4 at date 1 and 104 at date 2 and costs 99.045. A 2-year zero trades at 92. Is there an arbitrage?
> 1. \(r_1=100/95.238-1=5\%\). B's date-1 coupon is worth \(4/1.05=3.810\), so \(d_2=(99.045-3.810)/104=0.9157\) and \(r_2=0.9157^{-1/2}-1=4.5\%\).
> 2. The zero is worth \(100\times0.9157=91.57\), but trades at 92: sell it, buy the copy.
> 3. Copy: \(100/104=0.9615\) of B costs \(0.9615\times99.045=95.236\). It pays \(0.9615\times4=3.846\) at date 1, so short \(3.846/100=0.03846\) of the 1-year zero for \(0.03846\times95.238=3.663\).

| Trade | Today | \(t=1\) | \(t=2\) |
|---|---|---|---|
| Sell the 2-year zero | +92 | 0 | −100 |
| Buy 0.9615 of B | −95.236 | +3.846 | +100 |
| Short 0.03846 1-yr zero | +3.663 | −3.846 | 0 |
| **Total** | **+0.427** | 0 | 0 |

**Profit: 0.427 today, with nothing owed later.**

- **Copy with zeros** (2026 midterm Q4b): buy \(CF_t/\text{face}\) of each zero. Bond D pays 200, 200, 2,200; zeros of face 100 cost 99, 90.7, 88.9. **D costs \(2(99)+2(90.7)+22(88.9)=2{,}335.2\).**

## Duration and interest-rate risk

**The idea.** Duration is the average wait for a bond's money, each date weighted by its share of the price. Longer duration means bigger price moves when rates change.

- **Duration:** \({Dur=\dfrac{1}{P}\sum_t t\cdot\dfrac{CF_t}{(1+y)^t}}\). A zero has \(Dur=T\), its maturity. A higher coupon pays more early, so duration and rate risk are lower. A portfolio's duration is the value-weighted average. *No yield given?* Use the spot-rate factors: \({Dur=\tfrac1P\sum_t t\,CF_t\,d_t}\). Bond D above has 2.75 years, so more rate risk than a 2-year zero (2026 midterm Q4c).
- **Price change:** \({\dfrac{\Delta P}{P}\approx-\dfrac{Dur}{1+y}\,\Delta y}\), with \(\Delta y\) as a decimal (+2% is 0.02). \(Dur/(1+y)\) is the modified duration. A real fall is a bit smaller than this estimate.

> **Example (2025 midterm Q2).** A 2-year bond pays a 5% coupon on face 1,000 and yields 4%. About how much does its price change if the yield rises by 2%?

| What you do | With the numbers |
|---|---|
| 1. Price: \(50/1.04\) plus \(1{,}050/1.04^2\) | \(48.08+970.78=1{,}018.86\) |
| 2. Duration: each date × its PV, ÷ price | \((48.08+2\times970.78)\) \(/1{,}018.86=1.953\) |
| 3. Modified duration | \(1.953/1.04=1.878\) |
| 4. Price change | \(-1.878\times0.02=-3.76\%\) |

**The price falls about 3.76%.**

- **Immunize** (protect against rate changes): match assets and liabilities, \({Dur_A V_A=Dur_L V_L}\), so a rate change moves both alike.
- *T-bills (short government bills) are not safe for a pension fund with long promises: when rates fall, the promises gain far more value than the T-bills.*

## Startups: valuation and dilution

**When to use it.** A venture capitalist (VC) buys part of a young firm. What is the firm worth, and what do the founders keep?

- **Post-money** = pre-money (the value before the money comes in) + the investment \(I\). The VC's stake is \(I/\text{post}\), so \({\text{post}=I/\text{stake}}\) and \({\text{pre}=\text{post}-I}\).

> **Example (from 2023 final Q1b).** A VC pays 2M for 20% of a firm with 4M shares. Post \(=2/0.2=10\)M, so **pre \(=10-2=8\)M**. A share costs \(8/4=2\), so the VC gets \(2/2=1\)M new shares.

- **Dilution multiplies.** Each round you keep \(1-s\) of what you had (\(s\) = share sold). Selling 10% twice leaves \(0.9\times0.9=81\%\), more than 80% after selling 20% once (2023 final Q1c).


# Projects, debt and the cost of capital

## Free cash flow and project NPV

**When to use it.** "Should the firm build this project?" or "forecast next year's free cash flow". Find the cash the project brings in each year, then discount it to today.

- **Free cash flow** \({FCF=(1-\tau)\,EBITDA+\tau\,Dep}\) \({-\,CapEx-\Delta WC}\): the cash left each year after taxes and new investment. In words: tax the operating profit, add back the tax that depreciation saves, then subtract what you invest.
- Symbols: \(\tau\) = tax rate. EBITDA = revenue minus cash costs (if you get EBIT, profit after depreciation: EBITDA = EBIT + Dep). \(Dep\) = depreciation. CapEx = money spent on machines and buildings. \(\Delta WC\) = change in working capital.
- *Never put interest in FCF. The cost of debt is already in the discount rate (WACC box).*
- **Include** the opportunity cost of things you already own (what you could sell or rent them for) and profit lost on your other products. **Leave out** sunk costs (money already spent that you cannot get back), overhead that does not change, and interest.
- **Working capital** \(WC\) = inventory + money customers owe you − money you owe suppliers, often a % of the same year's sales. The cash flow is the **change** \(WC_t-WC_{t-1}\): a rise ties up cash, so it is an outflow. When the project ends, the WC comes back as an inflow.
- **Depreciation** spreads a machine's cost over its tax life (the years the tax rules allow). It is not cash. It only lowers tax, by \(\tau\,Dep\) in each year of the tax life. Straight line: \(Dep\) = cost / tax life.
- **Selling the asset** for \(S\): after-tax salvage \({=S-\tau\,(S-\text{book value})}\), where book value = cost − depreciation taken so far. *If the question says the sale is already after tax, do not tax it again.*
- **Terminal value** (TV, the value of all cash after year \(N\) if it grows at \(g\) forever): \(TV_N=\tfrac{FCF_{N+1}}{r-g}\). It sits at year \(N\), one year before its first cash flow, so divide it by \((1+r)^N\). Usually \(FCF_{N+1}=FCF_N(1+g)\). *If a line of \(FCF_N\) stops after year \(N\) (CapEx, ΔWC, depreciation), work out \(FCF_{N+1}\) line by line, leaving out what stops.*
- **NPV** \(=\sum_t FCF_t/(1+r)^t\), with \(r\) the discount rate. Build if NPV > 0. Of several, take the highest NPV. Riskier cash flows need a higher \(r\), so bigger cash flows alone do not prove a higher NPV.

> **Check: one-year forecast (2023 final Q3, 15 points).** Sales are 2.0M this year and grow 10%. Next year, cost of sales is 40% and SG&A (selling, general and admin costs) 5% of sales. WC is 10% of sales, Dep 50k, CapEx 150k, \(\tau=30\%\). What is next year's FCF? Next year's sales are \(2.0\times1.1=2.2\)M, so \({EBITDA=2.2\text{M}(1-0.40-0.05)=1.21\text{M}}\). \({FCF=0.7(1.21\text{M})+0.3(50\text{k})}\) \({-150\text{k}-0.1(2.2\text{M}-2.0\text{M})=692\text{k}}\). **Next year's FCF is 692k.**

- *The exam table also shows this year's SG&A % and CapEx. Those are traps: use next year's.*

> **Example: a project that ends (2026 midterm Q3).** A plant costs 50M now and is depreciated over 5 years, so Dep = 50/5 = 10 a year. EBITDA is revenue 20 minus costs 5 = 15 in years 1 to 5. It needs WC of 5 now, which comes back in year 5. In year 5 it sells for 5 after tax. Tax 20%, \(r=10\%\). A study last year cost 3. Should the firm build?

| What you do | With the numbers |
|---|---|
| Year 0: CapEx and WC go out | \(-50-5=-55\) |
| Years 1–4: taxed EBITDA + tax saving | \(0.8(15)+0.2(10)=14\) |
| Year 5: also WC back (5) and sale (5) | \(14+5+5=24\) |
| The study is sunk: leave it out | 0 |
| Years 1–4: × annuity factor 3.170 (4 years, 10%) | \(14(3.170)=44.38\) |
| Year 5: discount 5 years | \(24/1.1^5=14.90\) |
| NPV: add it all up | \(-55+44.38+14.90=4.28\) |

**NPV is +4.28M, so build it.**

- **Project that runs forever, short tax life:** value each piece on its own. The profit is a perpetuity, the tax saving an annuity for the \(n\) years of depreciation, and the WC never comes back: \({NPV=-CapEx-WC_0+\tfrac{(1-\tau)EBITDA}{r}}\) \({+\,\tau\,Dep\cdot\tfrac1r\big[1-(1+r)^{-n}\big]}\).

> **Example (2025 midterm Q4).** A data center costs 100 plus WC 1, earns EBITDA 15 forever and is depreciated over 3 years (Dep 33.3); \(\tau=14\%\), \(r=10\%\). NPV \(=-101+\tfrac{(1-0.14)15}{0.1}+0.14(100/3)(2.487)\) \(=-101+129+11.61\). **NPV is +39.61, so build it.** (2.487 is the 3-year annuity factor at 10%.)

## Does financing matter? (Modigliani–Miller)

**The question.** Can a firm make itself worth more by changing its mix of debt and equity? Without taxes, no. With taxes, debt adds the value of the tax it saves.

- Symbols: \(D\), \(E\) = market values of the debt and of the shares (equity); \(V=D+E\) = the whole firm. \(r_D\), \(r_E\) = returns that lenders and shareholders require.
- **No taxes:** \(V_L=V_U\): the firm with debt (levered, L) is worth the same as without (unlevered, U). Debt only splits the same cash between lenders and shareholders. Investors can borrow on their own, so they pay nothing extra for a firm that borrows for them.
- **Cost of assets** \(r_A=\tfrac{D}{V}r_D+\tfrac{E}{V}r_E\): the return on the whole firm, the average of what lenders and shareholders get. It depends only on the business, so debt does not change it.
- **Cost of equity** \(r_E=r_A+\tfrac{D}{E}(r_A-r_D)\). More debt puts the same business risk on fewer equity dollars, so \(r_E\) rises.

<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Returns against debt-to-equity: cost of equity rises in a straight line, cost of assets stays flat, cost of debt is flat and lower, WACC with taxes falls slowly">
<path class="ax" d="M22 4 V58 H232"/>
<text x="232" y="66" text-anchor="end">debt-to-equity D/E →</text><text x="26" y="8">return</text>
<path class="nvl" d="M22 34 L190 8"/><text class="nv" x="194" y="10">r<tspan dy="1.5" class="sb">E</tspan><tspan dy="-1.5"> rises</tspan></text>
<path class="ax" d="M22 34 H190"/><text x="194" y="33">r<tspan dy="1.5" class="sb">A</tspan><tspan dy="-1.5"> flat</tspan></text>
<path class="rd" d="M22 34 Q85 36.6 190 37"/><text class="rdt" x="194" y="43">WACC if taxed</text>
<path class="ds" d="M22 50 H190"/><text x="194" y="53">r<tspan dy="1.5" class="sb">D</tspan></text>
</svg></figure>

- *"Debt is cheaper, so more debt lowers the cost of capital" is wrong. Each dollar of cheap debt makes the equity riskier, so shareholders ask more and \(r_A\) stays the same.*
- **With taxes:** interest is paid before tax, so debt saves tax of \(\tau\,r_D\,D\) each year (the tax shield). \({V_L=V_U+PV(\text{tax shield})}\). In this course, discount the tax shield at \(r_A\): \(D/V\) is assumed to stay fixed, so the debt and its tax saving rise and fall with the firm's value.
- **Trade-off:** more debt also raises the risk of financial distress (lost customers, legal fees). Firms borrow until the extra tax saving equals the extra expected distress cost. Stable firms can borrow more.

## Betas and leverage

**When to use it.** You know the beta of a firm's shares and need the beta of its business, or the beta at a new debt level.

- **Beta** \(\beta\) says how much a return moves with the whole stock market. \(\beta=1\) moves like the market; \(\beta=0\) does not move with it. Page 3 explains it fully.
- **CAPM** (capital asset pricing model) turns a beta into the return investors require: \({r=r_f+\beta\,(E[r_M]-r_f)}\). \(r_f\) = risk-free rate (safe government debt), \(E[r_M]\) = expected market return, \(E[r_M]-r_f\) = market risk premium. *Check whether the question gives \(E[r_M]\) or the premium.*
- **Ratios.** \(\tfrac{D}{V}=\tfrac{D/E}{1+D/E}\), \(\tfrac{E}{V}=1-\tfrac{D}{V}\), \(\tfrac{D}{E}=\tfrac{D/V}{1-D/V}\). *"Debt-to-equity 100%" means \(D=E\), so \(D/V=E/V=50\%\).*

<figure class="csf"><svg viewBox="0 0 240 38" role="img" aria-label="Market-value balance sheet: assets on the left equal debt plus equity on the right">
<rect class="bx" x="6" y="3" width="108" height="32"/><rect class="bx" x="126" y="3" width="108" height="14"/><rect class="bx" x="126" y="17" width="108" height="18"/>
<text x="60" y="16" text-anchor="middle">Assets V</text><text class="nv" x="60" y="27" text-anchor="middle">β<tspan dy="1.5" class="sb">A</tspan><tspan dy="-1.5">, r</tspan><tspan dy="1.5" class="sb">A</tspan></text>
<text x="180" y="13" text-anchor="middle">Debt D: <tspan class="nv">β</tspan><tspan class="nv sb" dy="1.5">D</tspan><tspan class="nv" dy="-1.5">, r</tspan><tspan class="nv sb" dy="1.5">D</tspan></text>
<text x="180" y="29" text-anchor="middle">Equity E: <tspan class="nv">β</tspan><tspan class="nv sb" dy="1.5">E</tspan><tspan class="nv" dy="-1.5">, r</tspan><tspan class="nv sb" dy="1.5">E</tspan></text>
<text x="120" y="22" text-anchor="middle">=</text>
</svg></figure>

- \(\beta_A\) is the value-weighted average of \(\beta_D\) and \(\beta_E\). Changing the debt changes only the right side, so \(\beta_A\) stays.
- **Remove leverage** \(\beta_A=\tfrac{D}{V}\beta_D+\tfrac{E}{V}\beta_E\). **Add leverage** \(\beta_E=\beta_A+\tfrac{D}{E}(\beta_A-\beta_D)\).
- Most questions say \(\beta_D=0\) (the debt is treated as safe). Then \({\beta_A=\beta_E\cdot E/V}\) and \({\beta_E=\beta_A(1+D/E)}\).
- *This course uses no tax term in these formulas.*

## WACC (weighted average cost of capital)

- **What it is:** the average return the firm pays lenders and shareholders, after the tax saving on interest. Discount the firm's FCF at it.
- \({WACC=\tfrac{E}{V}\,r_E+\tfrac{D}{V}\,r_D\,(1-\tau)}\). *Use market values of \(D\) and \(E\), not book values.*
- Why \((1-\tau)\): interest lowers tax, so each dollar of interest costs the firm only \(1-\tau\). That is how the WACC counts the tax shield. *So do not also add the tax shield to the FCF: you would count it twice.*
- **Firm value** when FCF grows at \(g\) forever: \(V=\tfrac{FCF_1}{WACC-g}\), with \({FCF_1=FCF_0(1+g)}\) because this year's \(FCF_0\) is already paid. Equity = \(V\) + cash − debt. Price per share = equity / number of shares.
- No debt: \(WACC=r_E=r_A\).
- Use the WACC only if the project is as risky as the firm and \(D/V\) stays the same. *A project in another business needs its own beta (comparables recipe below).*

## Recipe: the firm changes its debt

**When to use it.** "The firm repays its debt (or borrows more). Find the new cost of equity, WACC and value" (2023 final Q6, 25 points).

**The idea.** The business does not change, so \(\beta_A\) stays. Only the split changes: less debt makes the equity safer, so \(r_E\) falls. The value moves only by the tax shield gained or lost.

> **Question (2023 final Q6).** \(r_f=4\%\), market premium 5%. The firm has \(D/E=1\), \(\beta_E=1.8\), \(\beta_D=0\), \(r_D=5\%\), \(\tau=30\%\). Its FCF was 100 this year and grows 2% a year forever. It repays all its debt. Find \(r_E\), WACC and value before and after.

| What you do | With the numbers |
|---|---|
| 1. Old \(D/V\) and \(E/V\) from \(D/E\) | both \(\tfrac{1}{1+1}=0.5\) |
| 2. Old \(r_E\) by the CAPM | \(4\%+1.8(5\%)=13\%\) |
| 3. Old WACC | \(0.5(13\%)+0.5(5\%)(0.7)=8.25\%\) |
| 4. Old value: \(FCF_1=100(1.02)=102\) over \(8.25\%-2\%\) | \(102/0.0625=\mathbf{1{,}632}\) |
| 5. \(\beta_A\) at the **old** weights | \(0.5(0)+0.5(1.8)=0.9\) |
| 6. New \(\beta_E\) at the **new** \(D/E=0\) | \(0.9(1+0)=0.9\) |
| 7. New \(r_E\) by the CAPM | \(4\%+0.9(5\%)=8.5\%\) |
| 8. New WACC (no debt: \(=r_E\)) | \(8.5\%\) |
| 9. New value, as in step 4 | \(102/0.065=\mathbf{1{,}569}\) |

**The value falls by 1,632 − 1,569 = 63 because the tax shield on the debt is gone. Without taxes, changing the debt would not change the value (MM box).**

- *When betas are given, get the new \(r_E\) from \(\beta_A\) and the CAPM (8.5%). Averaging the old costs (MM box) gives \(0.5(13\%)+0.5(5\%)=9\%\) here, because \(r_D=5\%\) is above \(r_f=4\%\) although \(\beta_D=0\). Still use \(r_D=5\%\) in the old WACC.* No betas given? Then average.

> **Borrowing more instead** uses the same steps, and the value rises by the tax shield. Example: a firm with no debt has \(\beta_A=0.84\), \(r_f=3\%\), \(E[r_M]=10\%\) (premium 7%), \(\tau=30\%\). It borrows at 3% (\(\beta_D=0\)) up to \(D/V=40\%\), so \(D/E=0.4/0.6=2/3\). Then \(\beta_E=0.84(1+2/3)=1.40\), \(r_E=3\%+1.4(7\%)=12.8\%\) and \({WACC=0.6(12.8\%)+0.4(3\%)(0.7)=8.52\%}\). **The WACC falls below \(r_A=3\%+0.84(7\%)=8.88\%\) because of the tax shield.**

## Recipe: discount rate from comparable firms

**When to use it.** The project is in another business, so the firm's own beta and WACC are wrong for it (review session Q3, 40 points). Use the beta of firms that do only that business (comparables).

**The idea.** Comparables' equity betas differ partly because of their debt. Remove each firm's own debt to get its asset beta: the risk of the business alone, which your project shares. *Never average equity betas.* If the project uses debt too, add leverage back at **your** \(D/E\) after step 6 (Betas box), then use the WACC.

> **Question (review session Q3).** A firm with asset beta 1.5 looks at a project in a new business, paid for with equity only. \(r_f=3\%\), premium 8%, \(\tau=35\%\). CapEx is 5 now, depreciated over years 1 and 2 (2.5 a year). WC rises by 0.3 in each of years 0, 1 and 2 and never comes back. EBITDA is 0.9 in year 3, then grows 1.5% a year forever. Comparable A: expected return 19%, \(D/V=0.5\). Comparable B: 12.6%, \(D/V=0.25\). Both have \(\beta_D=0\). What is the NPV at the firm's own rate, and at the comparables' rate?

| Year | 0 | 1 | 2 | 3 on |
|---|---|---|---|---|
| \((1-\tau)EBITDA\) | | | | 0.585 |
| \(+\tau\,Dep\) | | 0.875 | 0.875 | |
| \(-CapEx-\Delta WC\) | −5.3 | −0.3 | −0.3 | |
| FCF | −5.3 | 0.575 | 0.575 | grows |

In the table, \(0.585=0.65(0.9)\), \(0.875=0.35(2.5)\) and \(-5.3=-5-0.3\).

| What you do | With the numbers |
|---|---|
| 1. TV sits at year 2, one year before its first cash | \(TV_2=0.585/(r-0.015)\) |
| 2. Firm's own rate, and the TV | \({3\%+1.5(8\%)=15\%}\), \(TV_2=0.585/(0.15-0.015)\) \(=4.333\) |
| 3. NPV: year 1 \(\div1.15\), year 2 \({(0.575+4.333)}\) \(\div1.15^2\) | \(-5.3+0.500+3.711=-1.09\) |
| 4. Each \(\beta_E\) from the CAPM: \((E[r]-r_f)/\)premium | A: \({(19-3)/8=2}\); B: \({(12.6-3)/8=1.2}\) |
| 5. Remove each one's **own** debt: \(\beta_E\cdot E/V\) | A \(0.5(2)=1.0\); B \(0.75(1.2)=0.9\) |
| 6. Average the asset betas | \((1.0+0.9)/2=0.95\) |
| 7. Project rate (equity only), and the TV | \({3\%+0.95(8\%)=10.6\%}\), \({TV_2=0.585/0.091=6.429}\) |
| 8. NPV: year 1 \(\div1.106\), year 2 \({(0.575+6.429)}\) \(\div1.106^2\) | \(-5.3+0.520+5.726=+0.95\) |

**At the firm's own 15% the NPV is −1.09M, which says reject. At the right rate, 10.6%, it is +0.95M, so build it:** the project is safer than the firm.



# Second half: portfolios, CAPM, forwards

## Portfolios of risky assets

**The idea.** Each firm's own news (a fire, a lawsuit) is offset by other firms' news, so in a big portfolio it averages out. News that hits all firms together (a recession) does not. So even the whole market is still risky.

- **The words.** \(E[r]\) = expected return, the average return you expect. \(\sigma\) = standard deviation: how much the return swings (its risk). \(\rho\) = correlation of two returns, from −1 (always opposite) to +1 (always together). \(w_i\) = the share of your money in asset \(i\). The weights add up to 1. A negative weight is a short sale: you sell a share you borrowed.
- **Covariance** \({\Cov_{12}=\rho_{12}\,\sigma_1\,\sigma_2}\): how much two returns move together. *Work in decimals: \(\sigma=20\%\) is 0.20, so \(\sigma^2=0.04\), not 400.*
- **Portfolio return** \({E[r_P]=w_1E[r_1]+w_2E[r_2]}\): the weighted average of the returns.
- **Portfolio risk, two assets** \({\sigma_P^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\Cov_{12}}\). Take the square root to get \(\sigma_P\). With more assets, add \(w_i^2\sigma_i^2\) for every asset and \(2w_iw_j\Cov_{ij}\) for every pair.
- If \(\rho<1\) (weights positive), \(\sigma_P\) is below the weighted average of the \(\sigma\)'s: the gain from diversification. \(\rho=1\) gives no gain; with \(\rho=-1\) one mix has zero risk.
- **Lowest-risk mix (minimum-variance portfolio)** \({w_1=\dfrac{\sigma_2^2-\Cov_{12}}{\sigma_1^2+\sigma_2^2-2\Cov_{12}}}\) and \(w_2=1-w_1\).

> **Question (numbers from review session Q4).** Stock ABC: \(E[r]=6\%\), \(\sigma=9\%\). Stock PQR: \(E[r]=10\%\), \(\sigma=20\%\). Their correlation is 0.2. How risky is a 50/50 mix, and which mix has the lowest risk?

| What you do | With the numbers |
|---|---|
| 1. Covariance from \(\rho\) | \(0.2(0.09)(0.20)=0.0036\) |
| 2. Variance of the 50/50 mix | \(0.25(0.0081)+0.25(0.04)\) \(+\,2(0.25)(0.0036)=0.013825\) |
| 3. Risk and return of the mix | \(\sigma_P=\sqrt{0.013825}=11.76\%\); \(E[r_P]=0.5(6)+0.5(10)=8\%\) |
| 4. Lowest-risk weight in ABC | \((0.04-0.0036)/(0.0081+0.04-2(0.0036))\) \(=0.0364/0.0409=89.0\%\) |

**The 50/50 mix has 11.76% risk, below the 14.5% average of 9% and 20%. The lowest-risk mix is 89% ABC, 11% PQR.**

## Adding the risk-free asset

**The idea.** The risk-free asset (T-bills) pays \(r_f\) for sure, so its \(\sigma\) is 0. Mixing a risky portfolio \(P\) with T-bills puts you on a straight line from \(r_f\) through \(P\). A steeper line gives more return per unit of risk. So pick the risky portfolio with the steepest line, then choose how much to hold.

- **Your mix** \({E[r]=r_f+w\,(E[r_P]-r_f)}\) and \({\sigma=w\,\sigma_P}\), with \(w\) in \(P\) and \(1-w\) in T-bills. In words: you earn \(r_f\) plus \(w\) times \(P\)'s extra return, with \(w\) times its risk. \(w>1\) means you borrow at \(r_f\) to buy more of \(P\).
- **Weight for a target return \(\mu\):** \({w=(\mu-r_f)/(E[r_P]-r_f)}\); for a target risk, \({w=\sigma_{target}/\sigma_P}\).
- **Sharpe ratio** \({SR=(E[r_P]-r_f)/\sigma_P}\): extra return per unit of risk, which is the slope of the line. Mixing with T-bills does not change it.
- **Which risky portfolio?** The one with the highest Sharpe ratio, called the tangency portfolio \(T\). Its line gives more return at every level of risk. *Not the one with the highest return or the lowest \(\sigma\).* How cautious you are changes only the split between \(T\) and T-bills, never the mix inside \(T\).
- **Tangency mix of two risky assets.** Write \(e_i=E[r_i]-r_f\), asset \(i\)'s extra return over T-bills. Then \({w_1=\dfrac{e_1\sigma_2^2-e_2\Cov_{12}}{e_1\sigma_2^2+e_2\sigma_1^2-(e_1+e_2)\Cov_{12}}}\) and \(w_2=1-w_1\).

> **Question (part (a) is review session Q4a).** \(r_f=2\%\); ABC and PQR as above. (a) Which one stock should you combine with T-bills? (b) What is the best mix of the two, and its risk at a 6% target?

| What you do | With the numbers |
|---|---|
| 1. (a) Sharpe ratios | ABC \((6-2)/9=0.444\); PQR \((10-2)/20=0.40\): **choose ABC** |
| 2. (b) Tangency weight in ABC (\(e\): 0.04, 0.08) | top \(0.04(0.04)-0.08(0.0036)=0.001312\); bottom \(0.04(0.04)+0.08(0.0081)-(0.04+0.08)(0.0036)=0.001816\); \(w=72.2\%\) |
| 3. Return, risk and Sharpe ratio of \(T\) | \(0.722(6)+0.278(10)=7.11\%\); \(\sigma_T=\sqrt{0.008753}=9.36\%\) (two-asset formula); \((7.11-2)/9.36=0.546\) |
| 4. Weight in \(T\) for 6%, and its risk | \(w=(6-2)/(7.11-2)=0.783\); \(\sigma=0.783(9.36)=7.33\%\) |

**The best mix is 72% ABC, 28% PQR. Its Sharpe ratio beats both stocks. It reaches 6% with 7.33% risk instead of 9% (ABC alone).**

<figure class="csf"><svg viewBox="0 0 240 98" role="img" aria-label="Expected return against standard deviation: curved frontier of risky assets, and the straight line from the risk-free rate that touches it at the tangency portfolio">
<path class="ax" d="M22 4 V86.6 H234"/>
<text x="232" y="95.6" text-anchor="end">risk σ →</text><text x="2" y="9">E[r]</text>
<path class="nvl" d="M175 82.3 Q40 53.9 190 15"/>
<path class="rd" d="M22 67.6 L225 4"/>
<circle cx="159.5" cy="24.5" r="2.4"/><text x="164" y="33">T (best Sharpe ratio)</text>
<circle cx="111" cy="53.3" r="1.8"/><text x="107" y="61" text-anchor="end">lowest risk</text>
<circle cx="152" cy="59" r="1.3"/><circle cx="182" cy="47" r="1.3"/><circle cx="205" cy="64.2" r="1.3"/><text x="236" y="75" text-anchor="end">single stocks</text>
<text x="5" y="70.2">r<tspan dy="1.5" class="sb">f</tspan></text>
<text class="rdt" x="50" y="54" transform="rotate(-17 50 54)">lend</text><text class="rdt" x="192" y="8" text-anchor="end">borrow</text>
<text class="rdt" x="70" y="44.5" transform="rotate(-17 70 44.5)">slope = Sharpe ratio of T</text>
<text class="nv" x="146" y="84" text-anchor="end">risky assets only</text>
</svg></figure>

### Recipe: does a second fund help?

**When to use it.** You hold a fund plus T-bills and a second fund is offered: "does it help?", "best mix?" (2023 final Q5, 25 points).

> **Question (2023 final Q5).** \(r_f=5\%\). S&P fund: 10%, \(\sigma=20\%\). Emerging-markets (EM) fund: 10%, \(\sigma=80\%\) and correlation 0 with the S&P. (a) Weights and risk for 7.5% with the S&P and T-bills? (b) Does a 90/10 S&P/EM mix do better? (c) Best mix of the two funds?

| What you do | With the numbers |
|---|---|
| 1. (a) Weight in the S&P for 7.5% | \(w=(7.5-5)/(10-5)=0.5\); \(\sigma=0.5(20)=10\%\) |
| 2. (b) The 90/10 mix (\(\rho=0\)) | \(0.9(10)+0.1(10)=10\%\); \(\sqrt{0.81(0.04)+0.01(0.64)}=19.70\%\) |
| 3. Compare Sharpe ratios | mix \((10-5)/19.70=0.254\), S&P \((10-5)/20=0.25\) |
| 4. 7.5% with the mix (it also earns 10%) | \(w=0.5\) again; \(\sigma=0.5(19.70)=9.85\%<10\%\) |
| 5. (c) Lowest-risk mix | \(\Cov=0\): S&P weight \(0.64/(0.04+0.64)=94.1\%\); add T-bills for 7.5% |

**Yes, EM helps although it is four times as risky: same 7.5%, less risk. Best mix: 94% S&P, 6% EM.** Step 5 works because every mix of two 10% funds earns 10%, so the best Sharpe ratio is the lowest \(\sigma\). Unequal returns: use the tangency formula.

- **"Formulate the best mix"** (full marks without solving): choose \(w\) to make the mix's Sharpe ratio as large as possible, \(\max_{w}\ \dfrac{w\,E[r_1]+(1-w)E[r_2]-r_f}{\sqrt{w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2}}\). The top is the mix's extra return, the bottom its \(\sigma\).
- **Does a new asset help?** A small slice raises your Sharpe ratio if the asset's own \(SR\) is above \(\rho\times\) your portfolio's \(SR\) (\(\rho\) = their correlation). So with \(\rho=0\), any asset with \(E[r]>r_f\) helps, however risky it is.

## CAPM

**The idea.** Everyone holds the same best portfolio \(T\) plus T-bills. Together they own every stock, so \(T\) must be the whole market \(M\). A stock is then paid only for the risk it adds to the market, which beta measures. Use the CAPM return as the discount rate (cost of capital).

- **Beta (\(\beta\))** \({\beta_i=\Cov(r_i,r_M)/\sigma_M^2}\), the same as \({\beta_i=\rho_{iM}\,\sigma_i/\sigma_M}\). It says how much the stock moves when the market moves 1%. The market has \(\beta=1\), T-bills \(\beta=0\).
- **Security market line (SML), every asset:** \({E[r_i]=r_f+\beta_i\,(E[r_M]-r_f)}\). The bracket is the market risk premium, the market's extra return over T-bills. *Check whether the question gives \(E[r_M]\) or the premium: \(E[r_M]=10\%\) with \(r_f=2\%\) is a premium of 8%, not 10%.*

<figure class="csf"><svg viewBox="0 0 240 86" role="img" aria-label="Security market line: expected return against beta, starting at the risk-free rate and passing through the market at beta one">
<path class="ax" d="M12 76 H234 M60 78 V4"/>
<text x="232" y="85" text-anchor="end">beta β →</text><text x="64" y="9">E[r]</text>
<path class="nvl" d="M20 67.6 L228 7.5"/>
<circle cx="60" cy="56" r="2"/><text x="50" y="54" text-anchor="end">r<tspan dy="1.5" class="sb">f</tspan></text>
<circle cx="150" cy="30" r="2.4"/><text x="153" y="40">M</text>
<path class="ds" d="M150 30 V76"/><text x="150" y="85" text-anchor="middle">1</text><text x="60" y="85" text-anchor="middle">0</text>
<circle class="rdf" cx="104" cy="26" r="2"/><text class="rdt" x="100" y="22" text-anchor="end">above: α &gt; 0</text>
<circle class="rdf" cx="196" cy="42" r="2"/><text class="rdt" x="200" y="46">below: α &lt; 0</text>
<text x="14" y="62">β &lt; 0</text>
<text class="nv" x="232" y="64" text-anchor="end">slope = E[r<tspan dy="1.5" class="sb">M</tspan><tspan dy="-1.5">] − r</tspan><tspan dy="1.5" class="sb">f</tspan></text>
<text class="nv" x="196" y="13" text-anchor="end">SML</text>
</svg></figure>

- **Portfolio beta** \({\beta_P=\sum_i w_i\,\beta_i}\), the weighted average. T-bills count with \(\beta=0\): 60% in a stock and 40% in T-bills gives \(0.6\beta\). A short position counts with \(-\beta\).
- **Price today** \({P_0=E[P_1+Div_1]/(1+E[r_i])}\): next year's expected price plus dividend, discounted at the SML return. Example: \(\beta=0.4\), \(r_f=5\%\), premium 6% give \(E[r]=5+0.4(6)=7.4\%\), so 150 next year is worth **\(150/1.074=139.66\)** today.
- **Capital market line (CML), only for a mix of \(M\) and T-bills:** \({E[r]=r_f+\sigma\,(E[r_M]-r_f)/\sigma_M}\). Such a mix holds \(w\) in \(M\). So its \(\beta=w(1)+(1-w)(0)=w\), its \(\sigma=w\,\sigma_M\), and its correlation with \(M\) is 1.

> **Below \(r_f\)?** Can a risky asset have \(E[r]<r_f\) (2023 final Q1e)? **Yes, if \(\beta<0\).** For example, with \(\beta=-0.625\), \(r_f=2\%\) and a premium of 8%: \(2-0.625(8)=-3\%\). Investors accept it as insurance: it pays off in a crash.

## Recipe: the SML from two stocks

**When to use it.** Two stocks are given with \(E[r]\), \(\sigma\) and correlation with the market. Find \(r_f\) or \(E[r_M]\) (2023 final Q4, 20 points; review session Q5).

**The idea.** Every stock lies on the SML, and two points fix a line. Its slope is the premium, its height at \(\beta=0\) is \(r_f\).

> **Question (review session Q5).** Stock 1: 6.6%, \(\sigma=12\%\), correlation with the market 0.6. Stock 2: 5.4%, \(\sigma=24\%\), correlation 0.2. The market's \(\sigma\) is 16%. Find \(r_f\) and \(E[r_M]\).

| What you do | With the numbers |
|---|---|
| 1. Beta of each stock, \(\beta=\rho\,\sigma_i/\sigma_M\) | \(0.6(12)/16=0.45\); \(0.2(24)/16=0.30\) |
| 2. Premium = slope = rise over run | \((6.6-5.4)/(0.45-0.30)\) \(=1.2/0.15=8\%\) |
| 3. \(r_f\) = the line at \(\beta=0\): \(E[r_1]-\beta_1\times\) premium | \(6.6-0.45(8)=3\%\) |
| 4. \(E[r_M]=r_f+\) premium; check stock 2 | \(3+8=11\%\); \(3+0.30(8)=5.4\%\), as given |

**\(r_f=3\%\) and \(E[r_M]=11\%\).**

- **If \(r_f\) is given (2023 final Q4),** one stock is enough: premium \(=(E[r_1]-r_f)/\beta_1\). There stock A has \(\rho=0.6\), \(\sigma=20\%\), \(E[r]=6.8\%\), with \(\sigma_M=15\%\) and \(r_f=2\%\). So \(\beta_A=0.6(20)/15=0.8\), the premium is \((6.8-2)/0.8=6\%\) and **\(E[r_M]=8\%\)**.
- **If \(E[r_M]\) is given but not \(r_f\),** one stock gives \({r_f=(E[r_1]-\beta_1E[r_M])/(1-\beta_1)}\).

## Alpha, the two kinds of risk, and the CAPM check

- **Alpha** \({\alpha_i=E[r_i]-\big[r_f+\beta_i(E[r_M]-r_f)\big]}\): the expected return minus what the SML asks for. The CAPM says \(\alpha=0\) for every asset. \(\alpha>0\) puts the stock above the line: it is underpriced, or it carries a risk the CAPM misses, or its past return was luck. In a regression of the stock's extra return on the market's, \(\beta\) is the slope and \(\alpha\) the intercept.
- **Why only \(\beta\) is paid.** Firm-specific risk cancels out in a big portfolio at no cost, so no one pays you to carry it. What is left is each stock's share of market risk, and \(\beta\) measures it. So a stock with a higher \(\sigma\) can have a lower expected return.
- **Total risk** \({\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_\varepsilon^2}\): the market (systematic) part plus the firm-specific (idiosyncratic) part \(\sigma_\varepsilon\). So \({\sigma_\varepsilon=\sqrt{\sigma_i^2-\beta_i^2\sigma_M^2}}\). *Subtract variances, not \(\sigma\)'s: \(33\%-0.6(30\%)\) is wrong.*

> **Example.** \(\beta=0.6\), \(E[r]=4.7\%\), \(r_f=1\%\), \(E[r_M]=8\%\): **\(\alpha=4.7-[1+0.6(8-1)]=-0.5\%\)**. With \(\sigma_i=33\%\), \(\sigma_M=30\%\): **\(\sigma_\varepsilon=\sqrt{0.33^2-0.6^2(0.30^2)}=27.66\%\)**.

### Is a table of returns consistent with the CAPM?

- **Betas given:** compute \((E[r_i]-r_f)/\beta_i\) for each asset. It must be the same number (the premium) for all, because all lie on one line through \(r_f\).
- **\(\sigma\)'s given:** compute each Sharpe ratio. None may beat the market's, because the market is \(T\), the portfolio with the highest Sharpe ratio.
- A single stock sits **on** the SML but **below** the CML. Its \(\sigma\) includes firm-specific risk, which earns nothing. Only a portfolio with correlation 1 to \(M\) is on the CML.

> **Consistent?** A: 9%, \(\beta=1.2\). B: 14%, \(\beta=0.7\). **No:** a higher beta must earn more, but A earns less.

## Forwards and futures

**The idea.** A forward is a deal made today to buy or sell an asset at a later date \(T\), at a price \(F\) fixed today. No money changes hands until \(T\).

- **Payoff at \(T\):** the buyer (long) gets \(S_T-F\); the seller (short) gets \(F-S_T\). \(S_T\) is the asset's price at \(T\).
- **Short sale:** borrow a share, sell it now, and buy it back later to return it. You gain if the price falls.
- **Forward price** \({F=S_0\,(1+r_f)^T}\), with \(S_0\) the price today, \(T\) in years, no dividends or storage costs. Why: buying the asset today with borrowed money also gets it to you at \(T\), for \(S_0(1+r_f)^T\).
- *\(F\) is not a forecast of \(S_T\). What people expect is already in today's price \(S_0\).*

| If \(F>S_0(1+r_f)^T\) | Today | At \(T\) |
|---|---|---|
| Sell forward | 0 | \(F-S_T\) |
| Borrow \(S_0\) | \(+S_0\) | \(-S_0(1+r_f)^T\) |
| Buy the asset | \(-S_0\) | \(+S_T\) |
| **Total** | **0** | \(F-S_0(1+r_f)^T>0\) |

- If \(F\) is too low, reverse every line: buy forward, sell the asset short, lend \(S_0\).

> **Question (2023 final Q1d, true/false).** Gold costs 2,000 and \(r_f=5\%\). Analysts expect 2,200 in a year, so the one-year forward price is 2,200? **False:** \(F=2{,}000(1.05)=2{,}100\). If quoted at 2,200, borrow 2,000, buy gold and sell it forward. In a year deliver it for 2,200 and repay 2,100: **+100, no risk.**

- **Futures** are forwards traded on an exchange, with gains and losses paid daily, so there is almost no default risk. Same price.


# Second half: hedging and options

## Calls and puts

**The idea.** An option is a right, but not a duty, to trade a share at a fixed price \(K\) (the strike) on a fixed date \(T\). You pay for the right today; that price is the premium. You use the right only when it helps you, so an option never pays less than 0.

- **Call** (the right to buy at \(K\)): payoff \({\max(S_T-K,\,0)}\), where \(S_T\) is the share price at \(T\). If the share ends above \(K\), you buy at \(K\) and gain the difference.
- **Put** (the right to sell at \(K\)): payoff \({\max(K-S_T,\,0)}\). It pays when the share ends below \(K\).
- **Profit** = payoff − premium. The seller (writer) gets the premium now and pays the payoff later: the buyer's line turned upside down.
- **Break-even** (profit 0): call \(S_T=K+C\) and put \(S_T=K-P\), where \(C\) and \(P\) are the premiums.
- **In the money** = using it now would pay. **European** options are used only at \(T\) (this page), **American** ones at any time.

> **Example.** Strike 100, premium 10, no interest. A call pays 20 at \(S_T=120\): profit \(20-10=10\). At 90 it pays 0: profit −10. A put at \(S_T=70\) pays 30, profit +20. Break-even: call \(100+10=110\), put \(100-10=90\).

In the pictures \(S_T\) runs across, the payoff runs up, and dashed = 0.

<figure class="csf"><svg viewBox="0 0 240 46" role="img" aria-label="Payoff shapes: buy call, buy put, sell call, sell put">
<g transform="translate(4 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M2 24 H26 L46 4"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy call</text></g>
<g transform="translate(63 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M6 4 L26 24 H50"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy put</text></g>
<g transform="translate(122 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M2 10 H26 L46 30"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell call</text></g>
<g transform="translate(181 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M6 30 L26 10 H50"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell put</text></g>
</svg></figure>

## Option strategies (several options at once)

**When to use it.** The question names a mix (spread, straddle, butterfly) and wants its payoff, or shows a chart and asks which options make it.

**The idea.** Your payoff at \(T\) is the sum of the payoffs of all the pieces. Each piece is straight lines that bend only at its strike, so the total is too. Work it out at a few prices and join the dots.

**How to draw any mix.**
1. Take \(S_T=0\), every strike, and one price above the highest strike.
2. At each price, add up what every piece pays: + if bought, − if sold. A share pays \(S_T\).
3. Join the dots. For profit, move the line down by the net cost (premiums paid − received).

> **Example: butterfly.** You buy a call at 20, sell two calls at 30 and buy a call at 40. They cost 5, 2 and 1. When do you make money?

| \(S_T\) | +call 20 | −2 calls 30 | +call 40 | Payoff |
|---|---|---|---|---|
| 0 or 20 | 0 | 0 | 0 | **0** |
| 30 | 10 | 0 | 0 | **10** |
| 40 | 20 | −20 | 0 | **0** |
| 50 | 30 | −40 | 10 | **0** |

- Net cost \({5-2\times2+1=2}\), so profit = payoff − 2. Rising 1 for 1 from 20, the payoff reaches 2 at \(20+2=22\); falling 1 for 1 to 40, it is back at 2 at \(40-2=38\). **You make money between 22 and 38; at most \(10-2=8\), at 30.**

<figure class="csf"><svg viewBox="0 0 240 68" role="img" aria-label="Butterfly: the payoff is 0 up to 20, rises to 10 at 30, falls to 0 at 40 and stays 0. The profit line is the same line 2 lower and is above zero from 22 to 38">
<text class="nv" x="20" y="7">navy: payoff</text><text class="rdt" x="20" y="15">red: profit = payoff − 2</text>
<path class="ax" d="M20 48 H226 M70 46 V50 M120 46 V50 M170 46 V50"/>
<path class="rd" d="M20 56 H70 L120 16 L170 56 H220"/>
<path class="nvl" d="M20 48 H70 L120 8 L170 48 H220"/>
<circle class="nv" cx="70" cy="48" r="1.8"/><circle class="nv" cx="120" cy="8" r="1.8"/><circle class="nv" cx="170" cy="48" r="1.8"/><circle class="nv" cx="220" cy="48" r="1.8"/>
<text class="nv" x="126" y="7">10</text>
<text x="88" y="26" text-anchor="end">slope +1</text><text x="152" y="26">slope −1</text>
<text x="40" y="44" text-anchor="middle">slope 0</text><text x="198" y="44" text-anchor="middle">slope 0</text>
<text x="70" y="65" text-anchor="middle">20</text><text class="rdt" x="80" y="65" text-anchor="middle">22</text><text x="120" y="65" text-anchor="middle">30</text><text class="rdt" x="160" y="65" text-anchor="middle">38</text><text x="170" y="65" text-anchor="middle">40</text>
<text x="236" y="50" text-anchor="end">S<tspan dy="1.5" class="sb">T</tspan></text>
</svg></figure>

- **Slope** = how much the payoff rises when \(S_T\) rises by 1. Left to right, the line bends **up** by 1 at a strike for each option bought there, **down** by 1 for each one sold.
- **Reading a chart backwards.** Find where the payoff is 0. Bends on the right of that stretch are calls, bends on its left are puts. The line bends up = bought, down = sold. Then check a few prices. If the chart is always higher by a fixed amount, add cash; if the gap grows 1 for 1 with \(S_T\), add a share.

> **Example: read a chart.** The payoff is \(30-S_T\) up to 30, 0 from 30 to 40, and \(S_T-40\) above 40. Left of the zero stretch the line bends up at 30: **buy a put at 30**. Right of it, it bends up at 40: **buy a call at 40**.

- **Six common mixes** (strikes \(K_1<K_2\); dashed = share alone, or 0). A protective put never falls below \(K\), or \(K-P\) after the premium. A straddle is a bet on a big move either way; break-even \({K\pm(C+P)}\).

<figure class="csf"><svg viewBox="0 0 240 91" role="img" aria-label="Payoff shapes of six combinations">
<g transform="translate(1 0)"><path class="ds" d="M16 27 L43 0"/><path class="nvl" d="M10 19 H24 L43 0"/><text x="39" y="36" text-anchor="middle">Protective put</text><text x="39" y="43" text-anchor="middle" class="sm">share + put: floor at K</text></g>
<g transform="translate(81 0)"><path class="ds" d="M32 11 L43 0"/><path class="nvl" d="M16 27 L32 11 H62"/><text x="39" y="36" text-anchor="middle">Covered call</text><text x="39" y="43" text-anchor="middle" class="sm">share − call: capped at K</text></g>
<g transform="translate(161 0)"><path class="ds" d="M17 29 L46 0"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Collar</text><text x="39" y="43" text-anchor="middle" class="sm">share + put K₁ − call K₂</text></g>
<g transform="translate(1 46)"><path class="ds" d="M8 22 H66"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Bull spread</text><text x="39" y="43" text-anchor="middle" class="sm">buy call K₁, sell call K₂</text></g>
<g transform="translate(81 46)"><path class="ds" d="M8 6 H66"/><path class="nvl" d="M10 6 H24 L40 22 H62"/><text x="39" y="36" text-anchor="middle">Bear spread</text><text x="39" y="43" text-anchor="middle" class="sm">sell call K₁, buy call K₂</text></g>
<g transform="translate(161 46)"><path class="ds" d="M8 24 H66"/><path class="nvl" d="M17 2 L39 24 L61 2"/><text x="39" y="36" text-anchor="middle">Straddle</text><text x="39" y="43" text-anchor="middle" class="sm">buy call + put, same K</text></g>
</svg></figure>

## Hedging: why, and which way

**The idea.** A hedge is a position that gains when your business loses, so your total moves less. In perfect markets it adds no value, because investors can spread risk themselves. It adds value when risk is costly: it avoids near-bankruptcy costs, keeps cash for good projects, and protects owners who cannot spread their risk.

- **First ask: do you gain or lose when the price rises?** A producer (farmer, oil firm, mine) gains, so it fears a fall. A buyer (an airline buying fuel) loses, so it fears a rise.
- A forward or futures contract (page 3) fixes the price today, for free. It removes the bad outcomes and the good ones. An option removes only the bad ones, for the premium.

| You are… | You fear | Fix the price | Keep the upside |
|---|---|---|---|
| Producer | a fall | sell forward or futures | buy a put |
| Buyer | a rise | buy forward or futures | buy a call |

- **Collar** (cheaper, two strikes \(K_1<K_2\)). Producer: buy a put at \(K_1\) and pay for it by selling a call at \(K_2\). The price you get stays between \(K_1\) and \(K_2\). A buyer does the mirror: buy a call at \(K_2\), sell a put at \(K_1\).
- *Selling a call (producer) or a put (buyer) is not a hedge. It cushions bad outcomes only by the premium and gives away the good ones.*

> **Example: farmer.** A farmer sells futures on 10,000 bushels at 5. At a price of 4 the crop brings 40,000 and the futures gain \({10{,}000\times(5-4)=10{,}000}\): total 50,000. At 6: \(60{,}000-10{,}000=50{,}000\). **Revenue is fixed at 50,000.**

> **Example: forward or put?** An oil producer can sell forward at 100, or buy a put at 100 for 10. Oil ends at 70: forward 100, put \({70+30-10=90}\). Oil ends at 130: forward 100, put \({130-10=120}\). **The put gives a floor of 90 and keeps the upside.** An airline buying a call at 100 for 10 caps its cost at \(100+10=110\).

## Recipe: "is this a hedge?" (draw it)

**When to use it.** A firm's planned options are given: draw its revenue (or cost) and say whether it is a hedge (review Q6).

> **Question (review Q6).** Gas is 3.00 today. A gas producer sells a call at 3 for 0.75 and buys a call at 3.5 for 0.50. Draw its revenue per unit at \(T\). Is this a hedge?

| What you do | With the numbers |
|---|---|
| 1. A producer earns \(S_T\). Add each option (bought +, sold −) and the net premium received | \(S_T-\max(S_T-3,0)\) \(+\max(S_T-3.5,0)\) \(+(0.75-0.50)\) |
| 2. Total below the low strike (no option pays) | \(S_T+0.25\) |
| 3. Between the strikes (the sold call costs \(S_T-3\)) | \(3+0.25=3.25\) |
| 4. Above the high strike (calls cost \(0.5\) net) | \(S_T-0.5+0.25\) \({=S_T-0.25}\) |
| 5. Compare with \(S_T\) at the bad (low) prices | only 0.25 better |

**Not a hedge:** low prices improve by only 0.25 and high prices are given away. **For a buyer the signs flip:** cost = \(S_T\) − what bought options pay + what sold ones pay + net premium paid. A real hedge puts a ceiling on that cost.

<figure class="csf"><svg viewBox="0 0 240 86" role="img" aria-label="Producer's revenue against the price: unhedged, with futures, and with the two calls">
<path class="ax" d="M30 4 V74 H232"/>
<g class="ax"><line x1="95" y1="72" x2="95" y2="76"/><line x1="160" y1="72" x2="160" y2="76"/><line x1="225" y1="72" x2="225" y2="76"/></g>
<text x="30" y="84" text-anchor="middle">2.5</text><text x="95" y="84" text-anchor="middle">3</text><text x="160" y="84" text-anchor="middle">3.5</text><text x="225" y="84" text-anchor="middle">4</text>
<text x="2" y="8">revenue</text>
<path class="ds" d="M30 74 L225 14"/><text x="196" y="13" text-anchor="end">unhedged</text>
<path class="nvl" d="M30 54 H225"/><text class="nv" x="232" y="51" text-anchor="end">sell futures at 3: fixed</text>
<path class="rd" d="M30 64 L95 44 H160 L225 24"/><text class="rdt" x="232" y="63" text-anchor="end">sell call 3 + buy call 3.5: not a hedge</text>
<text x="232" y="71" text-anchor="end">gas price at T →</text>
</svg></figure>

## Pricing on a tree: copy the option

**When to use it.** A tree of share prices and an option: "price the option", "find the replicating portfolio" (2023 final Q7, review Q8: 20 points each).

**The idea.** Build a copy: \(a\) shares plus \(b\) dollars in the risk-free asset that pays what the option pays one step later, up or down. Two things that always pay the same must cost the same today, or you could sell the dear one, buy the cheap one and keep the difference. So the option is worth what the copy costs.

- **Equations** (up, then down): \({a\,S_{up}+b\,(1+r_f)=C_{up}}\) and \({a\,S_{down}+b\,(1+r_f)=C_{down}}\). \(S\) = share price, \(C\) = option value (at the end, its payoff), \(r_f\) = risk-free rate for one step (yearly rate, steps of \(\Delta t\) years: use \((1+r_f)^{\Delta t}\)).
- **Solve:** \(a=\dfrac{C_{up}-C_{down}}{S_{up}-S_{down}}\), then \(b=\dfrac{C_{up}-a\,S_{up}}{1+r_f}\). **Value now:** \({C_{now}=a\,S_{now}+b}\). *No \((1+r_f)\) on \(b\) here: \(b\) is already today's money.*
- **Sign check.** Call: \(a\) between 0 and 1, \(b<0\) (you borrow). Put: \(a\) between −1 and 0, \(b>0\) (you sell borrowed shares and lend). The real chance of going up and the share's expected return are never used, so a faster-rising share does not make its call worth more.

> **Example: one step.** A share is 50 and will be 75 or 25. A call has strike 50; \(r_f=10\%\) per step. What is it worth?
> 1. Payoffs \(75-50=25\) and 0. With \(1+r_f=1.1\): \(75a+1.1b=25\) and \(25a+1.1b=0\).
> 2. \(a=\tfrac{25-0}{75-25}=0.5\); \(b=\tfrac{25-0.5\times75}{1.1}=-11.36\).
> 3. **Value \(0.5\times50-11.36=13.64\):** buy half a share, borrow 11.36. A put at 50 (pays 0 or 25) gives \(a=-0.5\), \(b=34.09\), value **9.09**.

> **Question (two steps, review Q8a).** A share is 50 and goes to 60 or 40. From 60 it goes to 72 or 50; from 40 to 50 or 32. A call has strike 50; \(r_f=4\%\) per step. What is it worth? Work from the end back.

| What you do | With the numbers |
|---|---|
| 1. Keep all four paths apart (uu = up, up); write each end payoff | uu 72: 22; ud 50: 0; du 50: 0; dd 32: 0 |
| 2. Up node: solve with its two end points | \(72a+1.04b=22\), \(50a+1.04b=0\): \(a=1\), \(b=-48.08\) |
| 3. Value it with the price **at** the node (60, not 72) | \(C_{up}=60-48.08=11.92\) |
| 4. Down node: both ends pay 0 | \(C_{down}=0\) |
| 5. Today: solve with \(C_{up}\), \(C_{down}\) as payoffs | \(60a+1.04b=11.92\), \(40a+1.04b=0\): \(a=0.5962\), \(b=-22.93\) |
| 6. Value today | \(0.5962\times50-22.93=\mathbf{6.88}\) |

<figure class="csf"><svg viewBox="0 0 240 92" role="img" aria-label="Two-step tree with four separate paths, solved from right to left">
<g class="ax"><path d="M30 50 L84 26 M30 50 L84 74 M108 26 L160 10 M108 26 L160 38 M108 74 L160 62 M108 74 L160 88"/></g>
<text x="4" y="48">S₀ = 50</text><text class="nv" x="4" y="57">C₀ = 6.88</text>
<text x="86" y="22">60</text><text class="nv" x="82" y="36">C = 11.92</text>
<text x="86" y="70">40</text><text class="nv" x="86" y="84">C = 0</text>
<text x="163" y="12">uu: 72 → pays 22</text><text x="163" y="40">ud: 50 → 0</text><text x="163" y="64">du: 50 → 0</text><text x="163" y="90">dd: 32 → 0</text>
<text x="238" y="26" text-anchor="end">step 1</text>
<text x="120" y="54" text-anchor="middle">steps 2–4</text>
<text x="4" y="70">steps 5–6</text>
</svg></figure>

> **A put on the same tree** (strike 50) uses the same steps. Only dd pays: \(50-32=18\). Up node: both ends pay 0, so it is worth 0. Down node: \(a=\tfrac{0-18}{50-32}=-1\), \(b=\tfrac{0+50}{1.04}=48.077\), so \({P_{down}=-40+48.077=8.077}\). Today: \(a=\tfrac{0-8.077}{60-40}=-0.4038\), \(b=23.30\), so **the put is worth \(-0.4038\times50+23.30=3.11\)**.

- Write out every payoff and equation: they earn most of the points, even if a number slips. *Solve each node on its own: the moves differ (×1.2 from 60, ×1.25 from 40).*
- **Check with \(q\)** (risk-neutral probability, not the real one): \(q=\dfrac{S_{now}(1+r_f)-S_{down}}{S_{up}-S_{down}}\), value \(=\dfrac{q\,C_{up}+(1-q)\,C_{down}}{1+r_f}\). Up node \(q=\tfrac{60\times1.04-50}{72-50}=0.564\); today \(q=\tfrac{50\times1.04-40}{60-40}=0.6.\) They give 11.92 and 6.88 again. *One \(q=0.6\) everywhere gives 7.32: wrong.*


## Option facts

- **Put–call parity** (same \(K\) and \(T\)): \({C+\dfrac{K}{(1+r_f)^T}=P+S_0}\). Both sides pay the larger of \(S_T\) and \(K\) at the end, so they must cost the same today. Use it to get a put price from a call price. *Use \(PV(K)=K/(1+r_f)^T\), not \(K\).* One-step check: \({13.64+50/1.1-50=9.09}\).
- **If parity fails,** sell the dear side and buy the cheap side. Say \(C+PV(K)\) costs more: sell the call, borrow \(PV(K)\), buy the put and the share. You keep the difference today, and everything cancels at \(T\).

| When this rises | Call | Put |
|---|---|---|
| Share price \(S\) | up | down |
| Strike \(K\) | down | up |
| Volatility \(\sigma\) (swings) | up | up |
| Interest rate \(r_f\) | up | down |
| Time to expiry \(T\) | up | usually up |

- Bigger swings help both, because the payoff cannot fall below 0. A higher \(r_f\) lowers \(PV(K)\): good for a call (you pay \(K\)), bad for a put (you receive \(K\)).
- **American:** a call on a share without dividends is never used early, because keeping it is worth more. An American put may be used early, so it can be worth more than a European put.
- **Shares and debt are options.** The firm's assets are worth \(V\) at \(T\) and it owes \(D\). Shareholders get \(\max(V-D,0)\), because if \(V<D\) they walk away: a call on \(V\) with strike \(D\). Lenders get \(\min(V,D)\): safe debt minus a put on \(V\) with strike \(D\). So risky debt is worth less than safe debt by that put's value.


