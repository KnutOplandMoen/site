---
title: 'Bonds: Pricing, Yields and the Term Structure'
short: 'Bonds'
lectures: 'L5, L8 s.25–31, Recitation W5'
bmae: 'Ch. 3'
instructor: 'Prof. Choukhmane'
summary: 'How to price any risk-free bond from zero-coupon prices or spot rates, what a yield to maturity really measures, and what the shape of the yield curve says about future interest rates.'
objectives:
  - 'Describe fixed-income securities and classify bonds by issuer, maturity and collateral (Treasuries, agencies, corporates, munis, MBS/ABS).'
  - 'Convert between zero-coupon bond prices (discount factors) and annualized spot rates: \(P_t = 1/(1+r_t)^t\).'
  - 'Write the cash flows of a coupon bond and price it as a bundle of zero-coupon bonds, using either ZCB prices or spot rates.'
  - 'Bootstrap spot rates from coupon-bond prices, build replicating portfolios, and design an arbitrage when a price is out of line.'
  - 'Compute and interpret the yield to maturity (the IRR of a bond); explain the inverse price–yield relation and premium/par/discount bonds.'
  - 'State the Expectations Hypothesis, compute implied long rates and implied expected future short rates, and explain why a risk premium makes long rates higher on average.'
---
On any given day the U.S. Treasury, General Motors, the Commonwealth of Massachusetts and thousands of other issuers
borrow money by selling **bonds**: promises to pay fixed amounts on fixed future dates. The U.S. bond market is
enormous: about **$50 trillion** outstanding, and in 2025 issuers raised about **$11.4 trillion** through bonds,
compared with roughly **$0.2 trillion** through new stock (L5 s.6). When a firm finances a project, debt is usually the
first place it looks. When an investor or a pension fund looks for safe cash flows, Treasuries are the first stop.

This chapter answers one question that sits under everything else in fixed income: **what is a stream of promised,
risk-free cash flows worth today?** The NPV chapter already gives part of the answer: discount each cash flow. The
new point is that the market tells us *which* rate to use for *each* horizon. That information is in the prices of
**zero-coupon bonds**, and once we can read it, any other default-free bond can be priced by **replication**: a coupon
bond is a bundle of zero-coupon bonds, so by no-arbitrage it must cost the same as the bundle.

### Roadmap

1. **Fixed-income markets**: what bonds are, who issues them, and the vocabulary (face value, coupon, maturity).
2. **Zero-coupon bonds and spot rates**: the building blocks; the price of a ZCB *is* a discount factor, and it
   pins down the spot rate for that horizon.
3. **Coupon bonds**: pricing by replication with ZCBs, bootstrapping spot rates from coupon-bond prices, and
   exploiting a mispricing (arbitrage).
4. **Yield to maturity**: the single "average" rate that reproduces a bond's price (the bond's IRR), the inverse
   price–yield relation, and premium, par and discount bonds.
5. **The term structure**: why spot rates differ by maturity, the Expectations Hypothesis, risk premia and what
   inverted yield curves have meant historically.

### How this connects

This chapter uses only the PV toolkit from [Chapter 1](/ch/npv/), applied with a separate rate for each horizon.
The next chapter, [Bonds II: fixed-income risks](/ch/bond-risk/), asks what happens to these prices when rates move
(duration, immunization), when inflation erodes their real value, and when the issuer might default. Here we
assume **default-free** (Treasury) cash flows throughout, **annual** coupons and **annual compounding**, the
conventions used in all lectures, problem sets and exams of this course.

::: exam How bonds show up on the exam
The bond block is worth **15–25 points** on past midterms, and bonds are on the cumulative final. Typical
pieces: compute spot rates from ZCB prices, price a coupon bond by replication (Spring 2026 Q4: a $2,000-face 10%
bond replicated with 2, 2 and 22 ZCBs, $2,335.20), compute a price from a YTM or a 2-period YTM, bootstrap a spot
rate, and a True/False on what the yield curve implies under the Expectations Hypothesis (Spring 2026 Q1e).
Problem Set 2 (spot rates and NPV, bond prices and replication, the arbitrage bonus) and Lecture Question 4.1 are
the best templates; every one of them has an original variant in the practice sets of this chapter.
:::
