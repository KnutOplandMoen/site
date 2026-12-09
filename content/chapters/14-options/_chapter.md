---
title: 'Options I: Payoffs and Strategies'
short: 'Options'
lectures: 'L17; L18 s.4–7; L20 s.37–39, 43'
bmae: 'Ch. 20'
instructor: 'Prof. Taillard'
summary: 'What calls and puts are, what they pay at expiry, and how to stack them with the asset and bonds to hedge, to speculate, and to read the option-like payoffs hidden in debt, equity, mortgages and projects.'
objectives:
  - 'Define a call and a put (right, not obligation), European vs American, strike, maturity, premium; identify buyer (long) and writer (short).'
  - 'Fill payoff tables and draw payoff and profit diagrams for long/short calls and puts using \(\max(S_T-K,0)\) and \(\max(K-S_T,0)\); classify moneyness.'
  - 'Distinguish payoff from profit and compute break-even prices (with and without interest on the premium), maximum gains and losses.'
  - 'Build strategies by stacking the asset, zero-coupon bonds, calls and puts (stacking rules), and read the positions off a payoff diagram.'
  - 'Design hedges: protective put (floor), collar (floor + ceiling), call cap for short exposure; explain the Hacienda hedge and the Delta question.'
  - 'Analyse speculative positions: bull spread, long/short straddle (Leeson), butterfly (LQ 9.2), strangle; match a strategy to a market view.'
  - 'Recognise option-like payoffs: risky debt = safe bond − put, equity = call on firm assets, prepayable mortgage, internship, real options.'
---
In 2020, while Saudi Arabia and Russia fought an oil-price war, Mexico's finance ministry could stay calm: for two decades it had bought put options that guaranteed it a minimum price for its oil — a hedge that had paid out $5.1 billion in 2009 and $6.4 billion in 2015. Twenty-five years earlier, a young Barings trader in Singapore, Nick Leeson, had *sold* options on the Japanese stock market, betting that it would stay calm. Then the Kobe earthquake hit, the Nikkei tumbled, and Barings — Britain's oldest merchant bank — collapsed. Same instruments, opposite uses: one is insurance, the other a leveraged bet that "you can lose your shirt" on.

This chapter teaches you to see *exactly* what an option position does, before any pricing theory. The single most important skill is the **payoff diagram**: a picture of what a position is worth at expiry as a function of the underlying price. Once you can draw the four basic diagrams (buy/sell a call, buy/sell a put) and stack them with two non-option blocks — the asset itself and a zero-coupon bond — you can engineer, read and evaluate almost any strategy, and you will start to see options everywhere: in corporate debt and equity, in your mortgage, in your summer internship, and in every flexible investment project.

**How it connects.** In [Risk management](/ch/risk-management/) you saw *why* firms hedge, and in [Forwards and futures](/ch/forwards-futures/) how to lock in a price with a contract that costs nothing today but forces you to give up the upside. Options are the flexible alternative: you pay a premium today for the *right* to trade, so you keep the upside while being protected from the downside. The next chapter, [Option pricing](/ch/option-pricing/), asks what that premium should be (put–call parity, the binomial model, Black–Scholes).

**Roadmap.**
1. [Option basics](/ch/options/option-basics/) — definitions, the contract's key elements, why options matter, market size.
2. [Payoffs and profits](/ch/options/payoffs-profits/) — the four basic diagrams, moneyness, payoff ≠ profit, break-even.
3. [Hedging strategies](/ch/options/hedging-strategies/) — building blocks and stacking rules; protective put, collar, call cap.
4. [Speculative strategies](/ch/options/speculative-strategies/) — bull spread, straddles, butterfly, strangle; reading positions off any diagram.
5. [Options are everywhere](/ch/options/options-everywhere/) — risky debt, equity as a call, mortgages, internships, real options.

**What the exam asks.** The final review (L20 s.37–39) re-showed the payoff/profit grid, the protective put (floor 100, net 90) and the protective call (cap −100, net −110). Expect to: fill a payoff table; draw or identify a payoff and profit diagram; compute a break-even, maximum gain and maximum loss; name the positions that replicate a diagram (LQ 9.1 style); compute the set-up cost and profitable range of a spread (LQ 9.2 style); choose a strategy for a view (bullish, volatile, calm) or a hedge for a producer vs a consumer; and explain T/F statements such as "buying a put is always a hedge" or "the writer of a call has limited risk".
