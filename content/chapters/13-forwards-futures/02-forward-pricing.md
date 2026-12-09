---
title: 'Forward Pricing by No Arbitrage'
summary: 'Borrowing to buy the asset today replicates a long forward, so the forward price must be F₀,T = S₀(1+r)^T. If the market quotes anything else, a riskless, zero-cost arbitrage locks in the difference.'
slides: 'L16 s.27–35, 57–58; L20 s.36'
minutes: 25
---

::: motivation
Oil trades at $100 a barrel today. You are convinced it will be at $150 in three months, and you want to lock in
a price today for delivery then. What forward price is fair: $150? The lecture's answer is **$101**. It does not
depend on what you or anyone else expects. This section shows why. It also turns the reason into a money machine
for the case where a market quotes the "wrong" price. This is the most testable piece of the chapter, and the
final-review deck (L20 s.36) reproduces it.
:::

## The intuition: a "homemade forward"

A forward gives you the asset at \(T\), you pay a fixed amount at \(T\), and nothing changes hands today. Can you
build the same thing yourself?

Yes (L16 s.35):

1. Borrow $100 today at the risk-free rate (4% APR compounded quarterly, i.e., 1% per quarter).
2. Use it to buy a barrel of oil today.
3. Store it in your garage (assume no storage cost).
4. Wait three months.
5. Repay the loan: \(\$100 \times 1.01 = \$101\).

You have put no money down today. In three months you own a barrel and pay $101. **That is exactly what a forward
at $101 does.** So nobody should pay $150 in a forward contract: the homemade version costs $101. Conversely,
if someone offered to *buy* forward above $101, you would sell to them and carry the oil yourself, which is the
arbitrage logic below. The fair forward price is
the **spot price plus the cost of carrying the asset to \(T\)**, here the interest on the money tied up.

## The no-arbitrage argument, step by step

The lecture formalizes the homemade forward as two portfolios with the same payoff at \(T\) (L16 s.27–29,
L20 s.36):

- **Portfolio 1:** long forward.
- **Portfolio 2 (replicating portfolio):** (a) buy the underlying at \(S_0\) and (b) borrow \(S_0\) at the
  risk-free rate to pay for it.

| Strategy | Position | CF today | Value at maturity |
|---|---|---:|---:|
| Portfolio 1 | Long forward | \(0\) | \(S_T - F_{0,T}\) |
| Portfolio 2(a) | Buy underlying | \(-S_0\) | \(S_T\) |
| Portfolio 2(b) | Borrow to make purchase | \(+S_0\) | \(-S_0(1+r)^T\) |
| Portfolio 2 | Combined (a)+(b) | \(0\) | \(S_T - S_0(1+r)^T\) |

Both portfolios cost **zero today**, and both deliver "\(S_T\) minus a fixed number" at \(T\). By the law of one
price, two portfolios with identical payoffs must have the same price, and so the fixed numbers must be equal:

::: formula No-arbitrage ("cost of carry") forward price
\[ F_{0,T} = S_0\,(1+r)^T \qquad\qquad \text{(continuous compounding: } F_{0,T} = S_0\,e^{rT}\text{)} \]
- \(S_0\): spot price of the underlying today.
- \(r\): **risk-free** rate per period, an effective rate for the period length you use (per year, per quarter, …).
- \(T\): time to delivery, measured **in those same periods**.
- Assumes the underlying pays no income (no dividends) and has no storage cost. See the optional extensions at
  the end.
:::

The method is called **cost of carry** because \(F_{0,T}\) is what it costs to *carry* the asset from today to
\(T\). You pay \(S_0\) now and forgo the interest on it. Two consequences:

