---
title: 'Forward Contracts and Their Payoffs'
summary: 'A forward is an obligation to trade an asset at a future date at a price fixed today. The long earns S_T − F and the short earns F − S_T, a symmetric, zero-sum bet that costs nothing to enter.'
slides: 'L16 s.24–26, 36; L20 s.34'
minutes: 15
---

::: motivation
An oil producer will pump 100,000 barrels next quarter. An airline will need about the same amount of jet fuel.
Neither knows what oil will cost in three months, and both would sleep better if the price were settled today.
So they shake hands: in three months the producer will deliver the oil and the airline will pay $50 a barrel,
whatever the market price is by then. No money changes hands today. That handshake is a **forward contract**,
the simplest derivative. The lecture's warning comes with it: *"With a handshake I created massive exposure to
the underlying asset!"*
:::

## The idea in one example

Suppose you agree today to **buy** one barrel of oil in three months at $50. Call the oil price on the delivery
date \(S_T\).

- If oil ends at **$60**, you pay $50 for a barrel worth $60. You could resell it immediately, so you are
  **$10 better off**.
- If oil ends at **$40**, you must still pay $50 for a barrel worth only $40, so you are **$10 worse off**.

The seller faces the mirror image: +$10 when oil ends at $40 and −$10 when it ends at $60. Each dollar the oil
price moves is a dollar gained by one side and lost by the other. That is all a forward does. The rest of this
section makes it precise.

## Definition and vocabulary

::: definition Forward contract
A **forward contract** is an agreement, and an **obligation** for both sides, to buy or sell an **underlying
asset** at a **fixed price** \(F_{0,T}\) on a **future date** \(T\).

- The **long** side (buyer) must buy the asset at \(F_{0,T}\) on date \(T\).
- The **short** side (seller) must sell (deliver) the asset at \(F_{0,T}\) on date \(T\).
- \(F_{0,T}\) is the **forward price**: agreed at time 0, paid at time \(T\). The subscripts say "set at 0 for
  delivery at \(T\)".
- **No premium is paid at initiation.** Nothing changes hands until \(T\).
:::

Three practical features follow from the way forwards are written (L16 s.24):

| Feature | What it means | Consequence |
|---|---|---|
| Obligation | Both sides *must* trade at \(F_{0,T}\), even if it hurts | The payoff can be negative (unlike an option) |
| No upfront payment | A "handshake" today, cash only at \(T\) | Full exposure to the asset with no money down |
| Customized, bilateral, **over-the-counter (OTC)** | Two parties negotiate quantity, grade, date and place | **Illiquid**: hard to exit early. **Counterparty risk**: the other side may not pay |

The alternative that fixes illiquidity and counterparty risk is the **futures contract**, covered in
[Futures](../futures/).

::: pitfall Forward *price* versus forward *value*
The forward price \(F_{0,T}\) is **not** something you pay today. It is the delivery price written into the
contract. The **value** of a newly signed forward is zero. That is why neither side pays anything to enter it.
Later the contract can become valuable to one side and costly to the other as \(S\) moves.
:::

## Payoffs at maturity

::: formula Forward payoffs at maturity \(T\) (per unit of the underlying)
\[ \text{Long forward: } S_T - F_{0,T} \qquad\qquad \text{Short forward: } F_{0,T} - S_T \]
- \(S_T\): **spot price** of the underlying on date \(T\) (the market price then).
- \(F_{0,T}\): forward (delivery) price agreed at time 0.
- For a contract on \(N\) units, multiply by \(N\): long payoff \(N(S_T - F_{0,T})\).
- Payoffs are measured **at \(T\)** (no discounting inside the formula).
:::

**Why these formulas?** The long is obliged to pay \(F_{0,T}\) for something worth \(S_T\) at that moment, so
she gains \(S_T - F_{0,T}\). She could sell it on the spot market straight away and pocket the difference. The
short is obliged to hand over something worth \(S_T\) and receives \(F_{0,T}\) for it, so he gains
\(F_{0,T} - S_T\). If he does not already own the asset he buys it at \(S_T\) and delivers it, with the same result.

*(Not on the slides, which only show physically settled contracts, L16 s.47.)* Many contracts are **cash-settled**:
instead of exchanging the asset, the losing side pays the winner the difference \(|S_T - F_{0,T}|\). The payoff is
identical. Settlement method changes logistics, not economics.

### The payoff diagram

The course draws payoffs against the **underlying asset price at \(T\)** on the horizontal axis.

