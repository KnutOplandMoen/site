---
title: 'Zero-Coupon Bonds and Spot Rates'
summary: 'A zero-coupon bond pays one amount on one date. Its price is the market discount factor for that date and reveals the spot interest rate for that horizon.'
slides: 'L5 s.10–13, s.22, s.29; L8 s.27'
minutes: 18
---

::: motivation
In Chapter 1 you discounted every cash flow at "the" discount rate \(r\). But which \(r\)? On September 29, 2026,
the U.S. Treasury would borrow at about 4.6% for one year and about 5.2% for ten years (L5 s.11). A risk-free dollar
due in 1 year and a risk-free dollar due in 10 years are discounted at **different** rates, and the market tells us
exactly what those rates are through the prices of the simplest bonds there are: **zero-coupon bonds**.
:::

## The simplest bond

::: definition Zero-coupon (discount) bond
A **zero-coupon bond (ZCB)**, or **discount bond**, with maturity \(t\) pays its face value **only at time \(t\)**, with no
intermediate cash flows (L5 s.11). Prices are usually quoted per **$1** of face value (the standard normalization)
or per **$100** (L8 s.27).
:::

Because it pays nothing until maturity, a ZCB sells for less than its face value whenever interest rates are positive.
That is why it is also called a *discount* bond. Here are the prices of U.S. Treasury ZCBs from the lecture, per $1
of face value, as of 09/29/26:

| Maturity \(t\) (years) | 0.25 | 0.5 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|---:|
| Price \(P_t\) per $1 face | 0.990 | 0.979 | 0.956 | 0.908 | 0.864 |
| **Maturity \(t\) (years)** | **5** | **7** | **10** | **20** | **30** |
| Price \(P_t\) per $1 face | 0.781 | 0.704 | 0.600 | 0.336 | 0.197 |

Read the 5-year entry: **you pay $0.781 today to receive $1 for sure in 5 years.** What interest rate is the market
offering you for that 5-year loan to the government?

## From price to spot rate

The price must be the present value of the single payment, discounted at the market's rate for that horizon:
\[ \$0.781 = \frac{\$1}{(1+r_5)^5} \quad\Longrightarrow\quad (1+r_5)^5 = \frac{1}{0.781} = 1.2804 \]
\[ r_5 = 1.2804^{1/5} - 1 = 5.07\% \]

This rate is the **5-year spot interest rate**: the annualized market discount rate for a risk-free payoff 5 years
from now (L5 s.12).

::: note Slide rounding
L5 s.12 prints \(r_5 = 5.06\%\). The exact value is \((1/0.781)^{1/5} - 1 = 5.068\%\), which rounds to **5.07%**.
(The same slide says the bond pays "on 9/29/29"; with prices as of 9/29/26, a 5-year bond matures on 9/29/31.)
:::

::: definition Spot interest rate
The **spot rate** \(r_t\) is the annualized, annually compounded interest rate the market applies **today** to a single
risk-free cash flow received at \(t\). It is the yield on a zero-coupon bond maturing at \(t\).
:::

::: formula Zero-coupon price ↔ spot rate (L5 s.13)
\[ P_t = \frac{1}{(1+r_t)^t} \qquad\Longleftrightarrow\qquad r_t = \left(\frac{1}{P_t}\right)^{1/t} - 1 \]
- \(P_t\): price today (time 0) of a ZCB paying **$1** at time \(t\) (for face value \(F\), the price is \(F \times P_t\)).
- \(r_t\): the \(t\)-year spot rate, per year, annual compounding.
- \(t\): years until the payment; it can be a fraction (e.g. \(t = 0.25\) for 3 months).
:::

### Discount factor versus discount rate

With $1 face value, \(P_t\) is also called the **discount factor** for horizon \(t\). Keep the two words apart (L5 s.13):

- The **discount factor** \(P_t\) is a *price*: dollars today per dollar at \(t\), a number below 1 (e.g. 0.781).
- The **discount rate** \(r_t\) is a *rate*: percent per year (e.g. 5.07%).

They move in opposite directions: a **higher** ZCB price means a **lower** spot rate.

<div data-q="bonds-zero-coupon-05"></div>

### Annualizing correctly

Spot rates are always quoted **per year**. Two tempting shortcuts are wrong:

- The **total** return to maturity, \(1/P_t - 1\), is not an annual rate. For the 10-year ZCB, \(1/0.600 - 1 = 66.7\%\) over ten years.
- **Dividing** by \(t\) ignores compounding: \(66.7\%/10 = 6.67\%\) overstates the rate.

The correct annualized rate takes the \(t\)-th root: \((1/0.600)^{1/10} - 1 = 5.24\%\). The same rule works for horizons
under a year. For the 3-month bill: \((1/0.990)^{1/0.25} - 1 = (1.0101)^4 - 1 = 4.10\%\) per year.

<div data-q="bonds-zero-coupon-04"></div>

## The whole picture: the spot curve on 9/29/26

Applying the formula to every price in the table gives the spot rate for each horizon:

