---
title: 'The Black-Scholes-Merton Formula'
summary: 'Let the binomial periods shrink to zero and replication gives a closed-form price for a European call: C = S·N(x) − Ke^(−rT)·N(x − σ√T).'
slides: 'L18 s.39–45, s.50; L20 s.41–42'
minutes: 22
---

::: motivation From a toy tree to a trading-floor formula
The binomial model is beautifully transparent, but it raises awkward questions (L18 s.40): how long is a "period" when
stocks trade continuously? And why should a stock take only two values next period? Traders need a price for a
Microsoft call expiring in 32 days *now*, not after drawing a 1,000-step tree. In 1973 Fischer Black, Myron Scholes and
Robert Merton found the answer — a formula that won the Nobel Prize and launched the modern options industry. The good
news: it is the same replication logic you already know, taken to its limit.
:::

## From many short periods to a formula

Make the periods shorter and more numerous. Each step the stock moves up or down by a small amount; after many steps it
can end up at many different prices. With, say, 900 steps per year and moves of about ±1% per step (the textbook figure
on L18 s.41), the distribution of the stock's percentage price changes looks **normal** — the familiar bell curve.

As the tree gets finer, the binomial price **converges to the Black-Scholes price**: Black-Scholes is the limit of the
binomial model (L18 s.40–41; L20 s.41, "Black-Scholes (limit of binomial)"). Black, Scholes and Merton solved that limit
as the period length goes to zero — continuous trading and continuous rebalancing of the replicating portfolio.

::: note Beyond the course: how fast the tree converges
An illustration for a one-year at-the-money call (\(S = K = 100\), \(\sigma = 30\%\), \(r = 4\%\)). To build these
trees the up and down moves must be sized to match \(\sigma\) (\(u = e^{\sigma\sqrt{\Delta t}}\), \(d = 1/u\), with
\(\Delta t\) the period length); that calibration is not part of the course and is never asked. Only the message
matters: the price settles down to the Black-Scholes value.

| Periods in the tree | 1 | 2 | 5 | 10 | 50 | 200 | 1,000 | Black-Scholes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Call price | 16.56 | 12.41 | 14.32 | 13.46 | 13.69 | 13.74 | 13.75 | **13.75** |
:::

<div data-q="option-pricing-black-scholes-27"></div>

## The formula

::: formula Black-Scholes-Merton price of a European call (L18 s.42)
\[ C(S, K, T, r, \sigma) = S \cdot N(x) - K e^{-rT} \cdot N\!\left(x - \sigma\sqrt{T}\right),
\qquad x = \frac{\ln(S/K) + \left(r + \tfrac{1}{2}\sigma^2\right)T}{\sigma\sqrt{T}} \]
- \(S\): current price of the underlying (\$); \(K\): strike (\$);
- \(T\): time to maturity **in years** (32 days = 32/365);
- \(r\): annual **continuously compounded** risk-free rate (so \(Ke^{-rT}\) is the PV of the strike);
- \(\sigma\): volatility (standard deviation) of the underlying's **annual** returns;
- \(N(\cdot)\): cumulative standard normal distribution — \(N(z)\) is the probability that a standard normal variable
  is below \(z\) (Excel: `NORM.S.DIST(z, TRUE)`). \(N(0) = 0.5\), \(N(-z) = 1 - N(z)\).

Many textbooks write \(d_1\) for \(x\) and \(d_2\) for \(x - \sigma\sqrt{T}\).
:::

::: note No N(x) by hand on the exam
The final review is explicit (L20 s.41): you will **not** be asked to calculate \(N(x)\). If a Black-Scholes number is
needed, the \(N(\cdot)\) values will be given — you plug them in. What you must know is what the inputs are, how to
compute \(x\) and \(x - \sigma\sqrt{T}\) if asked, and how the price reacts to each input.
:::

### How to read it: a replicating portfolio again

The formula "just captures the price of the replicating portfolio" (L18 s.43):

| Piece | Meaning |
|---|---|
| \(N(x)\) | number of shares held — the option's **delta** (between 0 and 1) |
| \(S \cdot N(x)\) | dollars **invested in the stock** |
| \(K e^{-rT} N(x - \sigma\sqrt{T})\) | dollars **borrowed** at the risk-free rate |
| \(C\) | cost of the portfolio = stock position − borrowing |

So a call is a **levered long position in the stock**, exactly as in the binomial model (\(a > 0\), \(b < 0\)). The
difference is that in continuous time the hedge is rebalanced continuously: as \(S\) rises, \(N(x)\) rises toward 1;
as \(S\) falls, \(N(x)\) falls toward 0.

