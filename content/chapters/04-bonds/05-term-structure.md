---
title: 'The Term Structure and the Expectations Hypothesis'
summary: 'Why spot rates differ by maturity: the Expectations Hypothesis links long rates to expected future short rates, a risk premium pushes long rates up, and the slope of the curve carries information about where rates and the economy are heading.'
slides: 'L5 s.28–44; L8 s.27–28, s.31'
minutes: 22
---

::: motivation
In February 2022 the U.S. yield curve was extraordinarily steep at the short end: about 0% for very short
maturities, but about 1.75% for 3 years (L5 s.41). Was the market telling us that the Federal Reserve was about to
raise rates? (It was: the Fed hiked aggressively through 2022.) In 2023 the opposite happened: short rates rose
**above** long rates, an "inverted" curve, a pattern that has preceded every U.S. recession since World War II
(L5 s.44). To read these signals you need a theory of what links rates at different horizons.
:::

## The term structure of interest rates

::: definition Term structure / yield curve
The set of spot rates for different maturities (different **terms**) is the **term structure of interest rates**,
also called the **yield curve**, because spot rates are the yields to maturity of zero-coupon bonds (L5 s.29).
\(r_t\) is the annualized **nominal** rate today for a single risk-free cash flow at \(t\), and it generally differs for
each \(t\).
:::

You have already seen one: the 09/29/26 curve computed in [Section 4.2](/ch/bonds/zero-coupon/), rising from 4.1%
(3 months) to about 5.6% (20 years). Curves come in a few typical shapes:

| Shape | What it looks like | Example in the course |
|---|---|---|
| Upward-sloping | long rates > short rates | 09/29/26 (4.1% → 5.6%); February 2022 (≈0% → ≈2.4%) |
| Inverted (downward-sloping) | short rates > long rates | LQ 4.1 (4.6%, 4.3%, 4.1%, 4.0%); 2023 (10-year minus 3-month ≈ −2%) |
| Flat | about the same at all maturities | |
| Rises, then falls (informal name, not used on the slides) | up first, then down | Spring 2026 midterm Q4 (1%, 5%, 4%) |

### Who sets these rates?

- The **central bank sets the short-term (overnight) nominal rate**, by buying and selling short-term bonds until
  the market rate hits its target (L5 s.35).
- **Long-term rates are set by the market**, through the prices investors are willing to pay for long bonds.

So what ties the long end to the short end? The lecture's main answer is the **Expectations Hypothesis**.

## The Expectations Hypothesis (EH)

### Two ways to invest for two years

You have $1 and a two-year horizon (L5 s.37). Two strategies:

| Strategy | Today | Year 1 | Year 2: you have |
|---|---|---|---|
| (a) Buy a 2-year zero, hold it | lock in \(r_{t,2}\) for 2 years | — | \((1+r_{t,2})^2\) |
| (b) Buy a 1-year zero, then roll into a new 1-year zero | earn \(r_{t,1}\) | reinvest at next year's 1-year rate | \((1+r_{t,1})(1+r_{t+1,1})\) |

Strategy (b) depends on next year's 1-year rate \(r_{t+1,1}\), which is not known today. The **EH says investors price
bonds so that they are indifferent between the two strategies, in expectation.** If the 2-year rate were higher than
what rolling over is expected to deliver, everyone would buy 2-year bonds, pushing their price up and their rate
down, and vice versa.

::: definition Expectations Hypothesis (L5 s.35–36)
Long-term interest rates equal the expected average of short-term interest rates until maturity. Precisely, any
long-term rate is the **geometric average** of the current and expected future one-period rates:
\[ (1 + r_{t,2})^2 = (1 + r_{t,1})\,\bigl(1 + E_t(r_{t+1,1})\bigr) \]
- \(r_{t,1}\): the 1-year rate at date \(t\) (today). \(r_{t,2}\): the annualized 2-year rate today.
- \(E_t(r_{t+1,1})\): today's expectation of the 1-year rate that will prevail one year from now.
:::

Taking logs (or for small rates), the geometric average is close to the **arithmetic** average:
\[ r_{t,2} \approx \tfrac{1}{2}\bigl(r_{t,1} + E_t(r_{t+1,1})\bigr) \]

(Notation: \(r_{t,n}\) with \(t\) = today is the same object as \(r_n\) in the previous sections; past exams also write
\(s_n\).)

:::: example The EH in numbers (L5 s.38)
The 1-year rate is 1% today and the market expects it to be 3% one year from now. What 2-year rate does the EH
predict?

::: solution
Exact (geometric average):
\[ r_{t,2} = \bigl[(1.01)(1.03)\bigr]^{1/2} - 1 = (1.0403)^{1/2} - 1 = 1.995\% \]
Approximate (arithmetic average): \(\tfrac12(1\% + 3\%) = 2\%\).

