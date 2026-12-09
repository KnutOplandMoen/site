---
title: 'Future Value, Compounding, and APR vs EAR'
summary: 'Future value moves money forward in time; compounding makes small rate differences enormous over long horizons; quoted APRs must be converted to effective annual rates before comparing.'
slides: 'L1 s.37–43, s.60, s.66; L8 s.6'
minutes: 18
---

::: motivation
In 1626 Peter Minuit, director of the Dutch colony of New Netherland, is credited with acquiring Manhattan from the
Lenape for "24 dollars' worth of trade goods" (L1 s.39–41; the slide notes that the Lenape concept of land use makes
"bought" a complicated word). Was that the "last real estate bargain in New York City"? To compare $24 in 1626 with
Manhattan's value today we must move the money **forward** 400 years. The answer depends dramatically on the
interest rate, and that lesson about compounding applies to every savings plan, loan and credit card you will see.
:::

## Future value: the mirror image of present value

::: formula Future value of a single cash flow
\[ \FV_T = CF_0 \times (1+r)^T \]
How much is a cash flow today (\(CF_0\)) worth in \(T\) periods if it earns rate \(r\) per period? This is the same
equation as present value, \(\PV = \FV_T/(1+r)^T\), solved the other way.
:::

Recipe (L1 s.37–38): (1) draw a timeline; (2) apply the formula. $1,000 at 10% for one year:
\(\FV_1 = 1{,}000 \times 1.10 = \$1{,}100\). The lecture remarks that this "should be boring by now: exact same
example as before!" PV and FV are two directions of the same exchange rate between dates.

### Compounding: interest on interest

Over several periods, each year's interest itself earns interest. $1,000 at 10% for 10 years:

- **Compound:** \(1{,}000 \times 1.10^{10} = \$2{,}593.74\).
- **Simple** (interest on the original $1,000 only): \(1{,}000 \times (1 + 10 \times 0.10) = \$2{,}000\).

The extra $593.74 is interest on interest. It grows explosively with the horizon.

## The last real estate bargain in New York City

How much would $24 be worth after 400 years (1626 → 2026) (L1 s.42–43)?
\[ \FV_{400} = 24 \times 1.06^{400} \approx \$318 \text{ billion} \qquad\text{at } 6\% \]
\[ \FV_{400} = 24 \times 1.07^{400} \approx \$13.6 \text{ trillion} \qquad\text{at } 7\% \]

One extra percentage point multiplies the answer by \((1.07/1.06)^{400} \approx 43\). "Do these future values sound
reasonable?" The point is not the history. Over long horizons, **the rate matters more than almost anything else**,
which is why choosing the discount rate is never a detail.

::: note Slide detail
Slide 42 says "399 years (1626 to 2025)" but labels the result \(\FV_{400}\). Slide 43 uses 400 years (to 2026). With
399 years the numbers are about $300 billion and $12.7 trillion. Same lesson.
:::

<div data-q="npv-future-value-03"></div>

## Future value of several cash flows

To find the value at date \(T\) of a stream, push each cash flow forward to \(T\) and add. Equivalently, compute the
NPV today and push the total forward:
\[ \FV_T = \sum_{t=0}^{T} CF_t (1+r)^{T-t} = \NPV \times (1+r)^T. \]

:::: example A savings plan
You deposit $1,000 today, $2,000 in one year and $3,000 in two years in an account paying 5%. How much is in the
account at the end of year 3?

::: solution
Each deposit compounds for the years remaining until \(t = 3\):
\[ \begin{aligned} \FV_3 &= 1{,}000(1.05)^3 + 2{,}000(1.05)^2 + 3{,}000(1.05)^1 \\ &= 1{,}157.63 + 2{,}205.00 + 3{,}150.00 = \$6{,}512.63. \end{aligned} \]
Check via PV: \(\PV = 1{,}000 + 2{,}000/1.05 + 3{,}000/1.05^2 = 5{,}625.85\), and \(5{,}625.85 \times 1.05^3 = \$6{,}512.63\).
:::
::::

## Compounding frequency: APR vs EAR

Banks and lenders usually quote an **annual percentage rate (APR)** but compound more often than once a year: monthly
for mortgages and credit cards, semiannually for some CDs and bonds. You must know how to convert.

::: definition APR and EAR
- **APR** (annual percentage rate, "stated" or "quoted" rate): the per-period rate times the number of periods per
  year. A loan at "6% APR compounded monthly" charges \(6\%/12 = 0.5\%\) **per month** (L1 s.60).
