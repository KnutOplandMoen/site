---
title: 'Equity Dilution: Pre-Money, Post-Money and the Cap Table'
summary: 'How issuing new shares changes everyone''s ownership: price per share, new shares, post-money valuation, and how to track founders and investors through several funding rounds.'
slides: 'L7 s.39–41; L20 s.22'
minutes: 20
---
::: motivation
Every time a start-up raises equity it issues **new shares**, and every existing owner ends up with a smaller
percentage of the company. Founders often say they have been "diluted" as if they had lost something. Have they? After
three rounds, how much of the company do the founders still own? How much does the seed investor own? These are the
questions behind the lecture's $8M exercise, and the exam can ask them with dollars or with share counts. This section
gives you one method that works for both.
:::

## Slicing the pie into more pieces

Start with the lecture's simplest example (L7 s.39). You and a friend found a company and create **1,000 shares**,
500 each. You then raise money by issuing **200 new shares** to an investor.

| Holder | Shares before | % before | Shares after | % after |
|---|---:|---:|---:|---:|
| You | 500 | 50.0% | 500 | 41.67% |
| Your friend | 500 | 50.0% | 500 | 41.67% |
| Investor | — | — | 200 | 16.67% |
| **Total** | **1,000** | **100%** | **1,200** | **100%** |

Nobody's share *count* changed, but each founder's *percentage* fell from 50% to 500/1,200 = 41.67%. "We have now
sliced the pie into more pieces." The slide's pie rounds these to 42% / 42% / 16%.

::: definition Equity dilution
**Equity dilution** is the reduction in existing owners' percentage ownership that happens when the firm issues new
shares (L7 s.39).
:::

Dilution of your *percentage* is not the same as a loss of *wealth*. The investor paid for the 200 shares, so the
pie itself got bigger. You own a smaller slice of a bigger pie. Whether you are worse off depends on the **price**
at which the new shares were sold. That is why the rest of this section is about valuation and price per share.

<div data-q="startups-dilution-01"></div>

## From valuations to shares

A funding round is usually negotiated as "**$I** at a **pre-money** valuation of **$V**". Everything else follows.

