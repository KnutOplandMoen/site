---
title: 'The Four Principles of Finance'
summary: 'More > less, today > tomorrow, safe > risky, and no arbitrage: the four axioms behind every valuation in the course.'
slides: 'L1 s.3–4; L8 s.7–8'
minutes: 15
---

::: motivation
Suppose someone offers you a choice: $1,000 now, or a coin flip that pays $2,000 or nothing. Or $1,000 now versus
$1,000 next year. You answer instantly, and that instinct is the foundation of finance. The lecture (L1 s.4) says
"finance is based on a few simple axioms". Once you have them, valuing a mortgage, a bond, a startup or a call option
is the same exercise applied to different cash flows.
:::

## Four choices, four principles

The lecture states each principle as a simple choice between A and B (L1 s.4). Make each choice yourself before reading on.

| # | Principle | Choice offered | What (almost) everyone picks |
|---|---|---|---|
| 1 | **More > less** | A: $1,000 now, or B: $2,000 now | B |
| 2 | **Today > tomorrow** | A: $1,000 now, or B: $1,000 in a year | A |
| 3 | **Safe > risky** | A: $1,000 now, or B: 50% chance of $2,000 now, 50% chance of $0 | A (if risk averse) |
| 4 | **No arbitrage** | A: $1,000 now, or B: $1,000 now | Indifferent: $1 = $1 |

They look trivial. The rest of this section shows that each one is a real assumption with big consequences.

### Principle 1: investors prefer more to less

::: definition More > less
Holding timing and risk fixed, investors prefer a larger payoff to a smaller one.
:::

This is the reason a positive-NPV project is good news: it makes its owners richer, and everybody wants that. It also
drives arbitrage (principle 4). If a free lunch exists, someone who prefers more to less will grab it, and grab it again.

The qualifier "holding timing and risk fixed" matters. $2,000 in thirty years can easily be worth less than $1,000
today, and a risky $2,000 may be worth less than a safe $1,000. More > less only compares payoffs that are otherwise
identical.

### Principle 2: money today is worth more than money tomorrow

::: definition Today > tomorrow (time value of money)
A dollar paid in the future is worth less than a dollar paid today.
:::

Why? If you have $1,000 today, you can put it in the bank at, say, 5% and have $1,050 in a year. You can also spend
it now if you are impatient. So $1,000 in a year is strictly worse than $1,000 today. To compare amounts at
different dates we need an **exchange rate between dates**: the **discount rate** \(r\). This is the subject of the
next chapter ([Time value of money](/ch/npv/time-value/)):
\[ \PV = \frac{CF_t}{(1+r)^t} \]

::: pitfall Time value is not the same as inflation
Even with **zero inflation**, $100 in year 2 is worth less than $100 in year 1 whenever \(r > 0\). You could invest
the earlier $100 and earn interest for a year. A past midterm T/F (Spring 2025 Q1a) asked, in essence, whether a
project paying $100 in year 1 and one paying $100 in year 2 have the same NPV when inflation is zero. **False.** It
depends on the discount rate. Inflation is treated in [Real vs nominal](/ch/npv/real-nominal/).
:::

### Principle 3: investors are risk averse

::: definition Safe > risky (risk aversion)
Faced with a sure payoff and a risky payoff **with the same expected value**, a risk-averse investor prefers the sure payoff.
:::

In the lecture's lottery, B pays $2,000 or $0 with equal probability. Its expected value is
\(0.5 \times \$2{,}000 + 0.5 \times \$0 = \$1{,}000\), exactly the sure amount in A. A risk-averse investor still picks A.

The consequence is not that people refuse all risk. They **demand compensation** for bearing it. A typical risky
asset is therefore priced *below* the present value of its expected payoff at the risk-free rate, so that it offers a
higher expected return. (Which risks earn a premium, and how large, is refined in the [CAPM](/ch/capm/) chapter, where
some assets turn out to deserve little or even a negative premium.) That extra expected return is the **risk premium**. This is why the discount rate for risky cash flows is
(L1 s.34):
\[ \text{discount rate} = \text{risk-free rate} + \text{risk premium} \]
Historically, U.S. short-term government debt has averaged about 3.3% per year and large stocks about 11.2% (L1 s.35).
How large the premium should be for a given asset is the central question of Part C
([Risk and return](/ch/risk-statistics/), [Portfolios](/ch/portfolios/), [CAPM](/ch/capm/)).

:::: example A risky payoff and its risk premium
A lottery ticket pays in one year either $2,200 or $0, each with probability 50%. The one-year risk-free rate is 5%.
Risk-averse investors are willing to pay only $1,000 for it today. What expected return does the ticket offer, and
what is its risk premium?

::: solution
Expected payoff: \(0.5 \times 2{,}200 + 0.5 \times 0 = \$1{,}100\).

Expected return at a price of $1,000: \(1{,}100/1{,}000 - 1 = 10\%\).

Risk premium: \(10\% - 5\% = 5\) percentage points.

At the risk-free rate, the expected payoff would be worth \(1{,}100/1.05 = \$1{,}047.62\). Investors pay less
because the payoff is risky. A lower price for the same expected payoff is the same thing as a higher expected return.
:::
::::

<div data-q="introduction-four-principles-02"></div>

### Principle 4: competitive markets, no arbitrage

::: definition No arbitrage (law of one price)
An **arbitrage** is a strategy that costs nothing (or less than nothing) today and never loses money, yet sometimes
makes money: a free lunch. In competitive financial markets, arbitrage opportunities are (essentially) absent. As a
consequence, **two assets with identical cash flows must have the same price**: "$1 = $1".
:::

