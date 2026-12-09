---
title: 'Mortgages, Amortization and Refinancing'
summary: 'A fixed-rate mortgage is an annuity: compute the monthly payment, see why early payments are mostly interest, find the balance at any date as the PV of the remaining payments, and decide whether refinancing pays.'
slides: 'L1 s.63–70; L2 s.13–20; PSet 1 P2, P4'
minutes: 22
---

::: motivation
"A trip to the bank" (L1 s.66): you find an apartment for $700,000. You put down $300,000 and finance the remaining
$400,000 with a 30-year fixed-rate mortgage at 4.129% APR, compounded monthly. What is your monthly payment? Ten years
later you open your mortgage statement and wonder: "Why do we still owe the bank so much?" (L1 s.69). And when rates
fall, should you refinance? The mortgage is the largest financial contract most households ever sign, and it is
nothing but an annuity.
:::

## How a fixed-rate mortgage works

Typical features of U.S. fixed-rate mortgages (L1 s.64):

- **Down payment** of (usually) at least 20% of the price. You borrow the rest.
- The property is **collateral**. If you default, the lender can foreclose and sell it.
- A **fixed monthly payment** for the life of the loan, typically 15 or 30 years.
- An **option to refinance** if interest rates drop: repay the remaining loan in full by taking out a new loan at the
  lower rate for the remaining balance.

On a timeline (L1 s.65), the borrower receives the loan at \(t = 0\) and pays an annuity \(A\) every month for
\(N = 360\) months. The bank's cash flows are the mirror image. A fair loan has zero NPV at the loan rate: **the
loan amount equals the PV of the payments.**

## The monthly payment

"Recipe for all questions: figure out the equation to use, the numbers to plug in, and the unknown to solve for"
(L1 s.67). The equation is the annuity formula. The numbers use **monthly** units: \(r = \text{APR}/12\) and
\(T = 360\). The unknown is \(A\).

:::: example A trip to the bank (L1 s.66–68)
Loan $400,000, 30 years, 4.129% APR compounded monthly. Find the monthly payment.

::: solution
Monthly rate: \(r = 0.04129/12 = 0.0034408\). Number of payments: \(T = 360\).
\[ 400{,}000 = \frac{A}{0.0034408}\left(1 - \frac{1}{1.0034408^{360}}\right) = 206.236\,A \quad\Rightarrow\quad A = \$1{,}939.53. \]
The effective annual rate is \((1.0034408)^{12} - 1 = 4.208\%\) ([Future value](/ch/npv/future-value/)).
:::
::::

<div data-q="npv-mortgages-01"></div>

## The amortization schedule

Each payment first covers the month's interest on the outstanding balance. Whatever is left repays principal
(L1 s.69–70):

::: formula Amortization, month by month
\[ \begin{aligned} \text{Interest}_m &= r \times \text{Balance}_{m-1} \\ \text{Principal}_m &= A - \text{Interest}_m \\ \text{Balance}_m &= \text{Balance}_{m-1} - \text{Principal}_m \end{aligned} \]
:::

Month 1: interest \(= 400{,}000 \times 0.0034408 = \$1{,}376.33\). Principal \(= 1{,}939.53 - 1{,}376.33 = \$563.20\).
New balance \(= 400{,}000 - 563.20 = \$399{,}436.80\). Repeat 360 times (L1 s.70):

| Month | Interest | Principal | Payment | Remaining balance |
|---:|---:|---:|---:|---:|
| 1 | 1,376.33 | 563.20 | 1,939.53 | 399,436.80 |
| 2 | 1,374.40 | 565.13 | 1,939.53 | 398,871.67 |
| 3 | 1,372.45 | 567.08 | 1,939.53 | 398,304.59 |
| 120 | 1,091.95 | 847.58 | 1,939.53 | 316,503.07 |
| 121 | 1,089.03 | 850.49 | 1,939.53 | 315,652.58 |
| 240 | 659.58 | 1,279.95 | 1,939.53 | 190,412.42 |
| 241 | 655.18 | 1,284.35 | 1,939.53 | 189,128.07 |
| 359 | 13.28 | 1,926.25 | 1,939.53 | 1,932.87 |
| 360 | 6.65 | 1,932.88 | 1,939.53 | 0.00 |

**Why you still owe so much.** In month 1, 71% of the payment is interest. After 10 years (120 payments, $232,744
paid in total) you have repaid only \(400{,}000 - 316{,}503 = \$83{,}497\) of principal. Even after 15 years you still owe
$259,932. Interest is charged on a large balance early on, so principal is repaid slowly at first and quickly at the
end. Over the life of the loan you pay \(360 \times 1{,}939.53 - 400{,}000 = \$298{,}230\) of interest.

### The balance is the PV of the remaining payments

You do not need to build the table to find the balance at a given date. "Principal = remaining loan amount = NPV of
remaining loan repayments" (L1 s.69). After \(k\) payments:
\[ \text{Balance}_k = \frac{A}{r}\left(1 - \frac{1}{(1+r)^{N-k}}\right). \]
After 120 payments, 240 remain: \(1{,}939.53 \times \frac{1}{0.0034408}\left(1 - 1.0034408^{-240}\right) = \$316{,}503.07\). This matches the
table. Why must it? To repay the loan today you must hand the bank something worth exactly what it is still owed,
which is the PV of the payments it would otherwise receive.