The 2-year rate lies **above** today's 1-year rate because short rates are expected to **rise**. An upward-sloping
curve, under the EH, is the market forecasting higher short rates.
:::
::::

<div data-q="bonds-term-structure-01"></div>

### The general version

The same indifference argument works for any horizon \(n\): holding an \(n\)-year zero must match rolling over one-year
bonds \(n\) times, in expectation (L5 s.39; L8 s.31):

::: formula Expectations Hypothesis, general form
\[ (1 + r_{t,n})^n = (1 + r_{t,1})\,\bigl(1 + E_t(r_{t+1,1})\bigr)\,\bigl(1 + E_t(r_{t+2,1})\bigr)\cdots\bigl(1 + E_t(r_{t+n-1,1})\bigr) \]
- \(r_{t,n}\): today's annualized \(n\)-year spot rate.
- \(E_t(r_{t+k,1})\): today's expectation of the 1-year rate that will hold from year \(t+k\) to \(t+k+1\); the last
  one, \(E_t(r_{t+n-1,1})\), covers the year just before maturity.
- Approximation: \(r_{t,n} \approx \frac{1}{n}\bigl[r_{t,1} + E_t(r_{t+1,1}) + \dots + E_t(r_{t+n-1,1})\bigr]\).
:::

<div data-widget="bonds-eh-curve" data-title="Building the yield curve from expected short rates"></div>

## Reading the curve backwards: implied expected future rates

The EH is usually used the other way around: given today's spot rates (from bond prices), **what short rates does
the market expect?** Rearranging the 2-year EH:

::: formula Implied expected 1-year rate next year
\[ 1 + E_t(r_{t+1,1}) = \frac{(1+r_{t,2})^2}{1+r_{t,1}} = \frac{P_1}{P_2} \]
More generally, the 1-year rate expected for year \(n\) (from \(t+n-1\) to \(t+n\)) is
\[ 1 + E_t(r_{t+n-1,1}) = \frac{(1+r_{t,n})^n}{(1+r_{t,n-1})^{n-1}} = \frac{P_{n-1}}{P_n} \]
where \(P_n\) is the price today of a ZCB paying $1 at year \(n\). Approximation: \(E_t(r_{t+1,1}) \approx 2r_{t,2} - r_{t,1}\).
:::

The ZCB-price form is the fastest on an exam: the ratio of two adjacent zero prices is one plus the implied rate for
the year between them.

:::: example What did the market expect on 09/29/26?
Using the lecture's ZCB prices \(P_1 = 0.956\), \(P_2 = 0.908\), \(P_3 = 0.864\): what 1-year rates does the EH imply for
next year and for the year after?

::: solution
\[ 1 + E_t(r_{t+1,1}) = \frac{P_1}{P_2} = \frac{0.956}{0.908} = 1.05286 \;\Rightarrow\; E_t(r_{t+1,1}) = 5.29\% \]
\[ 1 + E_t(r_{t+2,1}) = \frac{P_2}{P_3} = \frac{0.908}{0.864} = 1.05093 \;\Rightarrow\; E_t(r_{t+2,1}) = 5.09\% \]
Check with rates: \(1.04944^2/1.04603 = 1.05286\). ✓ Today's 1-year rate is 4.60%, so (if the EH holds) the market
expects the 1-year rate to rise to about 5.3% next year and then stay around 5.1%.
:::
::::

:::: example Flat prices, falling rates (Spring 2026 midterm Q1e style)
Zero-coupon bonds maturing in 1, 2 and 3 years all trade at $0.97 per $1 face. Assume the EH holds. Is the expected
1-year rate next year lower than today's 1-year rate?

::: solution
Spot rates: \(r_1 = 1/0.97 - 1 = 3.09\%\), \(r_2 = (1/0.97)^{1/2} - 1 = 1.53\%\), \(r_3 = (1/0.97)^{1/3} - 1 = 1.02\%\). The
curve slopes **down**.

Implied expected 1-year rate next year: \(P_1/P_2 - 1 = 0.97/0.97 - 1 = 0\%\) (the same for the year after). So yes:
under the EH the market expects the 1-year rate to drop from 3.09% to 0%. **True.** Equal prices for later payments
mean money is expected to earn nothing between those dates.
:::
::::

<div data-q="bonds-term-structure-04"></div>

## Beyond the EH: the risk premium

Is the EH right? The lecture's answer: it is a useful starting point, but it does not hold exactly (L5 s.40; L8 s.31).

- **Not everyone has the same horizon.** The indifference argument assumes a two-year investor.
- **Long bonds are risky.** "What if I need my money back next year and the bond price has dropped?" A long bond
  sold before maturity can lose value if rates rise (that is [interest-rate risk](/ch/bond-risk/interest-rate-risk/),
  next chapter). A 1-year bond held for a year has no such risk.