Why believe it? Because of principle 1. If the same Treasury bond trades for $952 at one dealer and $960 at another,
traders buy at $952 and sell at $960. They make $8 per bond with no risk and no money down, and repeat until the
prices converge. With thousands of competing traders, such gaps close almost instantly. L8 s.8 puts it as
"arbitrage opportunities are close to nonexistent in the data".

<div data-q="introduction-four-principles-06"></div>

## The big consequence: values add up

The most important use of no arbitrage in this course is **value additivity** (L8 s.7). To value a complicated stream
of cash flows:

1. break it into simpler sub-streams,
2. value each sub-stream,
3. add the values.

If the whole were priced differently from the sum of its parts, you could buy the cheap side, sell the expensive side
and pocket the difference with no risk.

:::: example Valuing a stream piece by piece
In the market, a riskless $1 paid in one year costs $0.95 today, and a riskless $1 paid in two years costs $0.90 today.
What must a riskless security that pays $100 in year 1 and $300 in year 2 cost? What would you do if it traded at $370?

::: solution
The security is 100 one-year $1 claims plus 300 two-year $1 claims, so
\[ P = 100 \times 0.95 + 300 \times 0.90 = 95 + 270 = \$365. \]
At $370 it is too expensive relative to its parts. **Sell** the security for $370 and **buy** 100 one-year and 300
two-year claims for $365. Your purchased claims pay exactly what you owe on the security in both years, so you never
lose anything and keep $5 today. Competition drives the price to $365.

This is exactly how coupon bonds are priced from zero-coupon bonds in [Coupon bonds](/ch/bonds/coupon-bonds/).
:::
::::

The same argument works when the market quotes **interest rates** instead of prices of $1 claims. If you can borrow
or lend risklessly for \(t\) years at \(r_t\) per year, a riskless $1 at date \(t\) costs \(1/(1+r_t)^t\) today.
Borrowing that amount today is the same as selling a date-\(t\) claim, since you owe exactly $1 at date \(t\), and
depositing it is the same as buying one. So "sell the expensive side, buy the cheap side" can always be carried out
with loans and deposits.

Value additivity is what lets us write the NPV of a stream as the sum of present values of its cash flows. It also
gives the annuity formula as "perpetuity minus a perpetuity starting later"
([Annuities](/ch/npv/annuities/)) and splits a project's NPV into pieces (L1 s.24).

<div data-q="introduction-four-principles-08"></div>

## Larger, safer, sooner: the principles inside the NPV formula

The midterm review (L8 s.8) compresses the principles into one sentence: **investors prefer payoffs that are larger,
safer, sooner.** Each word lines up with one ingredient of the NPV formula:
\[ \NPV = \sum_{t=0}^{T} \frac{CF_t}{(1+r)^t} \]

| Preference | Ingredient | Principle |
|---|---|---|
| Larger | the cash flows \(CF_t\) (bigger is better) | More > less |
| Safer | the discount rate \(r\) (safer means a lower risk premium, so a smaller \(r\)) | Safe > risky |
| Sooner | the date \(t\) (earlier means less discounting) | Today > tomorrow |
| Adding the terms | the \(\sum\) | No arbitrage (additivity) |

So the whole of Part A ([NPV](/ch/npv/), [Capital budgeting](/ch/capital-budgeting/)) is these four principles turned
into arithmetic. With NPV as the tool we "can value a wide variety of real-world projects, assets, …" (L8 s.8).

<div data-q="introduction-four-principles-12"></div>

## Where each principle comes back

| Principle | Later in the course |
|---|---|
| More > less | NPV rule: take projects that make owners richer ([NPV rule](/ch/npv/npv-rule/)) |
| Today > tomorrow | Discounting, annuities, mortgages, bond prices, the term structure ([NPV](/ch/npv/), [Bonds](/ch/bonds/)) |
| Safe > risky | Risk premia, diversification, CAPM and the cost of capital ([Risk and return](/ch/risk-statistics/), [CAPM](/ch/capm/)) |
| No arbitrage | Replicating coupon bonds ([Bonds](/ch/bonds/)), Modigliani–Miller ([Capital structure](/ch/capital-structure/modigliani-miller/)), forward prices ([Forwards](/ch/forwards-futures/forward-pricing/)), put–call parity and binomial option pricing ([Option pricing](/ch/option-pricing/)) |

::: pitfall Common misreadings
- **"Risk averse" does not mean "avoids risk".** It means "requires a higher expected return to bear risk". Risk-averse
  investors happily hold stocks, at a price low enough to compensate them.
- **Equal expected value is not equal value.** The 50/50 lottery and the sure $1,000 have the same expected payoff but
  not the same value to a risk-averse investor.
- **More total dollars is not more value.** Comparing undiscounted sums ignores principles 2 and 3.
- **No arbitrage is about *relative* prices.** It says identical cash flows cost the same and parts add up to the
  whole. It does not say that any single price is "correct" in some absolute sense.
:::

::: exam
The principles are rarely tested alone, but they are the one-line explanation behind many True/False items: "False:
it depends on the discount rate" (today > tomorrow), "the riskier cash flows deserve a higher discount rate" (safe >
risky), "both portfolios have identical payoffs, so by no arbitrage they must have the same price". L8 tells you to
review the intro principles because they "show up in all these units".
:::

::: recap
- Four principles: **more > less, today > tomorrow, safe > risky, no arbitrage ($1 = $1)**.
- Time value means discounting at \(r > 0\), even with zero inflation.
- Risk aversion means risky cash flows are discounted at the **risk-free rate plus a risk premium**.
- No arbitrage means identical cash flows have identical prices, so **values add up**. That is why NPV is a sum of PVs.
- "Larger, safer, sooner" maps to \(CF_t\), \(r\) and \(t\) in the NPV formula.
:::
