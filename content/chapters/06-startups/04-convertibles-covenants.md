---
title: 'Convertible Preferred Stock and Covenants'
summary: 'How VCs use convertible preferred stock to get debt-like protection with equity-like upside, what a liquidation preference does, and how covenants shift control to the VC when the firm performs poorly.'
slides: 'L7 s.45–51, 54; L20 s.21'
minutes: 18
---
::: motivation
Suppose a VC invests $4M in your start-up for 40% of the shares, and a year later the company is sold for only $6M.
With plain common stock, the VC would get 40% × $6M = $2.4M and lose $1.6M of its $4M while you collected $3.6M. No
VC will accept that, given asymmetric information: you know more about how likely a bad outcome is. But a pure loan
does not work either. A start-up with negative cash flows cannot pay interest, and a lender gets none of the upside
if you become the next Google. The VC's answer is a **hybrid security**, which is used in about **95% of US VC
deals**, plus a set of **covenants** that give it control when things go wrong.
:::

## Convertible preferred: debt before, equity after

::: definition Convertible preferred stock
A security that **resembles a debt instrument but can be converted into common stock at a pre-specified rate**
(L7 s.46). Before conversion it ranks ahead of common stock and carries a preferred dividend. At conversion it becomes
ordinary common stock.
:::

Earlier, unpriced financing works the same way: on the Y Combinator sample term sheet, existing SAFEs and convertible
notes convert into a "shadow series" of the new preferred at the priced round (L7 s.54).

<div data-q="startups-convertibles-covenants-27"></div>

The lecture's picture is a Boston Duck Tour boat, a vehicle that is a truck on land and a boat in the water. The
security behaves like debt in bad states and like equity in good states. Its life cycle has three phases (L7 s.47):

| Phase | What happens | Why it matters |
|---|---|---|
| **Before conversion** (debt-like features dominate) | **Senior to common stock in liquidation**; **cumulative dividend** with priority over common; **veto rights** | The VC is protected and has control while uncertainty is greatest |
| **Conversion** | Triggered by a liquidity event, e.g. an **IPO or M&A**, an **IPO price above 3× the previous round's price**, or a **sales target**. The conversion price can depend on performance (reaching a target). | The good state has arrived, and the VC swaps protection for a share of the upside |
| **After conversion** (equity-like) | Ordinary **common stock**; liquidation priority and special voting rights **fall away**; a **vesting period** before investors can exit | The founders regain control of a successful firm |

"Dividends accumulate, added to equity ownership at conversion ('liquidation preference')" (L7 s.46). In words: a
cumulative dividend that the start-up does not pay in cash is not lost. It accumulates, and the accumulated amount is
**added to the VC's equity ownership when the preferred converts**. No cash has to leave the firm while its cash flows
are low, which is why the lecture lists "no required repayment up front" as an advantage for the entrepreneur (L7 s.48).
The course does not compute how many extra shares this produces; know the mechanism.

<div data-q="startups-convertibles-covenants-02"></div>

### Who gains what?

The lecture's title for slide 48 is "Convertibles reduce investor risk and interest payments".

| Advantages for the VC | Advantages for the entrepreneur | Risks |
|---|---|---|
| **Control rights when uncertainty is greatest** | **Regains control when the firm is successful** | **Pressure to obtain very large liquidity events** |
| **Downside protection** (senior claim) | **Gives up less equity up front** | The entrepreneur bears **a large fraction of the residual risk** |
| **Shares in the upside** (e.g. IPO) | **High-powered incentives** | |
| | **No required repayment up front**, when cash flows are low (dividends accumulate) | |

Why does the entrepreneur give up *less* equity? Because the VC's money is protected on the downside, the VC will
accept a smaller ownership percentage, which means a higher valuation, for the same investment. The entrepreneur
"pays" with the preference instead of with shares. The cost is that the founders now hold the riskiest claim: in a
mediocre exit the preferred is paid first and the common gets little. That is the "large fraction of the residual
risk", and it pushes founders, and VCs, toward big exits.

## Liquidation preference: the definition and one simple payoff

::: definition 1× non-participating liquidation preference
The sample Y Combinator term sheet (L7 s.54) has a "**1× non-participating**" liquidation preference, and a sale or
merger counts as a liquidation. The Strava case spells out what non-participating means: the preferred holder "may
choose … either the stated liquidation preference or convert to common stock, but not benefit from both" (Strava term
sheet, footnote 1). So in a sale the preferred holder takes **the larger of**:

1. its **preference**: 1× its investment, paid ahead of common (up to whatever the firm is sold for); or
2. what it would get by **converting** to common: its as-converted percentage × the sale value.
:::

The lecture computes no payoffs; it uses the term as vocabulary. One direct application of the definition shows why
the preferred is "a truck on land and a boat in the water":

:::: example A $4M investment for 40%, 1× non-participating (direct application of the definition)
A VC invests **$4M** for convertible preferred equal to **40%** of the shares if converted. The founders hold the
other 60% as common stock. There is no debt. What does the VC take if the firm is sold for $6M, and if it is sold for
$50M?

