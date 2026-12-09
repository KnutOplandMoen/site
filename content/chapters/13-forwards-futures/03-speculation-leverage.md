---
title: 'Speculation, Shorting and Leverage with Forwards'
summary: 'With no money down, a forward is a fully leveraged bet. A short forward replicates a short sale, and a long forward added to a spot position replicates buying on borrowed money.'
slides: 'L16 s.36–38; L20 s.34'
minutes: 15
---

::: motivation
A portfolio manager is convinced Apple will fall over the next year. Another wants more Apple than her $100 of
capital can buy. The usual tools are a **short sale** (borrow shares, sell them, buy them back later) and a
**margin loan** (borrow cash to buy more). The lecture shows that a forward contract can do both jobs, with no
money down. The final-review slide (L20 s.34) puts it bluntly: *"Without any underlying exposure, futures allow
you to take on fully leveraged bets."*
:::

## Speculation: a bet with no money down

If you own none of the asset, a forward is a pure bet (L16 s.36):

- **Long forward:** you win if the price ends **above** \(F_{0,T}\). This is a bet on a rise.
- **Short forward:** you win if the price ends **below** \(F_{0,T}\). This is a bet on a fall.

You pay nothing today and gain or lose \(\pm(S_T - F_{0,T})\) per unit at \(T\). The bet is **fully leveraged**:
your exposure is the full value of the underlying while your own investment is zero.

::: intuition Why "fully leveraged"?
From the [pricing section](../forward-pricing/), a long forward has the same payoff as "borrow \(S_0\) and buy the
asset". So a long forward **is** a purchase financed 100% with debt: own capital zero, exposure \(S_0\). A
short forward is likewise a short sale whose proceeds are invested at the risk-free rate. Everything in this
section follows from that replication.
:::

:::: example Speculating on oil
A trader with no oil business goes long a six-month forward on 10,000 barrels at $75. At maturity oil is at
$68. What is her payoff?

::: solution
\(10{,}000 \times (68 - 75) = -\$70{,}000\). She put up nothing, but she bore the price risk of $750,000 worth of
oil, and she now owes $70,000. "No money down" does not mean "no money at risk."
:::
::::

<div data-q="forwards-futures-speculation-leverage-08"></div>

## Using forwards to take a short position

Suppose you think Apple shares, now at \(S_0\), will fall over the next \(T\) periods. The lecture compares two
ways to bet on the fall (L16 s.37).

**Route 1: short the stock directly.**

1. Borrow one share (promise to return it at \(T\)).
2. Sell it immediately and receive \(S_0\).
3. Park the proceeds at the risk-free rate. They grow to \(S_0(1+r)^T\).
4. At \(T\), buy a share at \(S_T\) and return it.

\[ \text{Profit}_{\text{direct short}} = S_0(1+r)^T - S_T \]

**Route 2: short forward.**

1. Enter a short forward at \(F_{0,T}\). No cash changes hands.
2. At \(T\), buy a share at \(S_T\) and deliver it for \(F_{0,T}\).

\[ \text{Profit}_{\text{short forward}} = F_{0,T} - S_T = S_0(1+r)^T - S_T \quad \text{(plugging in the no-arbitrage price)} \]

::: formula Short forward = short sale (no dividends)
\[ F_{0,T} - S_T \;=\; S_0(1+r)^T - S_T \]
Both routes make money if and only if \(S_T < S_0(1+r)^T\). The **break-even** is the spot price grown at the
risk-free rate, not today's price \(S_0\), because the short seller earns interest on the proceeds.
:::

The lecture adds a practical caveat: **fees, margin requirements and short-selling constraints** (some shares are
hard or expensive to borrow, and some markets ban shorting) break the exact equivalence. If the stock pays
dividends, the short seller must reimburse them to the lender. The appendix version of the forward price,
\((S_0-D_0)(1+r)^T\), restores the equivalence. In practice the forward or futures route is often the simpler
way to short, because there is no share to borrow.

:::: example Shorting Apple two ways
Apple trades at $200 and the one-year risk-free rate is 4%. You expect a decline. Compare a direct short with a
short forward at the no-arbitrage price, if (i) \(S_T = \$180\) and (ii) \(S_T = \$215\).

::: solution
No-arbitrage forward: \(F_{0,1} = 200 \times 1.04 = \$208\).

| | Direct short: \(200 \times 1.04 - S_T\) | Short forward: \(208 - S_T\) |
|---|---:|---:|
| \(S_T = 180\) | \(208 - 180 = +\$28\) | \(+\$28\) |
| \(S_T = 215\) | \(208 - 215 = -\$7\) | \(-\$7\) |

Identical, as the replication argument says. The profit at $180 is $28, not $20, because the short seller's $200
earned $8 of interest.
:::
::::

<div data-q="forwards-futures-speculation-leverage-03"></div>

## Using forwards to obtain a levered position