- **Spot price ≠ forward price** (the slide's banner). With \(r > 0\), \(F_{0,T} > S_0\). The difference is
  interest, not a forecast.
- **Longer maturity, higher forward price.** \(F_{0,T}\) grows with \(T\) at the risk-free rate.

::: pitfall Matching the rate and the period
The oil example quotes **4% APR compounded quarterly** and delivery in **three months**. The per-period rate is
\(4\%/4 = 1\%\) and \(T = 1\) quarter, so \(F = 100 \times 1.01^1 = \$101\). Using \(100 \times 1.04 = \$104\)
treats three months as a year. Using \(100 \times 1.01^3\) mistakes months for quarters. With an effective annual
rate and a fraction of a year, use \(T\) in years: e.g. \(S_0(1.06)^{0.5}\) for six months. With a continuously
compounded rate, use \(e^{rT}\) with \(T\) in years.
:::

<div data-q="forwards-futures-forward-pricing-04"></div>

## What if the market price is different? Arbitrage

An **arbitrage** has two components (L16 s.30):

1. **No risk.** The profit is guaranteed, whatever happens to prices.
2. **No capital outlay.** You put up nothing today.

The recipe is "buy low, sell high". A forward and its replicating portfolio are the *same* asset. If they trade
at different prices, buy the cheap one and sell the expensive one. The \(S_T\) terms cancel, and what remains is a
riskless profit.

### Case 1: the forward is too expensive → cash-and-carry

("Cash-and-carry" is the standard name; the slides just say "buy low, sell high": sell the overpriced forward and
buy the cheap synthetic forward, L16 s.31–34.)

Lecture numbers (L16 s.31–32): \(S_0 = \$50\), \(r = 5\%\), \(T = 1\), so the fair price is
\(50 \times 1.05 = \$52.50\). The market quotes \(F_{0,1} = \$54\).

The forward is overpriced, so **sell the forward** (short it) and **buy the synthetic forward**: borrow $50 and buy
the asset.

| Strategy | Position | CF today | Value at maturity |
|---|---|---:|---:|
| Portfolio 1 | **Short** forward | $0 | \(\$54 - S_T\) |
| Portfolio 2(a) | Buy underlying | −$50 | \(S_T\) |
| Portfolio 2(b) | Borrow to make purchase | +$50 | −$52.50 |
| Portfolio 2 | Combined (a)+(b) | $0 | \(S_T - \$52.50\) |
| **1 + 2** | **All together** | **$0** | **$54 − $52.50 = $1.50** |

At \(T\) you deliver the barrel you carried, collect $54, repay $52.50, and keep **$1.50**, whatever \(S_T\) is.

### Case 2: the forward is too cheap → reverse cash-and-carry

Same \(S_0\), \(r\), \(T\), but the market quotes \(F_{0,1} = \$51 < \$52.50\) (L16 s.33–34). Now **buy the
forward** and **sell the synthetic**: short-sell the asset and lend the proceeds.

| Strategy | Position | CF today | Value at maturity |
|---|---|---:|---:|
| Portfolio 1 | **Long** forward | $0 | \(S_T - \$51\) |
| Portfolio 2(a) | Sell (short) underlying | +$50 | \(-S_T\) |
| Portfolio 2(b) | Lend out shorting proceeds | −$50 | +$52.50 |
| Portfolio 2 | Combined (a)+(b) | $0 | \(\$52.50 - S_T\) |
| **1 + 2** | **All together** | **$0** | **$52.50 − $51 = $1.50** |

At \(T\) your loan pays back $52.50. You buy the asset through the forward for $51 and return it to close the
short. You keep **$1.50**.

::: formula Arbitrage rule of thumb
| Market quote | Forward is… | Do this | Profit at \(T\) per unit |
|---|---|---|---:|
| \(F^{mkt} > S_0(1+r)^T\) | too expensive | short forward + borrow \(S_0\) + buy spot ("cash-and-carry") | \(F^{mkt} - S_0(1+r)^T\) |
| \(F^{mkt} < S_0(1+r)^T\) | too cheap | long forward + short spot + lend \(S_0\) ("reverse cash-and-carry") | \(S_0(1+r)^T - F^{mkt}\) |

In both cases the cash flow today is zero and the profit at \(T\) is \(|F^{mkt} - S_0(1+r)^T|\) per unit,
independent of \(S_T\).
:::

**Why the opportunity disappears.** Arbitrageurs exploiting Case 1 all sell forwards (pushing \(F\) down) and buy
spot (pushing \(S_0\) up) until \(F = S_0(1+r)^T\). As the slide says, the very fact that investors take advantage
of the opportunity makes it disappear. That is why we can *price* forwards with the formula.

<div data-q="forwards-futures-forward-pricing-08"></div>

<div data-widget="forwards-futures-arbitrage" data-title="Arbitrage table builder"></div>

Try it: set the market forward above the fair price and the table switches to cash-and-carry. Set it below and
it switches to reverse cash-and-carry. Move \(S_T\): the individual legs change, but the total stays put.
That is what makes it an arbitrage.

## Worked examples

:::: example Lecture: the overpriced oil forward (L16 s.35)
Oil is $100 today, the risk-free rate is 4% APR compounded quarterly, and a dealer offers to sell you oil for
delivery in three months at $150, "because everybody expects $150". Should you accept? What is the fair forward
price?

::: solution
Per-quarter rate \(= 4\%/4 = 1\%\), \(T = 1\) quarter:
\[ F_{0,T} = 100 \times 1.01 = \$101. \]
Do not accept. You can get the oil in three months for $101 with the homemade forward (borrow $100, buy, store,
repay $101). If a counterparty really were willing to *buy* forward at $150, you would sell to it, carry a barrel
for $101 and earn $49 riskless.

**Where did the $150 expectation go?** Into today's price, if the market shares it. If investors truly expected
$150 in three months, holding oil would promise a 50% return in a quarter. Buyers would bid up \(S_0\) until oil
offered only its normal required return (e.g. from CAPM). **Expectations matter only through \(S_0\).**
:::
::::

:::: example New: a two-year forward that is too cheap
A non-dividend-paying stock trades at $80. The risk-free rate is 4% per year (annual compounding). A dealer quotes
a two-year forward at $84. Is there an arbitrage? Build it, and compute the profit per share.

::: solution
**Fair price:** \(F_{0,2} = 80 \times 1.04^2 = 80 \times 1.0816 = \$86.528\).

The quote ($84) is **below** fair, so the forward is cheap: **buy it**, and sell the replicating portfolio
(short the stock, lend the proceeds).

| Position | CF today | Value at year 2 |
|---|---:|---:|
| Long forward at $84 | $0 | \(S_T - 84\) |
| Short-sell 1 share | +$80 | \(-S_T\) |
| Lend $80 for 2 years at 4% | −$80 | +$86.528 |
| **Total** | **$0** | **$86.528 − $84 = $2.528** |

Profit ≈ **$2.53 per share** at year 2, riskless and with no money down.
:::
::::

:::: example New: continuous compounding
A stock index (ignore dividends) stands at 4,000. The continuously compounded risk-free rate is 3% per year. What
is the no-arbitrage forward price for delivery in six months?

::: solution
\[ F_{0,0.5} = 4{,}000 \times e^{0.03 \times 0.5} = 4{,}000 \times e^{0.015} = 4{,}060.45. \]
With continuous compounding, \(T\) is in years and the growth factor is \(e^{rT}\).
:::
::::

:::: example New: taking the arbitrage profit today instead of at \(T\)
In the lecture's Case 1 (\(S_0 = 50\), \(r = 5\%\), \(F^{mkt} = 54\)), the profit arrives at \(T\). How could you
pocket it **today** instead, and how much would that be?

::: solution
Borrow more than $50 today. At \(T\) you collect exactly $54 from delivering under the short forward, so you can
afford to repay $54, i.e. borrow \(54/1.05 = \$51.4286\) today. Use $50 to buy the asset and keep
\(\$51.4286 - \$50 = \$1.43\) now. At \(T\) everything nets to zero. This is just the PV of $1.50:
\(1.50/1.05 = \$1.43\).
:::
::::

<div data-q="forwards-futures-forward-pricing-12"></div>

## Forward price versus expected spot price

This idea is the conceptual punchline of L16 s.35 and a favorite true/false item:

> **The forward price is set by arbitrage, not by expectations.**

- \(F_{0,T}\) uses only \(S_0\), \(r\) and \(T\). The expected future spot price \(\E[S_T]\), the asset's beta and
  investors' views do not appear.
- Views about the future are already in \(S_0\). A risky asset must offer its required return (from CAPM), so
  \(\E[S_T]\) typically grows at a rate *above* \(r\), while \(F_{0,T}\) grows at exactly \(r\). In general
  \(F_{0,T} \ne \E[S_T]\).
- Practical consequence ([Futures](../futures/)): the futures curve is "what you can lock in today, not a reliable
  forecast of future spot prices" (L16 s.48).

## Optional supplementary material: dividends and storage costs

::: note Optional (L16 s.57–58, appendix) — lower exam likelihood
The same replication works when holding the asset brings a cash benefit or a cost. Redo the table:

- **Known dividend \(D_0\) received at time 0** (stock): buying the stock and receiving the dividend costs only
  \(S_0 - D_0\) net, so you borrow \(S_0 - D_0\):
  \[ F_{0,T} = (S_0 - D_0)(1+r)^T \qquad \text{(continuous: } (S_0 - D_0)e^{rT}\text{)} \]
- **Known one-time storage cost \(U_0\) paid at time 0** (a commodity): carrying the asset costs \(S_0 + U_0\),
  so you borrow that:
  \[ F_{0,T} = (S_0 + U_0)(1+r)^T \qquad \text{(continuous: } (S_0 + U_0)e^{rT}\text{)} \]

Income lowers the forward price, because the long forward holder does not receive it. Storage costs raise it,
because the forward holder avoids them. (The storage slide's heading calls the underlying a "stock". It means a
storable commodity.) The continuous convenience-yield version is in [Futures](../futures/).
:::

::: pitfall Common mistakes
- **Using the expected future price** (or a CAPM expected return) instead of the **risk-free rate**. The
  replicating portfolio borrows at \(r\).
- **Mismatched compounding**: APR vs per-period rate, months vs quarters, \((1+r)^T\) vs \(e^{rT}\).
- **Doing the arbitrage backwards**: always *sell* the expensive side and *buy* the cheap side. If
  \(F^{mkt}\) is too high, you are **short** the forward.
- **Forgetting the lending leg** in the reverse trade: the short-sale proceeds must be invested at \(r\). That
  interest is where \(S_0(1+r)^T\) comes from.
- **Claiming the profit is \(F^{mkt} - S_0\)**. It is \(F^{mkt} - S_0(1+r)^T\). The interest is a cost of
  carry.
:::

::: exam How this shows up on the exam
L20 s.36 ("Forward pricing relies on no arbitrage") is on the final-review deck. Typical tasks: (1) compute
\(F_{0,T}\), possibly with continuous compounding or an APR that must be converted; (2) given a market quote, say
whether the forward is over- or under-priced, **fill in the four- or five-row table** (position, CF today, value at
\(T\)) and compute the profit at \(T\); (3) true/false: "the forward price is the market's forecast of the spot
price" (false). Write out the table even when only the profit is asked. Graders reward the zero-cost and
\(S_T\)-cancels logic.
:::

::: recap
- A long forward is replicated by **borrowing \(S_0\) and buying the asset**. Both cost zero today, so
  **\(F_{0,T} = S_0(1+r)^T\)** (or \(S_0e^{rT}\)).
- Use the **risk-free** rate, matched to the period length of \(T\).
- \(F^{mkt}\) too high → short forward, borrow, buy spot. \(F^{mkt}\) too low → long forward, short spot, lend.
  The profit at \(T\) is \(|F^{mkt} - S_0(1+r)^T|\) per unit, with zero cost and zero risk.
- The forward price is **set by arbitrage, not expectations**. Expectations enter only through \(S_0\).
- Optional: dividends lower \(F\), \((S_0-D_0)(1+r)^T\). Storage costs raise it, \((S_0+U_0)(1+r)^T\).
:::