<figure class="fig">
<svg viewBox="0 0 660 260" width="100%" role="img" aria-label="Long and short forward payoff diagrams">
  <g>
    <line class="axis" x1="40" y1="130" x2="310" y2="130"/>
    <line class="axis" x1="40" y1="20" x2="40" y2="240"/>
    <line class="s1" x1="60" y1="220" x2="300" y2="40"/>
    <circle class="f1" cx="180" cy="130" r="4"/>
    <text x="172" y="150">F<tspan baseline-shift="sub" font-size="0.75em">0,T</tspan></text>
    <text x="46" y="32">Payoff</text>
    <text x="305" y="150" text-anchor="end">price at T →</text>
    <text x="80" y="80">slope +1</text>
    <text x="70" y="250">Long: S<tspan baseline-shift="sub" font-size="0.75em">T</tspan> − F<tspan baseline-shift="sub" font-size="0.75em">0,T</tspan></text>
  </g>
  <g>
    <line class="axis" x1="370" y1="130" x2="640" y2="130"/>
    <line class="axis" x1="370" y1="20" x2="370" y2="240"/>
    <line class="s4" x1="390" y1="40" x2="630" y2="220"/>
    <circle class="f4" cx="510" cy="130" r="4"/>
    <text x="502" y="150">F<tspan baseline-shift="sub" font-size="0.75em">0,T</tspan></text>
    <text x="376" y="32">Payoff</text>
    <text x="635" y="150" text-anchor="end">price at T →</text>
    <text x="560" y="80">slope −1</text>
    <text x="400" y="250">Short: F<tspan baseline-shift="sub" font-size="0.75em">0,T</tspan> − S<tspan baseline-shift="sub" font-size="0.75em">T</tspan></text>
  </g>
</svg>
<figcaption>Long (left) and short (right) forward payoffs. Both are straight lines through zero at the forward
price: <b>symmetric</b>. Every dollar the long gains is a dollar the short loses (L16 s.25–26; L20 s.34).</figcaption>
</figure>

Four features of the diagram are worth memorizing:

1. **Straight lines, slope ±1.** A $1 rise in \(S_T\) adds $1 to the long and takes $1 from the short.
2. **Zero at \(S_T = F_{0,T}\).** If the spot price ends exactly at the forward price, nobody gains.
3. **Symmetric (L16 s.25: "Symmetric payout!").** Gains and losses are equally large for equal moves up or down.
   This symmetry is exactly what options will break.
4. **Zero-sum.** Long payoff + short payoff \(= (S_T - F_{0,T}) + (F_{0,T} - S_T) = 0\). The contract creates no
   value. It moves risk from one party to the other.

Because nothing is paid upfront, **payoff = profit** for a forward. (For an option you will subtract the premium
paid at time 0. Not here.)

<div data-q="forwards-futures-forward-contracts-02"></div>

<div data-widget="forwards-futures-payoff" data-title="Forward payoff explorer: long vs short"></div>

Move the forward price and the realized spot price. The long and short payoffs are always equal and opposite.
Raise the number of units to see how quickly a handshake turns into a large exposure.

## Worked examples

:::: example The lecture's $50 forward (L16 s.25–26)
A long and a short forward on one barrel of oil have \(F_{0,T} = \$50\). Find both payoffs if \(S_T = \$60\) and if
\(S_T = \$40\).

::: solution
| \(S_T\) | Long: \(S_T - 50\) | Short: \(50 - S_T\) | Sum |
|---:|---:|---:|---:|
| $60 | +$10 | −$10 | $0 |
| $40 | −$10 | +$10 | $0 |

The long wins when the price rises above $50 and the short wins when it falls below. The sum is always zero.
:::
::::

:::: example A gold forward with a contract size
A jewelry maker goes **long** a forward on 100 ounces of gold at \(F_{0,T} = \$2{,}000\)/oz for delivery in six
months. On the delivery date, gold trades at \(S_T = \$1{,}850\)/oz.
(i) What is the jeweler's payoff? (ii) What is the payoff of the bank on the other side? (iii) What does the jeweler
effectively pay for the gold if she then uses it in production?

::: solution
(i) Long payoff \(= N(S_T - F_{0,T}) = 100 \times (1{,}850 - 2{,}000) = -\$15{,}000\).

(ii) The bank is short: \(100 \times (2{,}000 - 1{,}850) = +\$15{,}000\). Zero-sum.

