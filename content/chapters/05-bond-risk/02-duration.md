---
title: 'Duration and Modified Duration'
summary: 'Duration is the PV-weighted average time until you receive a bond’s cash flows; divided by (1 + y), it tells you the percentage price change per unit change in yield.'
slides: 'L6 s.15–22, s.26; L8 s.36–37; L20 s.17'
minutes: 25
---

::: motivation
The previous section showed that longer bonds are riskier. But "longer" is ambiguous for a coupon bond. Take two
5-year bonds yielding the same: one pays a 3% coupon, the other 5%. Same maturity, yet the 5% bond returns more of its
value early, through bigger coupons. Which one is riskier, and by how much? A bank treasurer or pension manager needs
**one number** that says how much a bond's price moves when rates move. That number is **duration** (L6 s.15: "how to
measure the 'true' maturity of a bond with coupon payments").
:::

## The idea: when do you get your money, on average?

The bonds recitation uses a good analogy. You order several items online that arrive in separate shipments. If most
of the *value* of your order arrives early, you effectively wait less, even if the last small package arrives late.
For a bond, the "shipments" are the coupons and the principal, and **value** means present value.

A zero-coupon bond delivers everything at maturity, so its average wait is exactly its maturity. A coupon bond delivers
part of its value earlier, so its average wait is **shorter than its maturity**.

::: definition Duration (Macaulay duration)
The **duration** \(D\) of a bond is the weighted average of the times \(t\) at which its cash flows arrive, where each
time is weighted by the share of the bond's price that comes from that cash flow:
\[ D \;=\; \sum_{t=1}^{T} \underbrace{\frac{PV(CF_t)}{P}}_{\text{weight } w_t} \times t
   \;=\; \frac{1}{P}\sum_{t=1}^{T} \frac{CF_t}{(1+y)^t}\times t . \]
- \(CF_t\): cash flow at date \(t\) (coupon and/or principal); \(T\): maturity in years.
- \(y\): the bond's yield to maturity; \(P = \sum_t CF_t/(1+y)^t\): its price.
- The weights \(w_t = PV(CF_t)/P\) are positive and sum to 1, so \(D\) is measured **in years** and lies between the
  first and last payment dates.

"\(D\) tells you how long you have to wait to receive the average dollar from owning that bond, in present-value-weighted
terms" (L6 s.15).
:::

Picture the PV of each cash flow as a weight placed on a ruler at its date \(t\). Duration is the point where the
ruler **balances**. The widget below shows this. Move the coupon up and the early weights get heavier, so the balance
point slides left. (It starts with a 5-year 6% bond at a 4% yield. Work through the lecture example below by hand
first, then set the widget to 3.5%, 8 years and 3% to check your table.)

<div data-widget="bond-risk-duration-table" data-title="Duration calculator: PV-weighted cash flows and their balance point"></div>

### Computing duration by hand: the duration table

:::: example The 8-year bond from the lecture (L6 s.18–21)
An 8-year bond with face value $100 pays a 3.5% annual coupon. Its yield to maturity is 3%. Compute its duration.

::: solution
Build the table. Column 3 discounts each cash flow at the YTM; column 4 multiplies by \(t\).

| \(t\) | \(CF_t\) | \(PV(CF_t) = CF_t/1.03^t\) | weight \(PV/P\) | \(t\times PV(CF_t)\) |
|---:|---:|---:|---:|---:|
| 1 | 3.50 | 3.3981 | 3.28% | 3.3981 |
| 2 | 3.50 | 3.2991 | 3.19% | 6.5982 |
| 3 | 3.50 | 3.2030 | 3.09% | 9.6090 |
| 4 | 3.50 | 3.1097 | 3.00% | 12.4388 |
| 5 | 3.50 | 3.0191 | 2.92% | 15.0957 |
| 6 | 3.50 | 2.9312 | 2.83% | 17.5872 |
| 7 | 3.50 | 2.8458 | 2.75% | 19.9207 |
| 8 | 103.50 | 81.7039 | 78.93% | 653.6308 |
| **Sum** | | **103.51** \(= P\) | 100% | **738.28** |

