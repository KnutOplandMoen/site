---
title: 'Futures Contracts and the Futures Curve'
summary: 'Futures are standardized, exchange-traded forwards guaranteed by a clearing house, with gains and losses settled daily against margin. The futures curve shows what you can lock in today for each maturity. It is not a forecast.'
slides: 'L16 s.46–48, 59'
minutes: 15
---

::: motivation
Forwards have two weaknesses: they are **illiquid** (a custom contract is hard to exit) and they carry
**counterparty risk** (the loser may not pay). In 2002 Warren Buffett warned that unless derivatives are
"collateralized or guaranteed, their ultimate value also depends on the creditworthiness of the
counter-parties". Futures markets were built to fix exactly these weaknesses. And when the evening news reports
"the price of oil", it is quoting a futures contract.
:::

## Futures versus forwards

::: definition Futures contract
A **futures contract** is like a forward contract (an obligation to buy or sell an asset at a set price on a
future date) but it is **standardized** and **exchange-traded** (e.g., NYMEX, CME). It is **guaranteed by the
exchange's clearing house**, gains and losses are **settled daily** (marked to market), and both sides post
**margin** as collateral.
:::

| | Forward | Futures |
|---|---|---|
| Where traded | Over the counter, bilateral | Organized exchange (NYMEX, CME) |
| Contract terms | Customized (any quantity, grade, date, place) | **Standardized** underlying, quantity, maturity, delivery |
| Counterparty | The other firm | The **clearing house** |
| Counterparty risk | Yes | Essentially none |
| Settlement | Once, at \(T\) | **Daily** (marked to market) + final settlement |
| Collateral | Usually none required | **Margin** account |
| Liquidity | Low: hard to exit | **High**: offset by trading the opposite contract |
| Pricing in this course | \(F_{0,T} = S_0(1+r)^T\) | Same formula |

The lecture's verdict (L16 s.46):

- **Pros of futures:** greater liquidity and less counterparty risk.
- **Cons of futures:** less flexibility in contract terms, and it is costly to keep cash in a margin account for the
  whole life of the contract.

A firm that needs a very specific grade, quantity or delivery date may still prefer a forward and accept the
counterparty risk. A firm that wants a liquid, low-risk, standard contract uses futures.

<div data-q="forwards-futures-futures-01"></div>

## How the clearing house removes counterparty risk

The slide's three words are **guaranteed** by the clearing house, **settled daily** (marked to market), and **margin**
required as collateral to cover losses (L16 s.46). The clearing house stands between the two traders, so neither
cares about the other's creditworthiness. It protects itself with two tools:

1. **Margin:** each side deposits collateral in a margin account when it opens the position.
2. **Marking to market:** every day the contract is revalued at that day's **settlement (futures) price**. The
   day's loser pays the day's winner through their margin accounts.

