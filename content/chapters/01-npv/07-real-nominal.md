---
title: 'Real vs Nominal Cash Flows and Rates'
summary: 'Inflation drives a wedge between dollars and purchasing power: convert with 1 + r_real = (1 + r_nominal)/(1 + i), and always discount nominal cash flows at nominal rates and real cash flows at real rates.'
slides: 'L6 s.37–39; L1 s.51–52, s.72; L4 s.25'
minutes: 18
---

::: motivation
Last year an Impossible Whopper cost $10. This year it costs $11 (L6 s.37). Last year you had $200, enough for 20
burgers. You saved it at 5% and now have $210. Are you richer? In dollars, yes: +5%. In burgers, no: $210 buys only
\(210/11 = 19.09\) burgers, a loss of about 4.5%. Every long-horizon plan (retirement savings, pensions, endowments,
firm valuations) must decide whether its numbers are in **dollars of the day** or in **purchasing power**. Mixing
the two is one of the most common and most expensive mistakes in finance, and the past midterms test it.
:::

## Nominal vs real

::: definition Nominal and real
- **Nominal** amounts are in dollars of the date when they are paid. **Nominal rates** are the rates quoted by banks and
  markets.
- **Real** amounts are in dollars of constant purchasing power, usually **today's dollars**. **Real rates** measure growth
  in purchasing power.
- **Inflation** from \(t\) to \(t+1\): \(i = \text{CPI}_{t+1}/\text{CPI}_t - 1\), where CPI is the consumer price index (L6 s.38).
:::

Real wealth is nominal wealth divided by the price level: \(\tilde W_t = W_t/\text{CPI}_t\). Then (L6 s.38):

::: formula Real and nominal returns (L6 s.38; textbooks call this the Fisher relation)
\[ 1 + r_{real} = \frac{\tilde W_{t+1}}{\tilde W_t} = \frac{1 + r_{nominal}}{1 + i}, \qquad r_{real} \approx r_{nominal} - i \quad (\text{for small rates}) \]
- \(r_{nominal}\): growth rate of dollars; \(i\): inflation rate; \(r_{real}\): growth rate of purchasing power.
- The approximation drops the cross term \(r_{real} \times i\). Use the exact formula whenever the numbers allow.
:::

Whopper check: \(1.05/1.10 - 1 = -4.55\%\). The nominal return is +5% but the real return is −4.5% (the slide rounds this
to "decreased by 5%"). L4 s.25 shows real S&P 500 returns computed with the **approximation**: nominal return
minus realized CPI inflation. That is fine for a chart of typical years; on an exam, use the exact formula unless the
problem says otherwise.

<div data-q="npv-real-nominal-01"></div>

## Moving amounts between nominal and real

To express a future nominal amount in today's dollars, divide by cumulative inflation. To find the nominal amount that
preserves a real value, multiply:
\[ \text{real value today of } X_T = \frac{X_T}{(1+i)^T}, \qquad \text{nominal amount at } T \text{ with real value } Y = Y(1+i)^T. \]

Growth rates combine the same way. McDonald's earnings growth of 4% is described as "2% inflation + 2% real growth"
(L1 s.51). Exactly, \((1 + g_{nom}) = (1 + g_{real})(1 + i)\), so \(1.02 \times 1.02 - 1 = 4.04\% \approx 4\%\).

## The consistency rule

The course gives the relation between real and nominal returns (L6 s.38) and asks you to deflate and re-inflate
targets (Spring 2026 Q2). The rule below is **derived** from that relation; the slides do not state it as a rule, but
it follows in one line (shown after the box), and it is how you value real cash flows.

::: definition Discounting consistently (derived from L6 s.38, not on the slides)
**Discount nominal cash flows at nominal rates. Discount real cash flows at real rates.** Done consistently, both give
the **same** present value. Mixing them (real cash flows at a nominal rate, or nominal cash flows at a real rate) is
wrong.
:::

Why do both routes agree? A nominal cash flow \(X_t = Y_t(1+i)^t\) discounted at \((1+r_{nom})^t = (1+r_{real})^t(1+i)^t\) gives
\(Y_t/(1+r_{real})^t\): the inflation factors cancel.

:::: example Same answer two ways
A contract pays $100 **in today's dollars** at the end of each of the next 3 years, i.e. the nominal payment keeps
pace with 2% inflation. The nominal discount rate is 8%. Value it both ways.

::: solution
**Nominal route.** Nominal payments are \(100 \times 1.02^t\): $102.00, $104.04, $106.12. Discount at 8%:
\[ \frac{102.00}{1.08} + \frac{104.04}{1.08^2} + \frac{106.12}{1.08^3} = 94.44 + 89.20 + 84.24 = \$267.88. \]
**Real route.** Real rate \(= 1.08/1.02 - 1 = 5.882\%\). Real payments are $100 each, an annuity:
\[ \frac{100}{0.05882}\left(1 - 1.05882^{-3}\right) = \$267.88. \]
Same value. The **mistake** would be to discount $100 at 8% (giving $257.71, which undervalues) or to discount the
nominal payments at 5.882% (which overvalues).
:::
::::