- **EAR** (effective annual rate): what you actually earn or pay over one year once compounding is included.
:::

::: formula Converting between APR and EAR
With \(m\) compounding periods per year (the lecture only asks for APR → EAR, L1 s.66; the third formula, back from an
EAR, is a convenience beyond the slides):
\[ r_{\text{period}} = \frac{\text{APR}}{m}, \qquad \text{EAR} = \left(1 + \frac{\text{APR}}{m}\right)^m - 1, \qquad \text{APR} = m\left[(1+\text{EAR})^{1/m} - 1\right]. \]
:::

Why is EAR above APR? With monthly compounding, the interest credited in January earns interest for the remaining 11
months. The more often you compound, the more interest on interest:

| 12% APR compounded … | \(m\) | Per-period rate | EAR |
|---|---:|---:|---:|
| annually | 1 | 12% | 12.000% |
| semiannually | 2 | 6% | 12.360% |
| quarterly | 4 | 3% | 12.551% |
| monthly | 12 | 1% | 12.683% |
| daily | 365 | 0.0329% | 12.747% |

::: note Beyond the course
Letting \(m \to \infty\) gives continuous compounding, \(\text{EAR} = e^{\text{APR}} - 1\) (12.750% here). It does not
appear in the NPV lectures. It shows up only briefly with [futures and forwards](/ch/forwards-futures/), and you
will not need it for NPV problems.
:::

:::: example The mortgage's effective rate (L1 s.66)
The lecture's mortgage is quoted at **4.129% APR compounded monthly**, and the slide asks: what is the effective
annual rate you are paying?

::: solution
Monthly rate \(= 0.04129/12 = 0.3441\%\).
\[ \text{EAR} = (1 + 0.04129/12)^{12} - 1 = 4.208\%. \]
The bank quotes 4.129%, but over a year you effectively pay 4.208%.
:::
::::

:::: example Two certificates of deposit (style of Spring 2026 Q1c)
Bank 1 offers a one-year CD at 10% APR compounded semiannually. Bank 2 offers 10% EAR. Which pays more?

::: solution
Bank 1 pays 5% every six months: \(\text{EAR} = 1.05^2 - 1 = 10.25\% > 10\%\). **Bank 1** pays more. The statement "the
10% APR semiannual CD has a higher return than the 10% EAR CD" is **true**.
:::
::::

<div data-q="npv-future-value-09"></div>

### Matching the rate to the cash flows

The golden rule: **the discount rate must have the same period as the cash flows.**

- Monthly payments: use the monthly rate \(\text{APR}/12\) and count \(T\) in months (car loans, mortgages; L1 s.60).
- Annual cash flows but a rate quoted as an APR with monthly compounding: convert to the EAR first.
- A monthly rate from an EAR: \((1 + \text{EAR})^{1/12} - 1\). **Not** \(\text{EAR}/12\).

::: pitfall Common mistakes
- **Comparing APRs with different compounding frequencies.** Convert both to EARs first.
- **Dividing an EAR by 12** to get a monthly rate. Dividing works only for an APR, by definition.
- **Discounting annual cash flows at an APR** when compounding is more frequent. Use the EAR.
- **Simple interest thinking.** Over 10 years at 10%, $1,000 grows to $2,594, not $2,000.
:::

::: exam
APR vs EAR has appeared in the True/False block of **both** past midterms: the e-bike loan "15% APR compounded
monthly vs 16% EAR" (Spring 2025 Q1d; the monthly loan's EAR is 16.08%, so it is **not** cheaper) and the CD
question above (Spring 2026 Q1c). Those items were masked "material not yet covered" in the posted versions, but in
Fall 2026 L1 s.66 asks for the mortgage's EAR, and PSet 1 quotes its loans as APRs compounded monthly. Be ready for it. A one-line computation of the EAR is the
whole justification.
:::

::: recap
- \(\FV_T = CF_0(1+r)^T\), the mirror image of PV. The FV of a stream equals NPV \(\times (1+r)^T\).
- Compounding is exponential: $24 at 6% vs 7% over 400 years is $318 billion vs $13.6 trillion.
- \(\text{APR} = m \times\) per-period rate; \(\text{EAR} = (1 + \text{APR}/m)^m - 1 \ge \text{APR}\).
- Compare rates only as EARs. Match the rate's period to the cash flows' period.
:::