*(Standard mechanics, not on the slides: the clearing house is "the seller to every buyer and the buyer to every
seller", and if a margin account runs low its owner must top it up, a **margin call**, or the position is closed.)*

Losses therefore never pile up over months as they can in a forward. At most one day's price move is unsettled,
and the margin covers it.

::: example Illustration only: marking to market over three days
*(The lecture states the mechanism without numbers and gives no numeric example. The only thing to know is that the
daily flows sum to the forward payoff; margin-account calculations are not part of the course.)*

You go **long** one oil futures contract on 1,000 barrels at a futures price of $70.00. The daily settlement
prices are:

| Day | Settlement price | Change | Cash flow to the long (×1,000 bbl) | Cumulative |
|---|---:|---:|---:|---:|
| 0 (trade) | $70.00 | — | — | — |
| 1 | $70.80 | +$0.80 | +$800 | +$800 |
| 2 | $69.90 | −$0.90 | −$900 | −$100 |
| 3 (expiry) | $71.50 | +$1.60 | +$1,600 | +$1,500 |

The daily cash flows add up to \((71.50 - 70.00) \times 1{,}000 = \$1{,}500\), exactly what a forward at $70 would
pay at maturity if the spot price ends at $71.50. (At expiry the futures price equals the spot price.) **Marking
to market changes *when* gains and losses are paid, not their total** (ignoring interest on the interim cash
flows). The short's cash flows are the exact negatives: −$800, +$900, −$1,600.
:::

<div data-q="forwards-futures-futures-07"></div>

::: note Beyond the course
Because futures gains and losses arrive daily and earn or cost interest, futures and forward prices can differ
slightly when interest rates are random. The course ignores this and prices both with \(F_{0,T} = S_0(1+r)^T\).
It is never tested.
:::

## The futures curve

::: definition Futures curve
The **futures curve** plots today's futures prices \(F_{0,T}\) against maturity \(T\) = 1 month, 2 months, 3
months, …, 1 year, 2 years, … (L16 s.47).
:::

Some market conventions from the lecture:

- The **"price of oil"** in the news is usually the price of the futures contract expiring next month. For the WTI
  benchmark, **M1** is the price of a barrel to be delivered and paid for at the end of next month. M2 is the
  month after, and so on.
- These contracts are **physically settled**. If you hold a long oil futures contract to expiry, you actually
  receive oil. Speculators therefore close (offset) their positions before expiry.

The lecture's WTI chart shows how the curve's **shape** changes with market conditions:

- **1 January 2026:** roughly **flat** near $57.
- **27 February 2026:** **mildly downward sloping**, from about $67 for the nearest contracts to about $61 two years
  out.
- **15 April 2026** and the **9 March intraday peak:** **steeply downward sloping**. The front contract traded near
  $88 (and above $100 at the March peak) while contracts two years out were near $68–69.

<figure class="fig">
<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Schematic futures curves: upward sloping, flat, backwardation">
  <line class="axis" x1="60" y1="20" x2="60" y2="210"/>
  <line class="axis" x1="60" y1="210" x2="620" y2="210"/>
  <path class="s3" d="M70 120 C 250 104, 420 82, 600 60"/>
  <path class="s2" d="M70 120 L 600 120"/>
  <path class="s4" d="M70 120 C 230 150, 420 172, 600 182"/>
  <circle class="f1" cx="70" cy="120" r="5"/>
  <text x="54" y="124" text-anchor="end">S₀</text>
  <text x="600" y="50" text-anchor="end">upward sloping (pure cost of carry)</text>
  <text x="600" y="112" text-anchor="end">flat</text>
  <text x="600" y="200" text-anchor="end">downward sloping: backwardation</text>
  <text x="80" y="100">today's spot price</text>
  <text x="340" y="232" text-anchor="middle">maturity T (1m, 2m, …, 1y, 2y)</text>
  <text x="22" y="120" transform="rotate(-90 22 120)" text-anchor="middle">futures price F<tspan baseline-shift="sub" font-size="0.75em">0,T</tspan></text>
</svg>
<figcaption>Schematic shapes of a futures curve. All three curves start from the same spot price \(S_0\) at the
shortest maturity: what differs is the <b>shape</b>, not the level. Pure cost of carry (spot grown at the risk-free
rate) slopes upward. When holding the physical commodity is especially valuable (tight supply) the curve can slope
down: <b>backwardation</b> (L16 s.47–48).</figcaption>
</figure>

### Why a curve can slope down: backwardation and the convenience yield

Our pricing formula \(F_{0,T} = S_0(1+r)^T\) says forward prices should **rise** with maturity. Yet the 2026 oil
curves slope **down**. The lecture's explanation (L16 s.48): when **holding physical oil is valuable**, because
supply is tight and refiners need barrels *now*, owning the commodity provides a benefit that a futures contract
does not. That benefit is called the **convenience yield**. It works like a dividend: it lowers the price of
future delivery relative to spot, and if it is large enough the curve slopes down. A downward-sloping futures curve
is called **backwardation**.

::: note Optional (L16 s.59): the convenience-yield formula
With continuous compounding, let \(r\) be the risk-free rate, \(u\) the storage cost (per unit time, as a
proportion), \(c = r + u\) the total cost of carry, and \(y\) the **convenience yield**. Then
\[ F_{0,T} = S_0\, e^{(c - y)T} = S_0\, e^{(r + u - y)T}. \]
The futures price rises with maturity when \(c > y\) and falls with maturity (backwardation) when \(y > c\).
Sources of convenience yield: dividends received, using the asset as collateral, and the option value of being
able to sell the physical asset early if prices move. *Example:* \(S_0 = \$70\), \(r = 4\%\), \(u = 1\%\),
\(y = 8\%\), \(T = 1\): \(F = 70\,e^{-0.03} = \$67.93 < S_0\), so the curve is backwardated.
:::

<div data-q="forwards-futures-futures-10"></div>

Contrast this with a **stock index that pays no dividends**. Holding the index basket gives no benefit that the
futures holder misses, so there is no convenience yield and \(F_{0,T} = S_0 e^{rT}\) must rise with maturity. A
downward-sloping curve there would be an arbitrage (buy the cheap futures, short the basket, lend the proceeds).
Backwardation is a feature of physical commodities, where owning the barrel today can be worth more than a promise
of one later.

<div data-q="forwards-futures-futures-24"></div>

### The futures price is not a forecast

The lecture's second chart (L16 s.48) overlays the WTI spot price (red) with the futures curves traded each month
from 2010 to 2020. In **April 2014**, oil for delivery **five years out** could be locked in at roughly
$80–90 a barrel. Within two years the spot price had crashed to about $30.

The lesson: **the futures price is what you can lock in today, not a reliable forecast of the future spot
price.** This is the same point as in [Forward pricing](../forward-pricing/): futures and forward prices are set by
the cost of carry (and convenience yield), not by expectations. The curve also **shifts** whenever new information
arrives, as the jump from the flat January 2026 curve to the steep April 2026 curve shows.

<div data-q="forwards-futures-futures-08"></div>

## Worked examples

:::: example Choosing between a forward and a futures contract
A Belgian chocolate maker needs 37 tonnes of a particular West African cocoa grade delivered to its plant in
Antwerp on 14 March. Its bank offers a forward. The exchange's cocoa futures contract is for 10 tonnes of a
standard deliverable grade, with fixed delivery months and locations. What does each choice involve?

::: solution
- **Forward:** exactly the right quantity, grade, date and place. Costs: **counterparty risk** (the bank or
  supplier could fail to perform) and **illiquidity** (hard to unwind if plans change).
- **Futures:** liquid and clearing-house guaranteed (no counterparty risk), but standardized. The firm can buy 3
  or 4 contracts (30 or 40 tonnes), not 37, with standard grade and delivery dates. It must also post **margin**
  and meet daily marking-to-market cash flows, which ties up cash.

There is no universally right answer. That is the lecture's pros/cons list in action: flexibility versus
liquidity and safety.
:::
::::

:::: example Pricing a stock-index futures contract
A stock index (ignore dividends) stands at 5,000. The continuously compounded risk-free rate is 4%. Price a
three-month futures contract using the course's cost-of-carry formula.

::: solution
\[ F_{0,0.25} = 5{,}000 \times e^{0.04 \times 0.25} = 5{,}000 \times e^{0.01} = 5{,}050.25. \]
The course uses the same formula for futures as for forwards.
:::
::::

::: pitfall Common mistakes
- **"Futures have more counterparty risk because they trade with strangers."** The reverse is true: the clearing
  house guarantees every trade, and daily settlement plus margin keep exposures small.
- **"Marking to market changes the total payoff."** It changes the *timing* only. The daily flows sum to the
  change in the futures price (ignoring interest).
- **"The futures curve forecasts prices."** It shows prices you can lock in today. Backwardation reflects a high
  convenience yield, not necessarily an expected crash.
- **Forgetting physical settlement.** Holding a long oil futures contract to expiry means taking delivery of
  oil.
:::

::: exam How this shows up on the exam
Mostly conceptual: true/false and short-answer questions on forwards vs futures (standardization, exchange,
clearing house, marking to market, margin, liquidity, flexibility), on what removes counterparty risk, and on
whether the futures price is a forecast (no). You may be asked to compute a futures price with the cost-of-carry
formula, or to explain backwardation and the convenience yield in words. The convenience-yield formula is optional
material.
:::

::: recap
- Futures = **standardized, exchange-traded forwards**, guaranteed by a **clearing house**.
- **Marking to market** settles gains and losses daily against **margin**, so counterparty risk is essentially
  eliminated. The total payoff is the same as a forward's, only the timing differs.
- Pros: liquidity, safety. Cons: less flexibility, cash tied up in margin.
- The **futures curve** plots \(F_{0,T}\) by maturity. The quoted "oil price" is the front-month (M1) contract,
  and oil futures are physically settled.
- A **downward-sloping curve = backwardation**, driven by a high **convenience yield** when holding the physical
  asset is valuable. Futures prices are what you can lock in, **not forecasts**.
:::
