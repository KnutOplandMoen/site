---
title: 'The Term Sheet and Staged Financing'
summary: 'Why VC contracts exist (asymmetric information and objectives), the four key term-sheet elements, registration rights and other standard terms, and why raising money in stages leaves founders with more of the company, provided the firm succeeds.'
slides: 'L7 s.36–41, 44, 52–55; L20 s.21–22'
minutes: 22
---
::: motivation
A founder pitches to an investor, as on *Shark Tank*. The founder knows far more about the product, the team and
how hard the next year will be. The investor is putting real money into something it cannot fully check. The two also
want different things: the founder wants to build *their* company and keep control, while the VC wants a portfolio of
big winners and the right to step in when things go wrong. The **term sheet** is the contract that bridges these
gaps. Its first element, **staging**, is also where the chapter's main calculation lives: should you raise all the
money now, or in pieces as the firm proves itself?
:::

## Why a term sheet? Two asymmetries

The lecture (L7 s.37) names two problems that any start-up financing contract must solve.

::: definition Asymmetric information
The entrepreneur can judge the firm's value much more accurately than the VC. External information is scarce, the
assets are mostly intangible (ideas, code, people), and the inputs that matter, such as effort and talent, are hard
to measure.
:::

::: definition Asymmetric objectives
The two parties want different things:

| Entrepreneur | VC |
|---|---|
| Build a company, realize a vision | Build a portfolio of high-flyers, reputation |
| Financial returns | Financial returns |
| Management and **control** of the firm | **Control of the firm in bad states**; **exit rights** |
:::

The two problems feed each other. Because the VC cannot see everything, it wants protection if the founder turns out
to be wrong or does not work hard. Because the founder wants control, they resist giving the VC power when things go
*well*. A good term sheet gives the VC protection and control **in bad states** and leaves the founder in charge and
well rewarded **in good states**.

## The four key elements of a term sheet

Memorize this table (L7 s.38). It organizes the rest of the chapter.

| # | Element | Description | Objective |
|---|---|---|---|
| 1 | **Staged commitment of capital** | The VC provides capital in several rounds (seed, expansion, …) | Manage investment risk; control the firm's development; **less dilution for founders** |
| 2 | **Convertible security** | A debt-like security that can be converted into common stock, e.g. **convertible preferred** | Give control to the party with more expertise; incentives for the entrepreneur; divide cash-flow rights |
| 3 | **Covenants** | Contract provisions that set up the firm's governance | Control rights; incentives for the entrepreneur |
| 4 | **Registration rights** | Define the exit options of the VC and the entrepreneur | Liquidity for the VC and the entrepreneur |

This section covers elements 1 and 4. Elements 2 and 3 are in [section 6.4](/ch/startups/convertibles-covenants/).

<div data-q="startups-term-sheet-staging-01"></div>

## Pre-money and post-money in one minute

Staging is about *how much of the company* you give up, so we need two definitions. Section 6.3 develops the full
mechanics, including share counts and several rounds.

