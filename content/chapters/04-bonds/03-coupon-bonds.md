---
title: 'Coupon Bonds: Pricing by Replication'
summary: 'A coupon bond is a bundle of zero-coupon bonds, so by no-arbitrage it costs the same as the bundle. The same logic run backwards extracts spot rates from coupon-bond prices and exposes arbitrage.'
slides: 'L5 s.14–23; L8 s.29; Recitation W5 Q2; PS2 P2 and bonus'
minutes: 24
---

::: motivation
Most bonds pay coupons. A 3-year Treasury note with a 6% coupon pays $60, $60 and $1,060. You know how to value one
risk-free dollar at each date: that is what the zero-coupon prices of the [previous section](/ch/bonds/zero-coupon/)
tell you. The question is how to put the pieces together, and what happens if the market price of the note differs
from the value of its pieces. The answer is the most important idea of the bond lectures: **a coupon bond is a
bundle of zero-coupon bonds**, and no-arbitrage forces its price to equal the cost of the bundle.
:::

## A coupon bond is a bundle of zeros

Take the lecture's example (L5 s.14, s.17): face value $1,000, 6% annual coupon, 3 years. Its cash flows are
$60, $60 and $60 + $1,000 = $1,060.

Now build the same cash flows from zero-coupon bonds (each paying $1 at its maturity), like assembling Lego bricks
(L5 s.18):

| Position | Year 1 | Year 2 | Year 3 | Cost today |
|---|---:|---:|---:|---|
| 60 one-year ZCBs | 60 | | | \(60 \times P_1\) |
| 60 two-year ZCBs | | 60 | | \(60 \times P_2\) |
| 1,060 three-year ZCBs | | | 1,060 | \(1{,}060 \times P_3\) |
| **Portfolio of ZCBs** | **60** | **60** | **1,060** | \(60P_1 + 60P_2 + 1{,}060P_3\) |
| **The coupon bond** | **60** | **60** | **1,060** | \(P\) |

::: note A typo on L5 s.18
The top timeline on L5 s.18 shows coupons of $50, $50 and $50 + $1,000, but the bond is the 6% bond and the
replicating positions underneath are $60, $60 and $1,060. The $50 is a typo; the coupons are $60.
:::

The portfolio and the bond produce **identical cash flows on every date**. By the law of one price they must
cost the same today. That gives the pricing formula.

::: formula Price of a coupon bond (L5 s.19)
With zero-coupon prices \(P_t^{ZC}\) (per $1 face):
\[ P = C_1 P_1^{ZC} + C_2 P_2^{ZC} + \dots + C_{T-1} P_{T-1}^{ZC} + (C_T + F) P_T^{ZC} \]
Equivalently, with spot rates \(r_t\), discount **each** cash flow at the spot rate **for its own horizon**:
\[ P = \frac{C_1}{1+r_1} + \frac{C_2}{(1+r_2)^2} + \dots + \frac{C_{T-1}}{(1+r_{T-1})^{T-1}} + \frac{C_T + F}{(1+r_T)^T} \]
- \(C_t\): coupon at year \(t\) (= coupon rate × \(F\)); \(F\): face value; \(T\): maturity.
- \(P_t^{ZC} = 1/(1+r_t)^t\): today's price of $1 at \(t\) (the discount factor).
:::

:::: example Pricing the 3-year 6% bond (L5 s.20)
Using the lecture's ZCB prices of 09/29/26 (\(P_1 = 0.956\), \(P_2 = 0.908\), \(P_3 = 0.864\)), what should the 3-year,
$1,000-face, 6% annual-coupon Treasury cost?

::: solution
\[ P = 60(0.956) + 60(0.908) + 1{,}060(0.864) = 57.36 + 54.48 + 915.84 = \$1{,}027.68 \]
(The answer slide, s.21, is missing from the posted deck; this is the computed value.)

With spot rates (\(r_1 = 4.603\%\), \(r_2 = 4.944\%\), \(r_3 = 4.993\%\)) you get the same number:
\(60/1.04603 + 60/1.04944^2 + 1{,}060/1.04993^3 = \$1{,}027.68\).

The bond trades **above** its face value. Its 6% coupon is more generous than the 4.6%–5.0% the market requires at
these horizons, so investors pay a premium for it. (More on premium and discount bonds in the
[next section](/ch/bonds/ytm/).)
:::
::::

<div data-q="bonds-coupon-bonds-03"></div>

## Why it must hold: arbitrage

Suppose the 6% note traded at **$1,020** instead of $1,027.68. Then:

1. **Buy** the note for $1,020.
2. **Sell** (short) its replicating portfolio: 60 one-year, 60 two-year and 1,060 three-year ZCBs, for $1,027.68.

Today you collect \(1{,}027.68 - 1{,}020 = \$7.68\). In years 1, 2 and 3 the note pays exactly what you owe on the
ZCBs you sold, so every future net cash flow is **zero**. That is a riskless profit with no money down: an
**arbitrage**. Traders would buy the note and sell STRIPS until the gap closed. If the note were too expensive, they
would do the reverse: sell the note and buy the STRIPS. Either way the price is pushed to $1,027.68.

