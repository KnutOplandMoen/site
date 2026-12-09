---
title: 'Why Hedge? Frictions, Deadweight Costs and Undiversified Stakeholders'
summary: 'Fair insurance has zero NPV in perfect markets; hedging creates value only by avoiding deadweight costs or lowering what undiversified stakeholders charge.'
slides: 'L16 s.3–15, s.49; L20 s.33'
minutes: 35
---
::: motivation
Southwest Airlines hedged its jet fuel years in advance. When oil passed $90 a barrel in 2007 its rivals' costs
jumped and Southwest's did not. The treasurer's comment was telling: "We're not sure what to root for." Was the hedge
a smart *bet* on oil, or did it create value in a deeper sense? Every CFO faces a version of this question: should we
insure the plant, lock in fuel prices, hedge the yen? Answering it takes the two big ideas from the second half of the
course, **diversification/CAPM** and **Modigliani–Miller**, plus one new word: **friction**.
:::

## Risk management is not risk minimization

Start with the vocabulary the lecture uses (L16 s.6).

::: definition Risk management vs. hedging
- **Risk management ≠ minimizing risk.** A firm with no risk earns no reward. Good risk management means *choosing*
  risks. Keep and manage the **strategic risks** the firm is good at bearing (an airline bets on its routes and
  service; a drug company bets on its pipeline). **Offload** the undesirable risks it has no edge in bearing (the
  price of jet fuel, the yen–dollar rate, a fire).
- **Hedging** reduces or eliminates a source of risk by taking an **offsetting position** in another asset, one that
  gains when the original exposure loses.
- Hedging reduces the risk of loss, **but it also reduces some or all of the potential upside** of the original
  position. If fuel prices *fall*, Southwest's hedge loses money and its rivals enjoy cheap fuel that Southwest does
  not get.
:::

So hedging is not free money. It is a trade: you give up the good outcomes to remove the bad ones. Whether that
trade is worth making is the topic of this whole section.

Which risks do firms worry about? In a global survey of about 1,100 risk managers (Bodnar et al., 2018; L16 s.7), the
share of firms reporting a *material* exposure was:

| Risk area | Share of firms facing "material risk" |
|---|---:|
| Interest rate | 71% |
| Foreign exchange (FX) | 63% |
| Credit | 56% |
| Geopolitical | 33% |
| Commodity | 31% |
| Energy | 26% |

Interest-rate and currency risk top the list. The [next section](/ch/risk-management/tools/) shows how firms manage
each one.

<div data-q="risk-management-why-hedge-01"></div>

## The benchmark: is fire insurance a good deal?

To find out when hedging creates value, the lecture starts where Modigliani–Miller started: **perfect capital
markets**. That means no taxes, no transaction costs, no distress costs, and everyone has the same information. If
hedging cannot create value there, then any value it creates in reality must come from a violation of those
assumptions.

### Step 1: Fair insurance has zero NPV

The example (L16 s.8) is a factory.

- Rebuilding the factory after a fire costs **$10M**.
- The chance of a fire this year is **10%**.
- An insurance policy pays **$10M** if there is a fire, for a **$1M** premium paid upfront.

The NPV of buying the policy is the premium you pay plus the expected payout you receive:

\[ \NPV(\text{insurance}) = -\$1\text{M} + (10\% \times \$10\text{M} + 90\% \times \$0) = -\$1\text{M} + \$1\text{M} = 0 \]

For the insurer it is the same calculation with the signs flipped, so its NPV is also zero. A premium equal to the
expected payout is called **actuarially fair**.

::: formula Fair premium and NPV of insurance (L16 s.8)
\[ \text{Fair premium} = \E[\text{payout}] = p \times \text{Payout} \]
\[ \NPV(\text{insurance}) = -\text{Premium} + p \times \text{Payout} \]
- \(p\): probability of the insured event over the policy period; Payout: amount paid if it happens.
- The course ignores the time value of money here (premium today and payout within the year are treated as
  comparable). The fire risk is firm-specific, so no risk premium enters the discount rate either.
