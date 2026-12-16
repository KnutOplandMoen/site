---
title: "Cheat sheet: everything on two sheets"
eyebrow: "For the final"
lede: "The final allows two sheets of paper with writing on both sides. These are those four pages, written in plain sentences: the idea behind each topic, the formulas with every symbol explained, and step-by-step examples for the questions that keep coming back."
note: "Print the PDF double-sided at 100% scale on A4 paper. Red text marks a common mistake. Grey blocks are worked examples, and the tables under them show each step next to its numbers. Check with your instructor whether a printed sheet is allowed or whether it must be handwritten."
---

# First half: time value, stocks, bonds

## Time value of money

**The idea.** Money later is worth less than money today, because today's money can earn interest. So move all amounts to the same date (usually today) before you add them.

- **Value today of one amount** (present value, PV): \({PV=CF_t/(1+r)^t}\). \(CF_t\) is the amount paid at date \(t\), and \(r\) is the interest rate per period. Future value, the other way: \({FV=PV(1+r)^T}\).
- **Net present value** (NPV): the value today of all money in minus that of all money out.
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
- First payment today, not in one period: multiply by \({(1+r)}\), since every payment comes a period sooner.
- **APR and EAR.** APR is the quoted yearly rate, charged \(m\) times a year (12 if monthly). The rate you really pay is \({EAR=(1+APR/m)^m-1}\). Compare loans by EAR.

> **Example.** Which is cheaper: 12% APR charged monthly, or 12.5% EAR? Per month \(0.12/12=0.01\), so \(EAR=1.01^{12}-1=12.68\%\). **The 12.5% EAR loan.**

- **Real and nominal.** Nominal amounts are in the money of their own date; real amounts are in today's money. With inflation \(i\): \({1+r_{real}=(1+r_{nom})/(1+i)}\), and the real value of \(X_T\) is \(X_T/(1+i)^T\). 8% nominal at 2% inflation is \(1.08/1.02-1=5.88\%\) real, not 6%.
- *Discount nominal cash flows at the nominal rate and real ones at the real rate. Never mix them.*

## Recipe: saving for a target (retirement)

**When to use it.** "How much must I save each year to have X when I retire?", then "what is X worth today?" and "what if inflation changes?"

**The idea.** Bring the target back to today, then find the first deposit whose stream is worth the same. If the target is itself a stream of payments (say, four years of tuition), value it one period before its first payment, and bring it back to today from that date.

- **The equation:** \({\dfrac{\text{Target}}{(1+r)^T}=\dfrac{A_1}{r-g}\Big[1-\Big(\dfrac{1+g}{1+r}\Big)^{T}\Big]}\). Deposits come at dates 1 to \(T\), start at \(A_1\) and grow by \(g\) a year; savings earn \(r\). Equal deposits: set \(g=0\).

> **Example.** You save at dates 1 to 30, and each deposit is 3% bigger than the one before. From date 31 to date 50 you want to take out 60k a year. Savings earn 6%; inflation is 2%. (a) What first deposit? (b) What is the pot at date 30 worth in today's money? (c) At 3% inflation, what pot buys the same, and what first deposit?

| What you do | With the numbers |
|---|---|
| 1. Pot at date 30 (timing rule): \(50-31+1=20\) withdrawals | \(\tfrac{60\text{k}}{0.06}\big[1-\tfrac{1}{1.06^{20}}\big]\) \(=688{,}195\) |
| 2. Pot back to today | \(688{,}195/1.06^{30}=119{,}822\) |
| 3. Deposits' value today if \(A_1=1\) | \({\big[1-(1.03/1.06)^{30}\big]}\) \({/(0.06-0.03)=19.2463}\) |
| 4. (a) Step 2 ÷ step 3 | \({A_1=119{,}822/19.2463}\) \({=6{,}225.70}\) |
| 5. (b) Real value, 2% inflation | \(688{,}195/1.02^{30}=379{,}933\) |
| 6. (c) Pot with step 5's real value at 3% inflation | \(379{,}933\times1.03^{30}\) \(=922{,}196\) |
| 7. (c) Same \(r\), \(g\): the deposit grows like the pot, \(922{,}196/688{,}195=1.34002\) | \(6{,}225.70\times1.34002\) \(=8{,}342.57\) |

**First deposit 6,225.70. At 3% inflation the pot must be 922,196 and the first deposit 8,342.57.**

- *If deposits grow at a real rate, \(g\) changes too: \({1+g=(1+g_{real})(1+i)}\) with the new \(i\). Redo steps 2 to 4 with the new pot.*

## IRR and why NPV wins

**The idea.** The internal rate of return (IRR) is the interest rate that makes NPV zero. It says how fast money grows, not how much you make.

- *Do not choose between projects by IRR: it ignores size. Choose the highest NPV.* For one project that costs money first, an IRR above the discount rate does mean NPV > 0.

> **Example.** The rate is 10% and you can do one project. Small: pay 10k, get 20k in a year. NPV \({-10+20/1.1=8.18\text{k}}\), IRR \(20/10-1=100\%\). Big: pay 20k, get 36k. NPV \({-20+36/1.1=12.73\text{k}}\), IRR \(36/20-1=80\%\). **Take the big one, though its IRR is lower.**

- **Cash in first, out later** (a loan): the IRR is the interest you pay, so a low IRR is good. Get 12,000 now and pay 1,000 a year for 12 years: you repay exactly 12,000, so the IRR is 0%.
- If the cash flows change sign more than once (out, in, out), there can be no IRR or several. **Payback** (years to repay the cost) and the **profitability index** (PV of later cash ÷ cost) ignore time value or size. Use NPV.

## Stocks: price from dividends

**The idea.** A share is worth the value today of all its future dividends. A dividend that grows at a steady rate forever is a growing perpetuity.

- **Gordon growth:** \({P_0=\dfrac{Div_1}{r-g}}\). \(P_0\) is the price today, \(Div_1\) next year's dividend, \(r\) the return investors require, \(g\) the growth forever. Turned around: \({r=Div_1/P_0+g}\).
- *"Just paid 2" means \(Div_0=2\). The formula needs next year's: \(Div_1=Div_0(1+g)\).*
- **Where growth comes from.** Book value per share \(BV\) is what owners have put in. It earns the return on equity (ROE), so earnings per share are \(EPS_1=ROE\times BV_0\). The firm keeps a share \(b\) of earnings, the **plowback ratio**, and pays out \(1-b\), the **payout ratio**. The kept part earns ROE too, so \({g=b\times ROE}\).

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

- **Keeping more raises the price only if \(ROE>r\),** because a kept dollar earns ROE while investors could earn \(r\) elsewhere. If \(ROE<r\), keeping more lowers the price, so the firm should pay more out. If \(ROE=r\), \(P_0=BV_0\) for any \(b\).

> **Example: uneven years, then steady.** Book value is 20 a share. ROE is 20% in years 1 and 2, then 12% forever. The firm pays out nothing in year 1 and half its earnings from year 2 on. Investors require 10%. What is a share worth? Fill in the table one column at a time, from the top. Example for year 3: \(EPS=0.12\times26.4=3.168\) and \(Div=0.5\times3.168=1.584\).

| | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| BV at start (last year's end) | 20 | 24 | 26.4 |
| ROE | 20% | 20% | 12% |
| EPS = ROE × BV at start | 4 | 4.8 | 3.168 |
| Payout ratio | 0% | 50% | 50% |
| Div = payout × EPS | 0 | 2.4 | 1.584 |
| BV at end = start + EPS − Div | 24 | 26.4 | 27.984 |

> 1. ROE and payout are both fixed from year 3 on, so \(g=b\times ROE=(1-0.5)\times12\%=6\%\).
> 2. Dividends from year 3 on are a growing perpetuity, valued at year 2 (timing rule): \(1.584/(0.10-0.06)=39.6\).
> 3. Today: \(0/1.1+(2.4+39.6)/1.1^2=42/1.21=34.71\).
>
> **A share is worth 34.71.** Keeping 60% from year 3 gives \(g=0.6\times12\%=7.2\%\) and a first dividend of \(0.4(3.168)=1.2672\), so \(P_0=\big(2.4+\tfrac{1.2672}{0.10-0.072}\big)/1.21=39.39\). **It is higher because ROE 12% is above r 10%.** *Two firms with the same book value and ROE can have different prices, because the payout and r matter too.*

## Bonds: spot rates and arbitrage

**The idea.** A safe bond is a list of fixed payments, and each payment is valued with the rate for its own date. A zero-coupon bond (a "zero") pays one amount, its face value, at the end.

- **Spot rate** \(r_t\): the yearly rate from today to date \(t\). **Discount factor** \({d_t=1/(1+r_t)^t}\): the price today of 1 paid at \(t\). From a zero that costs \(P\): \({r_t=(\text{face}/P)^{1/t}-1}\).
- **Price** \({P=\sum_t CF_t\,d_t}\): each payment times its date's factor. The coupon is coupon rate × face; the last payment is coupon + face.
- **Next spot rate from a coupon bond.** From the price, subtract the payments you can already value; what is left buys the last payment: \({d_T=\dfrac{P-\sum_{t<T}CF_t\,d_t}{CF_T}}\).
- **Yield to maturity** \(y\): the single rate for all dates that gives the price, \({P=\sum_t CF_t/(1+y)^t}\). Yield up means price down. Coupon rate \(=y\) means price = face; a coupon rate above \(y\) means a price above face.
- **Forward rate** \(f\): the rate from date 1 to 2, fixed today. Two years at \(r_2\) must equal a year at \(r_1\), then a year at \(f\): \({(1+r_2)^2=(1+r_1)(1+f)}\), so \({1+f=d_1/d_2}\). If \(f\) is the rate people expect (the **expectations hypothesis**), rising spot rates mean rates are expected to rise, and falling ones that they will fall.
- **Pull to par.** If one rate holds for all dates and never changes, a zero's price \(\text{face}/(1+y)^t\) rises toward its face value as \(t\), the years left, shrinks. At 5%, a zero with face 100 costs \(100/1.05^3=86.38\) with 3 years left, then 90.70, 95.24 and 100 as \(t\) falls to 2, 1 and 0.

### Recipe: copy a bond, find the arbitrage

**When to use it.** One bond's price does not fit the others: "find an arbitrage". Arbitrage is a trade that pays today, with no risk and nothing owed later. Copy it from the other bonds, then sell whichever costs more and buy the other. Negative units mean sell short (sell a bond you borrowed).

> **Example.** A 1-year zero (face 100) costs 96. Bond B pays 5 at date 1 and 105 at date 2 and costs 101.4. A 2-year zero (face 100) trades at 93. Find the spot rates and the forward rate. Is there an arbitrage?
> 1. \(d_1=96/100=0.96\), so \(r_1=1/0.96-1=4.17\%\). B's coupon is worth \(5\times0.96=4.8\), so \({d_2=(101.4-4.8)/105=0.92}\) and \({r_2=0.92^{-1/2}-1=4.26\%}\).
> 2. \(1+f=0.96/0.92\), so \(f=4.35\%\). It is above \(r_1\), so rates are expected to rise.
> 3. The 2-year zero is worth \(100\times0.92=92\) but trades at 93: sell it and buy the copy.
> 4. Copy, last date first: \(100/105=0.9524\) of B pays 100 at date 2 and costs \(0.9524\times101.4=96.571\). It also pays \(0.9524\times5=4.762\) at date 1, so short \(4.762/100=0.04762\) of the 1-year zero for \(0.04762\times96=4.571\).

| Trade | Today | \(t=1\) | \(t=2\) |
|---|---|---|---|
| Sell the 2-year zero | +93 | 0 | −100 |
| Buy 0.9524 of B | −96.571 | +4.762 | +100 |
| Short 0.04762 1-yr zero | +4.571 | −4.762 | 0 |
| **Total** | **+1.000** | 0 | 0 |

**Profit: 1.00 today, with nothing owed later.**

## Duration and interest-rate risk

**The idea.** Duration is the average wait for a bond's money, each date weighted by its share of the price. Longer duration means bigger price moves when rates change.

- **Duration:** \({Dur=\dfrac{1}{P}\sum_t t\cdot\dfrac{CF_t}{(1+y)^t}}\). A zero has \(Dur=T\), its maturity. A higher coupon pays more early, so duration and rate risk are lower. A portfolio's duration is the value-weighted average.
- *No yield given?* Use the spot-rate factors: \({Dur=\tfrac1P\sum_t t\,CF_t\,d_t}\). Bond B above: its payments are worth 4.8 and \(105\times0.92=96.6\), so \({Dur=(1\times4.8+2\times96.6)/101.4}\) \(=1.953\) years. That is less than a 2-year zero, because the coupon comes first.
- **Price change:** \({\dfrac{\Delta P}{P}\approx-\dfrac{Dur}{1+y}\,\Delta y}\), with \(\Delta y\) as a decimal (+1% is 0.01). \(Dur/(1+y)\) is the modified duration. The true price ends a bit above this estimate.
- **Immunize** (protect against rate changes): make duration × value the same for assets and liabilities (what you owe), so a rate change moves both alike.

> **Example: a pension.** A fund must pay 100 in 5 years and 200 in 15 years. Rates are 5% for every date. (a) What are these debts worth, and what is their duration? (b) About how much do they change if rates rise to 6%? (c) It can buy 1-year and 20-year zeros. How much of each protects it?

| What you do | With the numbers |
|---|---|
| 1. Value today of each payment | \({100/1.05^5=78.353}\); \({200/1.05^{15}=96.203}\) |
| 2. (a) Total value | \(78.353+96.203=174.556\) |
| 3. (a) Duration: each date × its value, ÷ total | \({(5\times78.353+15\times96.203)}\) \({/174.556=10.511}\) |
| 4. (b) Estimate with \(\Delta y=0.01\) | \({-\tfrac{10.511}{1.05}\times0.01=-10.01\%}\); \({-10.01\%\times174.556=-17.47}\) |
| 5. (c) Share \(w\) in 1-year zeros. A zero's duration is its maturity | \(w(1)+(1-w)(20)=10.511\), so \(w=\tfrac{20-10.511}{20-1}=0.4994\) |
| 6. (c) Amounts | 1-year: \(0.4994\times174.556=87.17\); 20-year: \(174.556-87.17=87.38\) |

**The debts are worth 174.56. Buy 87.17 of 1-year and 87.38 of 20-year zeros: both positive, because 10.51 lies between 1 and 20.**

- *T-bills (short government bills) are not safe for a pension fund with long promises: when rates fall, the promises gain far more value than the T-bills.*


# Projects, debt, the cost of capital and startups

## Free cash flow and project NPV

**When to use it.** "Should the firm build this project?" or "forecast next year's free cash flow". Find the cash the project brings in each year, then discount it to today.

- **Free cash flow** \({FCF=(1-\tau)\,EBITDA+\tau\,Dep}\) \({-\,CapEx-\Delta WC}\): the cash left each year after taxes and new investment. In words: tax the operating profit, add back the tax that depreciation saves, then subtract what you invest.
- Symbols: \(\tau\) = tax rate. EBITDA = revenue minus cash costs (if you get EBIT, profit after depreciation: EBITDA = EBIT + Dep). \(Dep\) = depreciation. CapEx = spending on machines and buildings.
- *Never put interest in FCF. The cost of debt is already in the discount rate (WACC box).*
- **Include** the opportunity cost of things you already own (what you could sell or rent them for) and profit lost on your other products. **Leave out** sunk costs (money already spent that you cannot get back), and overhead that does not change.
- **Working capital** \(WC\) = inventory + money customers owe you − money you owe suppliers. It is set as a % of this year's sales or of **next** year's sales: read which. If it is \(x\%\) of next year's sales, \(WC_t=x\%\times Sales_{t+1}\), so \(WC_0\) is already needed at date 0, and WC stops changing a year before sales stop growing. The cash flow is the **change** \(\Delta WC=WC_t-WC_{t-1}\): a rise ties up cash, so it is an outflow. At the end the WC comes back.
- **Depreciation** spreads a machine's cost over its tax life (the years the tax rules allow). It is not cash. It only lowers tax, by \(\tau\,Dep\) in each year of the tax life. Straight line: \(Dep\) = cost / tax life.
- **Selling the asset** for \(S\): after-tax salvage \({=S-\tau\,(S-\text{book value})}\), where book value = cost − depreciation taken so far. *If the sale is already after tax, do not tax it again.*
- **Terminal value** (TV, the value of all cash after year \(N\) if it grows at \(g\) forever): \(TV_N=\tfrac{FCF_{N+1}}{r-g}\). It sits at year \(N\), one year before its first cash flow, so divide it by \({(1+r)^N}\). Usually \(FCF_{N+1}=FCF_N(1+g)\). *If a line of \(FCF_N\) stops after year \(N\) (CapEx, ΔWC, depreciation), work out \(FCF_{N+1}\) line by line, leaving out what stops.*
- \(g\) can be negative for a shrinking business (a print newspaper); it only has to stay below \(r\). A \(g\) above the economy's long-run growth cannot last forever.
- **NPV** \(=\sum_t FCF_t/(1+r)^t\), with \(r\) the discount rate. Build if NPV > 0. Of several, take the highest NPV. Riskier cash flows need a higher \(r\), so bigger cash flows alone do not prove a higher NPV.

> **Example: a new product line.** A machine costs 36 now. It is depreciated over 3 years, so Dep is \(36/3=12\) in years 1 to 3 and 0 after. Sales are 10 in year 1 and grow 20% a year to year 3, then 2% a year forever. Costs are 70% of sales, so EBITDA is 30% of sales. WC must be 10% of next year's sales. A market study cost 2 last year. Tax is 25%, the rate 10%. What is the NPV?

| Year | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Sales | | 10 | 12 | 14.4 | 14.69 |
| \(0.75\times\) EBITDA | | 2.25 | 2.70 | 3.24 | 3.30 |
| \(+\,0.25\times Dep\) | | 3 | 3 | 3 | 0 |
| WC (10% of next) | 1 | 1.2 | 1.44 | 1.469 | 1.498 |
| \(-CapEx-\Delta WC\) | −37 | −0.2 | −0.24 | −0.029 | −0.029 |
| **FCF** | **−37** | **5.05** | **5.46** | **6.211** | **3.275** |

In the table, sales are \(10\times1.2=12\), \(12\times1.2=14.4\) and \(14.4\times1.02=14.69\). Year 1's \(0.75\times\)EBITDA is \({0.75\times0.3\times10=2.25}\). \(WC_4\) uses year 5's sales, \({14.69\times1.02=14.98}\). \({-37=-36-1}\), and \({-0.2=-(1.2-1)}\): only the change in WC is a cash flow.

> 1. The study is sunk, so leave it out.
> 2. The TV sits at year 3 and uses year 4's FCF, in which the tax saving has stopped: \({TV_3=3.275/(0.10-0.02)=40.94}\).
> 3. NPV, with the TV added to year 3: \({-37+\tfrac{5.05}{1.1}+\tfrac{5.46}{1.1^2}+\tfrac{6.211+40.94}{1.1^3}}\) \({=-37+4.59+4.51+35.43=7.53}\).
>
> **NPV is +7.53, so build it.** *Growing year 3's FCF by 2% gives a TV of \(6.211\times1.02/0.08=79.19\), almost twice too much: it keeps a tax saving that has stopped.*

- *Forecasting next year's FCF? Use next year's cost % and CapEx, not this year's.*
- **Project that runs forever, short tax life:** the profit is a perpetuity, but the tax saving lasts only the \(n\) years of depreciation. \({NPV=-CapEx-WC_0+\tfrac{(1-\tau)EBITDA}{r}}\) \({+\,\tau\,Dep\times\text{annuity factor}(n)}\).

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
- **Firm value** (enterprise value, EV) when FCF grows at \(g\) forever: \(V=\tfrac{FCF_1}{WACC-g}\), with \({FCF_1=FCF_0(1+g)}\) because this year's \(FCF_0\) is already paid. Equity = \(V\) + cash − debt. Price per share = equity / shares.
- **Enterprise value** is the value today of the free cash flows the business will produce. Something that does not change those cash flows does not change EV. Example: the land under your factory rises in price, but the factory earns the same, so EV stays the same. A non-operating asset you could sell (spare land, extra cash) is added on top of EV, at its market value.
- No debt: \(WACC=r_E=r_A\).
- Use the WACC only if the project is as risky as the firm and \(D/V\) stays the same. *A project in another business needs its own beta (comparables recipe below).*

## Recipe: the firm changes its debt

**When to use it.** "The firm repays some debt (or borrows more). Find the new cost of equity, WACC and value."

**The idea.** The business does not change, so \(\beta_A\) stays. Only the split changes: less debt makes the equity safer, so \(r_E\) falls. The value moves only by the tax shield gained or lost.

> **Example.** \(r_f=4\%\), market premium 5%. A firm has \(D/E=1.5\), \(\beta_E=2.5\), \(\beta_D=0\), \(r_D=5\%\), tax 30%. Its FCF of 40 this year grows 2% a year forever, so next year's is \(40(1.02)=40.8\). It repays debt until \(D/E=0.25\). Find \(r_E\), WACC and value before and after.

| What you do | With the numbers |
|---|---|
| 1. Old weights | \({D/V=1.5/(1+1.5)=0.6}\); \({E/V=0.4}\) |
| 2. Old cost of equity | \({r_E=4\%+2.5(5\%)=16.5\%}\) |
| 3. Old WACC | \({0.4(16.5\%)+0.6(5\%)(0.7)}\) \({=8.7\%}\) |
| 4. Old value | \({40.8/(0.087-0.02)=\mathbf{608.96}}\) |
| 5. Asset beta | **old** weights: \({\beta_A=0.6(0)+0.4(2.5)=1.0}\) |
| 6. **New** weights | \({D/V=0.25/1.25=0.2}\); \({E/V=0.8}\) |
| 7. New equity beta | \({\beta_E=1.0(1+0.25)=1.25}\) |
| 8. New cost of equity | \({r_E=4\%+1.25(5\%)=10.25\%}\) |
| 9. New WACC | \({0.8(10.25\%)+0.2(5\%)(0.7)}\) \({=8.9\%}\) |
| 10. New value | \({40.8/(0.089-0.02)=\mathbf{591.30}}\) |

**The value falls by 608.96 − 591.30, about 17.7: less debt saves less tax. Borrowing more uses the same steps, and the value rises.**

- *With betas given, use \(\beta_A\) and the CAPM. Averaging costs (financing box) differs here, because \(r_D=5\%\) is above \(r_f=4\%\) although \(\beta_D=0\). Use 5% in the WACC.* No betas? Average. If \(\beta_D\) is not 0, use the full beta formulas (Betas box).

## Recipe: discount rate from comparable firms

**When to use it.** The project is in another business, so the firm's own beta and WACC are wrong for it. Use firms that do only that business (comparables).

**The idea.** Comparables' equity betas differ partly because of their debt. Their asset betas show the risk of the business alone, which your project shares. *Never average equity betas.*

> **Example.** The product line above is a new business for the firm, whose own WACC is 13%. Firms A and B do only this business. A has expected return 18.4% and \(D/V=0.5\); B has 11.4% and \(D/V=0.25\). \(r_f=3\%\), premium 7%. The project borrows at \(D/E=0.5\) and \(r_D=4\%\); tax is 25%. All debt has \(\beta_D=0\). Which rate fits the project, and what is the NPV?

| What you do | With the numbers |
|---|---|
| 1. Equity betas | \({\beta_E=(E[r]-r_f)/7\%}\): A \({(18.4-3)/7=2.2}\); B \({(11.4-3)/7=1.2}\) |
| 2. Remove **own** debt | \({\beta_A=\beta_E\,E/V}\): A \({0.5(2.2)=1.1}\); B \({0.75(1.2)=0.9}\) |
| 3. Average asset beta | \({(1.1+0.9)/2=1.0}\) |
| 4. Add **your** debt | \({\beta_E=\beta_A(1+D/E)}\) \({=1.0(1+0.5)=1.5}\) |
| 5. Cost of equity | \({r_E=3\%+1.5(7\%)=13.5\%}\) |
| 6. Weights | \({D/V=0.5/1.5=1/3}\), \({E/V=2/3}\) |
| 7. WACC | \({\tfrac23(13.5\%)+\tfrac13(4\%)(0.75)}\) \({=9\%+1\%=10\%}\) |

**At the right rate, 10%, the NPV is +7.53 (example above): build it.** At the firm's 13% the same steps give −3.31, a wrong reject: the project is safer than the firm.

## Startups: valuation and dilution

**When to use it.** A venture capitalist (VC) buys part of a young firm: what is it worth, and what do you keep?

- **Post-money** = pre-money (the value before the money comes in) + the investment \(I\). The VC's stake is \(I/\text{post}\), so \({\text{post}=I/\text{stake}}\) and \({\text{pre}=\text{post}-I}\).
- **Dilution multiplies.** Each round you keep \(1-s\) of what you had (\(s\) = share sold).

> **Example.** You own all 4M shares. Offer 1: a VC pays 4M now for 40%. Offer 2: 1M now at pre-money 4M, then 3M next year at pre-money 12M. Which leaves you more?
> 1. Offer 1: post \(=4/0.4=10\)M, so pre \(=10-4=6\)M. You keep \(1-0.4=60\%\).
> 2. Offer 2, round 1: post \(=4+1=5\)M, so the VC gets \(1/5=20\%\). At pre-money ÷ shares \(=4\text{M}/4\text{M}=1.00\) a share, it gets 1M new shares, 5M in all.
> 3. Round 2: post \(=12+3=15\)M, stake \(3/15=20\%\). A share costs \(12\text{M}/5\text{M}=2.40\), so 3M buys \(3/2.4=1.25\)M shares.
> 4. You keep \(0.8\times0.8=64\%\), as \(4/6.25=0.64\).
>
> **Offer 2 leaves you 64%, not 60%.**

- **Staged financing:** the VC pays in rounds, each only if targets are met. Founders give up less, as later shares sell at a higher value (offer 2). The VC risks less at first, can stop if the firm fails, and steers it by the targets.


# Second half: portfolios, CAPM, forwards

## Variance, std dev and correlation

**The idea.** Variance and standard deviation say how far a return usually lands from its average. Correlation says whether two returns move together.

- **Average (expected return)** \({E[r]=\sum p\,r}\): each scenario's return times its probability \(p\), added up.
- **Variance** \({\sigma^2=\sum p\,(r-E[r])^2}\). **Standard deviation** is its square root, \({\sigma=\sqrt{\sigma^2}}\).
- **Covariance** \({\Cov_{12}=\sum p\,(r_1-E[r_1])(r_2-E[r_2])}\).
- **Correlation** \({\rho_{12}=\Cov_{12}/(\sigma_1\sigma_2)}\): the covariance rescaled to lie between −1 and +1.
- **From \(n\) past returns instead:** the average is \(\bar r=\sum r/n\). For variance and covariance, add up the same products without \(p\), then divide by \(n-1\): \({\sigma^2=\sum(r-\bar r)^2/(n-1)}\).

> **Question.** Boom (probability 0.5): stock 1 earns 15%, stock 2 earns 20%. Slow (0.3): −5%, 20%. Crash (0.2): −5%, −30%. Find each \(\sigma\) and the correlation.
> 1. Averages: \(0.5(15)+0.3(-5)+0.2(-5)=5\%\) and \(0.5(20)+0.3(20)+0.2(-30)=10\%\).
> 2. Distance from average: stock 1 \(+10,-10,-10\); stock 2 \(+10,+10,-40\).
> 3. Variances: \(0.5(0.1)^2+0.3(0.1)^2+0.2(0.1)^2=0.01\) and \(0.5(0.1)^2+0.3(0.1)^2+0.2(0.4)^2=0.04\). So **\(\sigma_1=10\%\), \(\sigma_2=20\%\)**.
> 4. Covariance: \(0.5(0.1)(0.1)+0.3(-0.1)(0.1)\) \(+0.2(-0.1)(-0.4)=0.01\). **Correlation: \({0.01/(0.1\times0.2)=0.5}\).**

## Portfolios of risky assets

**The idea.** Each firm's own news (a fire, a lawsuit) is offset by other firms' news, so in a big portfolio it averages out. News that hits all firms together (a recession) does not. So the whole market stays risky.

- **The words.** \(E[r]\) = expected return, the average return you expect. \(\sigma\) = standard deviation: how much the return swings (its risk). \(\rho\) = correlation of two returns, from −1 (always opposite) to +1 (always together). \(w_i\) = the share of your money in asset \(i\). The weights add up to 1. A negative weight is a short sale: you sell a share you borrowed.
- **Covariance** \({\Cov_{12}=\rho_{12}\,\sigma_1\,\sigma_2}\): how much two returns move together. *Work in decimals: \(\sigma=20\%\) is 0.20, so \(\sigma^2=0.04\), not 400.*
- **Portfolio return** \({E[r_P]=w_1E[r_1]+w_2E[r_2]}\): the weighted average of the returns.
- **Portfolio risk, two assets** \({\sigma_P^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\Cov_{12}}\). Take the square root to get \(\sigma_P\). With more assets, add \(w_i^2\sigma_i^2\) for every asset and \(2w_iw_j\Cov_{ij}\) for every pair.
- If \(\rho<1\) (weights positive), \(\sigma_P\) is below the weighted average of the \(\sigma\)'s: the gain from diversification. \(\rho=1\) gives no gain.
- **Lowest-risk mix (minimum-variance portfolio)** \({w_1=\dfrac{\sigma_2^2-\Cov_{12}}{\sigma_1^2+\sigma_2^2-2\Cov_{12}}}\) and \(w_2=1-w_1\).
- **Correlation −1.** The mix with \(w_1=\sigma_2/(\sigma_1+\sigma_2)\) has zero risk. So it must earn the risk-free rate \(r_f\). If it earned more, you could borrow at \(r_f\), buy it and keep the gap.
- **Dominated.** Drawn as \(E[r]\) against \(\sigma\), all mixes of two assets form a curve (figure after the recipe). A portfolio is dominated if another one has at least as much return and no more risk, and is better on one of the two. No one should hold it. So only the part of the curve **above** the lowest-risk mix is efficient (worth holding). The asset with the highest \(E[r]\) sits at the top of that part, so a bold investor may hold it alone.

## Adding the risk-free asset

**The idea.** The risk-free asset (T-bills) pays \(r_f\) for sure, so its \(\sigma\) is 0. Mixing a risky portfolio \(P\) with T-bills puts you on a straight line from \(r_f\) through \(P\). A steeper line gives more return per unit of risk.

- **Your mix** \({E[r]=r_f+w\,(E[r_P]-r_f)}\) and \({\sigma=w\,\sigma_P}\), with \(w\) in \(P\) and \(1-w\) in T-bills. In words: you earn \(r_f\) plus \(w\) times \(P\)'s extra return, with \(w\) times its risk. \(w>1\) means you borrow at \(r_f\) to buy more of \(P\).
- **Weight for a target return \(\mu\):** \({w=(\mu-r_f)/(E[r_P]-r_f)}\); for a target risk, \({w=\sigma_{target}/\sigma_P}\).
- **Sharpe ratio** \({SR=(E[r_P]-r_f)/\sigma_P}\): extra return per unit of risk, which is the slope of the line. Mixing with T-bills does not change it.
- **Which risky portfolio?** The one with the highest Sharpe ratio, called the tangency portfolio \(T\). *Not the one with the highest return or the lowest \(\sigma\).* How cautious you are changes only the split between \(T\) and T-bills, never the mix inside \(T\).
- **Tangency mix of two risky assets.** Write \(e_i=E[r_i]-r_f\), asset \(i\)'s extra return over T-bills. Then \({w_1=\dfrac{e_1\sigma_2^2-e_2\Cov_{12}}{e_1\sigma_2^2+e_2\sigma_1^2-(e_1+e_2)\Cov_{12}}}\) and \(w_2=1-w_1\).
- **"Formulate the best mix"** (no need to solve it): pick the \(w\) that gives the mix the largest Sharpe ratio, \(\max_{w}\ \dfrac{w\,E[r_1]+(1-w)E[r_2]-r_f}{\sqrt{w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\rho\,\sigma_1\sigma_2}}\). The top is the mix's extra return, the bottom its \(\sigma\).
- **Reading \(T\) off a figure.** If you get a figure, not numbers, find \(T\), where the straight line from \(r_f\) touches the curve. Read \(\sigma_T\) and \(E[r_T]\) off the two axes, then use the mix formulas.
- **Does a new asset help?** Adding an asset never hurts, because you can still hold the old mix. A small slice raises your Sharpe ratio if the asset's own \(SR\) is above \(\rho\times\) your portfolio's \(SR\) (\(\rho\) = their correlation). So with \(\rho=0\), any asset with \(E[r]>r_f\) helps, however risky it is.

## Recipe: two stocks and T-bills, from start to finish

**When to use it.** Two stocks and T-bills: "which stock?", "risk of the mix?", "best mix?", "dominated?", "target", "cannot borrow", "correlation −1".

> **Question.** \(r_f=1\%\). Stock A: \(E[r]=8\%\), \(\sigma=10\%\). Stock B: \(E[r]=12\%\), \(\sigma=20\%\). Correlation 0.25. (a) Which one stock goes best with T-bills? (b) Return, risk and Sharpe ratio of 75% A, 25% B. (c) Would you hold only A, or only B? (d) The best mix. (e) With T-bills, earn 5%, or take at most 4% risk. (f) Take 20% risk without borrowing. (g) And with correlation −1?

| What you do | With the numbers |
|---|---|
| 1. (a) Sharpe ratios | A \((8-1)/10=0.70\); B \((12-1)/20=0.55\): **take A** |
| 2. (b) Covariance | \(0.25(0.10)(0.20)=0.005\) |
| 3. Variance, then \(\sigma\) | \(0.75^2(0.01)+0.25^2(0.04)\) \(+2(0.75)(0.25)(0.005)=0.01\), so \({\sigma=\sqrt{0.01}=10\%}\) |
| 4. Return, Sharpe ratio | \(0.75(8)+0.25(12)=9\%\); Sharpe ratio \((9-1)/10=0.80\), above both stocks |
| 5. (c) Mix against A | same 10% risk, 9% instead of 8%: **A alone is dominated**. B alone is not: no mix earns more |
| 6. (d) Tangency, \(e_A=8-1\), \(e_B=12-1\) | top \(0.07(0.04)-0.11(0.005)=0.00225\); bottom \({0.07(0.04)+0.11(0.01)}\) \({-(0.07+0.11)(0.005)=0.003}\); \({w_A=0.00225/0.003=75\%}\): (b) is \(T\) |
| 7. (e) Target 5%, or 4% risk | \(w=(5-1)/(9-1)=0.5\), so \({\sigma=0.5(10)=5\%}\). Or \(w=4/10=0.4\), so \({E[r]=1+0.4(9-1)=4.2\%}\) |
| 8. (f) 20% risk | on the line \(w=20/10=2\) needs borrowing. On the curve, 20% risk is B alone: **100% B, 12%** |
| 9. (g) \(\rho=-1\) | \(w_A=\tfrac{20}{10+20}=\tfrac23\) has zero risk, earns \(\tfrac23(8)+\tfrac13(12)=9.33\%\). With no arbitrage \(r_f\) must be 9.33%, not 1% |

**B has the lower Sharpe ratio, yet it lifts the best one from 0.70 to 0.80**, as the rule above predicts: \({0.55>0.25\times0.70=0.175}\).

- **If you may lend but not borrow:** for risk up to \(\sigma_T\), hold \(T\) plus T-bills on the line, with \(w=\sigma_{target}/\sigma_T\). For more risk you cannot go up the line, so move along the **curve** above \(T\). There you hold 100% risky assets, in a mix riskier than \(T\), with a lower Sharpe ratio (the red path in the figure).
<figure class="csf"><svg viewBox="0 6 240 106" role="img" aria-label="Expected return against risk for the two-stock example: the curve of stock mixes, the line from the risk-free rate to T, and the path an investor who may not borrow follows">
<path class="ax" d="M22 8 V100 H234 M117 100 v2 M212 100 v2"/>
<text x="117" y="109" text-anchor="middle">10</text><text x="212" y="109" text-anchor="middle">20</text><text x="165" y="109" text-anchor="middle">risk σ, % →</text><text x="26" y="13">E[r] %</text>
<path class="nvl" d="M117 48 L115.1 46.7 L114.1 45.4 L114.1 44.1 L115.1 42.8 L117 41.5 L119.8 40.2 L123.4 38.9 L127.8 37.6 L132.8 36.3 L138.4 35 L144.4 33.7 L150.9 32.4 L157.7 31.1 L164.8 29.8 L172.2 28.5 L179.8 27.2 L187.6 25.9 L195.6 24.6 L203.7 23.3 L212 22"/><text class="nv" x="236" y="41" text-anchor="end">stock mixes</text>
<path class="ds" d="M117 41.5 L164.5 15.5"/><text x="166.5" y="15">borrowing</text>
<path class="rd" d="M22 93.5 L117 41.5 L117 41.5 L119.8 40.2 L123.4 38.9 L127.8 37.6 L132.8 36.3 L138.4 35 L144.4 33.7 L150.9 32.4 L157.7 31.1 L164.8 29.8 L172.2 28.5 L179.8 27.2 L187.6 25.9 L195.6 24.6 L203.7 23.3 L212 22"/>
<text x="4" y="95.5">r<tspan dy="1.5" class="sb">f</tspan><tspan dy="-1.5"> 1</tspan></text>
<text class="rdt" x="27" y="87.8" transform="rotate(-28.7 27 87.8)">Sharpe 0.8</text>
<circle cx="117" cy="41.5" r="2.2"/><text x="113" y="37" text-anchor="end">T: 75% A, 9%</text>
<circle cx="117" cy="48" r="1.8"/><text x="121" y="60">A: 8%, dominated</text>
<circle cx="212" cy="22" r="1.8"/><text x="212" y="31" text-anchor="middle">B: 12%</text>
<circle class="rdf" cx="60" cy="72.7" r="1.5"/><text class="rdt" x="64" y="81">4% risk: 40% T</text>
<text class="rdt" x="128" y="47">no borrowing: T to B</text>
</svg></figure>

## CAPM

**The idea.** Everyone holds the same best portfolio \(T\) plus T-bills. Together they own every stock, so \(T\) must be the whole market \(M\). A stock is then paid only for the risk it adds to the market, which beta measures. Use the CAPM return as the discount rate (cost of capital).

- **Beta (\(\beta\))** \({\beta_i=\Cov(r_i,r_M)/\sigma_M^2}\), the same as \({\beta_i=\rho_{iM}\,\sigma_i/\sigma_M}\). It says how much the stock moves when the market moves 1%. The market has \(\beta=1\), T-bills \(\beta=0\).
- **Security market line (SML), every asset:** \({E[r_i]=r_f+\beta_i\,(E[r_M]-r_f)}\). The bracket is the market risk premium, the market's extra return over T-bills. *Check whether the question gives \(E[r_M]\) or the premium: \(E[r_M]=10\%\) with \(r_f=2\%\) is a premium of 8%, not 10%.*
- **Portfolio beta** \({\beta_P=\sum_i w_i\,\beta_i}\), the weighted average. T-bills count with \(\beta=0\): 60% in a stock and 40% in T-bills gives \(0.6\beta\). A short position counts with \(-\beta\).
- **Price today** \({P_0=E[P_1+Div_1]/(1+E[r_i])}\): next year's expected price plus dividend, discounted at the SML return. Example: \(\beta=0.4\), \(r_f=5\%\), premium 6% give \(E[r]=5+0.4(6)=7.4\%\), so 150 next year is worth **\(150/1.074=139.66\)** today.
- **Capital market line (CML), only for a mix of \(M\) and T-bills:** \({E[r]=r_f+\sigma\,(E[r_M]-r_f)/\sigma_M}\). Such a mix holds \(w\) in \(M\). So its \(\beta=w(1)+(1-w)(0)=w\), its \(\sigma=w\,\sigma_M\), and its correlation with \(M\) is 1.

## Alpha, the two kinds of risk, and the CAPM check

- **Alpha** \({\alpha_i=E[r_i]-\big[r_f+\beta_i(E[r_M]-r_f)\big]}\): the expected return minus what the SML asks for. The CAPM says \(\alpha=0\) for every asset. \(\alpha>0\) puts the stock above the line: it is underpriced, or it carries a risk the CAPM misses, or its past return was luck. In a regression of the stock's extra return on the market's, \(\beta\) is the slope and \(\alpha\) the intercept.
- **Why only \(\beta\) is paid.** Firm-specific risk cancels out in a big portfolio at no cost, so no one pays you to carry it. What is left is each stock's share of market risk, and \(\beta\) measures it. So a stock with a higher \(\sigma\) can have a lower expected return.
- **Total risk** \({\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_\varepsilon^2}\): the market (systematic) part plus the firm-specific (idiosyncratic) part \(\sigma_\varepsilon\). So \({\sigma_\varepsilon=\sqrt{\sigma_i^2-\beta_i^2\sigma_M^2}}\). *Subtract variances, not \(\sigma\)'s: \(\sigma_i-\beta_i\sigma_M\) is wrong.*

> **Question.** \(r_f=2\%\); the market earns 10% with \(\sigma_M=20\%\), so its premium is \(10-2=8\%\) and its Sharpe ratio \(8/20=0.40\). Rocket fund: 17%, \(\sigma=50\%\), correlation with the market 0.8. Steady fund: 8%, \(\sigma=10\%\), correlation 0.6. Bear fund: per 100 of your money it sells 100 of the market short and holds 200 in T-bills. So it earns \(2(2)-10=-6\%\), with \(\sigma=20\%\) and \(\beta=-1\). Judge each fund.

The extra returns are 15, 6 and −8. SML return: \(2+\beta(8)\).

| Fund | Sharpe | Beta | SML | Alpha |
|---|---|---|---|---|
| Rocket | \(\tfrac{15}{50}=0.30\) | \(\tfrac{0.8(50)}{20}=2\) | 18% | \(-1\%\) |
| Steady | \(\tfrac{6}{10}=0.60\) | \(\tfrac{0.6(10)}{20}=0.3\) | 4.4% | \(+3.6\%\) |
| Bear | \(-\tfrac{8}{20}=-0.40\) | \(-1\) | \(-6\%\) | 0 |

**Rocket earned most, but 1% less than its beta asks. Steady beat the line by 3.6%.** Steady's Sharpe ratio 0.60 beats the market's 0.40, which the CAPM forbids; for a past average it can be luck. **Bear expects −6%, below \(r_f\), yet is fairly priced:** it pays off in a crash, like insurance.

<figure class="csf"><svg viewBox="0 4 240 68" role="img" aria-label="Security market line with the three funds of the example: Steady above it, Rocket below it, Bear on it below the risk-free rate">
<path class="ax" d="M12 52 H234 M100 71 V6"/>
<text x="234" y="60" text-anchor="end">beta β →</text><text x="104" y="11">E[r] %</text>
<path class="nvl" d="M51.7 66.4 L192.4 12.8"/>
<circle cx="100" cy="48" r="1.8"/><text x="96" y="47" text-anchor="end">r<tspan dy="1.5" class="sb">f</tspan><tspan dy="-1.5"> 2%</tspan></text>
<circle cx="142" cy="32" r="2.2"/><text x="146" y="39">M: β 1, 10%</text>
<circle class="rdf" cx="112.6" cy="36" r="2"/><text class="rdt" x="96" y="37" text-anchor="end">Steady: above, α +3.6</text>
<circle class="rdf" cx="184" cy="18" r="2"/><text class="rdt" x="188" y="25">Rocket: α −1</text>
<circle cx="58" cy="64" r="2"/><text x="50" y="71" text-anchor="end">Bear: −6%</text>
<text class="nv" x="156" y="21" text-anchor="end">SML: slope 8</text>
</svg></figure>

**Is a table of returns consistent with the CAPM?**

- **Betas given:** \((E[r_i]-r_f)/\beta_i\) must be the same (the premium) for every asset: all lie on one line through \(r_f\).
- **\(\sigma\)'s given:** compute each Sharpe ratio. None may beat the market's, because the market is \(T\), the portfolio with the highest Sharpe ratio.
- A single stock sits **on** the SML but **below** the CML. Its \(\sigma\) includes firm-specific risk, which earns nothing.

## Recipe: the SML from two stocks

**When to use it.** Two stocks are given with \(E[r]\), \(\sigma\) and correlation with the market. Find \(r_f\) or \(E[r_M]\). Every stock lies on the SML, and two points fix a line.

> **Question.** The market's \(\sigma\) is 20%. Stock 1: \(E[r]=5\%\), \(\sigma=40\%\), correlation with the market 0.25. Stock 2: \(E[r]=9.5\%\), \(\sigma=50\%\), correlation 0.5. Find \(r_f\) and \(E[r_M]\).

| What you do | With the numbers |
|---|---|
| 1. Beta of each stock, \(\beta=\rho\,\sigma_i/\sigma_M\) | \(0.25(40)/20=0.5\); \(0.5(50)/20=1.25\) |
| 2. Premium = slope = rise over run | \((9.5-5)/(1.25-0.5)\) \(=4.5/0.75=6\%\) |
| 3. \(r_f\) = the line at \(\beta=0\): \(E[r_1]-\beta_1\times\) premium | \(5-0.5(6)=2\%\) |
| 4. \(E[r_M]=r_f+\) premium; check stock 2 | \(2+6=8\%\); \(2+1.25(6)=9.5\%\), as given |

**\(r_f=2\%\) and \(E[r_M]=8\%\).**

- **If \(r_f\) is given,** one stock is enough: premium \(=(E[r_1]-r_f)/\beta_1\). Here \((5-2)/0.5=6\%\).
- **If \(E[r_M]\) is given but not \(r_f\),** one stock gives \({r_f=(E[r_1]-\beta_1E[r_M])/(1-\beta_1)}\).

## Forwards and futures

**The idea.** A forward is a deal made today to buy or sell an asset at a later date \(T\), at a price \(F\) fixed today. No money changes hands until \(T\). **Futures** are forwards traded on an exchange and settled daily, so there is almost no default risk. Use the same price formula.

- **Payoff at \(T\):** the buyer (long) gets \(S_T-F\); the seller (short) gets \(F-S_T\). \(S_T\) is the asset's price at \(T\).
- **Forward price** \({F=S_0\,(1+r_f)^T}\), with \(S_0\) the price today, \(T\) in years, no dividends or storage costs. Why: buying it now with borrowed money also gets it to you at \(T\), for \(S_0(1+r_f)^T\).
- *\(F\) is not a forecast of \(S_T\). What people expect is already in today's price \(S_0\).*

| If \(F>S_0(1+r_f)^T\) | Today | At \(T\) |
|---|---|---|
| Sell forward | 0 | \(F-S_T\) |
| Borrow \(S_0\) | \(+S_0\) | \(-S_0(1+r_f)^T\) |
| Buy the asset | \(-S_0\) | \(+S_T\) |
| **Total** | **0** | \(F-S_0(1+r_f)^T>0\) |

> **Question.** A share costs 400 and pays no dividend; \(r_f=5\%\) a year. Analysts expect 480 in two years. What is the two-year forward price, and what do you do if it is quoted at 450, or at 430?
> 1. \(F=400(1.05)^2=441\). The 480 plays no part.
> 2. At 450 (too high): borrow 400, buy the share and sell it forward. In two years deliver it for 450 and repay 441: **+9, no risk.**
> 3. At 430 (too low), reverse each line: sell the share short for 400, lend that and buy forward. In two years collect 441, buy the share at 430 and return it: **+11.**



# Second half: hedging and options

## Calls and puts

**The idea.** An option is a right, but not a duty, to trade a share at a fixed price \(K\) (the strike) on a fixed date \(T\). You pay for the right today; that price is the premium. You use (exercise) the right only when it helps you, so an option never pays less than 0.

- **Call** (the right to buy at \(K\)): payoff \({\max(S_T-K,\,0)}\), where \(S_T\) is the share price at \(T\). If the share ends above \(K\), you buy at \(K\) and gain the difference.
- **Put** (the right to sell at \(K\)): payoff \({\max(K-S_T,\,0)}\). It pays when the share ends below \(K\).
- **Profit** = payoff − premium. The seller (writer) gets the premium now and pays the payoff later: the buyer's line turned upside down.
- **Break-even** (profit 0): call \(S_T=K+C\) and put \(S_T=K-P\), where \(C\) and \(P\) are the premiums.
- **In the money** = using it now would pay. **European** options are used only at \(T\), **American** ones at any time.

> **Example.** Strike 100, premium 10, no interest. A call pays 20 at \(S_T=120\): profit \(20-10=10\). At 90 it pays 0: profit −10. A put at \(S_T=70\) pays 30, profit +20. Break-even: call \(100+10=110\), put \(100-10=90\).

In the pictures \(S_T\) runs across, the payoff runs up, and dashed = 0.

<figure class="csf"><svg viewBox="0 0 240 46" role="img" aria-label="Payoff shapes: buy call, buy put, sell call, sell put">
<g transform="translate(4 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M2 24 H26 L46 4"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy call</text></g>
<g transform="translate(63 0)"><path class="ds" d="M2 24 H52 M26 21 V27"/><path class="nvl" d="M6 4 L26 24 H50"/><text x="26" y="33" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">buy put</text></g>
<g transform="translate(122 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M2 10 H26 L46 30"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell call</text></g>
<g transform="translate(181 0)"><path class="ds" d="M2 10 H52 M26 7 V13"/><path class="rd" d="M6 30 L26 10 H50"/><text x="26" y="5" text-anchor="middle" class="sm">K</text><text x="27" y="43" text-anchor="middle">sell put</text></g>
</svg></figure>

## Option strategies (several options at once)

**When to use it.** The question names a mix (spread, straddle, collar; butterfly = buy calls at \(K_1\) and \(K_3\), sell two at \(K_2\)) and wants its payoff, or shows a chart and asks which options make it.

**The idea.** Your payoff at \(T\) is the sum of the payoffs of all the pieces. Each piece is straight lines that bend only at its strike, so the total is too.

**How to draw any mix.**
1. Take \(S_T=0\), every strike, and one price above the highest strike.
2. At each price, add up what every piece pays: + if bought, − if sold. A share pays \(S_T\).
3. Join the dots. For profit, move the line down by the net cost (premiums paid − received).

- **Slope** = how much the payoff rises when \(S_T\) rises by 1. Left to right, the line bends **up** by 1 at a strike for each option bought there, **down** by 1 for each one sold.
- **Reading a chart backwards.** Find a flat stretch (in a V, its tip). Its height is cash you hold. Bends on its right are calls, bends on its left are puts. The line bends up = bought, down = sold. Then check a few prices. If the gap grows 1 for 1 with \(S_T\), add a share.

> **Example: read a chart (a long iron condor).** The payoff is 10 up to 80, falls to 0 at 90, is 0 up to 110, rises to 10 at 120 and stays 10. Puts at 90 and 80 cost 4 and 2; calls at 110 and 120 cost 5 and 2. Which options make it, and when do you profit?

| What you do | With the numbers |
|---|---|
| 1. Flat at 0 from 90 to 110; puts on its left | down at 80: **sell put 80**; up at 90: **buy put 90** |
| 2. Calls on its right | up at 110: **buy call 110**; down at 120: **sell call 120** |
| 3. Check at 70 | put 90 pays 20, sold put 80 costs 10: \(20-10=10\) |
| 4. Net cost | paid − received: \(4+5-2-2=5\) |
| 5. Profit = payoff − 5 | \(+5\) outside 80 to 120, \(-5\) from 90 to 110, 0 at 85 and 115 (payoff 5) |

**You win 5 if the share moves far either way and lose 5 if it stays near 100.**

<figure class="csf"><svg viewBox="0 0 240 84" role="img" aria-label="Four-strike payoff: 10 up to 80, falling to 0 at 90, 0 up to 110, rising to 10 at 120. The profit line is 5 lower and is zero at 85 and 115">
<text class="nv" x="84" y="7">navy: payoff</text><text class="rdt" x="84" y="15">red: profit = payoff − 5</text>
<path class="ax" d="M20 46 H226"/><path class="rd" d="M20 28 L72 28 L98 64 L150 64 L176 28 L228 28"/><path class="nvl" d="M20 10 L72 10 L98 46 L150 46 L176 10 L228 10"/>
<text class="nv" x="22" y="8">10</text><text class="rdt" x="124" y="62" text-anchor="middle">−5</text>
<text x="72" y="73" text-anchor="middle">80</text><text x="80" y="53" text-anchor="end" class="rdt">85</text><text x="98" y="73" text-anchor="middle">90</text><text x="150" y="73" text-anchor="middle">110</text><text x="166" y="53" class="rdt">115</text><text x="176" y="73" text-anchor="middle">120</text><text x="236" y="49" text-anchor="end">S<tspan dy="1.5" class="sb">T</tspan></text>
<text x="85" y="82" text-anchor="middle">puts: sell 80, buy 90</text><text x="163" y="82" text-anchor="middle">calls: buy 110, sell 120</text>
</svg></figure>

- **Six common mixes** (strikes \(K_1<K_2\); dashed = share alone, or 0). A protective put never ends below \(K\), or \(K-P\) after the premium. A straddle is a bet on a big move either way: a V with its tip at \(K\) means a call and a put bought at that strike. Its break-even is \({K\pm(C+P)}\).

<figure class="csf"><svg viewBox="0 0 240 91" role="img" aria-label="Payoff shapes of six combinations">
<g transform="translate(1 0)"><path class="ds" d="M16 27 L43 0"/><path class="nvl" d="M10 19 H24 L43 0"/><text x="39" y="36" text-anchor="middle">Protective put</text><text x="39" y="43" text-anchor="middle" class="sm">share + put: floor at K</text></g>
<g transform="translate(81 0)"><path class="ds" d="M32 11 L43 0"/><path class="nvl" d="M16 27 L32 11 H62"/><text x="39" y="36" text-anchor="middle">Covered call</text><text x="39" y="43" text-anchor="middle" class="sm">share − call: capped at K</text></g>
<g transform="translate(161 0)"><path class="ds" d="M17 29 L46 0"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Collar</text><text x="39" y="43" text-anchor="middle" class="sm">share + put K₁ − call K₂</text></g>
<g transform="translate(1 46)"><path class="ds" d="M8 22 H66"/><path class="nvl" d="M10 22 H24 L40 6 H62"/><text x="39" y="36" text-anchor="middle">Bull spread</text><text x="39" y="43" text-anchor="middle" class="sm">buy call K₁, sell call K₂</text></g>
<g transform="translate(81 46)"><path class="ds" d="M8 6 H66"/><path class="nvl" d="M10 6 H24 L40 22 H62"/><text x="39" y="36" text-anchor="middle">Bear spread</text><text x="39" y="43" text-anchor="middle" class="sm">sell call K₁, buy call K₂</text></g>
<g transform="translate(161 46)"><path class="ds" d="M8 24 H66"/><path class="nvl" d="M17 2 L39 24 L61 2"/><text x="39" y="36" text-anchor="middle">Straddle</text><text x="39" y="43" text-anchor="middle" class="sm">buy call + put, same K</text></g>
</svg></figure>

## Hedging: why, and which way

**The idea.** A hedge is a position that gains when your business loses, so your total moves less. In perfect markets it adds no value, because investors can spread risk themselves. It adds value when risk is costly: it avoids near-bankruptcy costs, keeps cash for good projects, and protects owners who cannot spread their risk. The aim is not the least risk. Remove the risks that are costly and that you have no edge in (fuel prices for an airline). Keep the risks that are your business, where you expect to earn.

- **First ask: do you gain or lose when the price rises?** A producer (farmer, oil firm, mine) gains, so it fears a fall. A buyer (an airline buying fuel) loses, so it fears a rise.
- A forward or futures contract (page 3) fixes the price today, for free. It removes bad and good outcomes alike. An option removes only the bad ones, for the premium.

| You are… | You fear | Fix the price | Keep the upside |
|---|---|---|---|
| Producer | a fall | sell forward | buy a put |
| Buyer | a rise | buy forward | buy a call |

- **Collar** (cheaper, strikes \(K_1<K_2\)): a producer buys a put at \(K_1\) and sells a call at \(K_2\), as in the example below. A buyer buys a call at \(K_2\) and sells a put at \(K_1\).

> **Example: lose at most 10%.** You hold a share at 200. Limit the loss to 10% but keep all the upside. **Buy one put with strike \(0.9\times200=180\).** Below 180 the put pays the gap, so you end with \(\max(S_T,180)\). With a premium of 6, the worst is \(180-6=174\). To pay for the put, also sell a call at 220 for 5 (a collar): you end between 180 and 220, and the net cost is \(6-5=1\).

- *Selling a call (producer) or a put (buyer) is not a hedge. It cushions bad outcomes only by the premium and gives away the good ones.*

> **Question.** A wheat farm will sell its crop in three months. It can sell forward at 6 a bushel, or buy a put with strike 6 for 0.5. Someone suggests instead: sell a call at 6 for 0.5 and buy a call at 7 for 0.2. Draw the revenue per bushel for each, and compare at prices 4 and 8.

| What you do | With the numbers |
|---|---|
| 1. Crop + forward | \(S_T+(6-S_T)=\) **6 at every price** |
| 2. Crop + put − 0.5 | \(\max(S_T,6)-0.5\): \(6-0.5=5.5\) at 4, \(8-0.5=7.5\) at 8 |
| 3. Which wins? | equal where \(S_T-0.5=6\): forward better below 6.5, put above |
| 4. Crop + two calls; \(0.5-0.2=0.3\) received | \(S_T-\max(S_T-6,0)+\max(S_T-7,0)+0.3\): 4.3 at 4; 6.3 from 6 to 7; \(8-2+1+0.3=7.3\) at 8 |
| 5. Hedge? | at low prices only 0.3 above the crop alone: **not a hedge** |

<figure class="csf"><svg viewBox="0 0 240 92" role="img" aria-label="Wheat farm revenue per bushel against the price: unhedged, forward at 6, put at 6 net of its cost, and the two calls">
<path class="ax" d="M30 4 V80 H232"/>
<g class="ax"><line x1="62" y1="78" x2="62" y2="82"/><line x1="126" y1="78" x2="126" y2="82"/><line x1="190" y1="78" x2="190" y2="82"/></g>
<text x="62" y="89" text-anchor="middle">4</text><text x="126" y="89" text-anchor="middle">6</text><text x="190" y="89" text-anchor="middle">8</text><text x="236" y="89" text-anchor="end">price at T →</text>
<text x="2" y="8">revenue</text>
<path class="ds" d="M30 80 L222 8"/><text x="212.4" y="7.6" text-anchor="end">unhedged</text>
<path class="nvl" d="M30 44 L222 44"/><text class="nv" x="34" y="41">forward: 6</text>
<path class="nvl" stroke-dasharray="3 1.5" d="M30 50 L126 50 L222 14"/><text class="nv" x="132.4" y="58">dashed: put, floor 5.5</text>
<path class="rd" d="M30 76.4 L126 40.4 L158 40.4 L222 16.4"/><text class="rdt" x="34" y="16">red: the two calls, not a hedge</text>
</svg></figure>

- **For a buyer the signs flip:** cost = \(S_T\) − what bought options pay + what sold ones pay + net premium paid. A real hedge puts a ceiling on that cost.

## Pricing on a tree: copy the option

**When to use it.** A tree of share prices and an option: "price it", "replicate it", "the seller's hedge", "exercise early?".

**The idea.** Build a copy: \(a\) shares plus \(b\) dollars in the risk-free asset that pays what the option pays one step later, up or down. Two things that always pay the same must cost the same today, or you could sell the dear one, buy the cheap one and keep the difference. So the option is worth what the copy costs.

- **Equations** (up, then down): \({a\,S_{up}+b\,(1+r_f)=C_{up}}\) and \({a\,S_{down}+b\,(1+r_f)=C_{down}}\). \(S\) = share price, \(C\) = option value (at the end, its payoff), \(r_f\) = risk-free rate for one step (yearly rate, steps of \(\Delta t\) years: use \((1+r_f)^{\Delta t}\)).
- **Solve:** \(a=\dfrac{C_{up}-C_{down}}{S_{up}-S_{down}}\), then \(b=\dfrac{C_{up}-a\,S_{up}}{1+r_f}\). **Value now:** \({C_{now}=a\,S_{now}+b}\). *No \((1+r_f)\) on \(b\) here: \(b\) is already today's money.*
- **Sign check.** Call: \(a\) between 0 and 1, \(b<0\) (you borrow). Put: \(a\) between −1 and 0, \(b>0\) (you sell borrowed shares and lend). The real chance of going up and the share's expected return are never used, so a faster-rising share does not make its call worth more.
- **If you sold the option, hold the copy:** buy \(a\) shares and put \(b\) in the risk-free asset (negative = sell short or borrow). It pays exactly what you owe in every state, so you carry no risk.
- **American put: use it early?** At each node compare using it now, \(K-S\), with keeping it, the copy's value. The option is worth the larger one.

> **Question (one step).** A share is 100 and will be 120 or 80. A put has strike 115; \(r_f=5\%\) per step. (a) What is it worth, by a copy? (b) How does the seller of the put hedge? (c) If it is American, should you use it now?

| What you do | With the numbers |
|---|---|
| 1. Payoffs | \(\max(115-120,0)=0\); \(115-80=35\) |
| 2. Shares \(a\) | \((0-35)/(120-80)=-0.875\) |
| 3. Bonds \(b\) | \((0+0.875\times120)/1.05=100\) |
| 4. Value now | \(-0.875\times100+100=\mathbf{12.5}\) |
| 5. (b) Seller's hedge = hold the copy | short 0.875 shares (+87.5), lend 100: up \(-105+105=0\), down \(-70+105=35\), as owed |
| 6. (c) Use now? | \(115-100=15>12.5\): **use it now** |

**The put is worth 12.5 if European; the American one is used at once and is worth 15.**

> **Question (two steps).** A share is 100 and goes to 120 or 80. From 120 it goes to 140 or 105; from 80 to 100 or 60. A call has strike 100; \(r_f=5\%\) per step. What is it worth? Work from the end back.

| What you do | With the numbers |
|---|---|
| 1. End payoffs | uu (up, up) 140: 40; ud 105: 5; du 100: 0; dd 60: 0 |
| 2. Up node; value at 120 | \({140a+1.05b=40}\), \({105a+1.05b=5}\): \({a=1,\ b=-95.24}\); \({C_{up}=120-95.24=24.76}\) |
| 3. Down node | both ends pay 0, so \(C_{down}=0\) |
| 4. Today, from 24.76 and 0 | \({120a+1.05b=24.76}\), \({80a+1.05b=0}\): \({a=0.61905}\), \({b=-47.166}\); value \({100a+b=\mathbf{14.74}}\) |

<figure class="csf"><svg viewBox="0 0 240 92" role="img" aria-label="Two-step tree with four separate paths, solved from right to left">
<g class="ax"><path d="M34 50 L84 26 M34 50 L84 74 M110 26 L160 10 M110 26 L160 38 M110 74 L160 62 M110 74 L160 88"/></g>
<text x="2" y="48">S₀ = 100</text><text class="nv" x="2" y="57">C₀ = 14.74</text>
<text x="86" y="22">120</text><text class="nv" x="80" y="36">C = 24.76</text>
<text x="88" y="70">80</text><text class="nv" x="86" y="84">C = 0</text>
<text x="163" y="12">uu: 140 → pays 40</text><text x="163" y="40">ud: 105 → 5</text><text x="163" y="64">du: 100 → 0</text><text x="163" y="90">dd: 60 → 0</text>
<text x="238" y="26" text-anchor="end">row 1</text>
<text x="120" y="54" text-anchor="middle">rows 2–3</text>
<text x="4" y="70">row 4</text>
</svg></figure>

> **An American put on the same tree** (strike 100). Only dd pays: \(100-60=40\). At the down node the copy has \(a=\tfrac{0-40}{100-60}=-1\) and \(b=\tfrac{0+100}{1.05}=95.24\), so it is worth \(-80+95.24=15.24\). Using the put there pays \(100-80=20\), more, so the node is worth 20. Today the up node is worth 0: \(a=\tfrac{0-20}{120-80}=-0.5\), \(b=\tfrac{0+60}{1.05}=57.14\), so **the put is worth \(-50+57.14=7.14\)**.

- *Solve each node on its own: the moves differ (120 goes to 140 or 105, but 80 goes to 100 or 60).*
- **Check with \(q\)** (risk-neutral probability, not the real one): \(q=\dfrac{S_{now}(1+r_f)-S_{down}}{S_{up}-S_{down}}\), value \(=\dfrac{q\,C_{up}+(1-q)\,C_{down}}{1+r_f}\). Up node \(q=\tfrac{120\times1.05-105}{140-105}=0.6\); today \(q=\tfrac{100\times1.05-80}{120-80}=0.625\). They give 24.76 and 14.74 again. *One \(q=0.625\) everywhere gives 15.24: wrong.*

## Option facts

- **Put–call parity** (same \(K\) and \(T\)): \({C+\dfrac{K}{(1+r_f)^T}=P+S_0}\). Both sides pay the larger of \(S_T\) and \(K\) at the end, so they must cost the same today. *Use \(PV(K)=K/(1+r_f)^T\), not \(K\).* Example: the one-step put at 115 gives the call at 115: \(C=P+S_0-PV(K)\) \({=12.5+100-115/1.05=2.98}\).
- **If parity fails,** sell the dear side and buy the cheap side. Say \(C+PV(K)\) costs more: sell the call, borrow \(PV(K)\), buy the put and the share. You keep the difference today, and everything cancels at \(T\).

| When this rises | Call | Put |
|---|---|---|
| Share price \(S\) | up | down |
| Strike \(K\) | down | up |
| Volatility \(\sigma\) (swings) | up | up |
| Interest rate \(r_f\) | up | down |
| Time to expiry \(T\) | up | usually up |

- Bigger swings help both, because the payoff cannot fall below 0. The \(\sigma\) that counts is the **total** one: more firm-specific risk also raises calls and puts, though the CAPM pays nothing for it. A higher \(r_f\) lowers \(PV(K)\): good for a call (you pay \(K\)), bad for a put (you receive \(K\)).
- **American:** a call on a share with no dividends is never used early (keeping it is worth more), but a put may be.
- **Shares and debt are options.** The firm's assets are worth \(V\) at \(T\) and it owes \(D\). Shareholders get \({\max(V-D,0)}\), because if \(V<D\) they walk away: a call on \(V\) with strike \(D\). Lenders get \(\min(V,D)\): safe debt minus a put on \(V\) with strike \(D\). So risky debt is worth less than safe debt by that put's value.


