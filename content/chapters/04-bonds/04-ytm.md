---
title: 'Yield to Maturity and the Price–Yield Relation'
summary: 'The yield to maturity is the single discount rate that reproduces a bond''s price: the bond''s IRR. It summarizes the spot rates, moves inversely with the price, and tells you whether a bond trades at a premium, at par or at a discount.'
slides: 'L5 s.25–27, s.45; L8 s.30; LQ 4.1; PS2 P2 and bonus'
minutes: 24
---

::: motivation
Pricing a bond with the full term structure needs one spot rate per payment date. That is precise, but awkward when
you want to talk about a bond: "this 10-year Treasury yields 5.3%" is much easier to say and compare. Financial
news, trading screens and Problem Set 2 all quote bonds by their **yield to maturity**. This section explains what that
single number is, how it relates to the spot rates, and why a bond's price falls when its yield rises.
:::

## One rate to summarize them all

::: definition Yield to maturity (YTM)
The **yield to maturity** \(y\) is the *fictitious* discount rate that, **used at all horizons**, gives the bond's
market price (L5 s.25). It solves
\[ P = \frac{C_1}{1+y} + \frac{C_2}{(1+y)^2} + \dots + \frac{C_{T-1}}{(1+y)^{T-1}} + \frac{C_T + F}{(1+y)^T} \]
:::

Compare this with the pricing formula of the [previous section](/ch/bonds/coupon-bonds/): it is the same sum, but with
**one** rate \(y\) instead of a separate \(r_t\) for each date. "Does this look familiar? Recall IRR" (L5 s.25): the YTM
is exactly the **internal rate of return** of buying the bond at price \(P\) and holding it to maturity, i.e. the rate
that sets \(-P + \sum_t CF_t/(1+y)^t = 0\).

Why "fictitious"? Because nobody in the market discounts the year-1 coupon at \(y\). The market discounts it at \(r_1\),
the year-2 coupon at \(r_2\), and so on. The YTM is the one rate that, applied everywhere, happens to give the same
total. It is a summary, not a building block.

::: formula Special case: zero-coupon bonds
A ZCB has one cash flow, so its YTM **is** its spot rate:
\[ P_t = \frac{1}{(1+r_t)^t} = \frac{1}{(1+y)^t} \quad\Longrightarrow\quad y = r_t \]
This is why the spot-rate curve is also called the **yield curve**: spot rates are the YTMs of zero-coupon bonds.
:::

## Computing a YTM: the lecture example

:::: example Spot rates → price → YTM (L5 s.26)
The 1- and 2-year spot rates are 5% and 6%. A 2-year Treasury has face value $100 and a 6% annual coupon. Find its
price and its yield to maturity.

::: solution
**Price** (each cash flow at its own spot rate):
\[ P = \frac{6}{1.05} + \frac{106}{1.06^2} = 5.7143 + 94.3396 = 100.0539 \]

**YTM.** Find \(y\) with \(100.0539 = \dfrac{6}{1+y} + \dfrac{106}{(1+y)^2}\).

With two cash flows this is a **quadratic**. Let \(x = 1/(1+y)\):
\[ 106x^2 + 6x - 100.0539 = 0 \]
\[ x = \frac{-6 + \sqrt{6^2 + 4(106)(100.0539)}}{2(106)} = \frac{-6 + 206.0555}{212} = 0.943658 \]
so \(1 + y = 1/0.943658 = 1.059706\) and **\(y = 5.9706\%\)**.

**Interpretation.** The YTM lies between the two spot rates (5% and 6%) and is **much closer to 6%**, because about
94% of the bond's value comes from the $106 paid at \(t = 2\), which the market discounts at 6%.
:::
::::

That is the meaning of the review slide's phrase: the YTM is "sort of like an 'average' rate of return" that
"aggregates across spot rates given payments at different times" (L8 s.30). The average is weighted toward the dates
where the bond pays most of its value: for most coupon bonds, the maturity date.

### How to find a YTM in practice