::: intuition The general recipe
**Cheap asset: buy it. Expensive asset: sell it. Hedge with the replicating portfolio so that all future cash flows
net to zero.** The profit is the price gap, collected today. This "no-arbitrage" axiom (L8 s.7; Axiom 4 of
Lecture 1) is what makes every formula in this chapter hold.
:::

<div data-widget="bonds-replication" data-title="A coupon bond as a bundle of zero-coupon bonds"></div>

Use the widget to check two things. (1) The bond's price is the sum of the PV column, whatever shape the spot curve
has. (2) The single rate that reproduces that price (the **yield to maturity**, dashed line) always lies within the
range of the spot rates and is pulled toward the spot rate at maturity, where most of the value is paid. The
"Lecture curve" button loads the 09/29/26 Treasury zero prices: with the 6% coupon and 3 years it reproduces the
L5 s.20 price of $1,027.68 per $1,000 face.

## Going backwards: bootstrapping spot rates

Often you observe **coupon** bond prices but not zero prices. The pricing formula can then be run in reverse to
recover the spot rates one maturity at a time. This is called **bootstrapping** the yield curve (L5 s.23).

::: formula Bootstrapping
Start with the shortest bond. For each longer bond, subtract the PV of its earlier cash flows (which use the
discount factors already found) and solve for the last discount factor:
\[ P_T^{ZC} = \frac{P - \sum_{t<T} C_t\, P_t^{ZC}}{C_T + F}, \qquad r_T = \left(\frac{1}{P_T^{ZC}}\right)^{1/T} - 1 \]
:::

:::: example Bootstrapping the 2-year spot rate (L5 s.23)
A 1-year zero-coupon bond ($100 face) trades at $98.70. A 2-year bond with a 3% annual coupon ($100 face) trades at
$101.84. What is the 2-year spot rate?

::: solution
**Step 1: the 1-year rate from the zero.** \(r_1 = 100/98.70 - 1 = 1.317\%\).

**Step 2: strip off the year-1 coupon.** The 2-year bond pays $3 at \(t = 1\) and $103 at \(t = 2\). The $3 is worth
\(3/1.01317 = \$2.961\) today. The rest of the price must be the value of the $103:
\[ \frac{103}{(1+r_2)^2} = 101.84 - 2.961 = 98.879 \]
\[ (1+r_2)^2 = \frac{103}{98.879} = 1.04168 \quad\Longrightarrow\quad r_2 = 2.063\% \]
The answer slide (s.24) is missing from the posted deck; 2.063% is the computed value.

Notice that \(r_2\) (2.063%) is well above \(r_1\) (1.317%): the curve slopes up. The coupon bond's own yield will be
between them, closer to 2.06% (try it after the next section).
:::
::::

<div data-q="bonds-coupon-bonds-06"></div>

## Replicating anything with anything

Replication is not limited to building coupon bonds from zeros. With enough bonds you can build **any** risk-free
cash-flow pattern, including a zero from coupon bonds. The method is always the same:

1. Write a table: one column per date, one row per available bond (cash flows per unit), and a target row.
2. Choose quantities so that each column adds up to the target. **Start from the last date**, where only one bond
   pays, and work backward.
3. A negative quantity means **sell (short)** that bond: you receive its price today and owe its cash flows.

:::: example Building a 2-year zero from a coupon bond (Recitation W5, Q2)
You can trade a 2-year 5% annual-coupon bond (face $1,000, cash flows $50 and $1,050) and a 1-year zero-coupon bond
(face $1,000). How do you create the cash flows of a 2-year zero-coupon bond with face $1,000 (cash flows $0 and
$1,000)?

::: solution
Let \(x\) = units of the coupon bond, \(y\) = units of the 1-year zero.

| | Year 1 | Year 2 |
|---|---:|---:|
| \(x\) coupon bonds | \(50x\) | \(1{,}050x\) |
| \(y\) one-year zeros | \(1{,}000y\) | 0 |
| Target: 2-year zero | 0 | 1,000 |

**Year 2** (only the coupon bond pays): \(1{,}050x = 1{,}000 \Rightarrow x = 0.9524\).

**Year 1**: \(50x + 1{,}000y = 0 \Rightarrow y = -50(0.9524)/1{,}000 = -0.0476\).

So **buy 0.9524 coupon bonds and sell (short) 0.0476 one-year zeros**. The short position cancels the unwanted
$47.62 coupon in year 1. By no-arbitrage, the 2-year zero must cost \(0.9524 \times P_{\text{coupon}} - 0.0476 \times P_{\text{1-yr zero}}\).
:::
::::

## Exploiting a mispricing: a full arbitrage

The problem set's bonus problem puts all the pieces together. It is worth working through once in full, since
past midterms (Spring 2026 Q4) follow the same steps.

