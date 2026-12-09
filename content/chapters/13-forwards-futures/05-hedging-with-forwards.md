---
title: 'Hedging with Forwards'
summary: 'A firm hedges by taking the forward position opposite to its natural exposure. Producers sell forward and airlines buy forward. The price is then locked at F, and both the downside and the upside are gone.'
slides: 'L16 s.49–54, 56; L20 s.35'
minutes: 20
---

::: motivation
From mid-2014 the oil price collapsed from above $100 to below $30. Delta Air Lines had hedged heavily and kept
paying something close to the old, high price. American Airlines had stopped hedging in 2014 and enjoyed the full
fall. In 2016 Delta's CEO complained on Bloomberg TV: *"We've been burned [by hedging]… I don't get paid to make
those types of bets."* The lecturer's annotation on that quote: **"Got it backwards!!"** This section explains
how a hedge with forwards works, what it locks in, what it gives up, and why the CEO's reasoning is backwards.
:::

## Step 1: identify the natural exposure

Many firms are exposed to the price of something traded in a market (L16 s.49):

| Firm | Exposed to | Natural position | Hurt when… |
|---|---|---|---|
| Oil producer, gold miner, farmer | the commodity it sells | **long** the commodity | the price **falls** |
| Airline, trucking firm, refiner buying crude | the commodity it buys | **short** the commodity | the price **rises** |
| US exporter paid in euros | the €/$ exchange rate | **long** euros | the euro **falls** |
| US importer paying in yen | the ¥/$ exchange rate | **short** yen | the yen **rises** |
| Banks, firms with floating-rate debt | interest rates | depends on balance sheet (recall SVB) | rates move against them |

A useful test: **"If the price goes up, am I better or worse off?"** If better, you are naturally long. If
worse, you are naturally short.

The lecture's view of whether to hedge (L16 s.49): it can lower the probability of financial distress, and it
lets management focus on long-term plans instead of commodity swings. Most importantly, **not hedging = accepting
exposure to the volatility of the underlying on top of all the other risks the firm faces.** *Why* this can create
value (frictions, undiversified stakeholders) is the subject of the [Risk management](../../risk-management/)
chapter.

## Step 2: take the opposite forward position

::: definition Hedging with forwards
To hedge, take the forward position **opposite** to the natural exposure:
- naturally **long** the asset (producer) → **short forward** (agree to sell at \(F_{0,T}\));
- naturally **short** the asset (buyer/user) → **long forward** (agree to buy at \(F_{0,T}\)).

The forward's slope (−1 or +1) cancels the exposure's slope (+1 or −1). The combined position is **flat**: it no
longer depends on \(S_T\).
:::

### Case 1: oil producer, naturally long (L16 s.50; L20 s.35)

The producer sells one barrel at \(T\) at the spot price \(S_T\) and adds a short forward at \(F_{0,T} = \$50\):

\[ \underbrace{S_T}_{\text{revenue}} + \underbrace{(F_{0,T} - S_T)}_{\text{short forward}} = F_{0,T} = \$50 \text{ per barrel.} \]

| \(S_T\) | Revenue from selling oil | Short forward \(50 - S_T\) | Hedged revenue |
|---:|---:|---:|---:|
| $42 | $42 | +$8 | **$50** |
| $50 | $50 | $0 | **$50** |
| $65 | $65 | −$15 | **$50** |

The slide's annotations: low prices "could create financial distress", and with the hedge you get "$50 per
barrel!" whatever happens. The cost is visible in the last row: at $65 the producer would have earned $65
unhedged. **The hedge eliminates the upside too.** As the slide reminds us, the objective of hedging is to reduce
the risk of financial distress, not to beat the market. (The hedged-revenue chart on L16 s.50 / L20 s.35 is titled
"…with long forward". The position is a **short** forward, as the middle panel shows.)

### Case 2: airline, naturally short (L16 s.51; L20 s.35)

The airline must buy a barrel at \(T\), a cost of \(-S_T\), and adds a long forward at \(F_{0,T} = \$50\):

\[ \underbrace{-S_T}_{\text{fuel cost}} + \underbrace{(S_T - F_{0,T})}_{\text{long forward}} = -F_{0,T} = -\$50 \text{ per barrel.} \]

