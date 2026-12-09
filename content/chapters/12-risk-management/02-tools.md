---
title: 'Risk-Management Tools: Operational Hedges and Derivatives'
summary: 'Firms offset natural exposures either by rearranging operations or with derivatives that lock or insure a price; notional amounts overstate what is really at stake.'
slides: 'L16 s.16–22, s.49–50, s.54'
minutes: 25
---
::: motivation
The [previous section](/ch/risk-management/why-hedge/) told you *when* hedging is worth it: when it avoids deadweight
costs or lowers what undiversified stakeholders charge. Now the CFO needs to know *how*. Toyota earns dollars but
historically paid its costs in yen. Southwest buys millions of gallons of jet fuel. A ski resort lives or dies by
snowfall. Each faces a different risk, and each can respond in two ways. It can **change how the business is
organised** (where it builds, what it owns), or it can **sign a financial contract** whose payoff offsets the exposure.
This section is about choosing between the two and understanding the contracts.
:::

## Step 0: Know your natural exposure

You can only offset a risk if you know which way it cuts. L16 s.49 lists the typical **natural exposures**, the
exposures that come with the business itself:

| Firm | Natural exposure | Hurt when… |
|---|---|---|
| Banks, corporations with debt (recall SVB) | Interest rates | rates move against their asset–liability mix |
| Multinationals | Currencies | the currency they earn in weakens against the one they pay in |
| Transportation, e.g. airlines | Commodity prices (fuel): **naturally short** oil | oil prices **rise** |
| Commodity producers, e.g. oil producers | Commodity prices: **naturally long** oil (from the other side) | oil prices **fall** |

::: definition Long and short exposure; offsetting position
- A firm is **naturally long** an asset if it gains when the asset's price rises (an oil producer sells oil).
- It is **naturally short** if it loses when the price rises (an airline must buy fuel).
- A **hedge** is the **offsetting** position: the naturally short airline needs a contract that **gains when oil
  rises**; the naturally long producer needs one that **gains when oil falls**. Exposure + hedge ≈ no exposure.
:::

The lecture adds a line it circles in red: **not hedging = accepting exposure to the volatility of the underlying
asset your firm is exposed to, on top of all the other risks it faces** (L16 s.49). An unhedged airline is, in effect,
running a large bet on oil prices alongside its airline business. Hedging is the *absence* of that bet, not a bet
itself.

<div data-q="risk-management-tools-15"></div>

## Two families of tools

L16 s.17 splits the toolbox in two.

