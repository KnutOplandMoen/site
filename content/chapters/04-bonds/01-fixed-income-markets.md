---
title: 'Fixed-Income Markets'
summary: 'What a bond is, who issues and buys bonds, how big the market is, and the vocabulary you need to read any bond.'
slides: 'L5 s.5–9, s.14–15, s.27; L8 s.26'
minutes: 14
---

::: motivation
Suppose your firm needs $500 million for a new plant. You could sell new shares, but in practice firms raise far more
money by **borrowing**: in 2025, U.S. issuers raised more than **$11.4 trillion** in the bond market versus about
**$0.2 trillion** in new equity (L5 s.6). On the other side of each of those bonds sits an investor (a pension fund,
an insurer, a foreign central bank) who wants to know what the promised payments are worth. Before we can price
anything, we need to know what these securities are and how to read them.
:::

## What is a fixed-income security?

::: definition Fixed-income security
A financial claim with **promised cash flows of fixed amounts, paid at fixed dates**, in exchange for cash paid
today (L5 s.8, s.45). A **bond** is the standard example: the issuer (borrower) receives the price today and
promises the holder (lender) a schedule of payments.
:::

Two words in that definition matter.

- **Promised.** The payments are contractual. For a U.S. Treasury we treat them as certain (default-free). For a
  corporation the promise can be broken. Default risk is a topic of the [next chapter](/ch/bond-risk/default-risk/).
- **Fixed** refers to the *cash flows*, **not to the price**. Because the cash flows are fixed, the bond's value today
  is the present value of those cash flows, and that present value changes whenever market interest rates change.
  This is the "inverse relationship" between prices and rates that runs through the whole chapter.