::: formula Pre-money, post-money and the investor's stake
\[ \text{Post-money} = \text{Pre-money} + I \]
\[ \text{Investor's stake} = \frac{I}{\text{Post-money}} \qquad\qquad \text{Existing owners keep} = \frac{\text{Pre-money}}{\text{Post-money}} \]
- **Pre-money valuation**: the value of the firm's equity *just before* the new money comes in.
- \(I\): the new money invested in this round.
- **Post-money valuation**: the value of the equity *just after* the round. It includes the new cash.
:::

The investor pays \(I\) and gets a fraction of a firm that is now worth pre-money + \(I\). If you raise $8M at a $10M
pre-money value, the firm is worth $18M afterwards and the investor owns 8/18 = 44.4%, **not** 8/10.

<div data-q="startups-term-sheet-staging-04"></div>

## Staging: raising $8M now, later, or in pieces

This is the lecture's in-class exercise (L7 s.40–41). It is solved on the final-review slide (L20 s.22), so know it
cold.

:::: example Raising $8M now versus later (L7 s.40–41, L20 s.22)
You will eventually need **$8M** for your project, but not all of it right away. Today the firm has **10M shares**,
all held by the founders, and its pre-money value is **$10M**. If the project goes well, the pre-money value will
rise to **$20M** later. Compare three plans:

- **Case 1 (now):** raise $8M now at a $10M pre-money valuation.
- **Case 2 (later):** raise $8M later at a $20M pre-money valuation.
- **Case 3 (staged):** raise $2M now at $10M pre-money, and $6M later at $20M pre-money.

For each case, find (a) the post-money valuation and (b) the founders' share after all the financing.

::: solution
**Case 1.** Post-money = 10 + 8 = **$18M**. The investor gets 8/18 = 44.4%, and the founders keep 10/18 = **55.6%**.

**Case 2.** Post-money = 20 + 8 = **$28M**. The investor gets 8/28 = 28.6%, and the founders keep 20/28 = **71.4%**.

**Case 3.** There are two rounds.
- Stage 1: post-money = 10 + 2 = **$12M**. The stage-1 investor gets 2/12 = 16.7%, and the founders keep 10/12 = 83.3%.
- Stage 2: post-money = 20 + 6 = **$26M**. The stage-2 investor gets 6/26 = 23.1%. Everyone who owned the firm before
  stage 2, the founders *and* the stage-1 investor, keeps 20/26 of what they had.
- Founders: \( \tfrac{10}{12} \times \tfrac{20}{26} = 0.833 \times 0.769 = \mathbf{64.1\%}\).

| | Case 1: all now | Case 2: all later | Case 3: staged |
|---|---:|---:|---:|
| Post-money | $18M | $28M | $12M, then $26M |
| Equity given up | 44.4% | 28.6% | 35.9% |
| **Founders keep** | **55.6%** | **71.4%** | **64.1%** |

The total given up in Case 3 is 100% − 64.1% = **35.9%**, *not* 16.7% + 23.1% = 39.8%. The stage-1 investor is
also diluted by stage 2: their 16.7% becomes 16.7% × 20/26 = 12.8%, and 12.8% + 23.1% = 35.9% (L20 s.22).
:::
::::

The final-review slide's takeaway is: **raising money later, or in stages, leads to less dilution of equity, *if you
think you'll be successful*.**

### Why staging helps: you sell shares at a higher price

Dilution is easiest to see per share. In Case 1 the investor pays 10/10M = **$1.00 per share**, and $8M buys 8M new
shares. In Case 2 the price is 20/10M = **$2.00 per share**, so $8M buys only 4M shares. The founders still own 10M
shares, but there are fewer new shares diluting them.

Staging is a mix. You sell a few shares cheaply now ($2M at $1.00 = 2M shares). Once the firm has proved itself,
you sell the rest at a higher price: 20/12M shares = $1.67 per share, so $6M buys 3.6M shares. The founders end with
10M of 15.6M shares, or 64.1%.

::: intuition When does staging beat raising everything now?
Staging is better than raising all the money now exactly when the **later share price is higher than today's
price**. In valuation terms, the later pre-money value \(V_L\) must exceed the post-money value after stage 1:
\[ \text{Staging beats raising all now} \iff V_L > \text{Pre}_{\text{now}} + I_{\text{now}} \]
In the lecture's example, staging wins if \(V_L > 10 + 2 = \$12\text{M}\). The firm must be worth more just
before stage 2 than it was right after stage 1, so it has created value in between. At \(V_L = 12\) the founders
keep \(\tfrac{10}{12}\times\tfrac{12}{18} = 55.6\%\), exactly the same as Case 1.
:::

The "if" matters. Staging is a bet that the firm will be worth more later. If it is not, you must raise the remaining
money at a *lower* price.

:::: example When staging backfires (downside scenario)
Same plan as Case 3, but the project disappoints: when you return for the $6M, the pre-money value is only
**$9M** (assume the VC still invests). What share do the founders keep? Compare with Case 1.

::: solution
Stage 1 is unchanged: the founders keep 10/12. Stage 2: post-money = 9 + 6 = $15M, so existing owners keep 9/15.
\[ \text{Founders} = \frac{10}{12} \times \frac{9}{15} = 0.8333 \times 0.6 = 50.0\% \]
That is **worse** than the 55.6% from raising all $8M now. The share price fell from $1.00 to 9/12M = $0.75, below
today's price, so the founders sold the second batch of shares cheaply. In the worst case the VC uses its **right to
abandon** and the founders get no second round at all.
:::
::::

<div data-q="startups-term-sheet-staging-08"></div>

Use the widget to see the whole trade-off. Slide the amount raised now from $0 ("all later") to the full need ("all
now"). Then lower the later valuation and watch the break-even line.

<div data-widget="startups-staging" data-title="Staging calculator: raise now, later, or in stages"></div>

### Advantages and risks of staging

The lecture's verdict (L7 s.44): **staging of capital commitments provides control and optionality.**

| Advantages for the VC | Advantages for the entrepreneur | Risks of staging |
|---|---|---|
| Tighter control of the start-up and its money | Option to bring in new investors later | Large transaction costs (every round is a new negotiation) |
| **Right to abandon** as new information arrives | **Higher valuations at later stages → less dilution** | Financing that is too tight can slow growth |

<div data-q="startups-term-sheet-staging-31"></div>

For the VC, staging is a **real option**. Each round is a decision point: if the milestones are met, invest more; if
not, stop and lose only the money already invested. This is how a VC copes with asymmetric information. Rather than
trust the founder's forecast, it releases money step by step as the forecast proves true. Staging also disciplines
the founder: running out of cash before the next milestone is a strong incentive to hit it.

::: note Same pre-money value with and without stage 1?
The exercise assumes the later pre-money value is $20M in both Case 2 and Case 3. This is a modelling simplification:
the $2M raised in stage 1 is "used up" getting the firm to the next milestone. Follow the course convention and take
the pre-money value given for each round as the value of the **whole** firm just before that round, including any
earlier investors' shares.
:::

## Registration rights: the exit options

The fourth term-sheet element (L7 s.53) answers the question every VC asks: *how do I get my money out?* Registration
rights are in about **85% of contracts**. They are rarely used, but they are a credible threat.

| Right | What it allows | Effect |
|---|---|---|
| **Redemption** | Investors can sell their stock back to the firm at par plus dividends. Minority shareholders can force a liquidation. | **Exit option if the firm performs poorly** |
| **Piggy-back registration** | When the firm registers shares (e.g. for an IPO), investors can include their own shares. The firm usually pays the registration costs. | **Liquidity if the firm is successful** |

The two rights cover both tails. Redemption is a way out of a "living dead" firm that will never go public.
Piggy-back registration lets the VC sell its shares in the good outcome.

<div data-q="startups-term-sheet-staging-12"></div>

## Reading a real term sheet (Y Combinator example)

The lecture's "bonus" slides (L7 s.54–55) annotate a standard Series A term sheet from Y Combinator. You will not be
asked to compute with these terms, but you should recognize each one and say what it does.

| Term | What the sample says | Plain-English meaning |
|---|---|---|
| Investment amount | $[ ]M from the lead investor plus $[ ]M from others | How much the investors put in |
| Convertibles | Existing convertible notes and SAFEs convert into a "shadow series" of the new preferred | Earlier bridge financing turns into preferred-like equity at the priced round |
| **Valuation** | $[ ]M **post-money**, including an **option pool** of [ ]% of fully diluted shares | Sets the investors' ownership. The option pool forces the company to set aside shares for future employees *now*. |
| **Liquidation preference** | **1× non-participating**. A sale or merger counts as a liquidation. | In a sale, investors get either their money back or their as-converted share, whichever is larger (section 6.4) |
| Dividends | 6% **noncumulative**, if and when declared | A dividend to investors before conversion; missed years are lost |
| Conversion | At the holder's option; automatic at an IPO; ratio 1:1 | Preferred eventually becomes common stock |
| Voting rights | Preferred majority must approve new senior securities, buybacks, dividends, a sale, … | Many investor rights before conversion |
| **Drag-along** | Holders must join a sale approved by the board and majority | Can **force minority holders to join a sale** |
| **Anti-dilution** | Broad-based weighted average | If future shares are sold **more cheaply**, the investor's share count is **adjusted up** |
| **Board** | Lead investor names 1 director; common holders name 2 | **Board seats are critical for control** |
| **Vesting** | 4-year monthly vesting with a 1-year cliff | Founders and employees get less if they leave early |
| **No-shop** | 30 days | The company cannot use the term sheet to start a bidding war |

::: note Beyond the course
"Non-participating vs participating" preferences, option-pool sizing and anti-dilution formulas all have their own
arithmetic in practice. The lecture only defines them. Section 6.4 gives one direct application of the
liquidation-preference definition; payoff calculations, participation and the anti-dilution and option-pool formulas
are not tested. The same goes for vesting schedules: in market usage a "1-year cliff" means nothing vests in the
first year, but the slide only names the schedule, and no vesting arithmetic is tested.
:::

::: case Strava's Series A term sheet
In **Case 2 (Strava)**, the Series A investors (led by Sigma Partners) put in $4.595M of Series A preferred for
**39.19%** of the fully diluted shares, which implies a post-money value of about 4.595/0.3919 = **$11.7M**. The term
sheet includes a 4% non-cumulative dividend, a 1× liquidation preference (non-participating, per the term sheet's
footnote), broad-based weighted-average anti-dilution, drag-along, and a five-seat board with one Sigma seat. The case asks whether the founders should accept.
See the [Strava case guide](/ch/cases/strava/) for the full analysis.
:::

::: pitfall Common traps
- **"Raising everything up front minimizes dilution."** Only if the firm's value will *not* rise. If you expect
  success, staging or waiting leaves you with more of the firm.
- **"Staging always reduces dilution."** No. If the later pre-money value is below today's post-money value (the
  share price falls), staging *increases* dilution, and the VC may not fund the next round at all.
- **Adding the stage percentages.** 16.7% + 23.1% = 39.8% is wrong because the stage-1 investor is diluted too.
  Multiply what the founders *keep*: \(\tfrac{10}{12}\times\tfrac{20}{26}\).
- **Dividing by pre-money.** $8M at $10M pre-money is 8/18 = 44.4%, not 8/10 = 80%.
- **Mixing up the four elements and their objectives.** Staging = risk management, control, less dilution.
  Convertible = allocate control and cash-flow rights. Covenants = governance. Registration rights = exit and liquidity.
:::

::: exam
- **Numerical:** a variant of the $8M exercise (different amounts or valuations), sometimes with share counts. You
  may be asked for the post-money values, the founders' final stake, the total equity given up, or what the stage-1
  investor ends up with.
- **True/False:** "Raising all capital at once always minimizes dilution" (false). "Staging gives the VC an option to
  abandon" (true). "Registration rights are rarely exercised and so have no value" (false: they are a credible exit
  threat).
- **Short answer:** name the four elements with their objectives, or the advantages and risks of staging.
:::

::: recap
- Term sheets exist because of **asymmetric information** (the founder knows more) and **asymmetric objectives**
  (the VC wants control in bad states and exit rights).
- Four elements: **staging, convertible security, covenants, registration rights**.
- Post-money = pre-money + \(I\); the investor gets \(I\)/post-money; existing owners keep pre/post.
- $8M example: founders keep **55.6%** (all now), **71.4%** (all later), **64.1%** (staged: \(\tfrac{10}{12}\times\tfrac{20}{26}\));
  total given up when staged = **35.9%**.
- Staging beats raising everything now only if the later pre-money value exceeds the stage-1 post-money value, that is,
  if the share price rises. It gives the VC control and a **right to abandon**, but it costs time and transaction
  costs.
- **Registration rights**: redemption (exit if the firm does badly) and piggy-back registration (liquidity if it does well).
:::
