## Why hedge? (L16 s.6–15; L20 s.33)

**Definitions.** Risk management ≠ minimizing risk: keep strategic risks, offload undesirable ones. **Hedging** =
reducing or eliminating a source of risk with an offsetting position. It cuts losses **and** upside.

**Fair insurance** (ignoring time value of money):
\[ \text{Fair premium} = \E[\text{payout}] = p \times \text{Payout}, \qquad \NPV(\text{insurance}) = -\text{Premium} + p \times \text{Payout} \]
Loading = Premium − fair premium (admin costs, adverse selection, moral hazard).

**State-by-state shareholder value** (plant worth \(V\), rebuild cost \(R\), fire probability \(p\), premium \(P\)):

| | No fire \((1-p)\) | Fire \((p)\) |
|---|---|---|
| No insurance, perfect markets | \(V\) | \(V - R\) (raise \(R\) at a fair price) |
| No insurance, can't raise funds | \(V\) | \(0\) (no rebuild) |
| With insurance (payout \(R\)) | \(V - P\) | \(V - P\) |

Lecture numbers: \(V = 15, R = 10, p = 10\%, P = 1\) → $14M with or without insurance (MM); $13.5M without insurance
if funds can't be raised → insurance worth **+$0.5M = 10% × $5M**.

**Value of hedging:**
\[ \text{Value of hedging} = \E[V_\text{hedged}] - \E[V_\text{unhedged}]
   = \E[\text{deadweight costs avoided}] - \text{loading} \]
- Perfect markets (MM): deadweight costs = 0 → value of a fair hedge = 0.
- Distress: value of hedging = \(\Pr(\text{default if unhedged}) \times \text{distress cost}\) (if the hedged value
  stays above the debt).
- Stakeholders: value = PV(reduction in wage/pay/supplier/required-return premia) − PV(hedging costs).

**Extensions (not on the slides; derive them from the state table, don't memorize):**
- Costly (not impossible) funds, stake worth \(R + c\): fire-state value \(\max(V - R - c,\ 0)\), so the deadweight cost
  in the bad state is \(\min(c,\ V - R)\).
- Maximum premium = (value if insured at zero premium) − \(\E[V_\text{unhedged}]\) = fair premium + expected deadweight
  cost avoided.

**Two reasons to hedge (L20 s.33):** (1) avoid deadweight costs (distress, costly or unavailable outside finance,
taxes); (2) lower what undiversified stakeholders charge (employees, managers, dedicated suppliers/customers, large
shareholders).

## Risk-management tools (L16 s.16–22, s.49–50, s.54)

- **Natural exposure:** long (gain when price rises, e.g. producer) or short (lose when price rises, e.g. airline).
  Hedge = offsetting position. Not hedging = keeping the exposure.
- **Operational:** match revenues and costs (FX); vertical integration (supply chain).
  Net FX exposure = foreign-currency revenues − foreign-currency costs.
- **Financial:** derivatives that **lock** (forwards/futures: no premium, no upside) or **insure** (options: premium,
  keep upside) a price.
- **Producer (naturally long) + short forward** at \(F_{0,T}\): revenue per unit \(S_T + (F_{0,T} - S_T) = F_{0,T}\)
  whatever \(S_T\) (L16 s.50: $50/barrel). Caps both downside and upside (s.54).
- **Locked cost** with a fraction \(h\) of needs locked in at price \(F\) (plain arithmetic, not a variance-based hedge ratio): \(\text{Cost} = h \cdot Q \cdot F + (1-h) \cdot Q \cdot S_T\).
- **Derivative:** contract whose value derives from an underlying (anything: assets, rates, weather, events).
- **Event contract:** payoff depends on a specified event (CFTC-regulated; L16 s.19–20). (Intuition, not on the slides:
  the price of a $1-if-yes contract is roughly the market's probability, ignoring time value and risk premia.)
- **Notional** = value of the underlying referenced ≫ market value of the contract (fire policy: notional $10M, value
  $1M). OTC notional (2022): IR $503T, FX $109T, credit $9.5T, equity $7.0T, commodities $3.0T, more than world GDP.
- Survey: operational tools are used more than derivatives for every risk **except FX**.