| Number of cash flows | Method |
|---|---|
| 1 (a zero) | Direct: \(y = (F/P)^{1/T} - 1\) |
| 2 | Quadratic in \(x = 1/(1+y)\), as above, or trial and error |
| 3 or more | Trial and error (or a financial calculator / Excel's IRR) |

**Trial and error** works because the price is a **decreasing** function of \(y\). Guess \(y\), compute the price; if it
is too high, raise \(y\); if too low, lower \(y\). A good first guess is the spot rate at maturity (or the coupon rate if
the bond trades near par). On exams, YTM questions have one or two periods or "nice" numbers. Otherwise the question
asks for a **price given a YTM**, which is always direct.

<div data-q="bonds-ytm-03"></div>

## Pricing a bond from its YTM

If you are told the YTM, pricing is easy (L8 s.30): discount every cash flow at \(y\). Because the coupons form an
annuity, you can use the annuity formula from Chapter 1:

::: formula Price given YTM (annual coupons)
\[ P = \underbrace{\frac{C}{y}\left[1 - \frac{1}{(1+y)^T}\right]}_{\text{PV of the coupons (annuity)}} + \underbrace{\frac{F}{(1+y)^T}}_{\text{PV of the face value}} \]
\(C\) = annual coupon, \(F\) = face value, \(T\) = years to maturity, \(y\) = YTM (annual compounding).
:::

:::: example The 4% Treasury note at a 5% yield
A 10-year Treasury note pays a 4% annual coupon on $100 face. What is it worth if its YTM is 5%? And if its YTM is
3.95%?

::: solution
At \(y = 5\%\):
\[ P = \frac{4}{0.05}\left[1 - \frac{1}{1.05^{10}}\right] + \frac{100}{1.05^{10}} = 30.89 + 61.39 = \$92.28 \]
At \(y = 3.95\%\): \(P = \$100.41\).

So a move in yield from about 4% to 5% takes a 10-year 4% note from slightly above par to about $92. That is the
pattern in L5 s.27, where the 4% note due 2035 fell from about $100.3 to about $91–92 as the 10-year yield rose
during 2026. (The real note pays semi-annual coupons and had a bit less than 10 years left, so the match is
approximate.)
:::
::::

<div data-widget="bonds-price-yield" data-title="Price–yield curve: premium, par and discount"></div>

## Prices move inversely with yields

The widget shows the most important property of bond prices: **price and yield move in opposite directions**. The
cash flows are fixed, so a higher discount rate means a lower PV (L5 s.27, s.45). Three observations to take away:

1. The curve slopes **down** everywhere. Rising rates are bad news for bondholders.
2. The **longer** the maturity, the **steeper** the curve: long bonds' prices react more to a given change in yield.
   Measuring that sensitivity is the job of **duration**, in the [next chapter](/ch/bond-risk/duration/).
3. The curve crosses the par line ($100) exactly where the **yield equals the coupon rate**.

::: note Beyond the course
The price–yield curve is not a straight line: it bends (it is *convex*). The course shows this only in pictures and
does not ask for convexity calculations.
:::

## Premium, par and discount bonds

Point 3 deserves a closer look. Try the widget: set any maturity, put the yield equal to the coupon rate, and the price
is exactly $100.

::: definition Premium, par, discount
- **Coupon rate = YTM** ⇒ price **= face value** (the bond trades **at par**).
- **Coupon rate > YTM** ⇒ price **> face value** (**premium** bond).
- **Coupon rate < YTM** ⇒ price **< face value** (**discount** bond).

*Derived (not stated on the slides):* this follows in one step from the YTM formula, as the next paragraph shows.
The slides' examples display it (L5 s.26: 6% coupon at a 5.97% YTM, price 100.05).
:::

**Why?** If the market requires a return of \(y\) per year and the bond pays exactly \(y \times F\) each year plus \(F\) at
the end, then lending \(F\) today at rate \(y\) produces exactly these cash flows, so the bond is worth \(F\). If the
coupon is *more* generous than what the market requires, buyers bid the price above \(F\). The extra coupon income is
offset by a loss of \(P - F\) at maturity, which brings their return down to \(y\). If the coupon is *stingier*, the price
falls below \(F\), and the gain from \(P\) up to \(F\) at maturity makes up the difference.

Examples from this chapter: the L5 s.26 bond (6% coupon, YTM 5.97%) is a slight premium bond at $100.05. The 4% note
at a 5% yield is a discount bond at $92.28. Every zero-coupon bond is a discount bond.

<div data-q="bonds-ytm-05"></div>

## YTM versus spot rates: not the same thing

For a coupon bond, the YTM is generally **not** equal to the spot rate for its maturity. Problem Set 2, Problem 2 makes
the point with numbers.

:::: example From YTMs to prices to spot rates (Problem Set 2, Problem 2)
Three Treasuries pay annual coupons on $100 face: **A** 0% coupon, 1 year, YTM 4.00%; **B** 5% coupon, 2 years, YTM
4.50%; **C** 6% coupon, 3 years, YTM 5.00%. Find their prices and the spot rates \(r_{0,1}, r_{0,2}, r_{0,3}\).

::: solution
**Prices** (each bond discounted at its **own** YTM):
\[ P_A = \frac{100}{1.04} = 96.15,\qquad P_B = \frac{5}{1.045} + \frac{105}{1.045^2} = 100.94 \]
\[ P_C = \frac{6}{1.05} + \frac{6}{1.05^2} + \frac{106}{1.05^3} = 102.72 \]

**Spot rates** (bootstrapping with the *prices*):
- \(r_{0,1} = 4.00\%\): A is a 1-year zero, so its YTM is the spot rate. \(P_1 = 1/1.04 = 0.96154\).
- From B: \(100.9363 = 5(0.96154) + 105P_2 \Rightarrow P_2 = 0.91551 \Rightarrow r_{0,2} = 4.51\%\).
- From C: \(102.7232 = 6(0.96154) + 6(0.91551) + 106P_3 \Rightarrow P_3 = 0.86284 \Rightarrow r_{0,3} = 5.04\%\).

**Lesson.** The spot rates (4.51%, 5.04%) are slightly **above** the coupon bonds' YTMs (4.50%, 5.00%). With an
upward-sloping curve, a coupon bond's early payments are discounted at the lower short rates, which pulls its YTM
below the spot rate for its maturity.
:::
::::

The same logic in reverse explains Lecture Question 4.1, where the curve slopes **down**:

:::: example An inverted curve (Lecture Question 4.1)
Spot rates are 4.6% (1 year), 4.3% (2 years), 4.1% (3 years) and 4.0% (4 years). Price a 2-year 5% coupon bond and a
4-year 7% coupon bond ($100 face) and find their YTMs.

::: solution
2-year: \(P = 5/1.046 + 105/1.043^2 = 4.780 + 96.521 = 101.30\). Solving \(101.30 = 5/(1+y) + 105/(1+y)^2\) gives
\(y = 4.307\%\).

4-year: \(P = 7/1.046 + 7/1.043^2 + 7/1.041^3 + 107/1.04^4 = 110.796\); by trial and error \(y = 4.024\%\).

Here each YTM is slightly **above** the spot rate at maturity (4.307% > 4.3%; 4.024% > 4.0%), because the early
coupons are discounted at the *higher* short rates. (For the 3-year zero, by contrast, \(P = 100/1.041^3 = 88.64\) and
the YTM is exactly 4.1%.)
:::
::::

::: intuition Rule of thumb
A coupon bond's YTM is a weighted blend of the spot rates up to its maturity, with most weight on the maturity date.
**Upward-sloping curve:** YTM slightly **below** \(r_T\). **Downward-sloping curve:** YTM slightly **above** \(r_T\).
**Flat curve** (all \(r_t = r\)): YTM \(= r\) for every bond.
:::

### Why the YTM is not a discount rate for other bonds

Two bonds with the same maturity but different coupons have different YTMs when the curve is not flat, because they
blend the spot rates with different weights. So you **cannot** take one bond's YTM and use it to price another bond's
cash flows. The spot rates (or ZCB prices) are the right inputs. The YTM is a convenient *output* for quoting and
comparing.

::: pitfall Common mistakes
- **Using the YTM of one bond to price a different bond.** Only valid if the term structure is flat.
- **Confusing coupon rate and YTM.** The coupon rate is fixed in the contract; the YTM changes every time the price
  changes.
- **Thinking a higher YTM means the bond is worth more.** Higher yield = **lower** price for the same cash flows.
- **Calling a bond with price above par "high-yield".** A premium bond has a yield **below** its coupon rate.
- **Averaging spot rates arithmetically to get the YTM.** The YTM must be solved from the price equation; it is close
  to, but not equal to, a simple average.
:::

::: exam How this shows up
LQ 4.1 (spot rates → prices → YTMs of a ZCB and two coupon bonds) and PS2 P2 (YTMs → prices → bootstrapped spot
rates) are the templates. On past midterms, the bond question starts with "price a bond given its YTM"
(Spring 2025 Q2: 2-year 5% bond, YTM 4%, then duration, which is in the next chapter). T/F items test the price–yield
relation and premium/discount logic. Remember: given a YTM, pricing is direct; given spot rates, you need more
work.
:::

::: recap
- The **YTM** is the single rate that reproduces the price when applied to every cash flow: the bond's **IRR**.
- For a zero-coupon bond, YTM = spot rate. For a coupon bond, YTM is a blend of the spot rates, weighted toward
  the dates that carry most of the value.
- Price given YTM: \(P = \frac{C}{y}[1 - (1+y)^{-T}] + F/(1+y)^T\). YTM given price: quadratic (2 periods) or trial and error.
- **Prices move inversely with yields**; long bonds move more.
- Coupon = YTM ⇒ par; coupon > YTM ⇒ premium; coupon < YTM ⇒ discount (derived from the YTM formula).
:::
