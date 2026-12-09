---
title: 'Annuities and Growing Annuities'
summary: 'A finite stream of equal (or steadily growing) payments: derive the formula from two perpetuities, then use it for loans, savings targets, career choices, leases and lotteries, including annuities due and deferred streams.'
slides: 'L1 s.53–62; L2 s.3–12; L8 s.9; PSet 1 P1, P3'
minutes: 30
---

::: motivation
A car dealer offers two deals (L1 s.58; L2 s.5). **A:** pay $30,000 for the car. **B:** take a car loan, get $2,000
cash back today, and pay $600 a month for 60 months at a quoted 6% annual rate. Which is cheaper? Sixty separate
discounting calculations would answer it, but the **annuity formula** does it in one line. Savings plans,
mortgages, leases, pensions, lottery payouts and salaries are all annuities, so this is the most heavily tested
formula in the first half of the course.
:::

## The annuity

::: definition Annuity
A stream of \(T\) equal payments \(A\), one per period, with the **first payment at \(t = 1\)** and the last at \(t = T\).
:::

::: formula Present and future value of an annuity
\[ \PV = \sum_{t=1}^{T}\frac{A}{(1+r)^t} = \frac{A}{r}\left(1 - \frac{1}{(1+r)^T}\right) \qquad \FV_T = \PV \times (1+r)^T = A\,\frac{(1+r)^T - 1}{r} \]
- \(A\): payment per period; \(r\): rate **per period**; \(T\): **number of payments**.
- PV is the value at \(t = 0\), one period before the first payment. \(\FV_T\) is the value at \(t = T\), the date of the
  last payment.
- The bracket \(\frac{1}{r}\left(1 - \frac{1}{(1+r)^T}\right)\) is the **annuity factor**: the PV of $1 per period for \(T\)
  periods. The lecture also writes it as \(\frac{1}{r} - \frac{1}{r(1+r)^T}\) (L1 s.60).
:::

### Where the formula comes from: two perpetuities (L1 s.53–54)

An annuity is a perpetuity **with its tail cut off**. Buy a perpetuity today. It pays \(A\) at \(t = 1, 2, \dots\) forever.
At date \(T\), sell the remaining payments, which form a perpetuity worth \(A/r\) at \(T\). What you are left with
is exactly \(A\) at \(t = 1, \dots, T\). By value additivity:
\[ \PV(\text{annuity}) = \underbrace{\frac{A}{r}}_{\text{buy perpetuity}} - \underbrace{\frac{A/r}{(1+r)^T}}_{\text{sell perpetuity at } T} = \frac{A}{r}\left(1 - \frac{1}{(1+r)^T}\right). \]

<figure class="fig">
<svg viewBox="0 0 680 210" width="100%" role="img" aria-label="An annuity as a perpetuity minus a delayed perpetuity">
  <text x="10" y="45">Perpetuity from t = 1</text>
  <text x="10" y="105">minus perpetuity from T+1</text>
  <text x="10" y="165">= annuity, t = 1 … T</text>
  <line x1="200" y1="40" x2="670" y2="40" class="axis"/><line x1="200" y1="100" x2="670" y2="100" class="axis"/><line x1="200" y1="160" x2="670" y2="160" class="axis"/>
  <g class="f1"><circle cx="270" cy="40" r="6"/><circle cx="320" cy="40" r="6"/><circle cx="370" cy="40" r="6"/><circle cx="470" cy="40" r="6"/><circle cx="530" cy="40" r="6"/><circle cx="580" cy="40" r="6"/></g>
  <g class="f4"><circle cx="530" cy="100" r="6"/><circle cx="580" cy="100" r="6"/></g>
  <g class="f1"><circle cx="270" cy="160" r="6"/><circle cx="320" cy="160" r="6"/><circle cx="370" cy="160" r="6"/><circle cx="470" cy="160" r="6"/></g>
  <text x="630" y="45">…</text><text x="630" y="105">…</text><text x="420" y="45">…</text><text x="420" y="165">…</text>
  <text x="220" y="195" text-anchor="middle">0</text><text x="270" y="195" text-anchor="middle">1</text><text x="320" y="195" text-anchor="middle">2</text>
  <text x="370" y="195" text-anchor="middle">3</text><text x="470" y="195" text-anchor="middle">T</text><text x="530" y="195" text-anchor="middle">T+1</text><text x="580" y="195" text-anchor="middle">T+2</text>
  <text x="220" y="30" text-anchor="middle">A/r</text>
  <text x="470" y="90" text-anchor="middle">A/r at T</text>
  <text x="220" y="150" text-anchor="middle">PV</text>