(iii) She pays $2,000 × 100 = $200,000 for gold worth $185,000 on the market. Equivalently, she buys at spot for
$185,000 and loses $15,000 on a cash-settled forward. Either way her **all-in cost is $200,000, i.e., $2,000/oz**,
exactly the price she locked in. The "loss" on the forward is the price of the certainty she chose. We come
back to this in [Hedging with forwards](../hedging-with-forwards/).
:::
::::

<div data-q="forwards-futures-forward-contracts-08"></div>

:::: example Backing out the spot price
A trader who was long a forward on 1,000 barrels at $72 receives $12,000 at maturity on a cash-settled contract.
What was the spot price at maturity?

::: solution
\(1{,}000 \times (S_T - 72) = 12{,}000 \Rightarrow S_T - 72 = 12 \Rightarrow S_T = \$84\).
A positive payoff for the long means the price ended *above* the forward price.
:::
::::

## Counterparty risk: who is exposed, and when?

Since a forward is a private promise, its value depends on the other side actually paying. As the price moves,
one side's position becomes an **asset** (it is owed money at \(T\)) and the other side's becomes a
**liability**. The side that is owed money bears the counterparty risk:

- If \(S_T\) rises far above \(F_{0,T}\), the **short** owes a lot and is tempted (or forced) to default. The
  **long** bears the risk.
- If \(S_T\) falls far below \(F_{0,T}\), the **long** owes a lot, and the **short** bears the risk.

The lecture pauses here for a tribute to Warren Buffett (L16 s.39–44): Berkshire Hathaway compounded at about 19.7% a
year from 1965 to 2025, against about 10.5% for the S&P 500 with dividends, and in 1999 he publicly warned of the
dot-com bubble. (Background, not exam material.) Buffett made the same point as above about derivatives in Berkshire's
2002 letter (L16 s.45): unless they are
collateralized or guaranteed, their value "depends on the creditworthiness of the counter-parties". He called
them "financial weapons of mass destruction". Futures exchanges address this with a clearing house, daily
settlement and margin ([Futures](../futures/)).

<div data-q="forwards-futures-forward-contracts-06"></div>

## Why anyone signs a forward

L16 s.24 lists two uses:

1. **Speculate.** With no money down and no existing exposure, a long forward is a bet that the price rises and a
   short forward a bet that it falls (see [Speculation, shorting and leverage](../speculation-leverage/)).
2. **Hedge.** A firm that already has exposure (an oil producer is hurt by low prices, an airline by high prices)
   takes the *opposite* forward position to cancel it (see [Hedging with forwards](../hedging-with-forwards/)).

The same contract can serve either purpose. What differs is whether it *adds* exposure or *offsets* exposure the
firm already has.

::: pitfall Common mistakes
- **Thinking the long pays \(F_{0,T}\) today.** Nothing is paid at initiation. \(F_{0,T}\) is paid at \(T\).
- **Treating a forward like an option.** A forward is an *obligation*. The long cannot walk away when
  \(S_T < F_{0,T}\), so payoffs can be negative.
- **Sign errors.** Long \(= S_T - F\) (gains when the price rises). Short \(= F - S_T\). Check with a quick
  "price goes up, who is happy?"
- **Forgetting the contract size.** Exam problems often state 1,000 barrels or 100 ounces per contract. Multiply.
- **"No money down, so no risk."** The opposite is true: no money down means the exposure is fully leveraged.
:::

::: exam How this shows up on the exam
The final-review deck (L20 s.34) shows exactly the two payoff diagrams in this section and stresses that the
terminal payoff is symmetric. Expect payoff calculations (often with a contract size), "draw the payoff of a short
forward" questions and true/false statements such as "a forward costs nothing, so it has no risk" (false) or
"long and short payoffs always sum to zero" (true). The definitions (obligation, OTC, counterparty risk) also come
back when the exam asks you to contrast forwards with futures or options.
:::

::: recap
- A forward is an **obligation** to buy (long) or sell (short) the underlying at \(F_{0,T}\) on date \(T\). Nothing
  is paid today.
- Payoff at \(T\): **long \(S_T - F_{0,T}\)**, **short \(F_{0,T} - S_T\)**, times the number of units. For forwards
  payoff = profit.
- Payoff diagrams are straight lines through \(F_{0,T}\) with slope ±1. They are **symmetric** and **zero-sum**.
- Forwards are customized OTC contracts. They are illiquid and carry **counterparty risk**, borne by whichever
  side is owed money.
- The same contract can be used to **speculate** or to **hedge**.
:::
