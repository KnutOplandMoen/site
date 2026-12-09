---
title: 'Interest-Rate Risk: Why “Safe” Bonds Can Lose Money'
summary: 'A default-free bond held to maturity earns its yield, but if you sell early, your return depends on where rates are then, and long bonds swing the most.'
slides: 'L6 s.9–13; L8 s.36'
minutes: 15
---

::: motivation
Imagine you run the treasury of a company and you park $10 million in 30-year U.S. Treasury bonds. The U.S. government
will pay every coupon and the principal, so there is no default risk. Can you lose money? L6 s.11 plots the **quarterly
returns on 30-year Treasuries from 1972 to 2026**: they range from about **−15% to +33% per quarter**. That is as
volatile as many stocks. In 2023 Silicon Valley Bank discovered this the hard way. This section explains where those
swings come from.
:::

## Two ways to hold a bond

Throughout this chapter we use the lecture's notation for **zero-coupon bonds** (ZCBs) that pay $1 at maturity:

::: definition Notation (L6 s.10)
- \(t\) = the date at which you buy the bond; \(n\) = its remaining maturity in years (it pays $1 at date \(t+n\)).
- \(r_{t,n}\) = the \(n\)-year spot rate at date \(t\) (for a ZCB this equals its yield to maturity \(y_{t,n}\)).
- \(P_{t,n}\) = the price at date \(t\) of that ZCB:
\[ P_{t,n} = \frac{\$1}{(1+r_{t,n})^n}. \]
:::

There are two very different ways to earn a return on this bond.

### 1. Hold to maturity

You pay \(P_{t,n}\) today and wait \(n\) years to collect $1 (assuming no default). Your total return is locked in
the moment you buy:

::: formula Hold-to-maturity return
\[ R_{t,t+n} = \frac{1 - P_{t,n}}{P_{t,n}} = \frac{1}{P_{t,n}} - 1 = (1+r_{t,n})^n - 1 \;\approx\; n\, r_{t,n}. \]
Per year you earn exactly \(r_{t,n}\), whatever happens to interest rates in between.
:::

### 2. Buy now, sell after one period

Now suppose you sell after one year. You still paid \(P_{t,n}\), but next year the bond has only \(n-1\) years left,
and its price depends on **next year's** \((n-1)\)-year rate, which you do not know today:

::: formula One-period (holding-period) return (L6 s.11–12)
\[ P_{t+1,n-1} = \frac{\$1}{(1+r_{t+1,n-1})^{n-1}}, \qquad
   R_{t,t+1} = \frac{P_{t+1,n-1} - P_{t,n}}{P_{t,n}}. \]
- \(P_{t+1,n-1}\): the price you sell at next year (an \((n-1)\)-year ZCB).
- If \(r_{t+1,n-1} > r_{t,n}\) (rates have risen), the sale price is low and the return can be **negative**.
:::

::: intuition Why the final payoff is safe but the return is not
The $1 at maturity is certain. What is uncertain is the **price at which someone else will buy the bond from you
before maturity**. That price is the PV of the remaining $1 at *the new rate*. Higher rates mean a lower PV, so you
take a capital loss.
:::

::: definition Interest-rate risk
**Interest-rate (price) risk** is the risk that a change in interest rates changes the market value of a bond (or any
fixed-income asset or liability) before it matures. Bond prices and yields move in **opposite directions**, and the
effect grows with the time to the cash flows.
:::

:::: example A 10-year Treasury STRIP held for one year
You buy a 10-year ZCB when the 10-year rate is 5%. One year later, you sell it. What is your one-year return if the
9-year rate is then (i) 5%, (ii) 6%, (iii) 4%?

::: solution
Purchase price (per $1 face):
\[ P_{t,10} = \frac{1}{1.05^{10}} = 0.6139. \]

| Scenario | 9-year rate next year | Sale price \(1/(1+r)^9\) | One-year return |
|---|---:|---:|---:|
| (i) rates unchanged | 5% | 0.6446 | **+5.00%** |
| (ii) rates up 1 pt | 6% | 0.5919 | **−3.59%** |
| (iii) rates down 1 pt | 4% | 0.7026 | **+14.44%** |

For example, in (ii): \(R = 0.5919/0.6139 - 1 = -3.59\%\).

A 1-percentage-point move in rates swings your one-year return between −3.6% and +14.4%, on a bond with *no* default
risk. Only in scenario (i) do you earn the yield. Note the asymmetry: the gain when rates fall is larger than the loss
when they rise.
:::
::::

<div data-q="bond-risk-interest-rate-risk-03"></div>

::: note Rates unchanged ⇒ you earn the yield
If the yield curve is flat and does not move (\(r_{t+1,n-1} = r_{t,n} = r\)), then
\(R_{t,t+1} = \frac{(1+r)^n}{(1+r)^{n-1}} - 1 = r\). Holding a bond for one year earns its yield **only if rates stay
put**. Any change in rates adds a capital gain or loss on top.
:::

