---
title: 'Net Present Value and the NPV Rule'
summary: 'NPV adds up the present values of all of a project''s cash flows; take projects with positive NPV and, among alternatives, the one with the highest NPV.'
slides: 'L1 s.23–33; L8 s.7–8'
minutes: 18
---

::: motivation
A company is developing AI technology that lets customers radically customize its products. It has two strategies
(L1 s.25–30). **Strategy A** brings the product to market in one year but costs $1 billion up front. **Strategy B**
takes two years but spreads a much smaller investment over two years. A earns more, sooner. B costs less, later.
Which one makes the firm more valuable? Answering this means comparing many cash flows at many dates, and present
value one cash flow at a time is not enough. We need to value the whole stream.
:::

## Definition

PV values one cash flow at a time. To value a stream, compute the PV of every cash flow and **add them up**. Value
additivity (no arbitrage, [Chapter 0](/ch/introduction/four-principles/)) guarantees that the value of the stream
is the sum of the values of its pieces.

::: formula Net present value
\[ \NPV(CF_0, CF_1, \dots, CF_T) = CF_0 + \frac{CF_1}{(1+r)^1} + \frac{CF_2}{(1+r)^2} + \dots + \frac{CF_T}{(1+r)^T} = \sum_{t=0}^{T}\frac{CF_t}{(1+r)^t} \]
- \(CF_t\): net cash flow at date \(t\) (inflows positive, outflows negative). \(CF_0\) is typically the initial
  investment, a **negative** number, and it is not discounted.
- \(r\): the discount rate per period, reflecting the risk of the cash flows.
- "Net" means that costs (negative cash flows) are included.
:::

The lecture calls NPV "the workhorse valuation tool in managerial finance". It is the same thing as the
**discounted cash flow (DCF)** technique used by analysts and bankers (L1 s.23).

::: definition The NPV rule
- **Single project:** accept if \(\NPV > 0\), reject if \(\NPV < 0\). (At \(\NPV = 0\) you are indifferent: the project
  earns exactly the required return.)
- **Independent projects:** accept every project with \(\NPV > 0\).
- **Mutually exclusive projects:** choose the one with the **highest** NPV, provided it is positive.

**Interpretation:** NPV is the increase in the owners' wealth **today** from undertaking the project.
:::

## The AI strategy decision (L1 s.25–30)

Cash flows in $ millions, \(r = 5\%\):

- **Strategy A** (market in 1 year): invest $1,000 now; earn $500, $400, $300 in years 1, 2, 3.
- **Strategy B** (market in 2 years): invest $200 now and $200 in year 1; earn $300 in years 2 and 3.

Draw the timeline, discount each cash flow, then add (L1 s.30):

| Time | 0 | 1 | 2 | 3 | NPV |
|---|---:|---:|---:|---:|---:|
| A: cash flow | −1,000 | 500 | 400 | 300 | |
| A: PV | −1,000 | 476.2 | 362.8 | 259.2 | **98.2** |
| B: cash flow | −200 | −200 | 300 | 300 | |
| B: PV | −200 | −190.5 | 272.1 | 259.2 | **140.8** |

For example, \(500/1.05 = 476.2\), \(400/1.05^2 = 362.8\), \(300/1.05^3 = 259.2\), and \(-200/1.05 = -190.5\).

**Decision:** both NPVs are positive, but the strategies are mutually exclusive. The firm chooses **Strategy B**, and
"its value as of today increases by $140.8 million" (L1 s.30).

The lecture implements this in Excel with `=D10/(1+$C$6)^D9`: cash flow divided by \((1+r)\) raised to the date
(L1 s.31). The template is on Canvas.

<div data-q="npv-npv-rule-02"></div>

### Why B wins at any positive discount rate

Add up the undiscounted cash flows and both strategies give **+$200M**. At \(r = 0\) they tie. For any \(r > 0\),
B is better. B's advantage is that it **postpones investment**. Relative to A, B is like borrowing $800M at
\(t = 0\) and paying back $700M at \(t = 1\) and $100M at \(t = 2\) (the year-3 cash flows are the same). Because the
repayments are discounted, this "loan" is worth more than it costs at any \(r > 0\). The figure plots each NPV against the discount rate (the
NPV profile, used again in [IRR](/ch/capital-budgeting/irr/)).