- **Loading** = Premium − fair premium. Real-world premiums are higher than fair because of administrative costs,
  **adverse selection** (firms that know they are risky are the keenest buyers) and **moral hazard** (insured firms
  take less care).
:::

<div data-q="risk-management-why-hedge-05"></div>

### Step 2: Shareholder value with and without insurance

Zero NPV for the contract alone suggests the answer, but the lecture checks it from the shareholders' side (L16 s.9).
Add two facts:

- The plant is worth **$15M** to shareholders. Rebuilding costs $10M, so rebuilding after a fire is a positive-NPV
  project worth **$15M − $10M = $5M**.
- Without insurance, the firm raises the $10M from new investors after a fire. Markets are perfect, so it raises the
  money at a fair price: new investors put in $10M and receive a stake worth $10M.

:::: example Fire insurance under perfect markets (L16 s.9)
Compute the old shareholders' value in each state, with and without insurance.

::: solution
**Without insurance.**
- No fire (90%): the plant is intact, so shareholders have **$15M**.
- Fire (10%): rebuild for $10M, financed by $10M of new money. New investors get a $10M stake in the $15M plant.
  Old shareholders keep \(\$15\text{M} - \$10\text{M} + \$10\text{M} - \$10\text{M} = \$5\text{M}\).

\[ \E[\text{value}] = 0.9 \times \$15\text{M} + 0.1 \times \$5\text{M} = \$13.5\text{M} + \$0.5\text{M} = \$14\text{M} \]

**With insurance** (the $1M premium is paid in both states).
- No fire: \(\$15\text{M} - \$1\text{M} = \$14\text{M}\).
- Fire: \(\$15\text{M} - \$1\text{M} + \$10\text{M payout} - \$10\text{M rebuild} = \$14\text{M}\).

\[ \E[\text{value}] = 0.9 \times \$14\text{M} + 0.1 \times \$14\text{M} = \$14\text{M} \]

| Shareholders' value | No fire (90%) | Fire (10%) | Expected |
|---|---:|---:|---:|
| Without insurance | $15M | $5M | **$14M** |
| With insurance | $14M | $14M | **$14M** |

**Interpretation.** Insurance takes $1M away in the good state and gives $9M back (net) in the bad state. It
**redistributes** value across states and makes the outcome certain, but the expected value is $14M either way.
*Hedging redistributes risk but does not change firm value*, just as MM says that slicing cash flows into debt and
equity does not change firm value.
:::
::::

### Step 3: Why can we just compare expected values?

A natural objection (the lecture raises it, L16 s.9): *shouldn't risk-averse shareholders still prefer the certain
$14M to a gamble between $15M and $5M?* The answer comes from diversification and the CAPM (L16 s.10):

1. Fire risk is **firm-specific**. Whether this plant burns has nothing to do with the market.
2. Shareholders can **diversify it away very cheaply**. Across many stocks, firm-specific shocks average out.
3. So shareholders are **not compensated** for bearing it. In the CAPM only systematic risk earns a premium, so the
   fire does not change the discount rate.

The lecture opens with this CAPM recap (L16 s.3): covariance with the market, not total variance, is what sets the
discount rate, and firms do think this way. In a survey, firms with higher betas report higher costs of capital
(Gormsen & Huber, 2022).

::: intuition Shareholders already own the "insurance"
A diversified investor holds this factory as a tiny slice of a portfolio of hundreds of firms. In any given year a
few of those firms have a fire and most do not, so the portfolio is already insured by the law of averages. Paying a
fair premium for the firm to insure itself buys the investor nothing they did not already have. That is why
**diversified shareholders are indifferent to firm-specific risk: only the expected payoff ($14M) matters**, and
hedging that risk does not raise firm value.
:::

This is the **MM benchmark for risk management**. Like a change in capital structure, a fairly priced hedge is a
purely financial transaction: it reshuffles cash flows between the firm and the insurer (or derivative counterparty)
and has zero NPV for both.

<div data-q="risk-management-why-hedge-09"></div>