</svg>
<figcaption>Each dot is a payment of A. Removing a perpetuity that starts at T+1 (valued at A/r at date T) from a
perpetuity that starts at 1 leaves exactly T payments.</figcaption>
</figure>

:::: example Which deal should I take? (L1 s.58–60; L2 s.5–6)
Offer A: pay $30,000. Offer B: $2,000 cash back now, then $600 a month for 60 months. The quoted rate is 6% per year,
and payments are monthly.

::: solution
**Match the rate to the payments.** Monthly payments need a monthly rate: \(6\%/12 = 0.5\%\) per month, and \(T = 60\)
months.

"How much am I really borrowing?" The PV of the payments:
\[ \PV = 600\left(\frac{1}{0.005} - \frac{1}{0.005 \times 1.005^{60}}\right) = 600 \times 51.7256 = \$31{,}035. \]
Total cost of B in today's dollars: \(31{,}035 - 2{,}000 = \$29{,}035 < \$30{,}000\). **Take offer B.**
:::
::::

<div data-q="npv-annuities-04"></div>

### Solving for the payment

Often the PV is known (the amount borrowed) and the payment is the unknown. Invert the formula:
\[ A = \frac{\PV \times r}{1 - (1+r)^{-T}}. \]
For example, a $25,000 loan repaid in 5 annual payments at 8% requires \(A = 25{,}000 \times 0.08/(1 - 1.08^{-5}) = \$6{,}261.41\)
per year. Mortgages are the same calculation with monthly periods ([Mortgages](/ch/npv/mortgages/)). You can also
solve for \(T\) or for \(r\) by trying values until the formula balances (the PSet 1 car-dealer problem does this
for \(r\)). Logarithms give \(T\) directly, but that is a derived convenience the course does not use.

## The growing annuity

::: definition Growing annuity
\(T\) payments that start at \(A\) at \(t = 1\) and grow at rate \(g\) per period: \(A, A(1+g), \dots, A(1+g)^{T-1}\) at
\(t = 1, \dots, T\).
:::

::: formula Present value of a growing annuity
\[ \PV = \sum_{t=1}^{T}\frac{A(1+g)^{t-1}}{(1+r)^t} = \frac{A}{r-g}\left(1 - \frac{(1+g)^T}{(1+r)^T}\right) \]
\[ \text{Special case } r = g: \quad \PV = \frac{T \times A}{1+r}, \qquad \FV_T = T \times A \times (1+r)^{T-1} \]
- Same derivation: a growing perpetuity today minus a growing perpetuity starting at \(T+1\). The latter's first
  payment is \(A(1+g)^T\), so it is worth \(A(1+g)^T/(r-g)\) at \(T\).
- Unlike the growing perpetuity, \(r < g\) is fine here (the sum is finite). Only \(r = g\) needs the special case,
  because the formula becomes \(0/0\). When \(r = g\), every term equals \(A/(1+r)\).
- \(g = 0\) gives back the ordinary annuity. The lecture's summary slide presents this as *the* annuity formula
  (L1 s.72).
:::

To get the **future value** at \(T\), multiply by \((1+r)^T\):
\(\FV_T = A\,\dfrac{(1+r)^T - (1+g)^T}{r-g}\).

:::: example How much to save for retirement? (L1 s.55–57)
You are 30 and want $2 million at 65 (\(t = 35\)). You will save an amount that grows 5% per year, with the first
saving one year from now (35 deposits, at \(t = 1, \dots, 35\)). Your savings earn 8%. What is the first deposit \(A\)?

::: solution
**Recipe:** convert everything to the same date, set equal, solve.

1. PV of the target: \(2{,}000{,}000/1.08^{35} = \$135{,}269\).
2. PV of the deposits (growing annuity): \(\dfrac{A}{0.08 - 0.05}\left(1 - \dfrac{1.05^{35}}{1.08^{35}}\right) = 20.898\,A\).
3. Set equal: \(20.898\,A = 135{,}269\), so \(A = \$6{,}473\) per year (L1 s.57).

**Future-value approach** (same answer): \(A\,\dfrac{1.08^{35} - 1.05^{35}}{0.03} = 2{,}000{,}000\) gives \(A = \$6{,}473\). The two approaches
just evaluate the same equation at \(t = 0\) or at \(t = 35\).

The first deposit is only $6,473, but the last one, at 65, is \(6{,}473 \times 1.05^{34} = \$34{,}005\).
:::
::::