## Longer maturity, more interest-rate risk

L6 s.13 plots the price of a 1-year and a 30-year ZCB (both worth $100 at a 0% rate, i.e. face $100) against the
interest rate. The 1-year bond barely moves: even at 15% it is still worth about $87. The 30-year bond collapses to
about $1.50.

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Price of 1-year, 10-year and 30-year zero-coupon bonds against the interest rate">
<line class="grid" x1="56" x2="624" y1="210.8" y2="210.8"/><line class="grid" x1="56" x2="624" y1="161.6" y2="161.6"/>
<line class="grid" x1="56" x2="624" y1="112.4" y2="112.4"/><line class="grid" x1="56" x2="624" y1="63.2" y2="63.2"/>
<line class="grid" x1="56" x2="624" y1="14" y2="14"/>
<line class="axis" x1="56" x2="624" y1="260" y2="260"/><line class="axis" x1="56" x2="56" y1="14" y2="260"/>
<text x="50" y="264" text-anchor="end">0</text><text x="50" y="214.8" text-anchor="end">20</text><text x="50" y="165.6" text-anchor="end">40</text>
<text x="50" y="116.4" text-anchor="end">60</text><text x="50" y="67.2" text-anchor="end">80</text><text x="50" y="18" text-anchor="end">100</text>
<text x="56" y="277" text-anchor="middle">0%</text><text x="169.6" y="277" text-anchor="middle">3%</text><text x="283.2" y="277" text-anchor="middle">6%</text>
<text x="396.8" y="277" text-anchor="middle">9%</text><text x="510.4" y="277" text-anchor="middle">12%</text><text x="624" y="277" text-anchor="middle">15%</text>
<text x="340" y="296" text-anchor="middle">Interest rate (spot rate = YTM)</text>
<text x="14" y="137" text-anchor="middle" transform="rotate(-90 14 137)">Price (face $100)</text>
<path class="s3" d="M56.0 14.0 L103.3 17.0 L150.7 20.0 L198.0 22.9 L245.3 25.7 L292.7 28.5 L340.0 31.2 L387.3 33.8 L434.7 36.4 L482.0 38.9 L529.3 41.3 L576.7 43.7 L624.0 46.1"/>
<path class="s2" d="M56.0 14.0 L65.5 20.1 L74.9 26.0 L84.4 31.7 L93.9 37.3 L103.3 42.7 L112.8 48.0 L122.3 53.2 L131.7 58.2 L141.2 63.1 L150.7 67.8 L160.1 72.5 L169.6 77.0 L179.1 81.3 L188.5 85.6 L198.0 89.8 L207.5 93.8 L216.9 97.8 L226.4 101.6 L235.9 105.3 L245.3 109.0 L254.8 112.5 L264.3 116.0 L273.7 119.4 L283.2 122.6 L292.7 125.8 L302.1 128.9 L311.6 132.0 L321.1 134.9 L330.5 137.8 L340.0 140.6 L349.5 143.4 L358.9 146.1 L368.4 148.7 L377.9 151.2 L387.3 153.7 L396.8 156.1 L406.3 158.4 L415.7 160.7 L425.2 163.0 L434.7 165.2 L444.1 167.3 L453.6 169.4 L463.1 171.4 L472.5 173.4 L482.0 175.3 L491.5 177.2 L500.9 179.0 L510.4 180.8 L519.9 182.5 L529.3 184.2 L538.8 185.9 L548.3 187.5 L557.7 189.1 L567.2 190.7 L576.7 192.2 L586.1 193.6 L595.6 195.1 L605.1 196.5 L614.5 197.9 L624.0 199.2"/>
<path class="s4" d="M56.0 14.0 L65.5 31.8 L74.9 48.2 L84.4 63.4 L93.9 77.5 L103.3 90.5 L112.8 102.6 L122.3 113.8 L131.7 124.2 L141.2 133.8 L150.7 142.7 L160.1 151.0 L169.6 158.7 L179.1 165.8 L188.5 172.4 L198.0 178.5 L207.5 184.2 L216.9 189.4 L226.4 194.3 L235.9 198.9 L245.3 203.1 L254.8 207.0 L264.3 210.6 L273.7 214.0 L283.2 217.2 L292.7 220.1 L302.1 222.8 L311.6 225.3 L321.1 227.7 L330.5 229.9 L340.0 231.9 L349.5 233.8 L358.9 235.6 L368.4 237.2 L377.9 238.7 L387.3 240.1 L396.8 241.5 L406.3 242.7 L415.7 243.8 L425.2 244.9 L434.7 245.9 L444.1 246.8 L453.6 247.7 L463.1 248.5 L472.5 249.3 L482.0 250.0 L491.5 250.6 L500.9 251.2 L510.4 251.8 L519.9 252.3 L529.3 252.8 L538.8 253.3 L548.3 253.7 L557.7 254.1 L567.2 254.5 L576.7 254.8 L586.1 255.2 L595.6 255.5 L605.1 255.8 L614.5 256.0 L624.0 256.3"/>
<text x="560" y="36">1-year ZCB</text><text x="540" y="182">10-year ZCB</text><text x="520" y="244">30-year ZCB</text>
</svg>
<figcaption>Price of a $100-face zero-coupon bond vs. the interest rate (recreated from L6 s.13, with a 10-year bond added). All three are worth $100 at a 0% rate; the longer the maturity, the more the price falls as rates rise.</figcaption>
</figure>