| \(S_T\) | Fuel cost | Long forward \(S_T - 50\) | Hedged cost |
|---:|---:|---:|---:|
| $42 | −$42 | −$8 | **−$50** |
| $50 | −$50 | $0 | **−$50** |
| $65 | −$65 | +$15 | **−$50** |

"Guaranteed cost of $50 per barrel." High oil prices no longer hurt. The upside the airline gives up is the
benefit of **falling** fuel prices: at $42 it still pays $50. The slide adds, provocatively, *"Using derivatives
reduces speculation in this case!"* For a firm with a natural exposure, the derivative **removes** a bet.

<div data-q="forwards-futures-hedging-with-forwards-02"></div>

<div data-widget="forwards-futures-hedge" data-title="Hedged vs unhedged: producer or airline"></div>

Set the hedge to 100% and the hedged-total line goes flat at \(F\). Lower it and the total tilts back toward the
unhedged line. The slide notes that a producer can hedge "either fully or partially". Switch to the airline and
the picture flips: the natural exposure slopes down, so a long forward is needed.

## Partial hedges

A firm does not have to hedge everything. If a producer sells forward a fraction \(h\) of its output \(Q\), its
revenue is
\[ \text{Revenue} = Q\left[h\,F_{0,T} + (1 - h)\,S_T\right]. \]
The hedged part earns the locked-in price and the rest floats with the market. For example, with
\(Q = 100{,}000\) barrels, \(h = 50\%\) and \(F = \$50\): at \(S_T = \$42\) revenue is
\(50{,}000 \times 50 + 50{,}000 \times 42 = \$4.6\text{M}\), and at \(S_T = \$65\) it is \(\$5.75\text{M}\).
Unhedged the range would be $4.2M–$6.5M, and fully hedged it is a flat $5.0M. (How much to hedge is a business
decision. The course does not cover formulas for an "optimal" hedge.)

## Worked examples

:::: example A gold miner locks in its price
A gold miner will produce 20,000 ounces next year. The one-year forward price is $1,950/oz. (i) Which forward
position hedges the price risk? (ii) What are unhedged and hedged revenues if gold ends at $1,700 or at $2,200?

::: solution
(i) The miner is naturally **long** gold, so it takes a **short** forward on 20,000 oz at $1,950.

(ii) In $ millions:

| \(S_T\) | Unhedged revenue \(20{,}000 \times S_T\) | Short forward \(20{,}000 \times (1{,}950 - S_T)\) | Hedged revenue |
|---:|---:|---:|---:|
| $1,700 | 34.0 | +5.0 | **39.0** |
| $2,200 | 44.0 | −5.0 | **39.0** |

Hedged revenue is \(20{,}000 \times 1{,}950 = \$39.0\text{M}\) in every state. At $2,200 the forward "loses" $5M.
That is not a mistake: it is the upside given up for certainty.
:::
::::

:::: example A US exporter hedges currency risk
A US machine maker will receive €10 million from a German customer in six months. The six-month forward rate is
$1.10 per euro. How should it hedge, and what does it lock in?

::: solution
The exporter will *own* euros in six months, so it is naturally **long euros** and loses if the euro weakens.
It hedges with a **short forward on €10M** at $1.10/€ (it agrees today to sell the euros for dollars):
\[ \text{Dollars received} = 10\text{M} \times 1.10 = \$11.0\text{M}, \]
whatever the exchange rate is in six months. Unhedged, it would get $10.0M if the euro fell to $1.00 and $12.5M if
it rose to $1.25. A US *importer* paying euros is naturally short euros and would hedge with a **long** euro
forward.
:::
::::

::: note Currency forwards in this course
The lecture lists currency exposure among the natural exposures of multinationals (L16 s.49), so the hedging
logic applies to it unchanged: work out whether the firm is long or short the currency, take the opposite forward,
and multiply the amount by the **quoted** forward rate. In every example and question here the forward exchange
rate is simply given. How currency forwards are priced (interest-rate parity) is not covered in the course and is
never asked.
:::

<div data-q="forwards-futures-hedging-with-forwards-10"></div>

