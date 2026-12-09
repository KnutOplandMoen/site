---
title: 'Forwards and Futures'
short: 'Forwards & Futures'
lectures: 'L16 s.23–59'
bmae: 'Ch. 26'
instructor: 'Prof. Taillard'
summary: 'What a forward or futures contract is, why its price must equal the spot price grown at the risk-free rate no matter what anyone expects, how to exploit a mispriced forward, and how firms and speculators use these contracts to remove or create price exposure.'
objectives:
  - 'Define a forward contract (an obligation, no premium, OTC, counterparty risk) and write and draw the long and short payoffs \(S_T - F_{0,T}\) and \(F_{0,T} - S_T\).'
  - 'Derive the forward price by replication ("cost of carry"): \(F_{0,T} = S_0(1+r)^T\), or \(S_0 e^{rT}\) with continuous compounding.'
  - 'Spot a mispriced forward, fill in the five-row arbitrage table (cash-and-carry or reverse cash-and-carry) and compute the riskless profit at \(T\).'
  - 'Explain why the forward price is set by arbitrage and not by expectations of the future spot price.'
  - 'Use forwards to speculate with no money down, to replicate a short sale and to build a levered position.'
  - 'Compare futures with forwards (standardization, exchange, clearing house, marking to market, margin) and read a futures curve, including backwardation.'
  - 'Choose the right forward position to hedge a natural long (producer) or natural short (airline) exposure, compute the locked-in price, and explain the upside that hedging gives up.'
---
In the fall of 2007 oil traded above $90 a barrel, and most US airlines were bleeding cash. Southwest was not:
years earlier it had locked in the price of much of its future fuel with long-dated contracts. Seven years later the
story reversed. Oil collapsed from above $100 to below $30, and the heavily hedged Delta Air Lines kept paying
yesterday's high price while American Airlines, which had stopped hedging, enjoyed the full drop. Both stories
are about the same instrument: a **forward contract**, a promise made today to trade an asset later at a price
fixed today.

The [previous chapter](../risk-management/) asked *why* a firm should manage risk at all. With perfect
markets hedging only reshuffles risk. Hedging creates value when it avoids deadweight costs (distress,
underinvestment) or lowers what undiversified stakeholders charge. This chapter covers the *how*: the simplest
derivative, what it pays, what it must cost, and how it is used.

**The big ideas.**

1. **A forward is an obligation with a symmetric payoff.** The long gains \(S_T - F_{0,T}\) and the short gains
   \(F_{0,T} - S_T\). Nothing is paid today, yet with a handshake you have taken on full exposure to the asset.
2. **The forward price is pinned down by no-arbitrage.** Borrowing \(S_0\) and buying the asset today gives the same
   payoff as a long forward, so \(F_{0,T} = S_0(1+r)^T\). This holds *whatever* anyone expects the asset to be
   worth later. If the market price differs, you can lock in a riskless profit with zero money down.
3. **Forwards can replicate other positions.** A short forward is a short sale, and a long forward on top of a spot
   position is a levered position.
4. **Futures are standardized, exchange-traded forwards.** A clearing house guarantees them, settles gains and
   losses daily and requires margin. The futures curve shows what you can lock in today. It is not a forecast.
5. **Hedging means taking the opposite side of your natural exposure.** Oil producers sell forward and airlines
   buy forward. The price is then locked in, and so is the loss of upside.

**Roadmap.**

| Section | Question it answers |
|---|---|
| [Forward contracts](forward-contracts/) | What exactly do I promise, and what do I get paid at \(T\)? |
| [Forward pricing and arbitrage](forward-pricing/) | What must \(F_{0,T}\) be, and how do I profit if it is not? |
| [Speculation, shorting and leverage](speculation-leverage/) | How can forwards create bets, short positions and leverage? |
| [Futures contracts](futures/) | How do futures differ from forwards, and what does the futures curve tell us? |
| [Hedging with forwards](hedging-with-forwards/) | Which side should a producer or an airline take, and what does it lock in? |

**What the exam tends to ask.** The final-review deck (L20 s.34–36) repeats exactly three slides from this
material: the symmetric payoff diagrams, the two hedging pictures (natural exposure + forward = flat line), and the
no-arbitrage table for \(F_{0,T} = S_0(1+r)^T\). Expect to:

- compute a forward price, including with continuous compounding or an APR converted to a per-period rate;
- detect a mispricing, fill in the arbitrage table and state the profit at \(T\);
- say which forward position hedges a given firm;
- answer true/false questions such as "the forward price is the market's forecast of the future spot price"
  (false) or "futures have no counterparty risk because they are marked to market and guaranteed by a clearing
  house" (true).

The optional appendix material (dividends, storage costs, convenience yield, swaps) is flagged in the lessons and
only tested lightly.

**Next.** At the end of the lecture Delta's CEO complains that hedging "burned" the airline. A forward removes
the downside and the upside together. The [Options](../options/) chapter introduces a contract that keeps the
upside: the *right*, but not the obligation, to buy.
