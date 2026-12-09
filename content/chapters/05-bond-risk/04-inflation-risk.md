---
title: 'Inflation Risk, Real Returns and TIPS'
summary: 'Bonds promise dollars, not purchasing power: with uncertain inflation, a nominally safe bond has a risky real return; TIPS remove that risk, and the nominal–TIPS yield gap measures expected inflation.'
slides: 'L6 s.36–42'
minutes: 15
---

::: motivation
Suppose you lend the U.S. Treasury $1,000 for one year at 10%. You *will* get $1,100 back, guaranteed. But what will
$1,100 **buy**? If inflation turns out to be 10%, your purchasing power has not grown at all. Most bonds promise
**nominal** payoffs, fixed numbers of dollars. Investors care about **real** payoffs: goods and services. With
uncertain inflation, the safest nominal bond in the world has a risky real return (L6 s.39).
:::

## Real vs. nominal returns

::: example The Impossible Whopper (L6 s.37)
Last year an Impossible Whopper (I.W.) cost $10; this year it costs $11 (10% inflation). Last year your $200 could buy
**20** I.W.s. You saved the money at 5% instead and now have $210. That buys \(210/11 = 19.09\) I.W.s.

Your **nominal** wealth rose by 5%, but your **real** wealth, measured in Whoppers, fell by
\(19.09/20 - 1 = -4.55\%\). The slide rounds this to "decreased by 5%" using the approximation \(5\% - 10\% = -5\%\).
:::

To make this general, measure prices with the consumer price index (CPI):

::: formula Real and nominal returns (L6 s.38)
- Nominal return: \(1 + r_{nominal} = W_{t+1}/W_t\), where \(W_t\) is wealth in dollars.
- Inflation: \(i = \dfrac{CPI_{t+1} - CPI_t}{CPI_t} = \dfrac{CPI_{t+1}}{CPI_t} - 1\).
- Real wealth: \(\widetilde{W}_t = W_t/CPI_t\) (wealth in "baskets of goods").
\[ 1 + r_{real} = \frac{\widetilde W_{t+1}}{\widetilde W_t} = \frac{W_{t+1}/W_t}{CPI_{t+1}/CPI_t} = \frac{1 + r_{nominal}}{1 + i},
   \qquad r_{real} \approx r_{nominal} - i \ \ (\text{for small } i). \]
:::

The exact formula is a **ratio**. The approximation is good when inflation and rates are low, poor when they are high
(e.g., \(r_{nom} = 110\%\), \(i = 100\%\): exact \(2.1/2 - 1 = 5\%\), approximation 10%). Use the exact formula on
exams unless told otherwise. For discounting real vs. nominal cash flows in project valuation, see
[Real vs. nominal](/ch/npv/real-nominal/).

<div data-q="bond-risk-inflation-risk-01"></div>

## Inflation risk: a safe nominal bond is risky in real terms

:::: example Real returns on a one-year Treasury (L6 s.39)
Next year's inflation is equally likely to be 10%, 8% or 6% (expected 8%). The real rate is 2% and the 1-year nominal
rate is 10%. You invest $1,000 in a 1-year Treasury. What is your real return in each scenario?

::: solution
The nominal payoff is $1,100 (a 10% return) in every scenario. The real return is \(1.10/(1+i) - 1\):

| Inflation | Nominal payoff | Nominal return | Real return |
|---:|---:|---:|---:|
| 10% | $1,100 | 10% | \(1.10/1.10 - 1 = \) **0.00%** |
| 8% | $1,100 | 10% | \(1.10/1.08 - 1 = \) **1.85%** |
| 6% | $1,100 | 10% | \(1.10/1.06 - 1 = \) **3.77%** |

The nominal return is certain; the real return ranges from 0% to 3.77% (average about 1.9%). The bond is risk-free
in dollars but **risky in purchasing power**.
:::
::::

The longer the bond, the more years of uncertain inflation you are exposed to. That is one reason long-term nominal
yields tend to exceed short-term yields: "Long-term nominal Treasury yields are higher than short-term yields both
because of interest-rate risk (duration risk) **and** inflation risk" (L6 s.39). Investors want compensation for both.

<div data-q="bond-risk-inflation-risk-05"></div>

<div data-q="bond-risk-inflation-risk-21"></div>

## TIPS: bonds that are safe in real terms

::: definition TIPS (L6 s.41)
**Treasury Inflation-Protected Securities (TIPS)** are U.S. Treasury bonds whose principal and coupon payments are
adjusted for inflation, as measured by the change in the CPI between issuance and each payment. They are
**risk-free in real terms**: their yield is a **real** yield.
:::