<div data-q="npv-annuities-07"></div>

## Payments that do not start at t = 1

All four formula-page formulas assume the **first payment at \(t = 1\)**. They value the stream **one period before
its first payment**. Exam problems are built on breaking that assumption. Two cases cover everything.

### Annuity due: first payment today

If payments occur at \(t = 0, 1, \dots, T-1\) (rent and leases paid in advance, lottery payouts), either

- treat the first payment separately: \(\PV = A + \text{annuity of } (T-1) \text{ payments}\), or
- note that every payment is one period earlier than in an ordinary annuity: \(\PV_{\text{due}} = \PV_{\text{ordinary}} \times (1+r)\).

:::: example Buying back a lease (PSet 1 P1)
You hold a 5-year office lease at $1M per year, **paid at the beginning of each year**. Just before the first payment
the owner asks to buy the lease back. Similar space now rents for $1.25M a year, and \(r = 6\%\). What is the minimum
compensation you should accept?

::: solution
Giving up the lease forces you to rent equivalent space at $1.25M instead of $1M. That is an **extra $0.25M per year at
\(t = 0, 1, 2, 3, 4\)**: an annuity due. (This is an opportunity-cost argument: what you lose by giving up the
lease.)
\[ \PV = 0.25 + 0.25 \times \frac{1}{0.06}\left(1 - \frac{1}{1.06^4}\right) = 0.25 + 0.25 \times 3.4651 = \$1.116\text{M}. \]
Ask for at least **$1.12 million**. Check: \(0.25 \times 4.2124 \times 1.06 = 1.116\).
:::
::::

### Deferred streams: first payment at t = k + 1

Apply the formula as if \(t = k\) were "today". It gives the value **at \(t = k\)**. Then discount that single number back
\(k\) periods: \(\PV_0 = V_k/(1+r)^k\).

:::: example The "scholarship" that is really a loan (PSet 1 P3)
A foundation pays a student $20,000 a year for four years, at \(t = 1, 2, 3, 4\). The student repays the $80,000
without interest, in 10 equal installments of $8,000 "starting one year after the expiration" of the scholarship.
\(r = 6\%\). What is the NPV of this scholarship to the foundation?

::: solution
**Outflows** (an ordinary annuity): \(20{,}000 \times \frac{1}{0.06}\left(1 - 1.06^{-4}\right) = 20{,}000 \times 3.4651 = \$69{,}302\).

**Inflows** (a deferred annuity). Read "expiration" as the date of the last scholarship payment, \(t = 4\). The
repayments then run from \(t = 5\) to \(t = 14\). The formula values them one period before the first one, at
\(t = 4\): \(8{,}000 \times 7.3601 = \$58{,}881\). Discount four years: \(58{,}881/1.06^4 = \$46{,}639\).

\[ \NPV = -69{,}302 + 46{,}639 = -\$22{,}663. \]

The "interest-free loan" is a gift worth about $22,700 per student. Even though the student repays every dollar, the
foundation gives up the interest it could have earned.

**State your timing assumption.** The wording admits a second reading: if the scholarship is taken to expire one year
after the last payment (\(t = 5\)), the repayments run from \(t = 6\) to \(t = 15\), are worth \(58{,}881/1.06^5 = \$43{,}999\)
today, and the NPV is −$25,303. On an exam, write the timeline you assume. A consistent answer under a clearly stated
reading earns the points.
:::
::::

:::: example MBA or engineering? (style of Spring 2025 Q3, 25 points)
Taylor (26) can work as an engineer: $100,000 at \(t = 1\), growing 4% a year until retirement at \(t = 40\). Or she can
do a 2-year MBA: tuition of $80,000 at \(t = 1\) and \(t = 2\), then a salary of $200,000 at \(t = 3\), growing 5% a year
until \(t = 40\). \(r = 6\%\). Which should she choose, and by how much?

::: solution
**Engineering:** 40 growing payments starting at \(t = 1\):
\[ \NPV_E = \frac{100{,}000}{0.06 - 0.04}\left(1 - \left(\frac{1.04}{1.06}\right)^{40}\right) = \$2{,}666{,}171. \]
**MBA:** the salary stream has \(40 - 3 + 1 = 38\) payments, and its first payment is at \(t = 3\). The formula therefore
values it at \(t = 2\):
\[ V_2 = \frac{200{,}000}{0.06 - 0.05}\left(1 - \left(\frac{1.05}{1.06}\right)^{38}\right) = \$6{,}049{,}156. \]
\[ \NPV_{MBA} = -\frac{80{,}000}{1.06} - \frac{80{,}000}{1.06^2} + \frac{6{,}049{,}156}{1.06^2} = -75{,}472 - 71{,}200 + 5{,}383{,}727 = \$5{,}237{,}056. \]
**Choose the MBA.** It adds \(5{,}237{,}056 - 2{,}666{,}171 = \$2{,}570{,}885\) of value. The two traps: counting
38 (not 40) payments, and discounting \(V_2\) by **two** periods (not three).
:::
::::