Now the opposite wish: you have **$100** and want **$120** of Apple exposure. Suppose \(S_0 = \$1\) per share to
keep the numbers simple, the risk-free rate is \(r\), and the forward price is \(F_{0,T} = S_0(1+r)^T = (1+r)^T\)
(L16 s.38).

**Approach #1: borrow and buy.** Borrow $20, add your $100 and buy 120 shares. At \(T\) the shares are worth
\(120S_T\) and you owe \(20(1+r)^T\):
\[ \text{Payoff}_1 = 120\,S_T - 20(1+r)^T \]

**Approach #2: spot plus forward.** Buy 100 shares with your $100 and go long a forward on 20 more shares. At \(T\):
\[ \text{Payoff}_2 = 100\,S_T + 20\,(S_T - F_{0,T}) = 100\,S_T + 20\,S_T - 20(1+r)^T = 120\,S_T - 20(1+r)^T \]

**Identical payoffs.** The forward on 20 shares plays the role of the $20 loan plus 20 extra shares. In the
lecture's words, *long forwards can be used to replicate a levered position*.

::: formula Leverage with forwards (general recipe)
Own capital \(E\), desired exposure \(X > E\), spot price \(S_0\):
buy \(E/S_0\) units spot and go long a forward on \((X - E)/S_0\) units. The payoff at \(T\) is
\[ \frac{X}{S_0}\,S_T \;-\; (X - E)(1+r)^T, \]
the same as borrowing \(X - E\) at \(r\) and buying \(X/S_0\) units. With \(E = 0\) the position is a pure
forward, i.e., **fully leveraged**.
:::

:::: example Leverage magnifies both directions
Use the lecture setup with numbers: $100 of own money, $120 of exposure, \(S_0 = \$1\), \(r = 5\%\), \(T = 1\).
Compute the payoff and the return on your $100 if (i) \(S_T = \$1.30\) and (ii) \(S_T = \$0.80\). Compare with
simply buying 100 shares.

::: solution
Levered payoff \(= 120\,S_T - 20 \times 1.05 = 120\,S_T - 21\).

| \(S_T\) | Levered payoff | Return on $100 | Unlevered (100 shares) | Unlevered return |
|---:|---:|---:|---:|---:|
| $1.30 | \(156 - 21 = \$135\) | +35% | $130 | +30% |
| $0.80 | \(96 - 21 = \$75\) | −25% | $80 | −20% |

The forward on 20 shares adds \(20 \times (S_T - 1.05)\): +$5 in the good state and −$5 in the bad state.
Leverage raises the upside **and** the downside. This is the same lesson as financial leverage in the
capital-structure chapter, now built with a derivative.
:::
::::

<div data-q="forwards-futures-speculation-leverage-07"></div>

## A neat corollary: stock = forward + bond

Rearranging the replication gives one more identity. A long forward on one share plus a risk-free bond paying
\(F_{0,T}\) at \(T\) costs \(0 + F_{0,T}/(1+r)^T = S_0\) today and pays \((S_T - F_{0,T}) + F_{0,T} = S_T\) at
\(T\). So **long forward + lending PV(\(F_{0,T}\)) = owning the stock** (no dividends). The three building
blocks (spot, forward, risk-free bond) can each be built from the other two. The same "replicate and compare"
logic will price options in the option-pricing chapter.

::: pitfall Common mistakes
- **Wrong side.** If you expect a fall, go **short** the forward. If you expect a rise, go **long**.
- **Ignoring interest in a short sale.** The short seller's profit is \(S_0(1+r)^T - S_T\), not \(S_0 - S_T\).
  Correspondingly, the short forward's break-even is \(F_{0,T} = S_0(1+r)^T\).
- **Wrong number of forward units for leverage.** The forward covers only the *extra* exposure,
  \((X-E)/S_0\) units, not the whole position.
- **"Leverage only helps."** It magnifies losses as much as gains. A fully leveraged forward can lose far more
  than the (zero) amount invested.
:::

::: exam How this shows up on the exam
Expect short computations (profit of a short sale versus a short forward, payoff of a levered position at given
\(S_T\)) and conceptual T/F items such as "a short forward and a direct short sale have the same payoff when the
forward is fairly priced" (true, ignoring fees and dividends) or "forwards cannot create leverage because they
require no investment" (false). The key exam skill is to write each position's payoff at \(T\) and add them up.
:::

::: recap
- With no existing exposure, a forward is a **bet**: long on a rise, short on a fall. Nothing is paid today, so
  it is **fully leveraged**.
- **Short forward = short sale** with proceeds invested at \(r\): profit \(S_0(1+r)^T - S_T\) in both cases
  (ignoring fees, margin, shorting constraints and dividends).
- **Spot position + long forward = levered position:** with $100 and a forward on 20 shares you hold $120 of
  exposure and implicitly owe \(20(1+r)^T\).
- Leverage magnifies gains and losses.
- Spot, forward and risk-free bond can each be replicated from the other two.
:::