## Worked examples

:::: example Microsoft call (lecture, L18 s.45)
On 04/27/2026 Microsoft trades at \(S = \$424.82\). A European call has \(K = \$440\) and expires in 32 days. Assume
\(\sigma = 39.95\%\) per year and \(r = 3.67\%\). Given \(N(-0.2105) = 0.4167\) and \(N(-0.3288) = 0.3712\), price the call.

::: solution Show the solution
\(T = 32/365 = 0.08767\) years; \(\sqrt{T} = 0.2961\); \(\sigma\sqrt{T} = 0.3995 \times 0.2961 = 0.1183\).

\[ x = \frac{\ln(424.82/440) + (0.0367 + \tfrac12 \times 0.3995^2) \times 0.08767}{0.1183}
= \frac{-0.03511 + 0.1165 \times 0.08767}{0.1183} = \frac{-0.03511 + 0.01021}{0.1183} = -0.2105 \]
\(x - \sigma\sqrt{T} = -0.2105 - 0.1183 = -0.3288\). Discount factor \(e^{-0.0367 \times 0.08767} = 0.99679\).
\[ C = 424.82 \times 0.4167 - 440 \times 0.99679 \times 0.3712 = 177.02 - 162.80 = \$14.22 \]
(The slide's \$14.21 uses unrounded \(N(\cdot)\) values; a one-cent difference from rounding the \(N\) values to four
decimals is normal.)
**Replicating portfolio:** hold 0.4167 shares (\$177.02 of Microsoft) financed partly by borrowing \$162.80. The call is
out of the money (\(S < K\)) with only a month left, so delta is below one half.
:::
::::

::: note Slide typo (L18/L19 s.45)
The slide's displayed formula shows \(\ln(425/440)\), \(\sigma = 0.3955\) in the numerator and \(T = 30/365\). The
stated results \(x = -0.2105\) and \(C = \$14.21\) correspond to the listed inputs \(S = 424.82\), \(\sigma = 39.95\%\),
\(T = 32/365\), which we use here. (With \(30/365\) you would get about \$13.56.)
:::

:::: example An in-the-money call and its put (new)
\(S = \$100\), \(K = \$95\), \(T = 0.5\) years, \(r = 4\%\) (continuously compounded), \(\sigma = 30\%\).
You are told \(N(0.4421) = 0.6708\) and \(N(0.2300) = 0.5910\). Find \(x\), the call price, the replicating portfolio,
and the price of the European put with the same strike.

::: solution Show the solution
\(\sigma\sqrt{T} = 0.30 \times \sqrt{0.5} = 0.2121\). \(\ln(100/95) = 0.05129\);
\((0.04 + 0.5 \times 0.09) \times 0.5 = 0.0425\).
\[ x = \frac{0.05129 + 0.0425}{0.2121} = 0.4421, \qquad x - \sigma\sqrt{T} = 0.2300. \]
\(Ke^{-rT} = 95 \times e^{-0.02} = 95 \times 0.98020 = 93.12\).
\[ C = 100 \times 0.6708 - 93.12 \times 0.5910 = 67.08 - 55.03 = \$12.05. \]
Replicating portfolio: 0.6708 shares (\$67.08) and borrow \$55.03.

The slides give no put formula — use **put-call parity**, \(C + \text{PV}(K) = P + S\) (L18 s.13). In the
Black-Scholes setting \(r\) is continuously compounded, so the PV of the strike is \(Ke^{-rT}\) (derived: the same
parity with the matching discount factor):
\[ P = C + Ke^{-rT} - S = 12.05 + 93.12 - 100 = \$5.17. \]
:::
::::

<div data-q="option-pricing-black-scholes-01"></div>

## What drives the value of a call (L18 s.44 = L20 s.42)

| Input rises | Call value | Why |
|---|:---:|---|
| Stock price \(S\) | ↑ | more likely to finish in the money (and deeper) |
| Strike \(K\) | ↓ | less likely to exercise; you pay more when you do |
| Time to maturity \(T\) | ↑ | more time for the stock to move up (and \(K\) is paid later) |
| Volatility \(\sigma\) | ↑ | bigger upside, while the downside is capped at zero |
| Interest rate \(r\) | ↑ | the strike is paid later in PV terms (not on the slide; see the \(r = 0\) Intel example in the [one-period section](/ch/option-pricing/binomial-one-period/): \$12.50 vs \$13.64) |

For a European **put**, the slides state only that it rises with \(\sigma\) (L18 s.50).

