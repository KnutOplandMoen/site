### Put-call parity (European options, same \(K\), \(T\), underlying; no dividends)

| Formula | Meaning |
|---|---|
| \(C + \dfrac{K}{(1+r)^T} = P + S\) | call + bond paying \(K\) = put + stock; both pay \(\max(S_T, K)\) |
| \(P = C + K/(1+r)^T - S\), \(C = P + S - K/(1+r)^T\) | price one option from the other |
| \(C + Ke^{-rT} = P + S\) | *Black-Scholes setting (derived, not on the slides)*: the same parity when \(r\) is continuously compounded, PV(\(K\)) \(= Ke^{-rT}\) |
| \(C - P = S - K/(1+r)^T\) | long call + short put = forward-like payoff \(S_T - K\); \(C = P \iff K = S(1+r)^T\) |
| \(C \ge S - K/(1+r)^T\), \(P \ge K/(1+r)^T - S\) | *derived (not on the slides)*: parity with \(P \ge 0\) (resp. \(C \ge 0\)); a call below this floor is an arbitrage |

Arbitrage if violated: buy the cheaper side, sell the dearer side; payoff at \(T\) nets to zero. Selling the bond = borrowing \(K/(1+r)^T\).

### One-period binomial model (\(B_0 = 1\), \(B_u = B_d = 1 + r\); \(S_u = S_0u\), \(S_d = S_0d\))

| Formula | Meaning |
|---|---|
| \(d < 1 + r < u\) | no-arbitrage condition on the tree |
| \(aS_u + bB_u = C_u\), \(aS_d + bB_d = C_d\) | replicating portfolio: \(a\) shares, \(b\) bonds |
| \(a = \Delta = \dfrac{C_u - C_d}{S_u - S_d}\), \(b = \dfrac{C_u - aS_u}{1+r}\) | solution; \(b < 0\) = borrow, \(b > 0\) = lend |
| \(C_0 = aS_0 + bB_0 = aS_0 + b\) | price = cost of the replicating portfolio |
| \(0 \le \Delta_{\text{call}} \le 1\), \(-1 \le \Delta_{\text{put}} \le 0\), \(\Delta_{\text{call}} - \Delta_{\text{put}} = 1\) | calls: long stock + borrow; puts: short stock + lend |

Intel (L18): \(S_0 = 50\), \(S_u = 75\), \(S_d = 25\), \(K = 50\), \(r = 10\%\): \(a = 0.5\), \(b = -11.36\), \(C_0 = 13.64\); put \(9.09\).
Not needed: probabilities, expected returns, risk aversion.

### Multi-period binomial model

| Rule | Meaning |
|---|---|
| Backward induction | at each node replicate the next-period values with a one-period portfolio; discount one period at a time |
| \(V_{\text{American}} = \max(\text{replication value}, \text{exercise value})\) | check at every node; exercise value \(S - K\) (call), \(K - S\) (put) |
| American call (no dividends) = European call | never exercise early: \(C \ge S - K/(1+r)^T > S - K\) |
| American put ≥ European put | early exercise can be optimal when deep in the money |

Intel two periods (\(u = 1.5\), \(d = 0.5\)): \(C_u = 34.09\) (\(a = 0.83\), \(b = -28.41\)), \(C_d = 0\), \(C_0 = 18.60\) (\(a = 0.68\), \(b = -15.50\)).
Put: \(P_u = 4.55\), \(P_d = 20.45\) (American: exercise, 25), \(P_0 = 9.92\) European, \(11.57\) American.
Hedge is dynamic and self-financing (up move: borrow \$11.36 more, buy 0.15 shares).

### Black-Scholes-Merton (European call)

| Formula | Meaning |
|---|---|
| \(C = S\,N(x) - Ke^{-rT}N(x - \sigma\sqrt{T})\) | call price |
| \(x = \dfrac{\ln(S/K) + (r + \frac12\sigma^2)T}{\sigma\sqrt{T}}\) | (textbooks: \(d_1 = x\), \(d_2 = x - \sigma\sqrt{T}\)) |
| \(N(x)\) | delta = shares in the replicating portfolio; \(S\,N(x)\) = \$ in stock |
| \(Ke^{-rT}N(x - \sigma\sqrt{T})\) | \$ borrowed |
| \(P = C + Ke^{-rT} - S\) | European put via parity \(C + \text{PV}(K) = P + S\), with the Black-Scholes discount factor (derived) |

Units: \(T\) in years (days/365), \(r\) continuously compounded, \(\sigma\) annual, all as decimals. \(N(\cdot)\) is given on the exam.
Comparative statics (call): ↑\(S\), ↓\(K\), ↑\(T\), ↑\(\sigma\); also ↑\(r\) (not on the slides; Intel at \(r = 0\): \$12.50 vs \$13.64). Both calls and puts ↑ with \(\sigma\) (put in \(S\), \(K\), \(r\): beyond the slides).
Microsoft (L18 s.45): \(S = 424.82\), \(K = 440\), \(T = 32/365\), \(\sigma = 39.95\%\), \(r = 3.67\%\) ⇒ \(x = -0.2105\), \(C = 14.21\).

### Implied volatility

| Concept | Meaning |
|---|---|
| Implied volatility | the \(\sigma\) at which Black-Scholes = market price (unique: price ↑ in \(\sigma\)); market price above the model price at \(\sigma_0\) ⇔ implied vol above \(\sigma_0\) |
| VIX | implied volatility of one-month S&P 500 options (annualized %); the "fear gauge", forward-looking |
| Smile / skew | since 1987 implied vol is higher for low strikes (OTM puts expensive); under Black-Scholes it would be flat |

### Real options

| Real option | Analogue |
|---|---|
| Wait / follow-on (expand) | call on project value; strike = investment cost |
| Abandon | put on project value; strike = salvage value |
| Vary output / production methods | combination of options |
| Value with flexibility | add-on options (expand, abandon): static NPV + option value \(\ge\) static NPV; option to wait: the call value itself is the value of the opportunity (compare with NPV of investing now); ↑ with uncertainty |
| Equity / risky debt | equity = call on assets with strike = debt face value; risky debt = safe bond − put |