| | **Operational** | **Financial** |
|---|---|---|
| Idea | Arrange the firm's assets and operations to **reduce exposure to undesirable risks** | Take an offsetting position with **derivative securities** |
| Examples | FX risk: **match revenues and costs** (Toyota builds cars for the US market in Indiana). Supply-chain risk: **vertically integrate** (Bridgestone buys an Indonesian rubber producer) | **Lock** or **insure** commodity prices, stock prices, exchange rates, interest rates… |
| On the slide | Reduce exposure to undesirable risks | **Highly customizable**: can be designed to fit a specific need |
| Practical pros *(intuition)* | Works even where no derivative market exists; removes the exposure at its source | Quick to put on and take off |
| Practical cons *(intuition)* | Slow, costly and hard to reverse (you can't move a factory every quarter); may sacrifice efficiency | Needs a market or a counterparty for the underlying; contracts expire and must be rolled |

The first three rows are the lecture's (L16 s.17). The "practical" rows are standard intuition, not slide content, but
they fit the survey evidence below (L16 s.22): firms use derivatives more than operational tools only for FX, where
liquid contracts exist, and rely on operations where no good contract exists.

### Operational hedging: removing the exposure at the source

**Matching revenues and costs.** If you earn dollars, pay your costs in dollars too. Then a fall in the dollar lowers
revenues *and* costs (in yen terms), and profit is far less exposed. **Vertical integration** works the same way for
supply risk: if the price or availability of natural rubber is a threat to a tire maker, owning the rubber supplier
turns an external price risk into an internal transfer.

:::: example Operational FX hedge: building where you sell (in the spirit of L16 s.17)
A Japanese automaker sells 500,000 cars a year in the US at $30,000 each. Initially **all** its costs are in yen. It
then moves production for the US market to Indiana, so **$11B** of its costs are now paid in dollars. The exchange rate
falls from ¥150/$ to ¥135/$ (the dollar loses 10%). By how much does the yen value of annual profit fall before and
after the move?

::: solution
US revenue: \(500{,}000 \times \$30{,}000 = \$15\text{B}\).

**Before (all costs in yen).** The whole $15B is exposed. Change in yen profit:
\[ \$15\text{B} \times (135 - 150) = -\text{¥}225\text{B} \]
**After (USD costs of $11B).** Only the **net** dollar position is exposed:
\[ \text{Net USD exposure} = \$15\text{B} - \$11\text{B} = \$4\text{B}, \qquad \$4\text{B} \times (-15) = -\text{¥}60\text{B} \]
The operational hedge removes \(1 - 4/15 = 73.3\%\) of the currency exposure without a single derivative. The
remaining $4B could be hedged financially, or left alone if it causes no friction.
:::
::::

<div data-q="risk-management-tools-01"></div>

<div data-q="risk-management-tools-23"></div>

### Financial hedging: derivatives that lock or insure

Financial hedging "is usually done by using **derivative securities**" (L16 s.17). They let a firm do one of two
things to a price it is exposed to.

- **Lock it.** Fix today the price you will pay or receive later. You give up *both* the downside and the upside.
  This is what **forwards and futures** do (next chapter: [forwards and futures](/ch/forwards-futures/)).
- **Insure it.** Pay a premium for protection against bad outcomes while **keeping the upside**, exactly like the fire
  insurance in the previous section. This is what **options** do (see [options](/ch/options/)).

<figure class="fig">
<svg viewBox="0 0 660 270" width="100%" role="img" aria-label="Fuel cost per gallon versus market price for unhedged, locked and insured airline">
  <line class="grid" x1="70" x2="640" y1="30" y2="30"/>
  <line class="grid" x1="70" x2="640" y1="77.5" y2="77.5"/>
  <line class="grid" x1="70" x2="640" y1="125" y2="125"/>
  <line class="grid" x1="70" x2="640" y1="172.5" y2="172.5"/>
  <line class="axis" x1="70" x2="640" y1="220" y2="220"/>
  <line class="axis" x1="70" x2="70" y1="20" y2="220"/>
  <text x="62" y="224" text-anchor="end">$1.50</text>
  <text x="62" y="176" text-anchor="end">$2.00</text>
  <text x="62" y="129" text-anchor="end">$2.50</text>
  <text x="62" y="81" text-anchor="end">$3.00</text>
  <text x="62" y="34" text-anchor="end">$3.50</text>
  <text x="70" y="238" text-anchor="middle">$1.50</text>
  <text x="210" y="238" text-anchor="middle">$2.00</text>
  <text x="350" y="238" text-anchor="middle">$2.50</text>
  <text x="490" y="238" text-anchor="middle">$3.00</text>
  <text x="630" y="238" text-anchor="middle">$3.50</text>
  <text x="355" y="262" text-anchor="middle">Market price of fuel next year (per gallon)</text>
  <path class="s3" d="M70 220 L630 30"/>
  <path class="s2" d="M70 125 L630 125"/>
  <path class="s1 dash" d="M70 210.5 L350 115.5 L630 115.5"/>
  <text x="505" y="52" text-anchor="end">Unhedged: pay the market price</text>
  <text x="630" y="145" text-anchor="end">Locked at $2.50: no downside, no upside</text>
  <text x="95" y="98">Insured (dashed): cap $2.50 + $0.10 premium</text>
  <text x="80" y="16">Cost paid per gallon</text>
</svg>
<figcaption>An airline's effective fuel cost. Locking (forward/futures) makes the cost flat at $2.50: the airline
is protected if prices rise but pays more than rivals if prices fall. Insuring (an option-like contract) caps the cost
but keeps the benefit of low prices, in exchange for a premium paid in every state. Numbers are illustrative.</figcaption>
</figure>

:::: example Locking in fuel costs: the Southwest logic (L16 s.4, s.17)
An airline will need 50 million gallons of fuel next year. Today it locks in the price of **60%** of that amount at
**$2.50/gallon** through a financial contract (no upfront cost). The rest it will buy at next year's market price.
Compute its total fuel bill if the market price turns out to be (a) $3.20 or (b) $2.00, and compare with an unhedged
rival.

::: solution
Locked part: \(0.6 \times 50\text{M} \times \$2.50 = \$75\text{M}\) in every scenario.

(a) **$3.20.** Hedged: \(75 + 0.4 \times 50 \times 3.20 = 75 + 64 = \$139\text{M}\). Unhedged: \(50 \times 3.20 =
\$160\text{M}\). The hedge saves **$21M**. This is Southwest in 2007.

(b) **$2.00.** Hedged: \(75 + 0.4 \times 50 \times 2.00 = 75 + 40 = \$115\text{M}\). Unhedged: \(50 \times 2.00 =
\$100\text{M}\). The hedged airline pays **$15M more**. This is the upside it gave up.

**Interpretation.** The hedge narrows the range of fuel bills from $100–160M to $115–139M. Neither outcome makes the
hedge "right" or "wrong" after the fact. Its value, as the previous section showed, depends on whether that narrower
range avoids deadweight costs (missed investments, distress) or lowers stakeholder charges.
:::
::::

The producer is the mirror image. L16 s.50 shows an oil producer, naturally long oil, that **sells its output
forward** at the forward price \(F_{0,T} = \$50\) per barrel: it agrees today to deliver the oil at $50 whatever the
price turns out to be.

:::: example Locking in a selling price: the oil producer (L16 s.50, s.54)
Per barrel, compare the producer's revenue with and without the short forward at $50 if next year's price is $42 or $65
(the range on the slide).

::: solution
A short forward pays \(F_{0,T} - S_T\) per barrel: it gains when the price falls.

| Price \(S_T\) | Unhedged revenue | Short forward payoff \(50 - S_T\) | Hedged revenue |
|---:|---:|---:|---:|
| $42 | $42 | +$8 | **$50** |
| $65 | $65 | −$15 | **$50** |

Natural exposure (long) + short forward = **$50 per barrel, whatever the price**. The hedge removes the uncertainty
about revenue, and with it the danger that low prices push the producer into **financial distress**, the objective the
slide gives for the hedge. It also removes the upside: at $65 the producer gives up $15 per barrel. Forwards cap both
the downside and the upside (L16 s.54). The full payoff mechanics are in the
[forwards chapter](/ch/forwards-futures/hedging-with-forwards/).
:::
::::

<div data-q="risk-management-tools-09"></div>

## What exactly is a derivative?

::: definition Derivative (L16 s.18)
A **derivative** is a financial contract that **derives its value from an underlying reference asset**. The value of
the derivative is a function of the value of that underlying.
:::

The reference asset "can be just about anything" (L16 s.18):

- **Standard underlyings:** stocks, bonds, indices, baskets of assets, currencies, interest rates, commodities.
- **Exotic underlyings:** weather variables such as temperature, rainfall, snowfall.

A weather derivative is a good way to see that derivatives are just tailored insurance. A ski resort's profits fall
in a low-snow winter. A contract that pays according to how far snowfall falls short of normal offsets that loss
exactly, and nothing about it requires a traded "snow asset."

::: definition Event contract (L16 s.19–20)
An **event contract** is "a derivative contract whose payoff depends on a specified event or occurrence." In the US they
are regulated by the **CFTC** (the derivatives regulator). Platforms such as Kalshi list contracts on sports results
("Packers vs. Rams": Rams 56%, Packers 44%) or political and economic events ("Will a US–Cuba trade deal be announced
before Jan 1, 2027?": 8.9%).
:::

How to read those percentages (intuition; the slides only show the screenshots): a typical event contract pays
**$1 if the event happens** and $0 otherwise, so it trades
at a price between 0 and $1. If the price is $0.089, buying the contract costs 8.9 cents for a $1 payoff that arrives
only if the event occurs. The price can therefore be read as the market's (approximate) **probability** of the event,
the same "premium = probability × payout" logic as the fair fire premium.

:::: example Hedging a firm-specific event with event contracts (new)
A US sugar producer estimates that an announced US–Cuba trade deal would cut its profits by **$2M** (cheaper imports).
"Yes" contracts on the deal pay $1 each and trade at **$0.089**. How many contracts fully hedge the exposure, and what
does the hedge cost? Is it worth buying?

::: solution
Each contract pays $1 if the deal is announced, so **2,000,000 contracts** pay $2M exactly when the firm loses $2M.
Cost: \(2{,}000{,}000 \times \$0.089 = \$178{,}000\).

If 8.9% is the true probability, the expected payout is \(0.089 \times \$2\text{M} = \$178{,}000\): the hedge is
**fairly priced, zero NPV**. By the previous section's logic, the firm should buy it only if losing $2M in that state
would cause a deadweight cost (e.g. a covenant breach or a cancelled investment) or a stakeholder charge. Otherwise it
pays platform fees for nothing.
:::
::::

<div data-q="risk-management-tools-04"></div>

## How big are derivatives markets? Notional vs. market value

Derivatives markets are enormous. Notional amounts of OTC (over-the-counter) derivatives outstanding in 2022, from the
BIS Triennial Survey (L16 s.21):

| Underlying | Notional outstanding (2022) |
|---|---:|
| Interest rates | $503 trillion |
| Foreign exchange | $109 trillion |
| Credit-linked | $9.5 trillion |
| Equity | $7.0 trillion |
| Commodities | $3.0 trillion |

Interest-rate derivatives dominate. The total notional is **larger than world GDP**. Daily trading volumes in FX
(spot, outright forwards, FX swaps, currency swaps, options) and interest-rate derivatives (swaps, forward rate
agreements, options) have grown many times over since the 1990s.

::: definition Notional amount
The **notional amount** is the value of the underlying asset referenced in the derivative contract. It is **not** the
value of the contract itself. If your home is worth $1M, insurance on it has a notional value of $1M, which
**overstates** the value of the insurance policy (whose fair price might be a few thousand dollars). The market value of
derivatives outstanding, and the cash actually exchanged, are much smaller than the notional (L16 s.21).
:::

Apply it to the plant: the fire policy has a notional of **$10M** (the payout it references) but a market value at
inception of only **$1M** (the fair premium), ten times smaller. For a forward contract, which costs nothing to enter
(next chapter), the market value at inception is **zero** even though the notional can be enormous.

<div data-q="risk-management-tools-05"></div>

::: pitfall Reading "$600 trillion" correctly
Headline notional numbers do not mean the world has $600 trillion "at risk." Most contracts have market values that
are a small fraction of notional, many positions offset each other, and the notional only tells you *how much
underlying* the contracts refer to. Use notional to gauge the **scale of exposure being transferred**, not losses.
:::

## Which tools do firms actually use?

The same survey of ~1,100 risk managers (Bodnar et al., 2018; L16 s.22) asked firms with a material risk how they
manage it:

| Risk area | Derivatives / financial contracts | Operational structures and decisions |
|---|---:|---:|
| Interest rate | 65% | 72% |
| Foreign exchange | **73%** | 66% |
| Energy | 50% | 86% |
| Commodity | 46% | 83% |
| Credit | 40% | 88% |
| Geopolitical | 20% | 83% |

Two patterns to remember:

1. **Operational tools are used more for every risk except FX.** FX is the one area where derivatives (73%) beat
   operational responses (66%). Currency forwards and swaps are liquid, cheap and standardized, while moving production
   is slow and expensive.
2. **Where no good derivative exists, firms rely on operations.** There is no liquid contract on "geopolitical risk,"
   so only 20% use financial contracts there and 83% respond operationally (diversifying suppliers, relocating plants).
   Credit risk is likewise managed mostly through operations (credit checks, limits, collateral).

<div data-q="risk-management-tools-11"></div>

## Tools don't create value by themselves

Everything in the previous section still applies. A derivative is a contract between two parties. At a fair price it
**reshuffles cash flows across states with zero NPV** for both sides. The same holds for an operational hedge that
costs exactly what it saves. Choosing the *right tool* is about doing the job cheaply. Whether the job is worth doing
depends on the **frictions**: the deadweight costs avoided and the stakeholder charges lowered. A treasury that hedges
everything just because it can is, in the lecture's words, wasting money. A treasury that leaves large exposures open
because "we don't get paid to make bets" has it backwards, because the open exposure *is* the bet.

::: pitfall Traps the exam punishes
- **Getting the direction wrong.** An airline (naturally short fuel) needs a contract that *gains* when fuel rises; an
  oil producer (naturally long) needs one that gains when oil *falls*.
- **Confusing notional with value.** Notional = size of the underlying referenced. Market value is usually far smaller
  (zero at inception for a forward).
- **"Derivatives are only for financial assets."** Underlyings can be weather, sports results, elections: anything
  with a verifiable outcome.
- **"Locking a price is always better than insuring it" (or vice versa).** Locking gives up the upside at no upfront
  cost. Insuring keeps the upside but costs a premium in every state.
- **Treating "not hedging" as neutral.** Not hedging means keeping the exposure.
:::

::: exam How this shows up
- **Classify:** operational vs. financial (Toyota in Indiana and Bridgestone's rubber plantation are operational).
- **T/F:** "notional amount = value of the derivative" (False); "derivatives can only be written on traded financial
  assets" (False); "hedging with derivatives creates value only with frictions" (True).
- **Direction:** which side of a contract offsets a natural long or short exposure. The payoff mechanics (forward
  payoffs \(S_T - F_{0,T}\), pricing) are in the [forwards and futures chapter](/ch/forwards-futures/hedging-with-forwards/).
- Survey and market-size numbers are illustrations. Know the patterns (FX is the only area where derivatives are used
  more than operational tools; interest-rate derivatives are the largest market), not the decimals.
:::

::: recap
- First identify the **natural exposure** (long or short). A hedge is the **offsetting** position. Not hedging =
  keeping the bet.
- **Operational** tools change the business (match revenues and costs, vertically integrate). **Financial** tools use
  **derivatives** that **lock** (forwards/futures: no upside) or **insure** (options: premium, keep upside).
- A **derivative** derives its value from an underlying, which can be anything, including weather and events
  (**event contracts**, CFTC-regulated; price ≈ probability for a $1 payoff).
- **Notional** = value of the underlying referenced; it hugely overstates the contract's market value (OTC notional >
  world GDP; interest-rate derivatives are the largest).
- Firms use operational tools more than derivatives for every risk except FX. Either way, a fairly priced tool creates
  value **only through frictions**.
:::