| Rate | 1-year ZCB | 10-year ZCB | 30-year ZCB |
|---:|---:|---:|---:|
| 0% | 100.00 | 100.00 | 100.00 |
| 2% | 98.04 | 82.03 | 55.21 |
| 5% | 95.24 | 61.39 | 23.14 |
| 10% | 90.91 | 38.55 | 5.73 |
| 15% | 86.96 | 24.72 | 1.51 |

**Why is that?** (L6 s.13 asks.) The answer is **compounding**. A rate change affects the discount factor once for
every year you have to wait. Move the rate from 4% to 5%:

- 1-year bond: price × \(1.04/1.05\), a change of **−0.95%**;
- 30-year bond: price × \((1.04/1.05)^{30}\), a change of **−24.96%**.

The same 1-point move is applied 30 times over. L8 s.36 says it as: *"longer duration → longer compounding period,
so small changes in per-period interest rate matter more for current bond price."* The next section turns this into a
number, **duration**.

<div data-q="bond-risk-interest-rate-risk-08"></div>

:::: example Hold to maturity vs. sell early with a 3-year horizon
You need money in 3 years. Option A: buy a 3-year ZCB at 5%. Option B: buy a 10-year ZCB, also at 5%, and sell it in
3 years. In three years, the 7-year rate turns out to be 7%. Compare the two strategies per $1,000 of face value of the
10-year bond.

::: solution
**Option A** is locked in: \(1.05^3 - 1 = 15.76\%\) over 3 years (5% a year).

**Option B:**
- Purchase price: \(1{,}000/1.05^{10} = \$613.91\).
- Sale price after 3 years, when the bond has 7 years left: \(1{,}000/1.07^{7} = \$622.75\).
- 3-year return: \(622.75/613.91 - 1 = 1.44\%\), only about **0.48% per year**.

Same starting yield, same default-free issuer. But the long bond exposed you to the rise in rates between now and
your sale date. Had rates *fallen*, Option B would have beaten Option A. That is a **bet** on rates, not a safe
investment. Matching the maturity of what you hold to **when you need the money** is the idea behind immunization
(section 3).
:::
::::

<div data-q="bond-risk-interest-rate-risk-22"></div>

## The other side: reinvestment risk

Short-term bonds have almost no price risk: a 3-month T-bill's price hardly moves. But when it matures you must
**reinvest** at whatever rate prevails then. If rates fall, your future income falls. GM's pension fund (section 3)
faced exactly this **reinvestment risk**. Its short assets could not be reinvested at rates high enough to cover
long-dated pension promises.

| | Price risk (value falls when rates rise) | Reinvestment risk (income falls when rates fall) |
|---|---|---|
| T-bills / short bonds | Very little | A lot |
| Long-term zero-coupon bonds | A lot | Little (coupon bonds still reinvest their coupons) |

There is no universally "safe" maturity. What is safe depends on **when you need the money**. This is the key insight
behind duration matching.

<div data-q="bond-risk-interest-rate-risk-15"></div>

::: pitfall Common mistakes
- **"Treasuries are risk-free, so their returns are known."** Only the *hold-to-maturity* nominal return is known.
  Short-horizon returns on long Treasuries are very volatile.
- **Using today's rate for the sale price.** The sale price next year uses next year's \((n-1)\)-year rate
  \(r_{t+1,n-1}\), and the exponent is \(n-1\), not \(n\).
- **Sign confusion.** Rates up ⇒ prices down ⇒ holders of long bonds lose. Borrowers who issued long fixed-rate bonds
  gain: their liability is now worth less.
:::

::: exam How this is tested
Usually conceptually: T/F such as "a Treasury bond has no risk" or "a pension fund in T-bills minimises risk" (Spring
2025 Q1c), or as the first step of a duration problem. Be ready to compute a one-period return from two ZCB prices
and to explain in one sentence why long bonds are riskier (compounding over more periods).
:::

::: recap Key takeaways
- Hold-to-maturity return on a ZCB: \((1+r_{t,n})^n - 1\), locked in at purchase (no default).
- One-period return: \(R_{t,t+1} = P_{t+1,n-1}/P_{t,n} - 1\); it is negative if rates rise enough.
- Prices and yields move inversely; longer maturity means bigger price swings because the rate compounds over more periods.
- Short bonds trade price risk for reinvestment risk. The "safe" maturity depends on when you need the cash.
- Long-term bonds are subject to interest-rate risk even though their final payoff is risk-free.
:::