\[ D = \frac{738.28}{103.51} = 7.13 \text{ years}. \]

The bond matures in 8 years, but 21% of its value arrives earlier as coupons, so the PV-weighted average wait is
**7.13 years**. (The slide quotes the price as $103.50; the exact PV at 3% is $103.51.)
:::
::::

<div data-q="bond-risk-duration-02"></div>

## Why duration measures interest-rate risk

Here is why we care about duration (L6 s.16): **it tells you how much the price moves when the yield moves.**

Consider one cash flow, worth \(PV_t = CF_t/(1+y)^t\). If the yield rises by a small \(\Delta y\), each of the \(t\)
discount factors \(1/(1+y)\) shrinks by roughly \(\Delta y/(1+y)\) in percentage terms. Compounded over \(t\) periods,
that cash flow's PV falls by about
\[ \frac{\Delta PV_t}{PV_t} \approx -\,t \times \frac{\Delta y}{1+y}. \]
Later cash flows are hit harder, in proportion to \(t\). The whole bond is the sum of its cash flows, so its percentage
change is the **PV-weighted average** of these changes. And the PV-weighted average of \(t\) is exactly \(D\):
\[ \frac{\Delta P}{P} = \sum_t w_t \frac{\Delta PV_t}{PV_t} \approx -\Big(\sum_t w_t\, t\Big)\frac{\Delta y}{1+y} = -\frac{D}{1+y}\,\Delta y . \]

::: formula Modified duration and the price-change approximation (L6 s.16)
\[ MD = \frac{D}{1+y}, \qquad \frac{\Delta P}{P} \approx -MD \times \Delta y, \qquad \Delta P \approx -MD \times \Delta y \times P. \]
- \(\Delta y\) in **decimals** (10 basis points = 0.001; 1% = 0.01).
- \(MD\) is the percentage price change per 1.00 (100%) change in yield. Equivalently, the % price change for a 1-point
  move is about \(MD\)%.
- It assumes a **parallel shift**: all rates move by the same \(\Delta y\). If rates at different maturities move
  differently, it is only an approximation.
- It is a **linear** approximation, accurate for small \(\Delta y\) only.
:::

For \(\Delta y = 1\%\): a bond with \(MD = 1\) loses about 1%, while a bond with \(MD = 10\) loses about 10% (L6 s.16).
If yields rise, holders of high-duration bonds earn a return \(R = \Delta P/P \approx -MD\,\Delta y\), in proportion to
the bond's duration.

:::: example Estimating a price change with MD (L6 s.21)
For the 8-year 3.5% bond above (YTM 3%, \(D = 7.13\)), estimate the price change if the yield rises from 3% to 3.1%.

::: solution
1. Modified duration: \(MD = 7.13/1.03 = 6.92\).
2. \(\Delta y = 0.031 - 0.030 = 0.001\).
3. Percentage change: \(\Delta P/P \approx -6.92 \times 0.001 = -0.692\%\).
4. Dollar change: \(\Delta P \approx -0.00692 \times \$103.51 = -\$0.72\). (The slide uses $103.50 and writes
   −$0.71; \(0.00692 \times 103.50 = 0.716\), so that is a truncation. Either way the new price is about $102.79.)
5. New price \(\approx 103.51 - 0.72 = \$102.79\). Exact repricing at 3.1% gives $102.80, almost identical.
:::
::::

<div data-q="bond-risk-duration-12"></div>

### How good is the approximation? (L6 s.21–22)

Reprice the same bond exactly at several yields and compare with the MD straight line
\(P \approx 103.51\,(1 - 6.92\,\Delta y)\):

| Yield | Exact price | MD approximation | Exact − approx. |
|---:|---:|---:|---:|
| 4.0% | 96.63 | 96.35 | 0.29 |
| 3.5% | 100.00 | 99.93 | 0.07 |
| 3.1% | 102.80 | 102.79 | 0.00 |
| 3.0% | 103.51 | – | – |
| 2.9% | 104.23 | 104.23 | 0.00 |
| 2.5% | 107.17 | 107.09 | 0.08 |
| 2.0% | 110.99 | 110.67 | 0.32 |

