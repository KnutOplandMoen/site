---
title: 'Perpetuities and Growing Perpetuities'
summary: 'A constant cash flow forever is worth A/r; one growing at rate g forever is worth A/(r − g). Both value the stream one period before its first payment.'
slides: 'L1 s.44–52; L8 s.9; PSet 1 bonus'
minutes: 18
---

::: motivation
Some cash flows have no end date. An endowed professorship must pay a salary every year, forever. A company has no
planned closing date. A dog that (in the lecture's thought experiment) lives forever needs food every year (L1 s.46).
Summing infinitely many discounted terms sounds impossible. Yet if the cash flow is constant, or grows at a constant
rate, the infinite sum collapses to a one-line formula. These formulas also value stocks, firms and terminal values
for the rest of the course.
:::

## The perpetuity

::: definition Perpetuity
A stream that pays the same amount \(A\) every period **forever**, with the **first payment at \(t = 1\)** (L1 s.44).
:::

::: formula Present value of a perpetuity
\[ \PV = \frac{A}{(1+r)^1} + \frac{A}{(1+r)^2} + \frac{A}{(1+r)^3} + \dots = \frac{A}{r} \]
- \(A\): constant payment per period; \(r\): discount rate per period (same period as the payments).
- The value is as of \(t = 0\), **one period before the first payment**.
:::

**Why \(A/r\)? Three ways to see it.**

1. **The bank-account argument.** Deposit \(P\) at rate \(r\). Each year it earns \(rP\) of interest. Withdraw exactly
   the interest and the principal stays at \(P\) forever. So \(P\) today buys a perpetuity of \(A = rP\), and \(P = A/r\).
2. **Self-similarity.** A perpetuity viewed at \(t = 1\), just after its first payment, is again a perpetuity. So
   \(P = \dfrac{A + P}{1+r}\), which gives \(P(1+r) = A + P\), so \(P = A/r\).
3. **Algebra.** The sum is a geometric series with first term \(A/(1+r)\) and ratio \(1/(1+r)\). Its sum is
   \(\dfrac{A/(1+r)}{1 - 1/(1+r)} = \dfrac{A}{r}\).

:::: example Planning for your pet's future (L1 s.46–47)
Your dog will live forever and eats $100 of food per year, paid at the end of each year. The interest rate is 5%.
How much must you set aside today?

::: solution
\[ \PV = \frac{100}{0.05} = \$2{,}000. \]
"Set aside $2,000 and rest easy." Each year the $2,000 earns $100 of interest, which buys the food and leaves the
$2,000 untouched.
:::
::::

:::: example Planning for your legacy (L1 s.48–49)
You want to endow an MIT chair that covers $200,000 of expenses every year, forever. MIT earns 5% on its endowment.
How much must you donate?

::: solution
\[ \PV = \frac{200{,}000}{0.05} = \$4{,}000{,}000. \]
Donate **$4 million**.
:::
::::

<div data-q="npv-perpetuities-02"></div>

### When the first payment is not at t = 1

The formula always values the perpetuity **one period before its first payment**. Shift the answer to the date you
need:

| Situation | Value today (\(t = 0\)) |
|---|---|
| First payment at \(t = 1\) (standard) | \(A/r\) |
| First payment **today** (\(t = 0\)) | \(A + A/r\) |
| First payment at \(t = k+1\) | \(\dfrac{A/r}{(1+r)^k}\) (the formula gives the value at \(t = k\); discount it back \(k\) periods) |

For example, $1,000 a year forever with the first payment in year 4, at 8%: the formula gives \(1{,}000/0.08 = 12{,}500\)
at \(t = 3\), so today it is worth \(12{,}500/1.08^3 = \$9{,}922.90\).

## The growing perpetuity

::: definition Growing perpetuity
A stream whose first payment \(A\) arrives at \(t = 1\) and then grows at a constant rate \(g\) forever:
\(A, \; A(1+g), \; A(1+g)^2, \dots\) at \(t = 1, 2, 3, \dots\) (L1 s.50).
:::

::: formula Present value of a growing perpetuity
\[ \PV = \sum_{t=1}^{\infty}\frac{A(1+g)^{t-1}}{(1+r)^t} = \frac{A}{r - g}, \qquad \text{valid only if } r > g \]
- \(A\) is the **first** cash flow, received at \(t = 1\) (next year's amount, not this year's).
- If \(g \ge r\) the terms do not shrink and the sum is infinite. The formula is meaningless, and no cash flow can
  grow faster than the discount rate forever.
:::

Why \(r - g\)? Each year the payment grows by \(g\) while its discount factor shrinks by \(r\), so the terms shrink
at (roughly) \(r - g\). The same self-similarity trick works: one period later the stream is the same growing
perpetuity scaled up by \((1+g)\), so \(P = \dfrac{A + (1+g)P}{1+r}\), which gives \(P = \dfrac{A}{r-g}\).

:::: example Valuing McDonald's (simplified, L1 s.51–52)
McDonald's net income over the next 12 months is expected to be $8.8 billion. It is expected to grow at 4% per year
forever ("e.g., 2% inflation + 2% real growth"). The required return is 9%. There are about 708 million shares. What
is the company worth, and what is a share worth?

::: solution
Next year's income is the first cash flow, so
\[ \PV = \frac{8.8}{0.09 - 0.04} = \frac{8.8}{0.05} = \$176 \text{ billion}, \qquad \frac{\$176\text{bn}}{708\text{m}} = \$248.6 \text{ per share}. \]
The slide reports this as $248.
:::
::::

::: note Slide details
The blank version of the slide (s.51) uses a required return of **8%** and 712.2 million shares:
\(8.8/(0.08 - 0.04) = \$220\)bn, or **$308.9** per share. The answer slide (s.52) uses **9%** and divides by **708**
million shares, giving $248. With 712.2 million shares it would be $247.1. The slide also warns: "This is just a first
pass at McDonald's value. We're ignoring important factors here, like the difference between income and dividends,
the role of debt, the life-cycle of a firm." Those refinements are in [Stocks](/ch/stocks/dividend-discount/).
:::

The comparison of the two slides is the real lesson. Moving \(r\) from 8% to 9% cuts the value by **20%**, because
value is proportional to \(1/(r - g)\) and \(r - g\) moves from 4% to 5%. Price per share for different assumptions
(8.8bn first-year income, 712.2m shares):

| | \(g = 3\%\) | \(g = 4\%\) | \(g = 5\%\) |
|---|---:|---:|---:|
| \(r = 8\%\) | $247.1 | $308.9 | $411.9 |
| \(r = 9\%\) | $205.9 | $247.1 | $308.9 |
| \(r = 10\%\) | $176.5 | $205.9 | $247.1 |

Only \(r - g\) matters, so every diagonal of the table is constant. Small changes in either input swing the value
enormously. This is the main weakness of every perpetuity-based valuation, including terminal values
([Valuing a business](/ch/npv/valuing-a-business/)).

<div data-q="npv-perpetuities-07"></div>

:::: example An endowed chair that keeps up with inflation
Return to the MIT chair, but now the $200,000 of expenses (first payment next year) grows with inflation at 2% per
year. The endowment earns 5%. How much must you donate?

::: solution
\[ \PV = \frac{200{,}000}{0.05 - 0.02} = \$6{,}666{,}667. \]
Keeping up with inflation costs $2.67 million more than the flat $4 million chair. The fixed-dollar chair would
slowly lose purchasing power. More on this in [Real vs nominal](/ch/npv/real-nominal/).
:::
::::

## Building streams from perpetuities (PSet 1 bonus)

Additivity (no arbitrage) means you can build many streams from perpetuities. The PSet 1 bonus problem is a nice
example.

:::: example Grants that grow by a fixed number each year (PSet 1 bonus)
A foundation awards 50 grants of $32,000 at \(t = 1\). Each later year it awards 5 more grants than the year before
(55 at \(t = 2\), 60 at \(t = 3\), …) forever. It can invest risk-free at 4%. What endowment does it need?

::: solution
The payments grow by a fixed **amount** (5 × $32,000 = $160,000 a year), not a fixed **rate**, so the growing
perpetuity formula does not apply directly. Decompose the stream:

- **Base:** 50 grants forever, a perpetuity of $1.6M: \(1.6/0.04 = \$40\)M.
- **Each extra block of 5 grants** is a perpetuity of $160,000. The block that starts at \(t = k+1\) is worth
  \((0.16/0.04)/1.04^k = 4/1.04^k\) ($M) today, for \(k = 1, 2, 3, \dots\)
- The blocks themselves form a perpetuity of $4M (in value terms) starting at \(k = 1\): \(4/0.04 = \$100\)M.

Total: \(40 + 100 = \$140\)M. In general, a payment \(C\) at \(t = 1\) that increases by \(G\) each year is worth
\(\dfrac{C}{r} + \dfrac{G}{r^2}\).
:::
::::

::: pitfall Common mistakes
- **Using this year's cash flow as \(A\).** In \(A/(r-g)\), \(A\) is the cash flow **one period from now**. If you are
  given the amount just paid, \(C_0\), use \(A = C_0(1+g)\).
- **Forgetting where the formula puts the value.** \(A/r\) and \(A/(r-g)\) are values one period **before** the first
  payment. A perpetuity starting at \(t = 6\) is valued at \(t = 5\) and must be discounted back 5 years.
- **Applying the formula with \(g \ge r\).** The value is not "infinite". The assumptions are impossible.
- **Mixing periods.** Monthly payments need a monthly \(r\) (and a monthly \(g\)).
:::

::: exam
Perpetuities appear inside almost every exam problem: an after-tax operating cash flow that lasts forever (the AWS
data center, Spring 2025 Q4: \(12.9/0.10 = \$129\)M), a terminal value, a Gordon-growth stock price. The formula page
gives \(A/r\) and \(A/(r-g)\), so the points are earned on **timing** (which date the value is at) and on using the
**first** cash flow.
:::

::: recap
- Perpetuity: \(\PV = A/r\). Growing perpetuity: \(\PV = A/(r-g)\) with \(r > g\). The first payment is at \(t = 1\).
- Both formulas give the value one period before the first payment. Shift to other dates by discounting or adding
  \(A\).
- Pet food $100/0.05 = $2,000; MIT chair $200,000/0.05 = $4M; McDonald's $8.8bn/(9% − 4%) = $176bn.
- Value is extremely sensitive to \(r - g\).
- Complex streams can be decomposed into perpetuities (additivity), e.g. \(C/r + G/r^2\) for arithmetic growth.
:::
