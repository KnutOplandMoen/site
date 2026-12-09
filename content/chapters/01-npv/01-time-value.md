---
title: 'Time Value of Money and Present Value'
summary: 'The discount rate is an exchange rate between dollars at different dates; present value converts any future cash flow into today''s dollars.'
slides: 'L1 s.16–22, s.34–36; L8 s.6'
minutes: 18
---

::: motivation
You already know how to compare money in different currencies. At $1 = €0.86 you are indifferent between $1 and
€0.86, so you convert everything into one currency before comparing (L1 s.17). Dollars at different **dates** are
like different currencies. A dollar today and a dollar next year are not the same thing. To value any asset (a
bond, a project, a company, which are all just streams of future cash flows) we need a consistent **exchange rate
between dates**. That exchange rate is the discount rate, and the conversion is called **present value**.
:::

## From today to tomorrow: the rate of return

Start with the easy direction. Invest $1,000 today at 10% and a year later you have
\[ \$1{,}000 \times (1 + 0.10) = \$1{,}100. \]
The **rate of return** is the increase in wealth divided by the amount invested (L1 s.18):
\[ r = \frac{\text{increase in wealth}}{\text{amount invested}} = \frac{1{,}100 - 1{,}000}{1{,}000} = 10\%. \]
Leave the money for \(t\) years and interest earns interest: \(X\) today grows to \(X(1+r)^t\). This is compounding,
treated in [Future value](/ch/npv/future-value/).

## From tomorrow back to today: present value

Now reverse the question: *you will receive $1,100 one year from now. What is that worth today?* At 10%, $1,000
today grows into exactly $1,100 in a year. So you should be **indifferent** between $1,000 today and $1,100 in one
year, just as you are indifferent between $1 and €0.86 (L1 s.19–20).

::: formula Present value of a single cash flow
\[ \PV(CF_t) = \frac{CF_t}{(1+r)^t} \]
- \(CF_t\): the cash flow received at date \(t\) (in $).
- \(r\): the **discount rate** per period (here per year).
- \(t\): the number of periods from today (\(t = 0\)) until the cash flow arrives.
- \(1/(1+r)^t\) is the **discount factor**: today's price of $1 delivered at \(t\).
:::

Moving a future cash flow back to today is called **discounting**. With \(t = 1\) and \(r = 10\%\):
\(\PV = 1{,}100/1.10 = \$1{,}000\).

Nothing requires \(t\) to be a whole number. A cash flow in six months has \(t = 0.5\) when \(r\) is an annual rate
(the review slides draw timelines at \(t = 0, 0.5, 1\); L8 s.6).

:::: example Paying for tuition in three years
Your sister starts a degree in three years and will need $50,000 then. A safe account pays 5% per year. How much
must you set aside today?

::: solution
\[ \PV = \frac{50{,}000}{1.05^3} = \frac{50{,}000}{1.157625} = \$43{,}191.88. \]
Check: \(43{,}191.88 \times 1.05^3 = \$50{,}000\). Setting aside $43,191.88 today **is** the same as having $50,000 in
three years, so the two are equivalent at a 5% exchange rate.
:::
::::

<div data-q="npv-time-value-03"></div>

## What exactly is the discount rate?

::: definition Discount rate
The discount rate \(r\) is the number such that you are **indifferent between $1 today and $\((1+r)\) one period
from now** (L1 s.21). The course uses four names for it interchangeably (L1 s.19): **discount rate, expected rate of
return, required rate of return, cost of capital**.
:::

A few remarks from the lecture (L1 s.21):

- **For safe cash flows, \(r\) is the interest rate**, the rate of return on a safe investment. Why the market
  rate rather than your own feelings? Because you can actually move money between dates at the market rate by
  saving or borrowing, so it keeps today → tomorrow → today conversions consistent. Interest rates "reflect the
  'consensus' average discount rate of individuals". Your personal rate could differ, but "we'll often ignore this
  subtlety".
- **\(r\) can depend on the horizon.** The one-year rate need not equal the ten-year rate. For now we use one
  constant \(r\). The [term structure](/ch/bonds/term-structure/) comes later in the course.
- **\(r\) is usually positive, but not always.** In 2020 more than $17 trillion of bonds worldwide traded at
  negative yields (L1 s.22). With \(r < 0\), \(1/(1+r)^t > 1\) and a future dollar is worth *more* than a dollar today.

<div data-q="npv-time-value-13"></div>

## Uncertain cash flows: adding a risk premium

So far the cash flows were certain. Real projects are not. Investors are risk averse
([Chapter 0](/ch/introduction/four-principles/)), so a risky dollar is worth less than a safe one. The discount rate
therefore has two parts (L1 s.34):
\[ \underbrace{r}_{\text{discount rate}} = \underbrace{r_f}_{\text{risk-free rate: compensation for waiting}} + \underbrace{\text{risk premium}}_{\text{compensation for risk}} \]

Which rate should you use for an uncertain cash flow? "A good place to start is the **average rate of return on
assets of similar risk**" (L1 s.35). History gives a feel for the numbers (annualized since 1926, L1 s.35):