::: note Slide correction (L6 s.21)
On the slide, the "Price" entries for 2.5% and 2.0% (107.09 and 110.67) repeat the MD approximations. The exact
prices are **107.17** and **110.99**. The slide's "Difference" column (0.08, 0.32) matches the exact prices.
:::

Two lessons from the table:

- **Small yield changes** (±0.1 point): the MD estimate is essentially exact.
- **Large yield changes:** the estimate is off, and always on the same side. The exact price is **above** the
  straight line, whether yields rise or fall. L6 s.22 plots this. The actual price–yield curve bends upward (it is
  convex) and lies above the tangent line. At a 10% yield the true price is about $65, but the MD line predicts about
  $53.

Explore it below: increase the size of \(\Delta y\) and watch the gap between the blue dot (exact) and the gold dot
(MD estimate) grow. Like the table, the widget uses MD rounded to two decimals (6.92 here), so at its default settings
(3% → 4%) it reproduces the table's 96.35.

<div data-widget="bond-risk-price-yield" data-title="Price–yield curve and the modified-duration tangent"></div>

::: note Beyond the course
The curvature of the price–yield curve is called **convexity**, and there are formulas to add a convexity correction.
The course shows only the picture. You need to know qualitatively that MD understates the price for large moves; you
will not be asked to compute convexity.
:::

:::: example Exam-style: price, D, MD and a 2-point rate rise (style of Midterm S25 Q2)
A 2-year bond pays a 5% annual coupon on a $1,000 face value. Its YTM is 4%. (i) Price? (ii) Duration and modified
duration? (iii) Use MD to estimate the % price change if the YTM rises to 6%.

::: solution
**(i)** Cash flows: $50 at \(t=1\), $1,050 at \(t=2\).
\[ P = \frac{50}{1.04} + \frac{1{,}050}{1.04^2} = 48.08 + 970.78 = \$1{,}018.86. \]

**(ii)** Weights and duration:
\[ D = \frac{48.08\times 1 + 970.78 \times 2}{1{,}018.86} = \frac{1{,}989.64}{1{,}018.86} = 1.953 \text{ years},\qquad
   MD = \frac{1.953}{1.04} = 1.878. \]

**(iii)** \(\Delta y = +0.02\): \(\Delta P/P \approx -1.878 \times 0.02 = -3.76\%\). (The official solution rounds
\(D\) to 1.95 and gets \(MD = 1.875\), so −3.75%. Either is accepted.)

Check: the exact price at 6% is $981.67, a −3.65% change. The MD estimate overstates the loss slightly, as the curvature in L6 s.22
predicts.
:::
::::

## Duration facts (L6 s.26, L8 s.37)

These come up constantly in True/False questions. Each follows from the definition, so learn the reason too. All but
one are stated on the slides; the row marked *derived* is not on the slides but follows directly from the definition
of \(D\).

| Fact | Why |
|---|---|
| **Zero-coupon bond: \(D\) = maturity.** | One cash flow, weight 100% at \(t = T\). |
| **Coupon bond: \(D\) < maturity.** | Some weight sits on earlier coupon dates. |
| **Higher coupon ⇒ lower \(D\)** (same maturity and yield). | Bigger coupons shift PV weight toward early dates. So a higher-coupon bond has **less** interest-rate risk. |
| **Longer maturity ⇒ higher \(D\)** (generally). | Cash flows further out. |
| **Higher yield ⇒ lower \(D\)** (coupon bonds; *derived* from the definition, not on the slides). | Discounting shrinks distant cash flows more, so weights shift to early dates. A zero keeps \(D = T\) at any yield. |
| **Perpetuity: \(D = (1+y)/y\).** | Finite despite infinite maturity: far-off payments have tiny PV. At 5%, \(D = 21\) years. |
| **Portfolio: value-weighted average.** | See formula below. |

::: formula Portfolio duration (L6 s.26)
If you hold \(\$B_A\) of bond A and \(\$B_B\) of bond B,
\[ D_{A+B} = \frac{B_A}{B_A + B_B}\,D_A + \frac{B_B}{B_A + B_B}\,D_B . \]
The weights are **market values**, not face values. Example (recitation): 30% of your money in a 5-year ZCB and 70% in a
15-year ZCB gives \(D = 0.3\times 5 + 0.7 \times 15 = 12\) years.
:::

