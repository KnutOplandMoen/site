## Option basics

| Term | Meaning |
|---|---|
| Call / put | right (not obligation) to **buy** / **sell** the underlying at strike \(K\) |
| European / American | exercise only **on** \(T\) / **on or before** \(T\) (not about location) |
| Buyer (long, "take") | pays premium \(C\) or \(P\) **upfront**, holds the right |
| Writer (short, "write") | receives the premium, must perform if exercised |
| Exercise at expiry | call iff \(S_T > K\); put iff \(S_T < K\) |
| Notional vs market value | exposure referenced (≈ \$99T in 2022) vs value of the options (≈ \$2.5T) |

## Payoffs, profits, break-even

\[ \text{Call payoff} = \max(S_T - K, 0) \qquad \text{Put payoff} = \max(K - S_T, 0) \]

| | \(S_T < K\) | \(S_T = K\) | \(S_T > K\) |
|---|---|---|---|
| Call payoff / profit | 0 / \(-C\) | 0 / \(-C\) | \(S_T - K\) / \(S_T - K - C\) |
| Put payoff / profit | \(K - S_T\) / \(K - S_T - P\) | 0 / \(-P\) | 0 / \(-P\) |

- Writers: flip all signs (profit of short call \(= C - \max(S_T - K, 0)\)).
- Profit = payoff − premium (buyer); time value of the premium ignored by convention.
- Break-even: call \(K + C\); put \(K - P\). Exact (FV): \(K + C(1+r)\), \(K - P(1+r)\) (Apple: 110.05 vs 110).
- Max loss: long call/put = premium; short call = unlimited; short put = \(K - P\). Max gain: long put \(K - P\).
- Moneyness: call ITM if \(S > K\), OTM if \(S < K\); put the reverse; ATM if \(S = K\).

## Building blocks and stacking

- Asset: \(S_T\) (slope +1); short asset / natural short exposure: \(-S_T\); zero-coupon bond: face \(F\) (flat).
- **Up + Down = Flat; Up + Flat = Up; Down + Flat = Down; Flat + Flat = Flat** (slopes add).
- Recipe: stack payoffs instrument by instrument, then shift **down** by premiums paid, **up** by premiums received.
- Reading a diagram: slope change \(+n\) at a strike = long \(n\) options there, \(-n\) = short \(n\); the far-left slope
  needs puts (or the asset); check the level (bond).

## Hedging strategies

| Strategy | Positions | Payoff | Net (after premiums) |
|---|---|---|---|
| Protective put (floor) | asset + put \(K\) | \(\max(S_T, K)\) | floor \(K - P\) (100 → 90) |
| Collar | asset + put \(K_1\) − call \(K_2\) | \(\min(\max(S_T, K_1), K_2)\) | floor \(K_1 - (P - C)\), ceiling \(K_2 - (P - C)\) (45 / 55) |
| Cap (protective call) | short exposure + call \(K\) | \(-\min(S_T, K)\) | worst case \(-(K + C)\) (−110) |

## Speculative strategies

| Strategy | Positions | Payoff | Cost / break-even(s) |
|---|---|---|---|
| Bull spread | + call \(K_1\), − call \(K_2\) | \(\min(\max(S_T - K_1, 0), K_2 - K_1)\) | cost \(C_1 - C_2\); BE \(K_1 + \text{cost}\) (7; 57) |
| Long straddle | + call \(K\), + put \(K\) | \(\lvert S_T - K\rvert\) | cost \(C + P\); BE \(K \pm (C + P)\) |
| Short straddle | − call \(K\), − put \(K\) | \(-\lvert S_T - K\rvert\) | receive \(C + P\); unlimited loss |
| Long strangle | + put \(K_1\), + call \(K_2\) | \(\max(K_1 - S_T, 0) + \max(S_T - K_2, 0)\) | BE \(K_1 - \text{cost}\), \(K_2 + \text{cost}\) |
| Long butterfly | + call \(K_1\), − 2 calls \(K_2\), + call \(K_3\) | tent, peak \(K_2 - K_1\) at \(K_2\) | cost \(C_1 - 2C_2 + C_3\); BE \(K_1 + \text{cost}\), \(K_3 - \text{cost}\) (LQ 9.2: 2; 22, 38) |

## Options everywhere

- Risky debt \(= \min(V_T, F) = F - \max(F - V_T, 0)\) = safe bond − put (strike = face value).
- Equity \(= \max(V_T - F, 0)\) = call on firm assets (strike = face value of debt); debt + equity \(= V_T\).
- Convertible bond = bond + call on shares (held by bondholder); callable bond/prepayable mortgage: option held by issuer/borrower.
- Prepayable mortgage = American put on interest rates (strike: initial rate net of refinancing costs).
- Internship = European call on the full-time offer (strike: next-best job).
- Real options (wait, follow-on, abandon, vary output): project value → underlying; investment/opportunity cost → strike.