::: note Beyond the course
The lecture gives only the definition above. For intuition about the indexation: a TIPS with $1,000 principal is
issued when the CPI is 250. If the CPI is 265 at a payment date (6% cumulative inflation), the inflation-adjusted
principal is \(1{,}000 \times 265/250 = \$1{,}060\), and the coupon is paid on that adjusted amount. Whatever inflation
turns out to be, you get the same purchasing power. You will not be asked to compute TIPS payments.
:::

On October 6, 2026, the U.S. nominal Treasury curve ran from about 4.1% (short) to about 5.7% (20 years), and the
TIPS (real) curve from about 2.7% (5 years) to about 3.35% (30 years) (L6 s.41).

## Breakeven inflation

::: formula Breakeven inflation (L6 s.41)
\[ \text{Breakeven inflation} \;\approx\; y_{nominal} - y_{real\,(TIPS)} \]
for the same maturity. It is a **rough measure of the inflation the market expects** over that horizon.
:::

**Why "breakeven"?** A nominal Treasury pays \(y_{nom}\) in dollars, so its real return is about \(y_{nom} - i\). A TIPS
pays \(y_{real}\) in real terms. The two give the same real return exactly when realized inflation equals
\(y_{nom} - y_{real}\). If inflation comes in **above** breakeven, TIPS win. If it comes in **below**, nominal bonds win.

::: note Slide numbers (L6 s.41)
The slide's text example, "5-year breakeven 4.34% − 1.68% = 2.66%", does not match the yield curves plotted on the
same slide (5-year nominal ≈ 5.0%, real ≈ 2.7%); the numbers look stale. Learn the formula, not those values.
:::

:::: example Which bond should you buy? (L6 s.42)
The 10-year breakeven inflation rate is **2.45%** (illustrative numbers consistent with the slide's breakeven: 10-year
nominal Treasury yield about 4.50%, 10-year TIPS yield about 2.05%). You believe inflation will average **3%** a year over the next decade. Which bond do you buy, and which do you sell?

::: solution
**Buy TIPS (and sell or short nominal Treasuries).**
- Nominal Treasury: real return ≈ 4.50% − 3% = 1.50% a year.
- TIPS: real return 2.05% a year, regardless of inflation.

If your forecast is right, TIPS outperform by about 0.55 points a year. If you thought inflation would be **below**
2.45%, you would do the opposite. Your view must differ from the market's (the breakeven) for the trade to make
sense.
:::
::::

L6 s.42 shows the 10-year breakeven over the last two decades. It fell to about 0.1% in the 2008 crisis, spiked to
about 2.9% in 2022, and then hovered around 2.2–2.5%. The lecture suggests the Fed's rate hikes "seem to have done
[their] job bringing down the breakeven inflation rate since 2022".

<div data-q="bond-risk-inflation-risk-08"></div>

::: pitfall Common mistakes
- **Subtracting when you should divide.** \(1+r_{real} = (1+r_{nom})/(1+i)\); \(r_{nom} - i\) is only an approximation.
- **Computing inflation backwards.** \(i = CPI_{t+1}/CPI_t - 1\), using the *earlier* CPI as the base.
- **"Treasuries are riskless, period."** They are default-free, not free of interest-rate or inflation risk.
- **Getting the TIPS trade backwards.** Expect inflation *above* breakeven ⇒ buy TIPS / sell nominals.
- **Mixing real and nominal.** Discount nominal cash flows at nominal rates, real at real.
:::

::: exam How this is tested
Past midterms test inflation through real/nominal conversions inside TVM problems (e.g., the real value of a
retirement target, Spring 2026 Q2) and T/F items (Spring 2025 Q1a, "if inflation is zero, projects A and B have the
same NPV": false, because the real rate is not zero). From this lecture expect: real return from nominal return and
inflation, the inflation-risk table, the breakeven formula and the direction of the TIPS trade, and the T/F "a
nominal Treasury is risk-free in real terms" (false).
:::

::: recap Key takeaways
- \(1 + r_{real} = (1+r_{nom})/(1+i)\), with \(i = CPI_{t+1}/CPI_t - 1\); \(r_{real} \approx r_{nom} - i\) for small \(i\).
- Nominal bonds are safe in dollars but risky in purchasing power when inflation is uncertain.
- Long nominal yields include compensation for both duration risk and inflation risk.
- TIPS index principal and coupons to the CPI, so they are risk-free in real terms.
- Breakeven ≈ nominal yield − TIPS yield ≈ expected inflation. Expect more inflation than that ⇒ buy TIPS.
:::