:::: example Bond arbitrage (Problem Set 2, Bonus)
Three Treasuries trade (face $100, annual coupons): **A**, 2-year zero, $90.77; **B**, 2-year 5% coupon, $100.11;
**C**, 3-year 4% coupon, $93.98. A risk-free annuity paying $50 at the end of each of the next 3 years trades for
**$138**. Is there an arbitrage?

::: solution
**1. Discount factors (bootstrapping).**
- From A: \(P_2 = 90.77/100 = 0.9077\).
- From B: \(100.11 = 5P_1 + 105(0.9077) \Rightarrow P_1 = (100.11 - 95.3085)/5 = 0.9603\) (a 1-year zero is worth $96.03; \(r_1 = 4.13\%\)).
- From C: \(93.98 = 4(0.9603) + 4(0.9077) + 104P_3 \Rightarrow P_3 = (93.98 - 7.472)/104 = 0.83181\) (\(r_3 = 6.33\%\)).

**2. Value the annuity by replication.**
\[ 50 \times (0.9603 + 0.9077 + 0.83181) = 50 \times 2.69981 = \$134.99 \]
It trades at $138, so it is **overpriced by about $3.01**. (With the same factors, a 3-year 8% bond would be worth
\(8(0.9603) + 8(0.9077) + 108(0.83181) = \$104.78\).)

**3. Build the replicating portfolio from the traded bonds**, working back from year 3:

| | Year 1 | Year 2 | Year 3 |
|---|---:|---:|---:|
| Bond A (per unit) | 0 | 100 | 0 |
| Bond B (per unit) | 5 | 105 | 0 |
| Bond C (per unit) | 4 | 4 | 104 |
| Target: annuity | 50 | 50 | 50 |

- Year 3: only C pays. \(104 q_C = 50 \Rightarrow q_C = 0.4808\).
- Year 1: B and C pay. \(5 q_B + 4(0.4808) = 50 \Rightarrow q_B = 9.615\).
- Year 2: \(100 q_A + 105(9.615) + 4(0.4808) = 50 \Rightarrow q_A = -9.615\) (a **short** position).

Cost of the portfolio: \(-9.615(90.77) + 9.615(100.11) + 0.4808(93.98) = \$134.99\), the same as step 2.

**4. Trade.** The annuity is expensive, so **sell** it and **buy** its replica:

| Asset | Buy/Sell | Quantity |
|---|---|---:|
| 3-year annuity | Sell | 1 |
| Bond A | Sell | 9.615 |
| Bond B | Buy | 9.615 |
| Bond C | Buy | 0.4808 |

Cash today: \(+138 - 134.99 = +\$3.01\). Future cash flows: in each year the bonds pay exactly $50, which you
pass to the annuity buyer, so the net is zero. That is a riskless profit of $3.01 per annuity sold.
:::
::::

<div data-q="bonds-coupon-bonds-13"></div>

::: pitfall Common mistakes
- **Using one rate for every cash flow.** With a term structure, the year-1 coupon is discounted at \(r_1\), the year-2
  coupon at \(r_2\), and so on.
- **Forgetting the face value in the replicating position at maturity** (1,060 three-year zeros, not 60).
- **Getting the trade direction backwards.** You *sell* what is expensive and *buy* what is cheap. Check: you must
  receive money today and have zero net cash flows later.
- **Solving the replication from the front.** Start at the last date, where only one instrument pays; otherwise
  you get a messy system of equations.
- **In bootstrapping, re-using the coupon bond's own yield** to discount its early coupons. Use the spot rates
  already found for those earlier dates.
:::

::: exam How this shows up
This is the core of the bond block. **Spring 2026 midterm Q4** (25 pts): from ZCB prices $99.0, $90.7 and $88.9
(per $100) get spot rates 1.01%, 5% and 4%; then the arbitrage-free price of a 3-year 10% bond with $2,000 face
(cash flows 200, 200, 2,200) is \(2 \times 99 + 2 \times 90.7 + 22 \times 88.9 = \$2{,}335.20\), the cost of buying 2, 2 and
22 of the $100 zeros. **PS2 Problem 2** bootstraps spot rates from coupon bonds, and the **PS2 bonus** is the
arbitrage above. Show the replication table: graders reward the setup.
:::

::: recap
- A coupon bond = a portfolio of ZCBs: \(C\) zeros for each coupon date plus \(C + F\) zeros at maturity.
- No arbitrage ⇒ \(P = \sum_t CF_t P_t^{ZC} = \sum_t CF_t/(1+r_t)^t\): each cash flow at its own spot rate.
- If the price differs from the replicating portfolio's cost, buy the cheap one, sell the expensive one, and keep
  the difference with zero future cash flows.
- **Bootstrapping** reverses the formula: strip off known early cash flows, solve for the last discount factor.
- Replicate any cash-flow pattern by matching dates **from the last one backward**; negative quantities are short
  sales.
:::
