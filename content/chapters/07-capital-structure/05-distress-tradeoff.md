---
title: 'Financial Distress, Credit Ratings and the Tradeoff Theory'
summary: 'Why firms do not borrow 100% despite the tax shield: the costs of financial distress, how markets price default risk (ratings, CDS), and the optimal capital structure of the tradeoff theory.'
slides: 'L9 s.39–41, 50; L10 s.9–12; L20 s.19'
minutes: 20
---
::: motivation
If interest tax shields were the whole story, every firm would finance itself almost entirely with debt. None does. The average US non-financial firm sits near 15% debt, and Lehman shows what happens at 30-to-1. In 2025–26 the hyperscalers (Meta, Amazon, Oracle, Alphabet), SpaceX and CoreWeave borrowed at record pace to fund AI data centers (L10 s.11). By the time of the lecture, the market was charging Oracle about 2.9% per year just to insure its debt against default (L10 s.12). The question on L9 s.39 is "In practice, is there a limit to how much debt a firm should issue?" The professor's answer: "Yes! You don't want to go bankrupt!"
:::

## The costs of financial distress

MM assume that financial distress is costless: if the firm cannot pay, ownership simply passes to the creditors and the pie stays the same size. In reality, distress **shrinks the pie** (L9 s.39):

::: definition Costs of financial distress
- **Direct costs**: legal, administrative and advisory fees of bankruptcy and restructuring. They are typically about **3–10% of pre-bankruptcy asset value**.
- **Indirect costs**: spillovers onto the business, which are hard to measure but "likely very significant":
  - customers leave (who buys a car or a service contract from a firm that may not be around?);
  - key employees leave, and suppliers tighten their terms;
  - the brand loses value;
  - assets are **fire-sold** below their value;
  - managers have bad incentives to **gamble for resurrection**.

(Also often cited, though not on the slide: management distraction.)
:::

These costs matter even if the firm never formally defaults. The *threat* of distress lowers the value of the firm's cash flows, and investors anticipate it. In the words of L9 s.39: "beyond some point, a firm will have a higher cost of capital (WACC) to compensate investors for bankruptcy risk."

:::: example Gambling for resurrection
A distressed firm owes $100M due next year. Its assets are worth $90M, so if it is liquidated, the shareholders get nothing. Management can instead switch to a risky strategy that will be worth either $140M or $20M next year with equal probability. Is the strategy good for the firm? Is it good for the shareholders? (Ignore discounting.)

::: solution
- **For the firm:** expected value \(= 0.5 \times 140 + 0.5 \times 20 = 80 < 90\). The gamble **destroys** $10M of value.
- **For the shareholders:** today their claim is worth about 0. With the gamble, they get \(140 - 100 = 40\) in the good state and 0 in the bad state (limited liability), for an expected payoff of **20**. They love it.
- **For the creditors:** they get 100 or 20, an expected 60, instead of 90 now.

Near default, shareholders capture the upside of risky bets while creditors bear the downside. That is why creditors demand higher rates, covenants and collateral from firms close to distress, and why the costs of this conflict land on the firm through its cost of capital.
:::
::::

::: note Beyond the course: debt overhang
A related idea that is not on the slides (the slides list only gambling for resurrection): near default, shareholders may **refuse to fund a good project**, because they would pay its full cost while much of its payoff would go to repaying the creditors. Textbooks call this underinvestment or debt overhang. It is not tested on this site.
:::

<div data-q="capital-structure-distress-tradeoff-06"></div>

## How markets measure default risk

### Credit ratings

Where can we see the market's view of distress risk? First, in **credit ratings** (L9 s.39, from Moody's, S&P and Fitch):

| Category | Moody's | S&P / Fitch |
|---|---|---|
| Highest grade | Aaa | AAA |
| Very high grade | Aa | AA |
| High grade | A | A |
| Good grade | Baa | BBB |
| *Speculative ("junk", high-yield)* | Ba | BB |
| Very speculative | B | B |
| Substantial risk | Caa | CCC |