::: pitfall "Hedging reduces risk, so the discount rate falls, so value rises"
That chain is wrong for firm-specific risk. Hedging a fire, a lawsuit, or one exporter's currency exposure lowers the
*total* volatility of the stock but not its **beta**, so the cost of capital does not change. (The CAPM chapter's
lesson: [variance is not the right measure of risk](/ch/capm/capm-sml/); covariance with the market is.) Lower
idiosyncratic volatility is not rewarded by well-diversified shareholders (L20 s.33).
:::

## When hedging creates value: deadweight costs

The lecture's turning point (L16 s.10) is: *even with diversification, why would shareholders still benefit from their
firm managing risk?* The answer follows Stulz (1996), L16 s.11:

> To create value, risk management must **increase the size of the pie**. Shuffling cash flows between us and the
> counterparty does not.

The pie gets bigger only when there are **frictions or market imperfections**, that is, violations of MM. Risk
management can then translate into:

1. **Lower expected costs of financial distress.** Bankruptcy costs and the indirect costs of being near default
   (lost customers, fire sales, management distraction; see
   [capital structure](/ch/capital-structure/distress-tradeoff/)).
2. **Less costly outside financing and fewer missed investments.** The cash is there when good projects need it.
3. **Lower taxes**, for example through smoother taxable income.

These are **deadweight costs**: value that is lost to *everyone*, not transferred from one party to another. And here
is the key line from L16 s.12: **deadweight costs cannot be diversified away.** Holding a thousand stocks does not get
back the value destroyed when a firm is forced to pass up a good project. A fire is a transfer of risk. A forgone
positive-NPV rebuild is a loss.

The flip side is just as important: **risk-management programs that are not justified by frictions are a waste of
money**, exactly like capital-structure changes that are not justified by taxes or distress costs (L16 s.11).

### The underinvestment example (Froot, Scharfstein and Stein, 1993)

Now add one friction to the fire example: **asymmetric information**. Investors know less than managers. A firm that
tries to raise cash right after a big loss looks risky, so raising money is very costly or even impossible (L16 s.12).

:::: example Insurance when the firm can't raise funds after a fire (L16 s.12)
Same plant ($15M), same rebuild cost ($10M), same fair premium ($1M), same 10% fire probability. But raising $10M
after a fire is now **impossible**. What is insurance worth to shareholders?

::: solution
**Without insurance.** With no money to rebuild, the fire state is worth **$0**: the plant is gone and the $5M NPV of
rebuilding is lost.

\[ \E[\text{value}] = 0.9 \times \$15\text{M} + 0.1 \times \$0 = \$13.5\text{M} \]

**With insurance.** Nothing changes. The payout funds the rebuild, so the value is $14M in both states and
\(\E = \$14\text{M}\).

| Shareholders' value | No fire (90%) | Fire (10%) | Expected |
|---|---:|---:|---:|
| Without insurance, perfect markets | $15M | $5M | $14M |
| Without insurance, can't raise funds | $15M | **$0 (no rebuild)** | **$13.5M** |
| With insurance | $14M | $14M | $14M |

\[ \text{Value of insuring} = \$14\text{M} - \$13.5\text{M} = +\$0.5\text{M} = 10\% \times \$5\text{M} \]

**Interpretation.** The $0.5M is the probability of the bad state times the deadweight cost the friction would
cause there (the lost $5M NPV of the rebuild). Insurance creates value because it **keeps cash in the firm in the bad
state, so the good project still gets funded** (L20 s.33). Notice that the insurance contract itself is still exactly
fair. The value comes entirely from avoiding the friction.
:::
::::