Explore the schedule below. Move the rate and the term, and switch on refinancing.

<div data-widget="npv-mortgage" data-title="Mortgage amortization and refinancing"></div>

<div data-q="npv-mortgages-06"></div>

## Refinancing

Suppose rates drop. Refinancing means taking a new loan at the new rate for the **current balance**, using it to
repay the old loan, and making the new (lower) payment for the remaining term. The decision is an NPV calculation:
compare the PV of the payment savings with the cost of refinancing (fees, closing costs).

:::: example Should we refinance?
Five years ago you took a $400,000, 30-year mortgage at 6.5% APR. Rates have fallen to 5% APR (monthly compounding).
Refinancing the balance over the remaining 25 years costs $4,000 in fees. Should you refinance?

::: solution
1. **Old payment:** \(r_0 = 0.065/12\), \(A_0 = 400{,}000 \times r_0/(1 - (1+r_0)^{-360}) = \$2{,}528.27\).
2. **Balance after 60 payments** (PV of the remaining 300 payments at the old rate):
   \(B_{60} = 2{,}528.27 \times \frac{1}{r_0}\left(1 - (1+r_0)^{-300}\right) = \$374{,}443.91\).
3. **New payment** on that balance at \(r_1 = 0.05/12\) for 300 months: \(A_1 = \$2{,}188.96\).
4. **Monthly saving:** \(2{,}528.27 - 2{,}188.96 = \$339.31\) for 300 months.
5. **Value of the saving** at today's market rate of 5% (the rate at which you can now borrow and lend):
   \(339.31 \times \frac{1}{r_1}\left(1 - (1+r_1)^{-300}\right) = \$58{,}042\).
6. **NPV of refinancing** \(= 58{,}042 - 4{,}000 = +\$54{,}042\). **Refinance.**

Another way to see it: at the new 5% rate, the old loan's 300 remaining payments are worth
\(374{,}444 + 58{,}042 = \$432{,}486\), yet you have the right to pay them off for only \(B_{60} = \$374{,}444\). That right, the prepayment **option**, is what makes refinancing valuable
to you and costly to lenders. The course comes back to it in [Options everywhere](/ch/options/options-everywhere/).
:::
::::

<div data-q="npv-mortgages-10"></div>

## Comparing financing deals: the breakeven rate (PSet 1 P4)

When two loans differ in down payment and in monthly payments, compare their costs at **your** opportunity cost of
money. The rate that makes them equally attractive is a breakeven rate.

:::: example Two car dealers (PSet 1 P4)
Dealer A: $20,000 car, $2,000 down, $18,000 over 36 months at 8% APR. Dealer B: $19,500 car, $4,000 down, $15,500
over 36 months at 10% APR. At what discount rate are the two deals equally attractive?

::: solution
Payments: \(A_A = 18{,}000 \times (0.08/12)/(1 - (1 + 0.08/12)^{-36}) = \$564.05\) and \(A_B = 15{,}500 \times (0.10/12)/(1 - (1 + 0.10/12)^{-36}) = \$500.14\).

Choosing A instead of B means paying **$2,000 less today** and **$63.91 more per month** for 36 months. The deals are
equal when the PV of the extra payments equals $2,000:
\[ 2{,}000 = 63.91 \times \frac{1}{m}\left(1 - (1+m)^{-36}\right). \]
Trial and error gives \(m = 0.778\%\) per month, an APR of 9.34%. If your discount rate is **above**
9.34%, the extra payments are worth less than $2,000 to you, so **A** (paying later) is better. Below it, **B** is better.
:::
::::

::: pitfall Common mistakes
- **Using the APR as a monthly rate**, or using annual periods for monthly payments. Use \(r = \text{APR}/12\) and \(T\) in
  months.
- **Thinking the balance falls linearly.** Halfway through a 30-year loan you have repaid far less than half (35% in
  the lecture's mortgage).
- **Valuing refinancing by comparing undiscounted totals.** Discount the savings at the current rate and subtract
  the costs.
- **Refinancing the original loan amount.** The new loan is for the **current balance**.
:::

::: exam
Mortgages and loans were PSet problems (Robert's $950,000 loan at 4% APR: payment $4,535.45; the car-dealer
breakeven). On exams they appear as annuity set-ups: solve for a payment, find a balance as the PV of the remaining
payments, or a T/F such as "after 15 of 30 years, half the loan has been repaid" (false). APR → monthly rate
(APR/12) is the must-know conversion; the mortgage's EAR (L1 s.66) is a lower-priority extra.
:::

::: recap
- Mortgage = annuity: loan = PV of payments at \(r = \text{APR}/12\), \(T = 12 \times\) years. Lecture: $400k at 4.129% gives $1,939.53/month.
- Each payment is interest on the old balance plus principal. Early payments are mostly interest.
- Balance at any date = PV of remaining payments. Lecture: $316,503 still owed after 10 years.
- Refinance if the PV of the payment savings (at the new rate) exceeds the cost. The new loan is for the current balance.
- Compare loan offers at your opportunity cost. A breakeven rate tells you which deal wins on each side.
:::