The line between **BBB/Baa (investment grade)** and **BB/Ba (speculative grade, "junk")** matters a lot. Many institutional investors may only hold investment-grade bonds. A firm downgraded across that line becomes a **"fallen angel"** (the professor's annotation). Its cost of debt jumps. The Buffett case gives an example from May 2012: 10-year yields of 3.71% for BBB versus 6.26% for BB. Ratings depend heavily on **leverage and interest coverage** (EBIT/interest), so borrowing more lowers the rating and raises the rate on all new debt. This feedback loop is at the heart of the [Buffett / Media General case](/ch/cases/buffett/).

### Credit default swaps

Second, in **credit default swap (CDS) spreads** (L10 s.12).

::: definition Credit default swap (CDS)
A CDS is **insurance against a borrower's default**. The protection buyer pays the seller an annual premium, quoted in **basis points (bp) of the notional amount** and paid quarterly. If the reference company defaults, the seller compensates the buyer for the loss on the debt. The higher the market's perceived default risk, the higher the CDS spread.
\[ \text{Annual CDS cost} = \text{spread} \times \text{notional} \qquad (1\text{ bp} = 0.01\%) \]
:::

:::: example Insuring Oracle's debt (L10 s.12)
Oracle's 5-year CDS traded at about 290 bp. What does it cost per year, and per quarterly payment, to insure $10M of Oracle debt?

::: solution
\(290\text{ bp} = 2.90\%\). Annual cost \(= 0.029 \times \$10\text{M} = \$290{,}000\) per year for five years, paid as \(\$72{,}500\) per quarter.
:::
::::

At the time of the lecture (November 2026), CDS spreads were rising across the hyperscalers, and Oracle and SpaceX traded at levels typical of junk credits. The drivers named in the lecture:

- much more debt, plus off-balance-sheet leases and guarantees for data centers, relative to cash flow;
- data-center lenders afraid that tenants walk away through termination rights, delay clauses or force majeure.

Those lenders hedge their exposure to the sector by **buying the parent's CDS**, as credit insurers hit their limits. Leverage is not only about one firm's tax bill. It is about who bears the risk when an industry's bet goes wrong.

<div data-q="capital-structure-distress-tradeoff-02"></div>

## The tradeoff theory

Put the benefit and the cost of debt together (L9 s.40, L10 s.10):

::: formula Tradeoff theory of capital structure
\[ V_L = V_U + PV(\text{interest tax shields}) - PV(\text{costs of financial distress}) \]
- At low leverage, the tax benefit dominates: distress is unlikely, so expected distress costs are tiny.
- As leverage grows, the probability of distress, and so the expected distress costs, rise faster and faster.
- **Optimal capital structure**: the leverage where the **marginal** tax benefit of one more dollar of debt equals its **marginal** expected cost of distress. "Beyond this point, adding debt destroys value!!" (annotation on L10 s.10)
:::

<figure class="fig">
<svg viewBox="0 0 600 290" width="100%" style="max-width:600px" role="img" aria-label="Tradeoff theory: firm value versus leverage. MM line is flat at V_U; tax-shield-only line rises linearly; with distress costs the value is hump-shaped with an interior optimum">
  <line x1="70" y1="250" x2="570" y2="250" class="axis" />
  <line x1="70" y1="250" x2="70" y2="20" class="axis" />
  <text x="320" y="282" text-anchor="middle">Leverage (D/V)</text>
  <text x="22" y="135" text-anchor="middle" transform="rotate(-90 22 135)">Firm value V</text>
  <line x1="70" y1="180" x2="560" y2="180" class="s2" />
  <line x1="70" y1="180" x2="560" y2="40" class="s4 dash" />
  <path d="M70 180 C 200 140, 300 110, 400 106 C 460 104, 520 125, 560 150" class="s1" />
  <line x1="398" y1="106" x2="398" y2="250" class="s3 dash" />
  <text x="398" y="266" text-anchor="middle">optimal leverage</text>
  <text x="62" y="184" text-anchor="end">V_U</text>
  <line x1="90" y1="26" x2="120" y2="26" class="s2" />
  <text x="128" y="30">V_L according to MM = V_U (no taxes)</text>
  <line x1="90" y1="46" x2="120" y2="46" class="s4 dash" />
  <text x="128" y="50">V_L with tax shield only</text>
  <line x1="90" y1="66" x2="120" y2="66" class="s1" />
  <text x="128" y="70">V_L with tax shield and distress costs</text>
  <text x="250" y="162" text-anchor="middle" font-size="11">↕ PV(tax shields)</text>
  <text x="500" y="95" text-anchor="middle" font-size="11">↕ PV(distress costs)</text>
</svg>
<figcaption>The tradeoff theory (after L9 s.40). The vertical distance from the flat MM line to the dashed line is the PV of the tax shields. The distance from the dashed line down to the green curve is the PV of the expected distress costs. Value peaks at an interior leverage.</figcaption>
</figure>

:::: example Finding the optimum from a table
A firm worth \(V_U = \$500\)M unlevered estimates (in $M):

| Debt \(D\) | 0 | 100 | 200 | 300 |
|---|---:|---:|---:|---:|
| PV(tax shields) | 0 | 25 | 50 | 75 |
| PV(distress costs) | 0 | 2 | 15 | 45 |

Which debt level maximizes firm value?

::: solution
\(V_L = 500 + PV(\text{ITS}) - PV(\text{distress})\) = 500, 523, **535**, 530. The optimum is \(D = 200\).

Marginal view:
- from 100 to 200, debt adds 25 of tax shields and 13 of distress costs, a net gain of 12;
- from 200 to 300, it adds 25 of tax shields but 30 of distress costs, a net loss of 5.

Stop where the marginal benefit no longer covers the marginal cost.
:::
::::

### The same story through the cost of capital

You can also see the tradeoff in discount rates. Lenders and shareholders of a highly levered firm demand compensation for distress risk, so beyond some leverage \(r_D\) and \(r_E\) climb steeply. Suppose a firm faces these market rates (tax rate 25%):

| \(D/V\) | 0% | 20% | 40% | 60% |
|---|---:|---:|---:|---:|
| \(r_D\) | — | 5.0% | 6.0% | 9.0% |
| \(r_E\) | 10.0% | 11.2% | 12.8% | 18.0% |
| **WACC** | **10.00%** | **9.71%** | **9.48%** | **11.25%** |

For example, at 40%: \(0.4 \times 6\% \times 0.75 + 0.6 \times 12.8\% = 1.80\% + 7.68\% = 9.48\%\). For given cash flows, the lowest WACC gives the highest value. Here that is at 40%. This is how the Buffett case works: compute the WACC at several target leverage ratios, using a cost of debt consistent with the rating each ratio implies.

The catch is that the rating and the cost of debt depend on each other. Ratings are set largely by **interest coverage**, EBIT / interest. So you assume a rating, take its yield as \(r_D\), compute the WACC and the firm value \(V\), then the debt \(D = (D/V) \times V\), the interest \(r_D \times D\) and the coverage. If the coverage falls in a different rating band than the one you assumed, switch to that band's yield and recompute until the two agree. Assuming too good a rating makes high leverage look cheaper than it is.

<div data-q="capital-structure-distress-tradeoff-08"></div>

## Back to the evidence

The tradeoff theory explains the industry pattern from [Section 1](../leverage-and-risk/):

- **Utilities, telecom, REITs** (40–50% debt): stable, predictable cash flows mean a low probability of distress. Tangible, redeployable assets mean low losses in distress (real estate keeps its value in a fire sale). Steady taxable profits mean the tax shield is reliably used. So the optimum is at high leverage.
- **Software, biotech, semiconductors** (2–11% debt): volatile or cyclical cash flows mean a higher probability of distress. Intangible assets (people, code, patents, growth options) lose much of their value when the firm is in trouble, so distress is costly. Growth firms often have little taxable income. So the optimum is at low leverage.

The CFO survey fits too. About 81% of firms have a target debt ratio, which implies they believe in an interior optimum. They cite **financial flexibility** and **credit ratings** (about 60% each) above the tax advantage (about 45%), and those are exactly distress-side considerations.

::: note Not covered: the pecking order theory
L20 s.19 mentions the **pecking order theory**, in which firms use internal funds first, then debt, and issue equity last, because of information asymmetry. It explicitly says it is "not covered in class" (more in 15.402). It will not be tested. For this course, the explanation of optimal leverage is the tradeoff theory.
:::

::: pitfall Common mistakes
- **"The WACC includes distress costs."** No. The WACC formula captures the tax benefit only (L20 s.20). Distress shows up only if you use higher \(r_D\) and \(r_E\) at high leverage, or subtract \(PV(\text{distress})\) explicitly.
- **"Distress costs = default."** Indirect costs (lost customers, fire sales, gambling for resurrection) start well **before** any bankruptcy filing.
- **"BBB is junk."** BBB/Baa is the *lowest investment grade*. Junk starts at BB/Ba.
- **"A higher CDS spread means a cheaper bond to insure."** The opposite: a higher spread means higher perceived default risk and more expensive protection.
:::

::: exam How this is tested
Mostly conceptual True/False and short explanations:

- why firms do not use 100% debt;
- what the tradeoff theory predicts for different industries;
- direct vs indirect distress costs;
- investment grade vs junk;
- what a CDS spread means.

Short numerics:

- the annual CDS cost (spread × notional);
- picking the value-maximizing leverage from a table;
- the WACC at several leverage ratios with rating-dependent yields (Buffett-style).
:::

::: recap
- Financial distress is costly. Direct costs are about 3–10% of asset value. Indirect costs (customers, employees, suppliers, fire sales, gambling for resurrection) are larger and start before default.
- Credit ratings: BBB/Baa and above is investment grade, BB/Ba and below is junk. "Fallen angels" cross the line, and lower ratings mean a higher \(r_D\).
- A CDS is default insurance. Its annual cost is spread × notional (290 bp on $10M = $290,000 per year).
- Tradeoff theory: \(V_L = V_U + PV(\text{ITS}) - PV(\text{distress})\). The optimum is where the marginal tax benefit equals the marginal distress cost, and value falls beyond it.
- Stable, tangible, profitable firms have high optimal leverage. Volatile, intangible, growth firms have low optimal leverage. Pecking order: not covered.
:::
