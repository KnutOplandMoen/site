---
title: 'Bond Risk: Duration, Inflation and Default'
short: 'Bond Risk'
lectures: 'L6'
bmae: 'Ch. 3, 23–24'
instructor: 'Prof. Choukhmane'
summary: 'Why “safe” bonds can still lose money: how to measure interest-rate risk with duration, hedge it by matching durations, and recognise inflation and default risk.'
objectives:
  - 'Compute hold-to-maturity and one-period (holding-period) returns on zero-coupon bonds, and explain why long bonds are risky even when their final payoff is certain.'
  - 'Compute Macaulay duration \(D\) as the PV-weighted average time of a bond’s cash flows, and modified duration \(MD = D/(1+y)\).'
  - 'Estimate percentage and dollar price changes with \(\Delta P/P \approx -MD \times \Delta y\), and explain when the approximation works well (small, parallel shifts).'
  - 'Apply the duration facts: zero-coupon bond \(D\) = maturity, coupon bond \(D\) < maturity, higher coupon means lower \(D\), perpetuity \(D = (1+y)/y\), portfolio \(D\) = value-weighted average.'
  - 'Immunize a liability by setting \(D^{A}P^{A} = D^{L}P^{L}\); choose weights in two bonds to hit a target duration, and explain why you must rebalance (SVB, S&Ls, GM pension).'
  - 'Convert nominal to real returns with \(1+r_{real} = (1+r_{nom})/(1+i)\); explain inflation risk, TIPS and breakeven inflation.'
  - 'Price a defaultable zero-coupon bond with \(P = [p \times \$1 + (1-p)\times 0]/(1+r)\), distinguish promised yield from expected return (derived from the slide formula), and know the rating categories.'
---
In the previous chapter, [Bonds](/ch/bonds/), you learned to **price** a bond: discount each promised cash flow at the right
spot rate, or equivalently at one yield to maturity. Pricing assumed that we knew today's rates. But rates move every
day, and a bond's price moves with them. This chapter answers the question every bond investor, bank treasurer and
pension manager faces: **how risky is a bond whose promised payments are fixed?**

The lecture (L6) gives three answers, one for each source of risk:

1. **Interest-rate risk.** A 30-year U.S. Treasury will pay exactly what it promises, yet its *quarterly* return has
   ranged from roughly −15% to +33% since 1972. If you might sell before maturity, rising rates mean capital losses.
   In March 2023, **Silicon Valley Bank** failed after parking short-term deposits in long-term bonds just before rates
   rose. In the 1980s, **747 savings & loans** failed for the same reason.
2. **Inflation risk.** Bonds promise *dollars*, not purchasing power. A nominally risk-free bond has a risky *real*
   return when inflation is uncertain; TIPS remove that risk, and the gap between nominal and TIPS yields tells you
   what inflation the market expects.
3. **Default risk.** Outside safe government bonds, the issuer may not pay. Ratings (AAA … CCC) summarise how likely
   that is, and the **promised** yield on a risky bond is higher than the return you should **expect**.

Together these risks explain why long-term yields usually exceed short-term rates. They are the reason the expectations
hypothesis from the previous chapter is "only a starting point".

### Roadmap

| Section | Question it answers | Key tool |
|---|---|---|
| [Interest-rate risk](/ch/bond-risk/interest-rate-risk/) | Why can a default-free bond lose money? | One-period return \(R_{t,t+1}\) |
| [Duration](/ch/bond-risk/duration/) | How much does the price move when yields move? | \(D\), \(MD\), \(\Delta P/P \approx -MD\,\Delta y\) |
| [Immunization](/ch/bond-risk/immunization/) | How do I hedge a future liability? | \(D^{A}P^{A} = D^{L}P^{L}\), two-bond weights |
| [Inflation risk](/ch/bond-risk/inflation-risk/) | What is my return in purchasing power? | \(1+r_{real} = \frac{1+r_{nom}}{1+i}\), TIPS, breakeven |
| [Default risk](/ch/bond-risk/default-risk/) | What if the issuer does not pay? | \(P = \frac{p\cdot\$1}{1+r}\), ratings |

### What the exams ask

Bonds were worth **15–25 points** on each past midterm, and duration is on the final-review slide (L20 s.17). Expect:

- a **duration table by hand** (2–4 cash flows), then \(MD\), then the MD estimate of a price change in % and in $
  (Spring 2025 Q2);
- **comparing the duration** of two strategies, sometimes with spot-rate PVs as weights (Spring 2026 Q4c);
- **True/False with explanation** on duration facts (higher coupon means lower risk) and on immunization (a pension fund
  holding T-bills is *not* minimum-risk);
- **two-bond immunization weights** (GM mini-case, Problem Set 2 P3, the bonds recitation);
- short **real-return**, **breakeven** and **default-pricing** computations, plus rating-category recall.

The course does not test convexity formulas. You only need to know, from the picture, that the MD straight line
understates the true price and is less accurate for large yield changes.
