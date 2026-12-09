## The four principles (L1 s.3–4; L8 s.7–8)

| Principle | Meaning | Formal consequence |
|---|---|---|
| More > less | Larger payoffs preferred (same timing and risk) | Bigger \(CF_t\) means higher value |
| Today > tomorrow | $1 today is worth more than $1 later | \(\PV = CF_t/(1+r)^t\) with \(r > 0\) |
| Safe > risky | Risk aversion: a sure payoff is preferred to a risky one with the same expected value | \(r = r_f + \text{risk premium}\) |
| No arbitrage | Identical cash flows have identical prices ("$1 = $1") | Value additivity: \(\NPV(X + Y) = \NPV(X) + \NPV(Y)\) |

## Larger, safer, sooner

\[ \NPV = \sum_{t=0}^{T} \frac{CF_t}{(1+r)^t} \]

- **Larger** maps to \(CF_t\), **safer** to a lower \(r\), **sooner** to a smaller \(t\). The sum is justified by no arbitrage.

## Useful one-liners

- Expected value of a lottery: \(\E[X] = \sum_s p_s X_s\). A risk-averse investor pays less than \(\E[X]/(1+r_f)\).
- Expected return at price \(P_0\): \(\E[R] = \E[X_1]/P_0 - 1\). Risk premium \(= \E[R] - r_f\).
- No-arbitrage price of a riskless stream from the prices \(P_t\) of $1 at each date: \(P = \sum_t CF_t \times P_t\).
- From a \(t\)-year borrowing/lending rate \(r_t\): \(P_t = 1/(1+r_t)^t\) (borrowing \(P_t\) today = selling a date-\(t\) claim).
- Asset = risky asset + riskless amount \(K\) at \(t=1\): \(P = P_{\text{risky}} + K/(1+r_f)\) (value additivity; do not discount the riskless part at the risky rate).
- Arbitrage needs lending rate > borrowing rate; a borrowing rate above the lending rate is only a spread.