<figure class="fig">
<svg viewBox="0 0 660 280" width="100%" role="img" aria-label="Bar chart of shareholder value by state for three cases">
  <line class="grid" x1="60" x2="650" y1="41" y2="41"/>
  <line class="grid" x1="60" x2="650" y1="98" y2="98"/>
  <line class="grid" x1="60" x2="650" y1="154" y2="154"/>
  <line class="axis" x1="60" x2="650" y1="210" y2="210"/>
  <line class="axis" x1="60" x2="60" y1="30" y2="210"/>
  <text x="52" y="214" text-anchor="end">$0</text>
  <text x="52" y="158" text-anchor="end">$5M</text>
  <text x="52" y="102" text-anchor="end">$10M</text>
  <text x="52" y="45" text-anchor="end">$15M</text>
  <rect class="f3" x="90" y="41" width="42" height="169"/>
  <rect class="f4" x="140" y="154" width="42" height="56"/>
  <text x="111" y="35" text-anchor="middle">15</text>
  <text x="161" y="148" text-anchor="middle">5</text>
  <line class="s1 dash" x1="80" x2="195" y1="52" y2="52"/>
  <rect class="f3" x="290" y="41" width="42" height="169"/>
  <rect class="f4" x="340" y="208" width="42" height="2"/>
  <text x="311" y="35" text-anchor="middle">15</text>
  <text x="361" y="202" text-anchor="middle">0</text>
  <line class="s1 dash" x1="280" x2="395" y1="58" y2="58"/>
  <rect class="f3" x="490" y="52" width="42" height="158"/>
  <rect class="f4" x="540" y="52" width="42" height="158"/>
  <text x="511" y="46" text-anchor="middle">14</text>
  <text x="561" y="46" text-anchor="middle">14</text>
  <line class="s1 dash" x1="480" x2="595" y1="52" y2="52"/>
  <text x="136" y="232" text-anchor="middle">No insurance,</text>
  <text x="136" y="248" text-anchor="middle">perfect markets: E = $14M</text>
  <text x="336" y="232" text-anchor="middle">No insurance,</text>
  <text x="336" y="248" text-anchor="middle">can't raise funds: E = $13.5M</text>
  <text x="536" y="232" text-anchor="middle">With fair insurance:</text>
  <text x="536" y="248" text-anchor="middle">E = $14M</text>
  <rect class="f3" x="200" y="262" width="12" height="10"/>
  <text x="217" y="271">No fire (90%)</text>
  <rect class="f4" x="320" y="262" width="12" height="10"/>
  <text x="337" y="271">Fire (10%)</text>
  <line class="s1 dash" x1="420" x2="448" y1="267" y2="267"/>
  <text x="453" y="271">Expected value</text>
</svg>
<figcaption>Shareholders' value (in $M) by state in the lecture example (L16 s.9 and s.12). Under perfect markets, fair
insurance flattens the bars without changing the expected value (dashed line): $14M either way. When the firm can't
raise funds after a fire (middle case), the fire state drops to $0 and the expected value to $13.5M; insurance then
raises it to $14M.</figcaption>
</figure>

This gives the general recipe that every exam variant uses.

::: formula Value of hedging with frictions
\[ \begin{aligned} \text{Value of hedging} &= \E[V_\text{hedged}] - \E[V_\text{unhedged}] \\
   &= \underbrace{\textstyle\sum_s p_s \times \text{Deadweight cost}_s}_{\text{expected deadweight cost avoided}}
   \;-\; \underbrace{(\text{Premium} - \E[\text{payout}])}_{\text{loading}} \end{aligned} \]