| Asset | Mean return (%) | Std. dev. (%) | Premium over T-bills (%) |
|---|---:|---:|---:|
| Short-term government debt | 3.3 | 3.0 | 0.0 |
| Long-term government debt | 4.8 | 7.9 | 1.4 |
| Long-term corporate debt | 6.9 | 7.7 | 3.5 |
| Large stocks | 11.2 | 18.9 | 7.9 |
| S&P 500 | 11.8 | 19.5 | 8.4 |
| Small stocks | 17.6 | 38.0 | 14.3 |

*Source: L1 s.35.* The risk-and-return lecture shows a slightly different vintage of the same table (L10 s.33: e.g.
long-term government bonds 5.7%, S&P 500 11.7%; see [Historical returns](/ch/risk-statistics/historical-returns/)).
The numbers differ a little; the lesson does not. T-bills (3.3%) and large stocks (11.2%) are the same in both.

How to measure the right premium for a given project (beta, CAPM) is Part C ([CAPM](/ch/capm/)). Until then, the
discount rate will be given to you. Many examples use riskless cash flows to build intuition.

:::: example The same expected cash flow, safe or risky
A cash flow of $10,000 arrives in five years. Value it (a) if it is as safe as T-bills (3.3%) and (b) if it is as
risky as large stocks (11.2%).

::: solution
(a) \(\PV = 10{,}000/1.033^5 = \$8{,}501.56\).

(b) \(\PV = 10{,}000/1.112^5 = \$5{,}881.34\).

The risk premium alone cuts the value by about $2,600, or 31%. The lecture's warning (L1 s.35): "This is not an
academic exercise: slight changes in rates of return can significantly change the present value of future cash
flows."
:::
::::

## How fast does value disappear? The PV of $1

The lecture plots the PV of $1 received in year \(t\) for three discount rates (L1 s.36). At 30 years, $1 is worth
about $0.31 at 4%, $0.10 at 8%, and only $0.03 at 12%. Discounting is **exponential**, so the effect of \(r\)
grows with the horizon. Move the sliders to reproduce the slide and see how much a 1-point change in \(r\) costs at
long horizons.

<div data-widget="npv-discounting" data-title="PV of $1 received in year t"></div>

<div data-q="npv-time-value-10"></div>

## Solving for the rate or the horizon

The PV formula links four numbers: \(\PV\), \(CF_t\), \(r\) and \(t\). Knowing three, you can solve for the fourth.

::: formula Implied rate
\[ r = \left(\frac{CF_t}{\PV}\right)^{1/t} - 1 \]
The same algebra gives a zero-coupon bond's yield from its price (L5 s.12).
:::

For example, $8,000 that grows to $10,000 in 4 years earned \(r = (10{,}000/8{,}000)^{1/4} - 1 = 5.74\%\) per year.

To find the **horizon** instead, try values of \(t\) in the growth factor \((1+r)^t\): at 6%, \(1.06^{11} = 1.90\)
and \(1.06^{12} = 2.01\), so money doubles in about 12 years. (With logarithms, \(t = \ln(CF_t/\PV)/\ln(1+r)\),
here \(\ln 2/\ln 1.06 = 11.9\) years. This is a derived convenience; no course problem solves for \(t\) this way.)

::: pitfall Common mistakes
- **Mismatched periods.** If \(r\) is an annual rate, \(t\) must be measured in years. With monthly cash flows, use a
  monthly rate and count months (see [Annuities](/ch/npv/annuities/) and [Mortgages](/ch/npv/mortgages/)).
- **Discounting a risky cash flow at the risk-free rate.** That overvalues it. Risky cash flows need a risk premium.
- **Comparing undiscounted dollars.** $46,000 in two years and $40,000 today cannot be compared without a discount
  rate. "It depends on the discount rate" is a frequent True/False explanation.
- **Thinking PV rises with \(t\).** For \(r > 0\), later means less valuable. The only exception is a negative rate.
:::

::: exam
PV is the building block of every exam problem. Expect it inside larger questions (discounting a terminal value or a
deferred annuity back to \(t = 0\)) and in T/F items such as "project A pays $100 in year 1 and B pays $100 in year 2;
with zero inflation they have the same NPV" (**false**, it depends on the discount rate; Spring 2025 Q1a. The
posted copy stamps "material not covered" over the inflation clause, but the point is core NPV). Exams
provide power tables (e.g. \(1.10^{30} = 17.45\)), so be ready to compute \(1/(1+r)^t\) from them.
:::

::: recap
- The discount rate \(r\) is the exchange rate between dates: you are indifferent between $1 today and \((1+r)\)
  next period.
- \(\PV = CF_t/(1+r)^t\); \(1/(1+r)^t\) is the price today of $1 at \(t\).
- Discount rate = expected return = required return = cost of capital = risk-free rate + risk premium.
- Higher \(r\) and longer \(t\) shrink PV **exponentially**, so small rate changes matter a lot for distant cash flows.
- Keep \(r\) and \(t\) in the same period units.
:::