::: note Beyond the course: the other inputs for a put
A put also falls with \(S\), rises with \(K\) and falls with \(r\); the effect of \(T\) on a European put is ambiguous.
None of this is on the slides or asked; only "puts, like calls, gain from volatility" is.
:::

### Why volatility raises option value

This is the most important — and least intuitive — line of the table. A stock's volatility is "bad" for an
undiversified stockholder, yet it is *good* for an option holder. The lecture's argument:

1. When things go **really badly** instead of mildly badly, the call is worth **nothing either way** — the loss is capped.
2. When things go **really well** instead of mildly well, the call is worth **a lot instead of a little**.

More volatility spreads the outcomes in both directions; the option keeps the extra upside and is shielded from the
extra downside. The same asymmetry holds for a put (in mirror image). Hence **both calls and puts are more valuable
when volatility is high** (L18 s.50). You saw this in the
[one-period binomial section](/ch/option-pricing/binomial-one-period/): Intel with \$60/\$40 moves gave a call worth
\$6.82; with \$75/\$25 moves, \$13.64.

<div data-q="option-pricing-black-scholes-02"></div>

## What the formula does not need — and what it assumes

Just like the binomial model, Black-Scholes does **not** use the stock's expected return, probabilities of up and down
moves, or investors' risk aversion. Its inputs are \(S, K, T, r, \sigma\) — and of these, only \(\sigma\) is not directly
observable.

"What is our key assumption?" (L18 s.45). The model assumes the volatility \(\sigma\) is **known and constant** over the
option's life, that trading and rebalancing are continuous and costless, that the stock pays **no dividends**, and that
the option is **European**. The next section shows what happens when we confront the formula with market prices.

## Play with the inputs

Load the Microsoft preset, then move one slider at a time. Check each row of the comparative-statics table. Switch the
chart to "volatility σ" to see both the call and the put rise with \(\sigma\). Notice that the call price always lies
**above** the dashed payoff line \(\max(S - K, 0)\) before maturity.

<div data-widget="option-pricing-bs" data-title="Black-Scholes calculator and sensitivities" data-preset="msft"></div>

<div data-q="option-pricing-black-scholes-03"></div>

::: pitfall Common mistakes
- **\(T\) in days instead of years.** 32 days is \(T = 32/365 = 0.0877\), not 32.
- **Percent vs decimal.** Use \(\sigma = 0.3995\) and \(r = 0.0367\) in the formula, not 39.95 and 3.67.
- **Wrong discounting.** Black-Scholes discounts with \(e^{-rT}\) (continuous compounding), not \((1+r)^T\). Parity
  is always "call + PV(K) = put + stock"; with an annually compounded rate PV(K) \(= K/(1+r)^T\) (the course form),
  and only next to a Black-Scholes price, where \(r\) is continuous, PV(K) \(= Ke^{-rT}\) (derived).
- **\(N(x)\) vs \(x\).** Delta is \(N(x)\), a number between 0 and 1 — not \(x\) itself.
- **"Volatility hurts option values."** It is the opposite: more volatility, more valuable calls *and* puts.
:::

::: exam How this is tested
No \(N(x)\) computations (L20 s.41), but expect: compute \(x\) and \(x - \sigma\sqrt{T}\); compute \(C\) from given
\(N(\cdot)\) values; interpret \(N(x)\) as the hedge ratio and \(Ke^{-rT}N(x - \sigma\sqrt{T})\) as the amount borrowed;
price a put via parity; and above all **comparative statics** — "what happens to the call if \(\sigma\), \(T\), \(K\) or
\(S\) increases, and why?" A classic T/F: "Since a put is insurance, higher volatility makes puts cheaper" (false).
:::

::: recap Key takeaways
- Black-Scholes is the continuous-time limit of binomial replication:
  \(C = S N(x) - Ke^{-rT} N(x - \sigma\sqrt{T})\), \(x = [\ln(S/K) + (r + \sigma^2/2)T]/(\sigma\sqrt{T})\).
- Units: \(T\) in years, \(r\) continuously compounded, \(\sigma\) annual.
- \(N(x)\) = delta = shares in the replicating portfolio; \(Ke^{-rT}N(x - \sigma\sqrt{T})\) = amount borrowed.
- Call value ↑ with \(S\), \(T\), \(\sigma\) (and \(r\)), ↓ with \(K\). Both calls and puts gain from volatility.
- Microsoft example: \(C = \$14.21\). Puts: use parity \(P = C + \text{PV}(K) - S\), with \(\text{PV}(K) = Ke^{-rT}\)
  in the Black-Scholes setting (derived).
:::