- Under perfect markets the first term is 0, so the value of a fair hedge is 0 and a loaded hedge has *negative* value.
- In the fire example: \(0.1 \times \$5\text{M} - 0 = \$0.5\text{M}\).
- **Maximum premium** the firm should pay (**derived, not on the slides**: it follows in one step from the
  state table; don't memorize it, rebuild it from the table): insured, shareholders get \(V - \text{Premium}\) in every state, so buy as long as
  \(V - \text{Premium} \ge \E[V_\text{unhedged}]\), i.e. Premium \(\le V - \E[V_\text{unhedged}]\). With the
  plant example: \(\$15\text{M} - \$13.5\text{M} = \$1.5\text{M}\), the fair premium ($1M) plus the expected
  deadweight cost avoided ($0.5M).
:::

<div data-q="risk-management-why-hedge-14"></div>

### Costly (not impossible) outside finance: a threshold

The slide says raising cash after a loss may be "very costly, *or even* outright impossible." The costly case teaches
something extra. **Derived (not on the slides):** the slides only work out the "impossible" case; everything below
follows from the same state-by-state table, which is how you should solve such questions.

:::: example New money is expensive (derived extension of L16 s.12)
Same plant. After a fire the firm *can* raise $10M, but because investors fear the worst, the new investors demand a
stake worth **$13M** in exchange for their $10M. That is a $3M deadweight financing cost. What is fair insurance worth?
What if investors would only put up the $10M in exchange for the **entire** rebuilt plant (a stake worth $15M)?

::: solution
**$13M stake.** Rebuilding still makes sense for old shareholders: they end up with
\(\$15\text{M} - \$13\text{M} = \$2\text{M} > \$0\) (the value if they don't rebuild).
\[ \E[V_\text{unhedged}] = 0.9 \times 15 + 0.1 \times 2 = \$13.7\text{M}
   \quad\Rightarrow\quad \text{Value of insuring} = 14 - 13.7 = \$0.3\text{M} = 10\% \times \$3\text{M} \]

**$15M stake (the whole plant).** Now the financing cost ($5M) eats the entire rebuild NPV ($5M). Old shareholders are
left with \(15 - 15 = \$0\) whether or not they rebuild, exactly as in the "impossible" case.
\[ \E[V_\text{unhedged}] = 0.9 \times 15 + 0.1 \times 0 = \$13.5\text{M}
   \quad\Rightarrow\quad \text{Value of insuring} = \$0.5\text{M} \]
Investors cannot be promised more than the whole firm, so any harsher terms simply mean that funding is unavailable:
the lecture's "can't raise funds" case.

**The threshold.** The deadweight cost in the fire state is the *smaller* of (a) the extra cost of outside money and
(b) the NPV of the project you would give up:
\[ \text{Deadweight cost} = \min(\text{financing cost},\ \text{NPV of rebuild}) = \min(c,\ \$5\text{M}) \]
Once financing is so costly that the project is abandoned, extra financing costs no longer matter. The value of
insurance is capped at \(p \times \$5\text{M} = \$0.5\text{M}\).
:::
::::

<div data-q="risk-management-why-hedge-17"></div>

The widget below lets you redo the lecture's table with your own numbers. Set the financing friction to zero to
recover the MM result. Raise it to see the threshold at the rebuild NPV.

<div data-widget="risk-management-fire" data-title="Fire insurance: shareholder value by state"></div>

### Financial distress: the same logic with debt

The first channel on L16 s.11 works the same way. Financial distress costs (legal fees, lost customers, fire sales)
are deadweight costs incurred only in bad states, so a hedge that keeps the firm out of those states creates value
equal to the **expected distress cost avoided**.

:::: example Hedging to avoid distress (new)
Next year a firm's assets will be worth $200M (probability 60%) or $90M (40%). It owes $120M of debt due next year. If
assets fall short of the debt, the firm defaults and loses an extra **$25M** to distress costs. A zero-NPV hedge
(like the fairly priced fire insurance: it only moves value across states) would make next year's asset value certain
without changing its expected value. Ignore discounting. How much value does hedging create for the firm
(debt + equity)?

::: solution
Expected asset value: \(0.6 \times 200 + 0.4 \times 90 = 120 + 36 = \$156\text{M}\).

**Unhedged.** Default happens in the bad state (90 < 120), costing $25M with probability 40%:
\[ \E[V_\text{unhedged}] = 156 - 0.4 \times 25 = 156 - 10 = \$146\text{M} \]
**Hedged.** Assets are worth $156M for sure. That exceeds the $120M of debt, so there is no default and no distress
cost: \(V = \$156\text{M}\).

\[ \text{Value of hedging} = 156 - 146 = \$10\text{M} = 0.4 \times \$25\text{M} \]

**Check the logic.** If the debt were only $50M, even the bad state (90) could repay it, distress would never happen,
and hedging would create **no** value. Same risk, no friction, no gain. The friction is what matters, not the risk.
(Who captures the $10M? Ex ante, lenders price expected distress costs into the interest rate, so shareholders bear
them, which is why the lecture frames hedging as lowering the *expected* cost of distress.)
:::
::::

The second widget shows the same idea with a whole distribution of outcomes instead of two states. Hedging squeezes the
distribution toward its mean and away from the danger zone. The bell-shaped (normal) distribution, the threshold \(K\)
and the cost \(D\) are illustrative assumptions, not part of the lecture. Nothing in the course asks you to compute
with them. Use the widget to see the logic: hedging pays only when it reduces the chance of hitting a friction by more
than it costs.

<div data-widget="risk-management-threshold" data-title="Hedging and the friction threshold: distribution of next year's cash"></div>

### Taxes (verbal only)

L16 s.11 lists "lower taxes (e.g., smoother taxable income)" as a third channel, without a calculation. The idea is
that tax systems often hit volatile income harder than steady income. A loss year produces no refund (or only a
delayed one), while a profit year is taxed in full, and higher brackets may apply at high income. Smoothing income
then lowers *expected* taxes. Taxes are a deadweight cost from the firm's investors' point of view, so lower expected
taxes are a bigger pie.

::: note Beyond the course
The formal version is the "convexity of the tax schedule" argument (if taxes are a convex function of income, Jensen's
inequality makes expected taxes on volatile income higher than taxes on its mean). The course mentions the tax channel
only verbally, so no tax-convexity calculations are asked here.
:::

## Who can't diversify firm-specific risk?

The deadweight-cost argument is about the firm's *cash flows*. The lecture's second argument (L16 s.13–15) is about
**people**. Go back to the plant: if it burns and isn't rebuilt, *who can't diversify that loss away?* Diversified
shareholders can. But many people tied to the firm cannot.

| Stakeholder | What they can't diversify | Without hedging, they… | How hedging helps |
|---|---|---|---|
| **Employees** | One job; skills specific to this firm | Ask for higher wages, or join a safer firm | More job security → smaller wage premium |
| **Management team** | Career, reputation, pay and stock compensation tied to one firm | Ask for higher pay; **pass on risky but positive-NPV projects** | Pay reflects effort, not (bad) luck → cheaper to motivate, better investment choices |
| **Key suppliers & customers** | Investments tied to this relationship (a dedicated production line, a product built around your parts) | Ask for better terms, or refuse to invest in the relationship | Confidence the firm will be around → better terms, more commitment |
| **Large, undiversified shareholder** | A big share of their wealth in one firm (founder, family, PE fund) | Require a higher return; resist risky growth | Less concentrated risk → lower required return |

::: intuition Why diversified shareholders care too
These stakeholders **charge the firm for bearing firm-specific risk**, through higher wages, higher executive pay,
worse supplier terms, or a higher required return. Hedging lowers the risk, so it lowers the charge. The savings
flow to *all* shareholders, including the diversified ones who never cared about the risk itself. **Hedging creates
value even for diversified shareholders** (L16 s.15).
:::

Why is this a friction? In a frictionless world employees and suppliers could hedge their own exposure (insure their
human capital, diversify their relationship-specific investments) and would charge no premium (L20 s.33, "Without
frictions" row). In reality you cannot sell shares in your own career or diversify a production line built for one
customer.

<div data-q="risk-management-why-hedge-22"></div>

:::: example Pricing the stakeholder channel (new)
A manufacturer's workers demand a wage premium of $0.4M per year because they fear plant closures after bad years. A
hedging program would cut that premium to $0.1M per year. The program's fees (its cost above fair value) are $0.2M
per year. Treat all amounts as perpetuities discounted at 10%. Does hedging create value, and how much?

::: solution
Annual saving in the wage premium: \(0.4 - 0.1 = \$0.3\text{M}\). Net of the program's cost:
\(0.3 - 0.2 = \$0.1\text{M}\) per year.
\[ \PV = \frac{\$0.1\text{M}}{0.10} = \$1.0\text{M} \]
Yes: hedging is worth $1.0M to shareholders, but only because the friction (undiversifiable worker risk) is bigger than
the program's cost. If the premium fell by less than $0.2M a year, the program would destroy value.
:::
::::

Two more points from L16 s.49 complete the picture. Hedging may "provide management with peace of mind and the
opportunity to focus on long-term development plans without worrying about price dynamics" (the managerial channel
again). And, circled in the lecture: **not hedging = accepting exposure to the volatility of the underlying asset your
firm is exposed to, on top of all the other risks it faces.** Leaving an exposure unhedged is a choice to keep a bet
on the table, not a neutral default.

## Putting it together: the review-slide table (L20 s.33)

The final-review deck condenses the section into one table. If you can rebuild it from memory, you are ready for the
conceptual questions.

| | **1. Avoid deadweight costs** | **2. Lower what undiversified stakeholders charge** |
|---|---|---|
| **Without frictions (MM)** | The firm raises $10M at a fair price after the fire → insurance adds **$0**; lower idiosyncratic risk is not rewarded by diversified shareholders | Stakeholders hedge their own exposure → they bear no firm-specific risk and charge no premium |
| **With frictions** | Costly or unavailable outside financing; distress costs | Stakeholders cannot diversify human capital, relationship-specific investments, incentive pay, concentrated ownership |
| **How hedging creates value** | Keeps cash in the firm in bad states, so good projects still get funded | Lowers the premium they charge in wages, executive pay, contract terms, required return |
| **Fire example** | Cannot raise $10M → insurance adds **+$0.5M** | Plant workers, managers, a dedicated supplier, the founding family |

**Key principle:** the value of risk management depends on frictions. With frictions, it is valuable even for
well-diversified shareholders who bear no firm-specific risk in their portfolios. Or, in the slide's banner:
*hedging protects what diversification cannot: the firm's cash flows and its undiversified stakeholders.*

::: pitfall Traps the exam punishes
- **"Diversified shareholders always benefit from hedging."** False under MM. They benefit only if hedging avoids a
  deadweight cost or lowers a stakeholder charge.
- **"Shareholders are risk-averse, so they want the firm insured."** Their risk aversion is about *systematic* risk.
  Firm-specific risk is diversified away in their portfolios.
- **Forgetting the premium in both states.** With insurance, subtract the premium in the no-fire state *and* the fire
  state.
- **Counting the payout as a gain.** Under fair pricing the payout just returns, in expectation, the premium you paid.
  The *gain* from hedging is only the deadweight cost avoided (minus any loading).
- **Overstating the deadweight cost.** If outside finance is merely costly, the loss is the financing cost, capped at
  the NPV of the project you would otherwise abandon.
- **Judging a hedge by its ex-post payoff.** A hedge that "lost money" because prices moved favourably did its job: it
  removed the exposure. Judge it by whether the friction it addressed was worth more than its cost.
:::

::: exam How this shows up
- **T/F with explanation** is the main format: fair premium = expected payout (True, ignoring TVM); hedging reduces
  downside *and* upside (True); diversified shareholders always gain from hedging (False under MM); deadweight costs can
  be diversified (False).
- **Numeric:** the fire table with new numbers: expected value with/without insurance under perfect markets (equal),
  then with a financing friction (value of insuring = probability × lost NPV), possibly with a premium above fair or a
  merely costly external financing. Write the state-by-state table. It earns partial credit and prevents sign errors.
- **Explain:** "When does hedging create value?" Name both columns of L20 s.33 and give one example of each.
:::

::: recap
- Risk management ≠ risk minimization: keep strategic risks, offload undesirable ones. Hedging = offsetting position;
  it cuts losses **and** upside.
- Under perfect markets, a fairly priced hedge has **zero NPV** and leaves firm value unchanged ($14M with or without
  insurance): it redistributes value across states. Firm-specific risk is diversifiable and not priced.
- Hedging creates value only through **frictions**: avoiding **deadweight costs** (distress, costly or unavailable
  outside finance → underinvestment, taxes), which cannot be diversified away.
- **Value of hedging = expected deadweight cost avoided − loading.** Fire example: \(10\% \times \$5\text{M} =
  +\$0.5\text{M}\).
- Undiversified **stakeholders** (employees, managers, suppliers/customers, large shareholders) charge for firm-specific
  risk. Hedging lowers the charge, which creates value even for diversified shareholders.
:::
