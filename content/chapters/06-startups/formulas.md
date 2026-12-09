## VC financing (6.1)

| Item | Meaning |
|---|---|
| Fund structure | LPs commit capital (limited liability); GPs manage, earn management fee + carried interest, can be liable; capital is drawn down as needed |
| Funnel | about 1 in 100 plans funded; fewer than 50% (closer to 25%) of funded firms exit successfully; 10–15% IPO, about 1/3 acquired |
| Multiple of invested capital | \( \text{MOIC} = \dfrac{\text{value returned}}{\text{amount invested}} \) (used by 63% of VCs) |
| Multiple vs IRR | the multiple ignores timing; IRR accounts for it (drawdowns and early exits raise LPs' returns for a given multiple) |
| Unicorn | private, venture-backed start-up valued at $1 billion or more |
| Top funds | large, stable (moderate growth), experienced, specialized |

## Term sheet & staging (6.2)

- Four elements: **staging** (manage risk, control, less dilution) · **convertible security** (allocate control and
  cash-flow rights, incentives) · **covenants** (control rights, incentives) · **registration rights** (exit, liquidity).
- \( \text{Post} = \text{Pre} + I \); investor's stake \( = I/\text{Post} \); existing owners keep \( \text{Pre}/\text{Post} \).
- Staged financing (\(x\) now at pre-money \(P\), \(T-x\) later at pre-money \(V_L\)):
  \[ \text{Founders keep} = \frac{P}{P+x}\times\frac{V_L}{V_L+T-x} \]
- Staging beats "all now" \( \iff V_L > P + x \) (the later share price exceeds today's).
- L7 / L20 example ($8M, 10M shares): all now (10 pre) **55.6%**; all later (20 pre) **71.4%**; staged $2M + $6M
  **64.1%** (given up 35.9% = 12.8% + 23.1%).
- Registration rights: **redemption** (exit if the firm does poorly) · **piggy-back** (liquidity if it does well).

## Dilution & cap tables (6.3)

\[ \text{Price per share} = \frac{\text{Pre-money}}{N_{\text{old}}} \qquad N_{\text{new}} = \frac{I}{\text{Price}} \qquad \frac{N_{\text{new}}}{N_{\text{old}}+N_{\text{new}}} = \frac{I}{\text{Post}} \]
\[ \text{Founders after } K \text{ rounds} = \prod_{k=1}^{K}\frac{\text{Pre}_k}{\text{Post}_k} \]
\[ \text{Round-}j\text{ investor} = \frac{I_j}{\text{Post}_j}\prod_{k>j}\frac{\text{Pre}_k}{\text{Post}_k} \]
- Implied valuation from a stake: \( \text{Post} = I/\text{stake} \), \( \text{Pre} = \text{Post} - I \).
- Target stake \(f\) after raising \(I\): \( \text{Pre} \ge \frac{f}{1-f}\,I \). Give up at most \(\alpha\): \( I \le \frac{\alpha}{1-\alpha}\,\text{Pre} \).
- Each round's pre-money value is the **whole firm** (including earlier investors). Never add percentages from different rounds.

## Convertible preferred & covenants (6.4)

- Before conversion: senior to common, cumulative dividend priority, veto rights. Converts at an IPO, M&A, IPO > 3×
  the prior price, or a sales target. After conversion: common stock, reduced priority and votes.
- 1× non-participating payoff to the VC at sale value \(V\) (illustration):
  \( \max\big(\min(V, I),\ s\,V\big) \); the VC converts when \( V > I/s \) (\(s\) = as-converted stake).
- Cumulative dividends: unpaid amounts accumulate and are added to the preference. Non-cumulative: skipped years are lost.
- Value of a preferred dividend (first pass): perpetuity \( C/r \), an upper bound if non-cumulative. Strava:
  \( 183{,}800/0.16 = \$1.149\text{M} \).
- Financial covenant on the conversion ratio: VC's as-converted stake \( = \dfrac{k\,N_{\text{pref}}}{k\,N_{\text{pref}} + N_{\text{common}}} \) for ratio \(k\).
- Covenants: **financial** (targets → conversion ratio and votes) · **negative** (restrictions, approvals) ·
  **affirmative** (compliance, patents, disclosure; boilerplate).
- Schoar (2000): VC votes 55.8% → 70.8% when contingencies fail (+20.4 pp in first rounds).

## Multiples (6.5)

\[ \text{Value}_{\text{target}} = \text{Multiple}_{\text{comps}} \times \text{Metric}_{\text{target}} \qquad \text{Equity} = \text{EV} + \text{excess cash} - \text{Debt} \]
- Equity multiples ↔ after-interest earnings: **P/E** = equity value / net income.
- EV multiples ↔ pre-interest earnings: **EV/EBIT, EV/EBITDA, EV/FCF**, EV/Sales (early stage, negative profits).
- Comparables: similar payout, risk, growth (same industry, business model, life-cycle stage).
- Gordon link (forward P/E):
  \[ \frac{P_0}{EPS_1} = \frac{p}{r-g} = \frac{1-b}{r - b\cdot ROE}, \qquad g = b\cdot ROE \]
  Higher growth (with ROE > r) → higher P/E; higher risk → lower P/E; ROE = r → P/E = 1/r.