<figure class="fig">
<svg viewBox="0 0 680 300" width="100%" role="img" aria-label="NPV of strategies A and B as a function of the discount rate">
  <line x1="60" y1="44" x2="640" y2="44" class="grid"/><line x1="60" y1="92" x2="640" y2="92" class="grid"/>
  <line x1="60" y1="188" x2="640" y2="188" class="grid"/><line x1="60" y1="236" x2="640" y2="236" class="grid"/>
  <line x1="60" y1="140" x2="640" y2="140" class="axis"/><line x1="60" y1="20" x2="60" y2="260" class="axis"/>
  <text x="54" y="48" text-anchor="end">200</text><text x="54" y="96" text-anchor="end">100</text>
  <text x="54" y="144" text-anchor="end">0</text><text x="54" y="192" text-anchor="end">−100</text><text x="54" y="240" text-anchor="end">−200</text>
  <text x="60" y="278" text-anchor="middle">0%</text><text x="156.7" y="278" text-anchor="middle">5%</text>
  <text x="253.3" y="278" text-anchor="middle">10%</text><text x="350" y="278" text-anchor="middle">15%</text>
  <text x="446.7" y="278" text-anchor="middle">20%</text><text x="543.3" y="278" text-anchor="middle">25%</text><text x="640" y="278" text-anchor="middle">30%</text>
  <text x="350" y="296" text-anchor="middle">discount rate r</text>
  <text x="16" y="140" text-anchor="middle" transform="rotate(-90 16 140)">NPV ($M)</text>
  <path d="M60.0 44.0 L79.3 54.4 L98.7 64.5 L118.0 74.2 L137.3 83.7 L156.7 92.9 L176.0 101.8 L195.3 110.5 L214.7 118.9 L234.0 127.0 L253.3 135.0 L272.7 142.7 L292.0 150.2 L311.3 157.4 L330.7 164.5 L350.0 171.4 L369.3 178.2 L388.7 184.7 L408.0 191.1 L427.3 197.3 L446.7 203.3 L466.0 209.2 L485.3 215.0 L504.7 220.6 L524.0 226.1 L543.3 231.4 L562.7 236.6 L582.0 241.7 L601.3 246.6 L620.7 251.5 L640.0 256.2" class="s4"/>
  <path d="M60.0 44.0 L79.3 50.1 L98.7 56.0 L118.0 61.7 L137.3 67.2 L156.7 72.4 L176.0 77.5 L195.3 82.4 L214.7 87.1 L234.0 91.7 L253.3 96.1 L272.7 100.3 L292.0 104.4 L311.3 108.4 L330.7 112.2 L350.0 115.9 L369.3 119.5 L388.7 122.9 L408.0 126.3 L427.3 129.5 L446.7 132.7 L466.0 135.7 L485.3 138.6 L504.7 141.5 L524.0 144.2 L543.3 146.9 L562.7 149.5 L582.0 152.0 L601.3 154.4 L620.7 156.8 L640.0 159.1" class="s1"/>
  <line x1="156.7" y1="20" x2="156.7" y2="260" class="muted dash"/>
  <circle cx="156.7" cy="92.9" r="4" class="f4"/><circle cx="156.7" cy="72.4" r="4" class="f1"/>
  <text x="150" y="118" text-anchor="end">A: 98.2</text><text x="165" y="58">B: 140.8</text>
  <text x="570" y="224" class="f4">Strategy A</text><text x="570" y="172" class="f1">Strategy B</text>
</svg>
<figcaption>NPV of the two AI strategies as the discount rate varies. Both equal +$200M at r = 0 (the undiscounted
sum). B lies above A for every r > 0. The dashed line marks the lecture's 5%.</figcaption>
</figure>

::: case Policy: how could we get the firm to choose A?
The slide asks how a policymaker could incentivize the faster launch. A must become worth at least as much as B. The
PV gap is \(140.8 - 98.2 = \$42.6\) million, so a subsidy (or tax break, or guaranteed purchase) worth **more than
$42.6M in present value** would flip the decision. If it were paid in year 1 it would have to be at least
\(42.6 \times 1.05 = \$44.8\)M.
:::

## Three properties that save time (L1 s.24)

Because NPV is a sum of discounted terms, it has three useful properties:

::: formula Properties of NPV
1. **Scaling:** \(\NPV(a\,CF_1, \dots, a\,CF_T) = a \times \NPV(CF_1, \dots, CF_T)\). A project with twice the cash flows of
   another has twice its NPV.