::: intuition Fixed payments, moving price
A 4% U.S. Treasury note maturing in November 2035 pays $4 per $100 of face value per year (in this course's annual-coupon convention), whatever happens. Yet
its market price moved from about **$100.3** (late February 2026, when the 10-year yield was near its low of about
3.95%) to about **$91.2** by September/October 2026, when the 10-year yield had risen to about 5.3% (L5 s.27). Nothing about the promised
payments changed. What changed is the rate at which the market discounts them: higher rates, lower PV, lower price.
:::

<div data-q="bonds-fixed-income-markets-02"></div>

## Classifying bonds: who, how long, what collateral

The lecture classifies bonds by three questions (L5 s.8): **Who is borrowing? For how long? With what collateral?**

| Category | Who borrows | Examples |
|---|---|---|
| Government (sovereign) debt | National governments | U.S. Treasury bills, notes and bonds; German Bunds; Japanese Government Bonds (JGBs); UK Gilts |
| Federal agency securities | Government-sponsored agencies | Fannie Mae, Freddie Mac, Federal Home Loan Banks (FHLBs) |
| Corporate securities | Companies | Commercial paper (CP), medium-term notes (MTNs), corporate bonds |
| Municipal securities ("munis") | States, cities, school districts, … | Bonds of states, cities and school districts |
| Mortgage-backed (MBS) and other asset-backed securities (ABS) | Special-purpose vehicles that pool loans | Bonds paid from pools of mortgages, auto loans, credit-card receivables |

A few points worth knowing:

- **Corporate debt is senior to equity but carries no voting rights** (L8 s.26). Bondholders are paid before
  shareholders, and in exchange they give up control: they cannot vote for the board.
- **Maturity** ("how long") ranges from overnight to 30 years or more. Treasury *bills* are short-term (one year or
  less), *notes* are medium-term and *bonds* are long-term. Commercial paper is short-term corporate borrowing.
- **Collateral** distinguishes, for example, an MBS (backed by a pool of mortgages) from an unsecured corporate bond
  (backed only by the firm's general promise to pay).

### How big is the market?

According to the SIFMA data on L5 s.6, about **$49.8 trillion** of bonds were outstanding in the U.S. in 2025:

| Segment | Outstanding ($ billions) | Share |
|---|---:|---:|
| Treasury | 30,267.3 | 60.8% |
| Corporate | 11,778.5 | 23.6% |
| Municipal | 4,414.5 | 8.9% |
| Federal agency | 2,026.6 | 4.1% |
| Other (unlabelled on the slide; computed residual) | 1,323.1 | 2.7% |
| **Total** | **49,810.0** | **100%** |

The Treasury market is by far the largest and most liquid. This matters for the rest of the chapter: Treasury prices
give the cleanest reading of the **risk-free** rate at each horizon.

::: note Optional: who's who (L5 s.9)
The lecture lists the players, marked as *optional supplementary material*. **Issuers**: governments, corporations,
commercial banks, states, municipalities, special-purpose vehicles, foreign institutions. **Intermediaries**:
primary dealers, other dealers, investment banks, credit-rating agencies. **Investors**: governments, pension funds,
insurance companies, commercial banks, mutual funds, hedge funds, foreign institutions, individuals.
:::

<div data-q="bonds-fixed-income-markets-05"></div>

## Anatomy of a bond

The lecture shows an actual 1979 U.S. Treasury note certificate (L5 s.15) and labels its parts. You need these five
terms for everything that follows:

::: definition Bond vocabulary
- **Issuer**: the borrower who owes the payments (e.g. the U.S. Treasury).
- **Face value** \(F\) (also *par value* or *principal*): the amount repaid at maturity, e.g. $1,000 or $100.
- **Coupon rate**: the annual interest promised, as a percentage of face value.
- **Coupon payment** \(C\) = coupon rate × face value, paid each period until maturity.
- **Maturity date** \(T\): the date of the last payment, when the holder receives the final coupon **plus** the face
  value.
:::

::: formula Cash flows of a bond with annual coupons
\[ CF_1 = C,\quad CF_2 = C,\quad \dots,\quad CF_{T-1} = C,\quad CF_T = C + F \]
\[ C = \text{coupon rate} \times F \]
A **zero-coupon bond** (coupon rate 0%) has only one cash flow: \(CF_T = F\).
:::

:::: example A 3-year 6% bond (L5 s.14)
A bond has face value $1,000, an annual coupon rate of 6% and matures in 3 years. Write down its cash flows.

::: solution
The coupon is \(C = 6\% \times \$1{,}000 = \$60\) per year. At maturity the holder receives the last coupon and the
principal:

| Year | 1 | 2 | 3 |
|---|---:|---:|---:|
| Cash flow | $60 | $60 | $60 + $1,000 = $1,060 |

The **coupon rate tells you only one thing: the size of the coupon payment.** It is *not* the rate at which these
cash flows should be discounted (L5 s.14). The L8 review slide (s.29) gives the same exercise with $100 face and a 4%
coupon: \(CF_1 = \$4\), \(CF_2 = \$4\), \(CF_3 = \$104\).
:::
::::

:::: example Reading a bond quote
A 5-year corporate bond with face value $5,000 pays a 4.5% annual coupon. How much does a holder receive in total
over the life of the bond, and when?

::: solution
Coupon \(C = 4.5\% \times \$5{,}000 = \$225\) at the end of years 1–4, and \(\$225 + \$5{,}000 = \$5{,}225\) at the end
of year 5. Total promised cash: \(5 \times 225 + 5{,}000 = \$6{,}125\).

Adding up promised cash like this is **not** a valuation: $225 in year 1 and $225 in year 5 are worth different
amounts today. The rest of this chapter is about the right way to add them up.
:::
::::

<div data-q="bonds-fixed-income-markets-08"></div>

::: note Semi-annual coupons
The 1979 note in the lecture paid a 9% coupon in two installments of $45 per $1,000 (February and August), which is
how U.S. Treasuries actually pay. **This course always computes with annual coupons and annual compounding** unless
a problem explicitly says otherwise (the bond problems in the problem sets and past exams never do). Clean/dirty prices, accrued interest
and day-count conventions are not part of the course.
:::

## Where we go from here

The lecture builds bond pricing in layers (L8 s.26):

1. **Risk-free zero-coupon bonds**: the simplest bond, one payment. Its price tells us the market's discount rate
   for that horizon (the **spot rate**). → [Section 4.2](/ch/bonds/zero-coupon/)
2. **Coupon bonds as portfolios of zero-coupon bonds** → [Section 4.3](/ch/bonds/coupon-bonds/), with yields in
   [Section 4.4](/ch/bonds/ytm/).
3. **The term structure** of spot rates and what drives it → [Section 4.5](/ch/bonds/term-structure/).
4. **Bond risks**: interest-rate risk, inflation risk and default risk → [next chapter](/ch/bond-risk/).

The same principle runs through all four layers: **no arbitrage**. Two ways of getting the same cash flows must cost
the same today.

::: pitfall Common mistakes
- Thinking a "fixed-income" security has a fixed *price*. Only the promised cash flows are fixed; the price moves
  inversely with interest rates.
- Forgetting the face value in the last cash flow (\(CF_T = C + F\), not \(C\)).
- Treating the coupon rate as the discount rate. A 6% coupon bond is not worth "6% discounting"; its value depends on
  market rates at each horizon.
- Calling bondholders owners. Corporate bondholders are **creditors**: senior to equity, but without votes.
:::

::: exam How this shows up
Market-size figures and the "who's who" are context; at most they appear as a qualitative True/False. What the exam
does test is the **cash-flow timeline** of a bond (coupon = rate × face; last payment = coupon + face) and the
idea that bond prices move inversely with rates, because every bond problem starts there.
:::

::: recap
- A fixed-income security promises **fixed amounts at fixed dates**; its **price** still moves with interest rates.
- Classify bonds by **who** borrows (Treasury, agency, corporate, muni, MBS/ABS), **for how long**, and **with what
  collateral**. Corporate bonds are senior to equity, with no voting rights.
- The U.S. bond market (≈ $50 trillion) dwarfs new equity issuance; Treasuries are ≈ 60% of it.
- Coupon = coupon rate × face value; the final cash flow is coupon + face. A zero-coupon bond pays only \(F\) at \(T\).
- The coupon rate sets the size of the payments. It is **not** a discount rate.
:::