::: solution
- **$6M sale:** preference \(= \$4\text{M}\); converting gives \(0.4 \times 6 = \$2.4\text{M}\). The VC takes its
  $4M preference, like a debt claim, and the founders get $2M (instead of $3.6M if the VC held plain common).
- **$50M sale:** preference \(= \$4\text{M}\); converting gives \(0.4 \times 50 = \$20\text{M}\). The VC converts and
  takes $20M, like an ordinary 40% shareholder; the founders get $30M.

The VC never gets both: that is what "non-participating" means.
:::
::::

<div data-q="startups-convertibles-covenants-05"></div>

:::: note Beyond the course: liquidation-preference payoff calculations
Everything in this box goes past the lecture, which defines these terms but never computes payoffs. It is here for
intuition only and is **not tested** on this site.

- **Switch point.** In the example the VC converts once \(0.4V > 4\), i.e. above a $10M sale. In general the
  payoff is \(\max\big(\min(V, I),\, sV\big)\) for an investment \(I\) and as-converted stake \(s\).
- **Participating preferred.** A participating holder takes its 1× back *and then also* its pro-rata share of what is
  left (a "double dip"): at a $20M sale, 4 + 0.4 × 16 = $10.4M instead of $8M. Term sheets often **cap**
  participation; Strava's charter text caps preference plus participation at 2× in a deemed liquidation.
- **Debt comes first.** Any bank debt is repaid before the preferred, which moves the switch point up.

<figure class="fig">
<svg viewBox="0 0 640 270" width="100%" role="img" aria-label="Payoff of 1x non-participating preferred vs plain common">
  <line x1="60" y1="230" x2="620" y2="230" class="axis"/>
  <line x1="60" y1="230" x2="60" y2="20" class="axis"/>
  <line x1="60" y1="176.7" x2="620" y2="176.7" class="grid"/>
  <line x1="60" y1="123.3" x2="620" y2="123.3" class="grid"/>
  <line x1="60" y1="70" x2="620" y2="70" class="grid"/>
  <text x="52" y="234" text-anchor="end" font-size="11">0</text>
  <text x="52" y="181" text-anchor="end" font-size="11">4</text>
  <text x="52" y="127" text-anchor="end" font-size="11">8</text>
  <text x="52" y="74" text-anchor="end" font-size="11">12</text>
  <text x="60" y="248" text-anchor="middle" font-size="11">0</text>
  <text x="153.3" y="248" text-anchor="middle" font-size="11">5</text>
  <text x="246.7" y="248" text-anchor="middle" font-size="11">10</text>
  <text x="340" y="248" text-anchor="middle" font-size="11">15</text>
  <text x="433.3" y="248" text-anchor="middle" font-size="11">20</text>
  <text x="526.7" y="248" text-anchor="middle" font-size="11">25</text>
  <text x="620" y="248" text-anchor="middle" font-size="11">30</text>
  <text x="340" y="266" text-anchor="middle" font-size="12">Sale value of the firm ($M)</text>
  <text x="16" y="125" text-anchor="middle" font-size="12" transform="rotate(-90 16 125)">VC payoff ($M)</text>
  <line x1="60" y1="230" x2="620" y2="70" class="s3 dash"/>
  <polyline points="60,230 134.7,176.7 246.7,176.7 620,70" class="s1" fill="none"/>
  <line x1="246.7" y1="176.7" x2="246.7" y2="230" class="muted dash"/>
  <text x="252" y="222" font-size="11">convert above $10M</text>
  <text x="72" y="160" font-size="12">preference: $4M back first</text>
  <text x="430" y="150" font-size="12">40% as-converted</text>
  <text x="236" y="216" text-anchor="end" font-size="11">plain 40% common</text>
  <text x="236" y="228" text-anchor="end" font-size="11">(dashed)</text>
</svg>
<figcaption>A 1× non-participating preferred (solid) pays the VC like debt for low sale values and like 40% of the common for high ones. The gap below $10M is the VC's downside protection, and it comes out of the founders' payoff.</figcaption>
</figure>
::::

### Cumulative or non-cumulative dividends?

The lecture's generic description (L7 s.46–47) has **cumulative** dividends. If a dividend is not paid, it
accumulates and is "added to equity ownership at conversion" (L7 s.46), so the VC still collects it. A
**non-cumulative** dividend is paid only "if and when declared" by the board. A year that is skipped is simply lost. Both kinds are used:
the Y Combinator sample has a 6% **non-cumulative** dividend (L7 s.54), and so does Strava (4%).

::: case Strava's preferred dividend
Strava's Series A preferred carries a 4% non-cumulative dividend on the $4.595M invested, which is 0.04 × 4,595,000 =
**$183,800 per year**, if declared. Case question 3 asks whether this makes the preferred worth more than 39.19% of
the common stock, and by how much. A first pass values the dividend as a perpetuity at the case's 16% discount rate:
\[ PV = \frac{183{,}800}{0.16} = \$1{,}148{,}750 \approx \$1.149\text{M} \]
That is an **upper bound**. The dividend is non-cumulative and paid only if declared, so any skipped year is lost.
A 5-year annuity gives about $0.602M. Both use only the perpetuity and annuity formulas from chapter 1. See the
[Strava case guide](/ch/cases/strava/) for the refinements.
:::