::: formula One funding round
With \(N_{\text{old}}\) shares outstanding before the round, pre-money valuation \(V_{\text{pre}}\) and new
money \(I\):
\[ \text{Post-money} = V_{\text{pre}} + I \]
\[ \text{Price per share} = \frac{V_{\text{pre}}}{N_{\text{old}}} \qquad \text{New shares} = \frac{I}{\text{Price per share}} \]
\[ \text{New investor's stake} = \frac{N_{\text{new}}}{N_{\text{old}} + N_{\text{new}}} = \frac{I}{\text{Post-money}} \]
\[ \text{Each old holder's new stake} = \text{old stake} \times \frac{V_{\text{pre}}}{\text{Post-money}} \]
- **Pre-money**: the value of the equity just before the round, excluding the new cash.
- **Post-money**: the value just after the round, including the new cash.
- Valuations are dollar values of the **whole firm's equity**, not of one holder's stake.
:::

**Why the share and dollar versions agree.** The new investor pays the same price per share as the old shares are
worth, \(V_{\text{pre}}/N_{\text{old}}\). Its share count is therefore in the same proportion to the old shares as its
money is to the pre-money value: \(N_{\text{new}}/N_{\text{old}} = I/V_{\text{pre}}\). Hence
\(N_{\text{new}}/(N_{\text{old}}+N_{\text{new}}) = I/(V_{\text{pre}}+I)\). You can work with either shares or
dollars and get the same percentages.

:::: example The lecture's Case 1 in shares (L7 s.40)
The founders own **10M shares**. They raise **$8M** at a **$10M** pre-money valuation. Find the price per share,
the number of new shares, the post-money valuation and the ownership split.

::: solution
- Price per share = 10 / 10M = **$1.00**.
- New shares = 8 / 1.00 = **8M**, so there are 18M shares in total.
- Post-money = 10 + 8 = **$18M**. Check: 18M shares × $1.00 = $18M.
- Investor: 8M / 18M = 8/18 = **44.4%**. Founders: 10M / 18M = **55.6%**.

Value check: the founders' 55.6% of $18M is **$10M**, exactly the pre-money value. At a fair price, issuing shares
does not change the *value* of the founders' stake on the day of the round. The investor brings $8M and receives
shares worth $8M. The founders' percentage falls, but their wealth does not.
:::
::::

<div data-q="startups-dilution-04"></div>

### Going backwards: implied valuations

Term sheets often state the stake and the amount instead of the valuation. Strava's term sheet, for example, gives
the investor 39.19% for $4.595M. Invert the formula:
\[ \text{Post-money} = \frac{I}{\text{stake}} \qquad\qquad \text{Pre-money} = \text{Post-money} - I \]
For Strava: post-money = 4.595 / 0.3919 = **$11.72M**, and pre-money = 11.72 − 4.595 = **$7.13M**.

## Several rounds: the cap table

A **capitalization (cap) table** lists who owns how many shares after each round. In every round, all holders who
were there before, founders *and* earlier investors, are scaled by the same factor \(V_{\text{pre}}/\text{Post}\).

::: formula Ownership after several rounds
\[ \text{Founders' final stake} = \prod_{k=1}^{K} \frac{V_{\text{pre},k}}{\text{Post}_k} \]
\[ \text{Round-}j\text{ investor's final stake} = \frac{I_j}{\text{Post}_j} \times \prod_{k>j} \frac{V_{\text{pre},k}}{\text{Post}_k} \]
Each round's pre-money value is the value of the **whole firm** just before that round, including the shares of
earlier investors.
:::

:::: example Three rounds with clean numbers
The founders hold **4M shares**. The company raises:

| Round | New money | Pre-money |
|---|---:|---:|
| Seed | $1M | $4M |
| Series A | $6M | $15M |
| Series B | $15M | $35M |

Build the cap table and find everyone's final stake.

::: solution
Work round by round. The price = pre-money ÷ shares outstanding *before* the round.

| Round | Shares before | Price | New shares | Shares after | Post-money |
|---|---:|---:|---:|---:|---:|
| Seed | 4M | 4/4M = $1.00 | 1M | 5M | $5M |
| Series A | 5M | 15/5M = $3.00 | 2M | 7M | $21M |
| Series B | 7M | 35/7M = $5.00 | 3M | 10M | $50M |

Final cap table (10M shares, post-money $50M):

| Holder | Shares | Stake | Value at $5.00 |
|---|---:|---:|---:|
| Founders | 4M | 40% | $20M |
| Seed investor | 1M | 10% | $5M |
| Series A | 2M | 20% | $10M |
| Series B | 3M | 30% | $15M |

Check with the product formula: \( \tfrac{4}{5}\times\tfrac{15}{21}\times\tfrac{35}{50} = 0.8\times0.7143\times0.7 = 0.40\).

The founders' **percentage** fell from 100% to 40%, but their stake's **value** rose from $4M to $20M because each
round was priced higher than the last ($1 → $3 → $5). The seed investor's $1M is now worth $5M, a 5× multiple.
:::
::::

<div data-widget="startups-cap-table" data-title="Cap table across funding rounds"></div>

The widget starts at the lecture's staged plan ($2M at $10M pre, then $6M at $20M pre). Add a third round, or set a
later pre-money value below the previous post-money value to see a down round.

<div data-q="startups-dilution-22"></div>

## The 35.9% puzzle, solved with a cap table

The final-review slide (L20 s.22) explains the staged case of the $8M exercise in words. Here is the same reasoning
as a cap table.

:::: example Staged financing: $2M at $10M pre, then $6M at $20M pre (L20 s.22)
The founders hold 10M shares. How much equity have they given up in total, and how much does each investor own?

::: solution
| Step | Price per share | New shares | Total shares | Founders | Stage-1 investor | Stage-2 investor |
|---|---:|---:|---:|---:|---:|---:|
| Start | — | — | 10M | 100% | — | — |
| Stage 1 ($2M at $10M pre) | 10/10M = $1.00 | 2M | 12M | 83.3% | 16.7% | — |
| Stage 2 ($6M at $20M pre) | 20/12M = $1.667 | 3.6M | 15.6M | **64.1%** | **12.8%** | **23.1%** |

The L20 argument in dollars: the stage-1 investor's 16.7% stake is worth 16.7% × $20M = **$3.33M** just before
stage 2. After stage 2 the firm is worth $26M, so that stake is 3.33/26 = **12.8%**. The founders have given up
12.8% + 23.1% = **35.9%** in total.
:::
::::

::: note Slide rounding
L20 writes the stage-1 stake as "16.6%" and gets 16.6% × 20 = 3.32 and 3.32/26 = 12.8%. The exact stake is 2/12 =
16.67%, so the stake is worth $3.33M. The final answers (12.8%, 23.1%, 35.9%, 64.1%) are the same either way.
:::

<div data-q="startups-dilution-09"></div>

## Down rounds, anti-dilution and option pools

If a later round is priced **below** the previous round's price per share, it is a **down round** (an industry term;
the lecture says "if future shares are issued cheaper", L7 s.55). In the
three-round example above, suppose Series B had been priced at a $14M pre-money value instead of $35M. With 7M shares
outstanding, the price would be 14/7M = **$2.00**, below Series A's $3.00. Series A investors paid $3.00 for shares
now valued at $2.00.

Two terms from the sample term sheet in section 6.2 decide who bears the extra dilution. Anti-dilution protects
investors in a down round. The option pool shifts dilution onto the founders in any round:

- **Anti-dilution**: if future shares are issued more cheaply, the protected investor's share count is **adjusted
  up**. The extra shares come mostly out of the founders' percentage, so in a down round the founders are diluted
  *twice*: once by the new shares and once by the anti-dilution adjustment.
- **Option pool**: term sheets often require a pool of shares for future employees, set as a percentage of the
  **post-money fully diluted** shares (e.g. Strava's 7.5%). Because the pool is created *before* the investor comes
  in, its dilution falls on the existing holders, mainly the founders, not on the new investor.

::: note Beyond the course
Anti-dilution formulas (full ratchet, weighted average), "option-pool shuffle" calculations and SAFE or convertible-note
conversion terms are standard in practice, but the lecture only defines them. You should be able to say *who* bears
the dilution, not compute these adjustments.
:::

## Planning a round: working backwards from a target

Founders often start from what they are willing to give up. Two useful rearrangements of the formulas:

- **Minimum pre-money for a target stake.** To keep at least a fraction \(f\) after raising \(I\):
  \( \frac{V_{\text{pre}}}{V_{\text{pre}}+I} \ge f \iff V_{\text{pre}} \ge \frac{f}{1-f}\,I\).
  Example: to keep 60% after raising $5M, you need \(V_{\text{pre}} \ge 1.5 \times 5 = \$7.5\text{M}\).
- **Maximum raise for a given pre-money.** To give up at most a fraction \(\alpha\):
  \( \frac{I}{V_{\text{pre}}+I} \le \alpha \iff I \le \frac{\alpha}{1-\alpha}\,V_{\text{pre}}\).
  Example: at $18M pre-money and at most 25% given up, \(I \le \tfrac{1}{3}\times 18 = \$6\text{M}\).

::: pitfall Common traps
- **Dividing by pre-money.** $8M at $10M pre-money is 8/**18**, not 8/10.
- **Price per share from the wrong share count.** Price = pre-money ÷ shares outstanding **before** the round, not
  after.
- **Forgetting that earlier investors are diluted too.** In round 2, the seed investor's stake shrinks by the same
  factor as the founders'. Never add the percentages from different rounds.
- **Confusing percentage dilution with value dilution.** At a fair price, a round leaves the existing owners' stake
  *value* unchanged (it equals the pre-money value). Founders are hurt only when shares are sold *cheaply* (a low
  valuation or a down round).
- **Treating a later round's pre-money as the founders' stake.** It is the value of the whole firm, including all
  earlier investors.
:::

::: exam
Expect a short multi-part numerical problem in the style of the $8M exercise: post-money values, the founders' final
stake, the total equity given up, possibly the earlier investor's diluted stake, and possibly share counts (price
per share, new shares). Write the formula, then the numbers: \(\text{Post} = \text{Pre} + I\), stake \(= I/\text{Post}\),
and a product of \(\text{Pre}/\text{Post}\) terms for several rounds. Partial credit goes to clear setup.
:::

::: recap
- **Dilution** = existing holders' percentage falls when new shares are issued. It is not necessarily a loss of value.
- \(\text{Post} = \text{Pre} + I\); new investor's stake \(= I/\text{Post}\); price per share \(= \text{Pre}/N_{\text{old}}\);
  new shares \(= I/\text{price}\).
- Over several rounds, everyone already in is scaled by \(\text{Pre}_k/\text{Post}_k\). Founders keep
  \(\prod_k \text{Pre}_k/\text{Post}_k\).
- L20 staged example: 10/12 × 20/26 = **64.1%** kept, 35.9% given up = 12.8% (diluted stage-1 investor) + 23.1% (stage 2).
- Down rounds plus anti-dilution and option pools push the dilution onto the founders.
:::