| Maturity \(t\) (years) | ZCB price \(P_t\) | Spot rate \(r_t = (1/P_t)^{1/t} - 1\) |
|---:|---:|---:|
| 0.25 | 0.990 | 4.10% |
| 0.5 | 0.979 | 4.34% |
| 1 | 0.956 | 4.60% |
| 2 | 0.908 | 4.94% |
| 3 | 0.864 | 4.99% |
| 5 | 0.781 | 5.07% |
| 7 | 0.704 | 5.14% |
| 10 | 0.600 | 5.24% |
| 20 | 0.336 | 5.60% |
| 30 | 0.197 | 5.56% |

<figure class="fig">

<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="Spot rate curve on 9/29/26">
<line class="grid" x1="50" x2="620" y1="220.0" y2="220.0"/><text x="44" y="224.0" text-anchor="end">4.0%</text>
<line class="grid" x1="50" x2="620" y1="185.8" y2="185.8"/><text x="44" y="189.8" text-anchor="end">4.3%</text>
<line class="grid" x1="50" x2="620" y1="151.7" y2="151.7"/><text x="44" y="155.7" text-anchor="end">4.6%</text>
<line class="grid" x1="50" x2="620" y1="117.5" y2="117.5"/><text x="44" y="121.5" text-anchor="end">4.9%</text>
<line class="grid" x1="50" x2="620" y1="83.3" y2="83.3"/><text x="44" y="87.3" text-anchor="end">5.2%</text>
<line class="grid" x1="50" x2="620" y1="49.2" y2="49.2"/><text x="44" y="53.2" text-anchor="end">5.5%</text>
<line class="grid" x1="50" x2="620" y1="15.0" y2="15.0"/><text x="44" y="19.0" text-anchor="end">5.8%</text>
<text x="50.0" y="238" text-anchor="middle">0</text>
<text x="145.0" y="238" text-anchor="middle">5</text>
<text x="240.0" y="238" text-anchor="middle">10</text>
<text x="335.0" y="238" text-anchor="middle">15</text>
<text x="430.0" y="238" text-anchor="middle">20</text>
<text x="525.0" y="238" text-anchor="middle">25</text>
<text x="620.0" y="238" text-anchor="middle">30</text>
<line class="axis" x1="50" x2="620" y1="220" y2="220"/><line class="axis" x1="50" x2="50" y1="15" y2="220"/>
<path class="s1" d="M54.8 208.4 L59.5 181.7 L69.0 151.3 L88.0 112.5 L107.0 106.9 L145.0 98.4 L183.0 89.9 L240.0 78.7 L430.0 37.2 L620.0 41.9"/>
<circle class="f1" cx="54.8" cy="208.4" r="3.5"/>
<circle class="f1" cx="59.5" cy="181.7" r="3.5"/>
<circle class="f1" cx="69.0" cy="151.3" r="3.5"/>
<circle class="f1" cx="88.0" cy="112.5" r="3.5"/>
<circle class="f1" cx="107.0" cy="106.9" r="3.5"/>
<circle class="f1" cx="145.0" cy="98.4" r="3.5"/>
<circle class="f1" cx="183.0" cy="89.9" r="3.5"/>
<circle class="f1" cx="240.0" cy="78.7" r="3.5"/>
<circle class="f1" cx="430.0" cy="37.2" r="3.5"/>
<circle class="f1" cx="620.0" cy="41.9" r="3.5"/>
<text x="335" y="256" text-anchor="middle">Maturity t (years)</text>
<text x="145.0" y="88.4" text-anchor="middle">r₅ = 5.07%</text>
<text x="430.0" y="27.2" text-anchor="middle">r₂₀ = 5.60%</text>
<text x="77.0" y="167.3">r₁ = 4.60%</text>
</svg>

<figcaption>Spot rates implied by the Treasury zero-coupon prices of 09/29/26 (L5 s.11). The curve rises steeply over the first two years, flattens, and dips slightly between 20 and 30 years.</figcaption>
</figure>

This set of spot rates, one for each horizon, is the **term structure of interest rates**, also called the
**yield curve** (L5 s.29). Why it slopes the way it does is the subject of [Section 4.5](/ch/bonds/term-structure/).
For now, take it as market data: **each horizon has its own price of time.**

::: note A labelling slip on L5 s.29
L5 s.29 titles its table "Term structure of spot interest rates … (%)", but the numbers shown (0.990 … 0.197) are the
ZCB **prices**, not rates. The rates are the ones computed above.
:::

## Why the price of a ZCB prices everything

A ZCB price is a market quote for one risk-free dollar at one date. By the **law of one price** (no arbitrage), *any*
risk-free dollar at that date must be worth the same. So once you know \(P_t\):

\[ \PV(\text{risk-free } CF_t) = CF_t \times P_t = \frac{CF_t}{(1+r_t)^t} \]

Multiplying by the discount factor and dividing by \((1+r_t)^t\) are the same calculation. Use whichever form the
data come in. For a stream of risk-free cash flows, apply this to each date and add up, using **the spot rate for
that date's horizon**:

\[ \PV = \frac{CF_1}{(1+r_1)} + \frac{CF_2}{(1+r_2)^2} + \dots + \frac{CF_T}{(1+r_T)^T} = CF_1 P_1 + CF_2 P_2 + \dots + CF_T P_T \]

:::: example Spot rates and the NPV of a project (Problem Set 2, Problem 1)
U.S. Treasury STRIPS (zero-coupon bonds) trade at the following prices per $100 face: 1-year $99.01, 2-year $97.55,
3-year $94.93. A risk-free project costs $600m today and pays $300m, $210m and $400m at the ends of years 1, 2 and 3.
Compute the spot rates and the project's NPV.

::: solution
**Spot rates.** Divide by 100 to get prices per $1, then use \(r_t = (1/P_t)^{1/t} - 1\):
\[ r_1 = \frac{1}{0.9901} - 1 = 1.00\% \]
\[ r_2 = \left(\frac{1}{0.9755}\right)^{1/2} - 1 = 1.248\% \]
\[ r_3 = \left(\frac{1}{0.9493}\right)^{1/3} - 1 = 1.749\% \]

**NPV.** The easiest route skips the rates entirely and multiplies each cash flow by its discount factor:

| Year | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Cash flow ($m) | −600 | 300 | 210 | 400 |
| Discount factor \(P_t\) | 1 | 0.9901 | 0.9755 | 0.9493 |
| PV ($m) | −600.00 | 297.03 | 204.86 | 379.72 |

\[ \NPV = -600 + 297.03 + 204.855 + 379.72 = +\$281.61\text{m} \]

Discounting with the rates, \(300/1.01 + 210/1.01248^2 + 400/1.01749^3\), gives the same number. **Each cash flow is
discounted at its own horizon's spot rate**; there is no single "r" here.
:::
::::

:::: example Pricing with a given spot rate
The 4-year spot rate is 4.5%. What is the price of a 4-year Treasury ZCB with face value $1,000? And how much face
value of 4-year ZCBs can you buy with $50,000?

::: solution
Price: \(P = \$1{,}000/1.045^4 = \$1{,}000/1.19252 = \$838.56\).

With $50,000 you buy \(50{,}000/838.56 = 59.63\) bonds, i.e. face value \(50{,}000 \times 1.045^4 = \$59{,}626\) payable in
4 years. Investing in a ZCB at the spot rate is like a 4-year bank deposit at 4.5% per year, compounded annually,
with no intermediate withdrawals.
:::
::::

<div data-q="bonds-zero-coupon-07"></div>

## Where do zero-coupon Treasuries come from? STRIPS

Most Treasuries are issued as *coupon* notes and bonds (short-term bills are the exception).
Long-maturity zeros are created by **stripping**: a coupon bond is split into pieces, and each coupon and the
principal are sold as a separate zero-coupon security (L5 s.22). In the U.S. these are called **STRIPS**. A 10-year
note with annual coupons becomes ten coupon STRIPS plus one principal STRIPS, each a ZCB with its own maturity.

STRIPS are why the zero-coupon "building blocks" exist as tradable securities, and why replication, the core
argument of the [next section](/ch/bonds/coupon-bonds/), can be carried out in practice.

::: pitfall Common mistakes
- **Not annualizing, or annualizing by division.** \(r_t = (1/P_t)^{1/t} - 1\), not \(1/P_t - 1\) and not \((1/P_t - 1)/t\).
- **Mixing up factor and rate.** \(P_t = 0.956\) is a discount *factor*; the discount *rate* is 4.60%.
- **Forgetting to rescale.** Prices per $100 must be divided by 100 before applying \(r_t = (1/P_t)^{1/t} - 1\) (or
  use \(r_t = (100/P_t)^{1/t} - 1\)).
- **Using one rate for all horizons.** When spot rates are given, each cash flow gets the spot rate of its own date.
:::

::: exam How this shows up
"Compute the spot rates from these ZCB prices" is a standard first step (PS2 P1; Spring 2026 midterm Q4a, where
prices of 99.0, 90.7 and 88.9 per $100 give spot rates of 1.01%, 5% and 4%). It is usually followed by using those rates (or
directly the prices) to value something else: a project's cash flows, a coupon bond, or an implied future rate.
The exam may label spot rates \(s_1, s_2, s_3\) instead of \(r_1, r_2, r_3\); they mean the same thing.
:::

::: recap
- A ZCB pays face value once, at \(t\). Its price per $1 face, \(P_t\), is the market **discount factor** for \(t\).
- The **spot rate** solves \(P_t = 1/(1+r_t)^t\): \(r_t = (1/P_t)^{1/t} - 1\), always annualized.
- The set of spot rates across maturities is the **term structure** (yield curve); each horizon has its own rate.
- No arbitrage ⇒ any risk-free cash flow at \(t\) is worth \(CF_t \times P_t\); a stream is worth the sum.
- STRIPS (stripped Treasury coupons and principal) are traded zero-coupon bonds: the building blocks.
:::
