---
title: 'Net Present Value and the Time Value of Money'
short: 'NPV'
lectures: 'L1, L2 s.3–20'
bmae: 'Ch. 2'
instructor: 'Prof. Choukhmane'
summary: 'How to convert cash flows between dates, value any stream with NPV, and use the perpetuity and annuity shortcuts for savings plans, loans, mortgages, inflation and firm valuation.'
objectives:
  - 'Compute the PV of a future cash flow and the FV of a present one for any rate and horizon, and explain the discount rate as an exchange rate between dates (risk-free rate + risk premium).'
  - 'Compute the NPV of any finite stream; use scaling, additivity and splitting by time; choose between strategies by NPV.'
  - 'Turn a quoted APR into the per-period rate (and, lower priority, the effective annual rate), and match the rate to the payment period.'
  - 'Value perpetuities, growing perpetuities (\(r > g\)), annuities and growing annuities (incl. \(r = g\)), and handle annuities due and deferred streams by shifting timing.'
  - 'Solve for an unknown payment, amount or rate (savings plans, car loans, mortgages, leases, lotteries, career choices).'
  - 'Compute a mortgage payment, build and read an amortization schedule, compute the remaining balance and evaluate a refinancing.'
  - 'Convert between real and nominal rates and cash flows, and keep discounting consistent.'
  - 'Value a business as an explicit forecast plus a terminal value, and go from enterprise value to equity value per share.'
---
Every financial decision in this course comes down to one problem: **cash flows arrive at different dates, and a
dollar at one date is not a dollar at another.** A mortgage is a big sum today traded for 360 smaller sums later. A
retirement plan trades decades of deposits for one future target. A company is a claim on cash flows that may last
forever. This chapter builds the single tool that values all of them, **net present value (NPV)**, and the four
shortcuts (perpetuity, growing perpetuity, annuity, growing annuity) that make it fast.

It rests on the principles of [Chapter 0](/ch/introduction/four-principles/). *Today > tomorrow* gives us
discounting. *Safe > risky* puts a risk premium in the discount rate. *No arbitrage* lets us add present values
and build complicated streams out of simple ones.

**Roadmap.**

1. [Time value of money](/ch/npv/time-value/) — the discount rate as an exchange rate between dates; PV.
2. [NPV and the NPV rule](/ch/npv/npv-rule/) — valuing a stream; the AI-strategy example; scaling and additivity.
3. [Future value and compounding](/ch/npv/future-value/) — FV, the $24 Manhattan purchase, APR vs EAR.
4. [Perpetuities](/ch/npv/perpetuities/) — constant and growing; the pet-food and MIT-chair examples; McDonald's.
5. [Annuities](/ch/npv/annuities/) — constant and growing; the car deal; retirement savings; annuities due;
   deferred streams; the lottery.
6. [Mortgages, amortization and refinancing](/ch/npv/mortgages/) — the $400,000 mortgage; why you still owe so much
   after 10 years; when refinancing pays.
7. [Real vs nominal](/ch/npv/real-nominal/) — inflation, real rates, and keeping discounting consistent.
8. [Valuing a business](/ch/npv/valuing-a-business/) — explicit forecast plus terminal value; from enterprise value
   to equity.

**Why it matters for the exam.** Both past midterms gave **25 points** to a growing-annuity life decision. Spring 2025
asked about an MBA versus an engineering career; Spring 2026 asked about a retirement savings plan with an inflation
twist. The True/False block regularly includes "it depends on the discount rate" and inflation traps (APR vs EAR
comparisons also appeared, but were marked "not yet covered" in the posted versions). The exam attaches a page with the four annuity and perpetuity formulas, plus power tables such as
\(1.10^{30} = 17.45\). So the challenge is not remembering formulas but **setting up the timing correctly**: when the
first payment arrives, which date a formula values a stream at, and whether rates and periods match. Every section
below ends with exam-style practice, and the [chapter exam](/ch/npv/exam/) is a full midterm-style NPV block.

::: exam What the formula page gives you
\[ \sum_{t=1}^{\infty}\frac{A}{(1+r)^t} = \frac{A}{r}, \qquad \sum_{t=1}^{\infty}\frac{A(1+g)^{t-1}}{(1+r)^t} = \frac{A}{r-g}, \]
\[ \sum_{t=1}^{T}\frac{A}{(1+r)^t} = \frac{A}{r}\left[1-\frac{1}{(1+r)^T}\right], \qquad \sum_{t=1}^{T}\frac{A(1+g)^{t-1}}{(1+r)^t} = \frac{A}{r-g}\left[1-\frac{(1+g)^T}{(1+r)^T}\right]. \]
All four assume the **first payment is at \(t = 1\)** and give the value at \(t = 0\). Everything else (APR/EAR,
annuities due, deferral, real vs nominal, mortgage balances) must be on your own formula sheet or in your head.
:::
