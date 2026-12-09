## Forward contracts

| Quantity | Formula | Notes |
|---|---|---|
| Long forward payoff at \(T\) | \(S_T - F_{0,T}\) | Obligation to buy at \(F_{0,T}\). Nothing paid at 0, so payoff = profit |
| Short forward payoff at \(T\) | \(F_{0,T} - S_T\) | Obligation to sell (deliver) at \(F_{0,T}\) |
| \(N\) units | \(N(S_T - F_{0,T})\) | Multiply by the contract size (barrels, ounces, shares) |
| Zero-sum | long + short \(= 0\) | Payoff lines have slope ±1 and cross zero at \(F_{0,T}\) |

## Forward pricing (no arbitrage, cost of carry)

| Quantity | Formula | Notes |
|---|---|---|
| Forward price | \(F_{0,T} = S_0(1+r)^T\) | \(r\) = risk-free rate per period, \(T\) in the same periods |
| Continuous compounding | \(F_{0,T} = S_0 e^{rT}\) | \(T\) in years |
| APR with \(m\) periods/yr | use \(r/m\) per period, \(T\) in periods | e.g. 4% APR quarterly, 3 months: \(S_0 \times 1.01\) |
| Replicating a long forward | borrow \(S_0\) + buy asset | Value at \(T\): \(S_T - S_0(1+r)^T\) |

**Arbitrage when \(F^{mkt} \ne S_0(1+r)^T\)** (zero cost today, riskless profit at \(T\)):

| Case | Strategy | Profit at \(T\) per unit |
|---|---|---|
| \(F^{mkt} > S_0(1+r)^T\) (too expensive) | short forward + borrow \(S_0\) + buy spot (cash-and-carry) | \(F^{mkt} - S_0(1+r)^T\) |
| \(F^{mkt} < S_0(1+r)^T\) (too cheap) | long forward + short spot + lend \(S_0\) (reverse) | \(S_0(1+r)^T - F^{mkt}\) |

Profit available today instead: PV of the profit, i.e. divide by \((1+r)^T\).

The forward price is set by arbitrage, **not expectations**: \(F_{0,T} \ne \E[S_T]\) in general.

**Optional (appendix):**

| Situation | Formula |
|---|---|
| Known dividend \(D_0\) received at 0 | \(F_{0,T} = (S_0 - D_0)(1+r)^T\) or \((S_0 - D_0)e^{rT}\) |
| Known storage cost \(U_0\) paid at 0 | \(F_{0,T} = (S_0 + U_0)(1+r)^T\) or \((S_0 + U_0)e^{rT}\) |
| Convenience yield \(y\), carry \(c = r + u\) (continuous) | \(F_{0,T} = S_0 e^{(c - y)T}\). Backwardation if \(y > c\) |

## Speculation, shorting, leverage

| Position | Payoff at \(T\) | Equivalent to |
|---|---|---|
| Long forward (no exposure) | \(S_T - F_{0,T}\) | Buying with 100% borrowed money ("fully leveraged") |
| Short forward | \(F_{0,T} - S_T = S_0(1+r)^T - S_T\) | Direct short sale with proceeds invested at \(r\) |
| \(E\) own capital, exposure \(X\) | buy \(E/S_0\) units + long forward on \((X-E)/S_0\) units | \(\frac{X}{S_0}S_T - (X - E)(1+r)^T\) |
| Long forward + lend \(F_{0,T}/(1+r)^T\) | \(S_T\) | Owning the asset (cost \(S_0\)) |

## Futures

- Standardized, exchange-traded forwards. Guaranteed by a **clearing house**, **marked to market** daily,
  **margin** as collateral. Priced in this course with the same formula as forwards.
- Marking to market: losers pay winners each day through margin accounts. This changes the **timing** of gains
  and losses, not their total: over the life it adds up to the forward payoff \(N(S_T - F_{0,T})\) (ignoring
  interest).
- Futures curve: \(F_{0,T}\) vs \(T\). Downward slope = **backwardation** (high convenience yield). A futures
  price is a lockable price, **not a forecast**.

## Hedging with forwards

| Natural exposure | Hedge | Hedged result for quantity \(Q\) |
|---|---|---|
| Long (producer: revenue \(QS_T\)) | **Short** forward \(Q(F - S_T)\) | Revenue \(= QF_{0,T}\) |
| Short (user/airline: cost \(-QS_T\)) | **Long** forward \(Q(S_T - F)\) | Cost \(= -QF_{0,T}\) |
| Partial hedge, fraction \(h\) (producer) | short forward on \(hQ\) | Revenue \(= Q[hF_{0,T} + (1-h)S_T]\) |

Forwards cap **both** downside and upside. Keeping the upside requires options.