<div data-q="npv-annuities-08"></div>

:::: example What to do if you win the lottery? (L1 s.62; L2 s.12, "left as an exercise")
Mega Millions offers a $323 million jackpot as an annuity: one payment **immediately**, then 29 annual payments, each
5% larger than the previous one. The cash option is $145.7 million. Which should you take?

::: solution
**First payment.** The 30 payments sum to the jackpot: \(A(1 + 1.05 + \dots + 1.05^{29}) = A \times 66.439 = 323\),
so \(A = \$4.862\)M at \(t = 0\), growing to \(4.862 \times 1.05^{29} = \$20.01\)M at \(t = 29\).

**PV of the annuity.** This is a growing annuity **due**. At \(r = 5\% = g\), every payment has the same PV,
\(4.862 \times 1.05^k/1.05^k = 4.862\), so \(\PV = 30 \times 4.862 = \$145.85\)M, almost exactly the cash option.
At 6% the annuity is worth $127.5M, and at 4% $168.1M.

**Decision.** If your discount rate is above about 5%, take the cash. Below about 5%, take the annuity. The lottery
has priced the two options to break even at roughly 5%.
:::
::::

## Try it: annuity explorer

Set the payment, rate, growth and the date of the first payment (0 = annuity due, 1 = ordinary, more than 1 =
deferred). Each wide, translucent bar is a payment, and the narrow solid bar inside it is that payment's present value.
Check the formula's rule: it values the stream at the dashed line, one period before the first payment.

<div data-widget="npv-annuity" data-title="Annuity and growing-annuity explorer"></div>

::: pitfall Common mistakes (the ones exams punish)
- **Wrong number of payments.** From \(t = 3\) to \(t = 40\) inclusive is **38** payments, not 37 or 40.
- **Wrong discounting date for a deferred stream.** The formula gives the value one period before the first payment,
  so a stream starting at \(t = 3\) is valued at \(t = 2\) and discounted by \((1+r)^2\).
- **Annuity due treated as ordinary.** Rent paid in advance, or a lottery's immediate payment, must be multiplied by \((1+r)\)
  (or the first payment added separately).
- **Mismatched periods.** Monthly payments need a monthly rate and \(T\) in months.
- **Comparing undiscounted sums.** A $323M jackpot is not worth $323M.
- **The \(r = g\) case.** Do not divide by zero. Use \(\PV = TA/(1+r)\).
:::

::: exam
Each past midterm had a **25-point growing-annuity problem**: Taylor's MBA vs engineering choice (Spring 2025 Q3,
with a deferred stream) and Elena's retirement savings (Spring 2026 Q2: $2M at \(t = 30\), deposits growing 5%,
return 10%, first deposit ≈ $7,618, plus an inflation twist covered in [Real vs nominal](/ch/npv/real-nominal/)). The
formula page gives the growing-annuity formula and a power table (e.g. \(1.05^{30} = 4.32\), \(1.10^{30} = 17.45\)). Points
go for (1) the timeline, (2) the right number of payments and starting date, (3) converting both sides to the same
date, (4) the decision sentence. Always draw the timeline first.
:::

::: recap
- Annuity: \(\PV = \frac{A}{r}\left(1 - (1+r)^{-T}\right)\), \(\FV_T = A\frac{(1+r)^T - 1}{r}\). It is a perpetuity minus a perpetuity starting at \(T+1\).
- Growing annuity: \(\PV = \frac{A}{r-g}\left(1 - \left(\frac{1+g}{1+r}\right)^T\right)\); if \(r = g\), \(\PV = TA/(1+r)\).
- The formulas value the stream **one period before the first payment**. Annuity due: \(\times(1+r)\). Deferred: discount
  from \(t = k\).
- Unknown payment: \(A = \PV \cdot r/(1 - (1+r)^{-T})\). Savings target: equate PVs (or FVs) of target and deposits.
- Lecture anchors: car deal $31,035 (take B), retirement $6,473, lease $1.116M, scholarship NPV −$22,663, lottery first
  payment $4.86M (breakeven ≈ 5%).
:::