<div data-q="bond-risk-duration-26"></div>

The lecture illustrates the effect of the coupon with two 5-year bonds: the slide's bars show \(D \approx 4.7\) for the
3%-coupon bond and \(D \approx 4.5\) for the 5%-coupon bond. (At a 5% yield the exact values are 4.70 and 4.55.) L6 s.17 shows it in the data: weekly returns on a 30-year 6% bond
are far more volatile than on a 5-year 6% bond, and a 30-year **zero** is more volatile still. "Longer maturity and/or
lower coupon → more volatile."

<div data-q="bond-risk-duration-07"></div>

:::: example Duration when you price with spot rates (style of Midterm S26 Q4c)
Zero-coupon bond prices per $1 of face value are \(P_1 = 0.97\), \(P_2 = 0.93\), \(P_3 = 0.88\). A 3-year bond pays an
8% annual coupon on $1,000 face. You can invest $1,000 either in this coupon bond or in a 3-year zero. Which investment
is more exposed to interest-rate risk?

::: solution
Price each cash flow with the ZCB prices (the spot-rate discount factors):

| \(t\) | \(CF_t\) | \(PV = CF_t \times P_t\) | \(t \times PV\) |
|---:|---:|---:|---:|
| 1 | 80 | 77.60 | 77.60 |
| 2 | 80 | 74.40 | 148.80 |
| 3 | 1,080 | 950.40 | 2,851.20 |
| Sum | | **1,102.40** | **3,077.60** |

\(D = 3{,}077.60/1{,}102.40 = 2.79\) years, versus 3 years for the 3-year zero. The **zero** is more exposed, because
its duration is longer. (Weighting by PVs at the bond's own YTM, 4.29%, gives \(D = 2.79\) as well; the conclusion
is the same.)
:::
::::

::: pitfall Common mistakes
- **Using \(D\) instead of \(MD\)** in \(\Delta P/P\). Divide by \(1+y\) first.
- **\(\Delta y\) in percent instead of decimals.** \(6.92 \times 0.1 = 0.69\) means 0.69%, only if you remember \(\Delta y = 0.1\%\).
- **Forgetting the minus sign.** Yields up means prices down.
- **Weighting by undiscounted cash flows or by face values.** Weights are PVs divided by the price; portfolio weights are
  market values.
- **Thinking a coupon bond's duration can exceed its maturity**, or that a perpetuity's duration is infinite.
- **Trusting MD for big moves.** It understates the price for large changes in either direction.
:::

::: exam How this is tested
- **Spring 2025 Q2 (15 pts):** price a 2-year coupon bond from its YTM, compute \(D\) and \(MD\), then estimate
  \(\Delta P/P\) for a 2-point yield rise. The official answer used the MD estimate as-is; no convexity correction.
- **Spring 2026 Q4c:** compare the durations of a coupon bond and a zero (2.75 vs. 2 years) to say which is riskier.
- **Spring 2026 Q1d (T/F):** "a higher-coupon bond is less subject to interest-rate risk": **True**.
- **Final review (L20 s.17):** the duration and \(\Delta P/P\) formulas reappear, so they are fair game on the final.
- Keep 4 decimals in the PVs, show the table, and state the units (years for \(D\); % for \(\Delta P/P\)).
:::

::: recap Key takeaways
- \(D = \frac{1}{P}\sum_t t\,\frac{CF_t}{(1+y)^t}\): the PV-weighted average time to the cash flows, in years.
- \(MD = D/(1+y)\) and \(\Delta P/P \approx -MD\,\Delta y\); multiply by \(P\) for the dollar change.
- The approximation works for small, parallel shifts. For big moves the true price lies above the MD line.
- ZCB: \(D = T\). Coupon bond: \(D < T\). Higher coupon gives lower \(D\) (and, derived from the definition, so does a
  higher yield for a coupon bond). Perpetuity: \((1+y)/y\).
- Portfolio duration is the market-value-weighted average of the components' durations.
:::