<div data-q="startups-convertibles-covenants-20"></div>

<div data-q="startups-convertibles-covenants-19"></div>

## Covenants: who controls the firm, and when

::: definition Covenants
**Contract provisions that establish the governance of the firm** (L7 s.50). They tell the entrepreneur what they
must do, what they may not do without the investor's approval, and what happens if targets are missed.
:::

| Type | Description | Effect |
|---|---|---|
| **Financial covenants** | Missing financial targets can change the **conversion ratio** of the preferred and the preferred **voting rights** | **Incentives for the entrepreneur** |
| **Negative covenants** | **Restrictions** on taking on debt or issuing new securities; asset purchases need investor approval | **Reduce the information and incentive asymmetry** for the VC |
| **Affirmative covenants** | Comply with the law; property rights and patents; disclosure rights, etc. | **Boilerplate** |

A memory aid: **financial** covenants are about *targets*, **negative** covenants are about things you *may not do*,
and **affirmative** covenants are things you *must do*.

How does a financial covenant bite? An illustration with plain share-count arithmetic (the lecture gives no numbers;
there is no special formula to learn): suppose the VC holds 3M preferred shares convertible 1-to-1 and the founders hold
7M common shares, so the VC owns 3/10 = 30% as converted. If a missed revenue target raises the conversion ratio to
1.2, the same preferred converts into 3.6M common shares, and the VC owns 3.6/10.6 = 34.0%. Missing the target costs
the founders about 4 percentage points of the company. That is the incentive.

<div data-q="startups-convertibles-covenants-09"></div>

### The evidence: VCs gain control when the firm does badly

Schoar (2000), reported in L7 s.51, measures the percentage of votes the VC controls depending on whether the firm met
its contractual milestones ("contingencies"):

| Rounds | Contingencies fulfilled | Contingencies failed | Change |
|---|---:|---:|---:|
| All rounds | 55.8% | 70.8% | +15.0 pp |
| First rounds | 44.4% | 64.8% | **+20.4 pp** |
| Later rounds | 65.1% | 76.1% | +11.0 pp |

The bottom line on L7 s.51 is: **the VC gets control when the firm performs poorly.** When milestones are missed, the
VC's voting share jumps by 15 percentage points on average. The jump is largest in **first rounds** (+20.4 pp),
where uncertainty and information asymmetry are greatest and the VC most needs to be able to step in. This is the
term sheet's goal from section 6.2 in data form: control to the VC in bad states, to the founder in good states.

::: pitfall Common traps
- **"Convertible preferred is just debt."** No. Before conversion it is senior to *common*, but it has no
  bankruptcy-enforced interest payments, and it converts to common to share in the upside.
- **"A 1× preference guarantees the VC its money back."** Only if the firm is sold for at least that much. The VC
  cannot get more than the sale value, and any real debt ranks ahead of preferred.
- **Mixing up covenant types.** "No new debt without investor approval" is **negative**. "Missing the revenue target
  changes the conversion ratio" is **financial**. "Maintain your patents and comply with the law" is **affirmative**
  (boilerplate).
- **Reading the Schoar table backwards.** VC control is *higher* when contingencies **fail**.
- **Cumulative vs non-cumulative.** Missed cumulative dividends are not lost: they accumulate and are added to the
  VC's equity ownership at conversion (L7 s.46). Missed non-cumulative dividends are gone.
:::

::: exam
This section is mostly **True/False and short-answer** material. Possible items: "Convertible preferred gives the VC
downside protection and upside participation" (true); "Convertibles mainly benefit the VC" (false: list the
entrepreneur's advantages); "Negative covenants require the firm to comply with the law" (false: that is affirmative);
"VCs gain control when firms perform well" (false). For the liquidation preference, know the definition (the larger
of the preference or the as-converted share, never both) and its intuition (debt-like in bad states, equity-like in
good ones). The lecture computes no payoffs, so switch points, participation and waterfalls are beyond the course.
:::

::: recap
- **Convertible preferred** (about 95% of US VC deals) is debt-like before conversion: **senior to common**,
  **cumulative dividends**, **veto rights**. It converts to **common** at an IPO, M&A or another target, and then
  priority and special votes fall away.
- The VC gets **control when uncertainty is greatest, downside protection and upside**. The entrepreneur **gives up less
  equity up front, regains control on success, and has no required repayment**. The risks are pressure for big exits
  and founders bearing the residual risk.
- **1× non-participating preference:** in a sale the VC takes the larger of its preference (1× its money, ahead of
  common) or its as-converted share, but not both (Strava footnote 1).
- **Cumulative dividends** accumulate and are added to the VC's equity ownership at conversion (L7 s.46).
- **Covenants:** financial (targets → conversion ratio and votes; incentives), negative (restrictions; reduce
  asymmetry), affirmative (boilerplate).
- **Schoar (2000):** VC voting control rises by about 15 pp when milestones are missed, and by about 20 pp in first rounds.
:::