2. **Additivity:** \(\NPV(X_1 + Y_1, \dots, X_T + Y_T) = \NPV(X_1, \dots, X_T) + \NPV(Y_1, \dots, Y_T)\). The NPV of
   doing A and B together is the sum of their NPVs (if their cash flows do not interact).
3. **Breaking up by time:** \(\NPV(CF_1, \dots, CF_T) = \NPV(CF_1, \dots, CF_j) + \NPV(CF_{j+1}, \dots, CF_T)\). You may
   value early and late cash flows separately and add them.
:::

Property 3 is the engine behind valuing a firm as "explicit forecast + terminal value"
([Valuing a business](/ch/npv/valuing-a-business/)) and behind the annuity formula
([Annuities](/ch/npv/annuities/)). One warning: when you value the late piece with a formula, the formula usually
gives its value at the date **just before** its first cash flow, which you must then discount back to today.

:::: example A hospital's MRI machine
A hospital can buy an MRI machine for $2.4 million. Net cash flows are $0.9M in years 1 and 2, $0.8M in year 3 and
$0.6M in year 4. The discount rate is 9%. Compute the NPV directly and by breaking the stream into years 1–2 and
years 3–4.

::: solution
**Directly** ($ millions):

| Time | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Cash flow | −2.4 | 0.9 | 0.9 | 0.8 | 0.6 |
| Discount factor \(1/1.09^t\) | 1 | 0.9174 | 0.8417 | 0.7722 | 0.7084 |
| PV | −2.4000 | 0.8257 | 0.7575 | 0.6177 | 0.4251 |

\(\NPV = -2.4 + 0.8257 + 0.7575 + 0.6177 + 0.4251 = +\$0.226\)M. **Buy the machine.**

**Breaking by time:** years 1–2 are worth \(0.9/1.09 + 0.9/1.09^2 = 1.5832\) today. Years 3–4 valued **at \(t = 2\)**
are worth \(0.8/1.09 + 0.6/1.09^2 = 1.2390\). Discount that back two years: \(1.2390/1.09^2 = 1.0428\). Total
\(-2.4 + 1.5832 + 1.0428 = +0.226\), the same answer, as property 3 promises.
:::
::::

<div data-q="npv-npv-rule-08"></div>

## What the NPV rule assumes (for now)

The lecture lists two simplifying assumptions (L1 s.33):

1. **Cash flows (amounts and timing) are known with certainty.** In reality they are forecasts. With uncertainty we
   use expected cash flows and a risk-adjusted rate ([Time value](/ch/npv/time-value/)).
2. **The discount rate is known and constant across horizons.** In reality one-year and ten-year rates differ. This
   is relaxed in the [term structure](/ch/bonds/term-structure/).

Translating accounting statements into the cash flows that feed the NPV formula is the job of
[Capital budgeting](/ch/capital-budgeting/).

::: pitfall Common mistakes
- **Adding undiscounted cash flows.** Both AI strategies sum to +$200M, yet B is worth $42.6M more today.
- **Discounting \(CF_0\).** The date-0 cash flow is already in today's dollars.
- **Using "NPV > 0" to rank mutually exclusive projects.** Both A and B have positive NPV. Pick the **highest**.
- **Forgetting that NPV depends on \(r\).** A project can be good at 5% and bad at 15%. Say so in T/F answers.
- **Reading "NPV = 0" as "zero profit".** NPV = 0 means the project earns exactly its required return. It neither
  creates nor destroys value.
:::

::: exam
Past T/F items: "Projects 1 and 2 have the same \(t = 0\) investment, and project 1 is projected to generate higher
cash flows in every later year, so project 1 must have the higher NPV" (Spring 2026 Q1a). The official answer was
**False: it depends on the discount rate.** The point is that higher projected cash flows may be **riskier** and
warrant a higher \(r\). If both are discounted at the same \(r\), project 1 does have the higher NPV. **State your
assumption** in the explanation. Full NPV tables (25 points on each past midterm) come in
[Capital budgeting](/ch/capital-budgeting/project-valuation/).
:::

::: recap
- \(\NPV = \sum_{t=0}^{T} CF_t/(1+r)^t\): discount every cash flow, then add. It equals the DCF value.
- Accept projects with NPV > 0. Among mutually exclusive projects, choose the highest NPV. NPV is the value created
  today.
- AI example at 5%: A = $98.2M, B = $140.8M, so choose B. B wins at every \(r > 0\) because it defers investment.
- Scaling, additivity and splitting by time let you value pieces separately and add them.
- NPV depends on the discount rate, and therefore on the risk of the cash flows.
:::