Investors therefore demand **extra compensation** for holding long bonds. The lecture writes the modified EH as
\[ (1+r_{t,2})^2 = (1+r_{t,1})\bigl(1+E_t(r_{t+1,1})\bigr) + \text{Risk Premium} \]

::: note About the printed formula
L5 s.40 prints this formula with unbalanced parentheses and adds the premium outside the product. Treat it as
conceptual: long rates = what expected short rates imply **plus** a premium for bearing the risk of long bonds. The
course does not ask you to compute a risk premium.
:::

**Implications** (L5 s.40):

1. Long-term bonds, on average, earn **higher** per-period returns than short-term bonds. U.S. data since 1952: average
   return on 3-month Treasuries **4.6%**, on 30-year Treasuries **6.5%**.
2. The term structure reflects **two** things: (i) expectations of future short rates and (ii) a risk premium for long
   bonds because they are riskier.
3. As a result, the curve slopes **up on average**, even when the market expects no change in short rates. An upward
   slope is therefore weaker evidence of expected rate increases than the pure EH suggests. Rates "implied" by the
   EH **overstate** expected future short rates when there is a positive risk premium. (L8 s.31 adds that long
   rates have been higher than short rates on average, "though note not true currently!")

### Putting it together: two readings of a curve

Back to February 2022 (L5 s.41). The curve rose very steeply from about 0% to about 1.75% over three years, then
crept up to about 2.4% at 20 years (and about 2.3% at 30).

- The **steep short end** is best read through the EH: the market expected the Fed to raise short rates quickly.
  It did, in 2022.
- The **gentle rise at long maturities** is more naturally explained by a **risk premium**: longer-maturity bonds are
  riskier, so investors require a higher annual rate, even without further expected rate increases.

### Inverted curves and recessions

When short rates exceed long rates, the EH reading is that **short rates are expected to fall**. That usually happens
when markets expect the central bank to cut rates in response to a slowing economy. Historically, an inversion
of the 10-year-minus-3-month Treasury spread "has preceded every U.S. recession since WWII… though not written in
stone for the future" (L5 s.44). The spread was deeply negative (about −2%) in 2023 and back to about +1% by 2026.

::: note Beyond the course: forward rates
Textbooks call \(P_{n-1}/P_n - 1\) the **forward rate** for year \(n\): the rate you can lock in today for borrowing or
lending between \(n-1\) and \(n\) by trading zeros. The course does not use forward-rate notation. It works with the
EH-implied expected future short rate \(E_t(r_{t+n-1,1})\), which equals the forward rate when the EH holds.
:::

::: pitfall Common mistakes
- **Subtracting instead of dividing.** \(E_t(r_{t+1,1}) = (1+r_{t,2})^2/(1+r_{t,1}) - 1\). The quick version
  \(2r_{t,2} - r_{t,1}\) is only an approximation.
- **Forgetting the exponent.** The 2-year rate is annualized, so you compare \((1+r_{t,2})^2\) with the two-year product.
- **Reading a downward-sloping curve as "long bonds are cheap".** Under the EH it means short rates are expected to
  fall.
- **Taking the EH as fact.** With a risk premium, an upward slope does not necessarily mean rates are expected to rise.
- **Equal ZCB prices ≠ equal rates.** Equal prices across maturities imply a falling curve (Spring 2026 Q1e).
:::

::: exam How this shows up
Expect a T/F like Spring 2026 Q1e ("flat ZCB prices ⇒ the expected short rate next year is lower: True"), a
computation of an implied 2-year rate or implied expected future 1-year rate (exact vs. approximate), and
qualitative questions on what an upward-sloping or inverted curve suggests and why the EH fails (risk premium).
The EH formula belongs on your formula sheet: the exam's formula page only has annuity formulas.
:::

::: recap
- The **term structure** (yield curve) is the set of spot rates by maturity; shapes: upward-sloping, flat, inverted (or rising then falling).
- The central bank sets the overnight rate; long rates are set by the market.
- **EH:** \((1+r_{t,n})^n = (1+r_{t,1})(1+E_t r_{t+1,1})\cdots(1+E_t r_{t+n-1,1})\): long rates are geometric averages
  of expected short rates. Arithmetic average ≈ approximation.
- Implied expected 1-year rate next year: \((1+r_{t,2})^2/(1+r_{t,1}) - 1 = P_1/P_2 - 1\).
- Up-sloping curve ⇒ (under EH) short rates expected to rise; inverted ⇒ expected to fall. Inversions have
  preceded U.S. recessions.
- In reality long bonds carry a **risk premium**: on average long rates > short rates (4.6% vs 6.5% average
  returns since 1952), so the EH overstates expected future short rates.
:::