<div data-q="npv-real-nominal-08"></div>

:::: example Retirement savings with inflation (Midterm Spring 2026 Q2, 25 points)
Elena is 35 and wants $2 million at 65 (\(t = 30\)). She deposits at the end of each year, \(t = 1, \dots, 30\), with deposits
growing 5% per year (nominal). Her account earns 10% (nominal).

(a) What is her first deposit? (b) If inflation is 2%, what is the $2M worth in today's dollars? (c) Inflation is
revised to 4%. To keep the same **real** target as in (b), with everything else unchanged, what must her first deposit be?

::: solution
**(a)** Equate PVs at \(t = 0\) (the exam gives \(1.10^{30} = 17.45\) and \(1.05^{30} = 4.32\)):
\[ \frac{2{,}000{,}000}{1.10^{30}} = \frac{X}{0.10 - 0.05}\left(1 - \left(\frac{1.05}{1.10}\right)^{30}\right) \;\Rightarrow\; 114{,}613 = 15.046\,X \;\Rightarrow\; X \approx \$7{,}618. \]

**(b)** Real value \(= 2{,}000{,}000/1.02^{30} = \$1{,}104{,}142\). The official solution shows $1,104,204, and with the table's
\(1.02^{30} = 1.81\) you get about $1,104,972. All are accepted as rounding.

**(c)** The nominal target that preserves \(1{,}104{,}142\) of purchasing power at 4% inflation is
\(1{,}104{,}142 \times 1.04^{30} = \$3{,}581{,}171\). Everything else is unchanged, and the required deposit scales with the
target:
\[ X_{new} = 7{,}618 \times \frac{3{,}581{,}171}{2{,}000{,}000} = 7{,}618 \times \left(\frac{1.04}{1.02}\right)^{30} = 7{,}618 \times 1.7906 \approx \$13{,}640. \]
Higher inflation nearly doubles the required saving. A fixed **nominal** target quietly loses purchasing power.
:::
::::

## Inflation risk

So far inflation was known. When it is uncertain, a nominal bond becomes **risky in real terms** (L6 s.39). Suppose
inflation is equally likely to be 10%, 8% or 6% (expected 8%), the real rate is 2%, and a one-year bond pays a nominal
10%. Your $1,000 becomes $1,100 in every state, but its real return is

| Inflation | Real return \(1.10/(1+i) - 1\) |
|---:|---:|
| 10% | 0.00% |
| 8% | 1.85% |
| 6% | 3.77% |

The nominal payoff is certain, but the purchasing power is not. This is why inflation-protected bonds (TIPS) exist.
They are covered in [Inflation risk](/ch/bond-risk/inflation-risk/).

::: pitfall Common mistakes
- **Mixing real and nominal.** Check every input: cash flows, growth rate and discount rate must all be nominal or all real.
- **"Zero inflation means no time value."** False. The real rate is usually positive, so $100 later is still worth less
  than $100 now. A Spring 2025 T/F asked exactly this (answer: false, it depends on the discount rate; the posted
  copy stamps "material not covered" over the inflation clause, but the point is core NPV).
- **Using \(r_{nom} - i\) when rates are large.** At 60% nominal and 50% inflation, the real rate is 6.67%, not 10%.
- **Inflating or deflating by the wrong number of years.** An amount at \(t = 30\) needs \((1+i)^{30}\).
:::

::: exam
Real vs nominal is a **syllabus bullet** of the NPV unit and was 15 of the 25 points of Elena's problem (Spring 2026 Q2b–c).
Typical tasks: (i) real value of a future nominal target; (ii) the nominal target that keeps a real value; (iii)
re-solving a savings plan after an inflation change, possibly with the ratio shortcut \(((1+i_2)/(1+i_1))^T\); (iv) T/F on
"zero inflation means equal NPVs". Show the formula and the number. The exam provides power tables such as
\(1.02^{30} = 1.81\), \(1.04^{30} = 3.24\).
:::

::: recap
- \(1 + r_{real} = (1 + r_{nom})/(1 + i)\); \(r_{real} \approx r_{nom} - i\) for small rates.
- Real value today of \(X_T\) is \(X_T/(1+i)^T\). To keep real value \(Y\), you need \(Y(1+i)^T\) nominal.
- Nominal with nominal, real with real. Both give the same PV.
- Nominal growth: \((1 + g_{real})(1 + i) - 1\).
- With uncertain inflation, fixed nominal payoffs carry real (inflation) risk.
:::