## The Delta Air Lines debate: did hedging "burn" Delta?

The lecture's real example (L16 s.52–53): as oil collapsed in 2014–2015, the jet fuel price each airline actually
paid fell by **19% for Delta** (heavily hedged), 29% for Southwest, 34% for United and **41% for American**, which
had stopped hedging in 2014 and "benefited more from falling oil prices than its peers" (WSJ).

So was Delta's CEO right that he had been "burned" by a bet he does not get paid to make? The lecture says he
**got it backwards**:

- An airline is **naturally short fuel**. Not hedging means carrying a large, unmanaged bet that fuel prices
  will not rise. **Not hedging is the bet.** Hedging takes the bet off the table (L16 s.51: "using derivatives
  reduces speculation in this case!").
- A hedge must be judged **before the fact**, by the risk it removed, and not after the fact by whether the
  forward made or lost money. Delta's forward losses were offset by cheaper fuel, so its net cost was what it had
  locked in. Had oil spiked instead, Delta would have been protected and its unhedged rivals hurt, as Southwest's
  hedges protected it against its rivals in 2007 (see the [Risk management](../../risk-management/) chapter).
- What the hedge *did* cost Delta was the **upside** of falling prices. Forwards "cap both the downside and the
  upside" (L16 s.54).

That last point raises the natural question on L16 s.53: *what if we could hedge with some flexibility, with a
contract that gives the **option, but not the obligation**, to buy at a set price?* That contract is an
[option](../../options/), the subject of the next chapter.

<div data-q="forwards-futures-hedging-with-forwards-13"></div>

::: note Optional (L16 s.56): swaps are a series of forwards
A **swap** is an agreement to exchange a series of cash flows at prespecified prices and times. It is equivalent to
a *series* of forward contracts. In an **interest-rate swap** on notional \(N\), the buyer pays
\(r_{\text{fixed}} \times N\) and receives \(r_{\text{floating}} \times N\) each period. An investor holding a
fixed-rate bond can use it to turn fixed payments into floating ones, either to take a view on rates or to hedge
the repricing risk of a long-term bond. A firm with floating-rate debt that fears rising rates could do the
reverse: pay fixed, receive floating. (Background only. Swap valuation is not part of the course.)
:::

::: pitfall Common mistakes
- **Wrong direction.** A producer that goes *long* forward doubles its exposure instead of hedging it. Always
  ask "what happens to me if the price rises?" and take the opposite.
- **Judging a hedge by the forward's P&L.** A forward loss on a correct hedge means the underlying exposure did
  well. Look at the **combined** position.
- **"Hedging raises profits."** It reduces variability, and it can create value only through frictions (distress
  costs, costly external finance, undiversified stakeholders). Under perfect markets it adds nothing.
- **Locking in today's spot price.** A forward hedge locks in \(F_{0,T}\), not \(S_0\).
- **"Forwards protect the downside and keep the upside."** That is an option. Forwards cap **both**.
:::

::: exam How this shows up on the exam
L20 s.35 (natural exposure + forward = flat hedged exposure, for both a long and a short exposure) is on the
final-review deck. Expect to: identify a firm's natural exposure and the right hedge (long or short forward);
compute hedged and unhedged revenue or cost for several prices; explain what the hedge gives up; and interpret a
Delta-style quote ("hedging burned us") in a T/F or short essay. Questions often combine this with
[forward pricing](../forward-pricing/) (compute \(F_{0,T}\) first, then the locked-in revenue) and with the
*why hedge* logic from [Risk management](../../risk-management/).
:::

::: recap
- First find the natural exposure: **producers are long**, **users/buyers are short** (same logic for
  currencies and rates).
- Hedge with the **opposite** forward: producer → short forward, airline → long forward. The combined position is
  flat at \(F_{0,T}\) (revenue \(Q F_{0,T}\) or cost \(Q F_{0,T}\)).
- A forward hedge **removes both downside and upside**. Partial hedges lock in part of the volume.
- Judge hedges by the risk removed, not by ex-post forward P&L. For a naturally exposed firm, **not hedging is
  the bet** (Delta "got it backwards").
- To keep the upside while removing the downside, you need **options** (next chapter).
:::
