---
title: 'Case 1: Tottenham Hotspur'
summary: 'Value a football club from cash-flow projections, decide whether its share price is fair, then judge a new stadium and a star striker using incremental cash flows.'
slides: 'Case 1 questions & guidelines; L2–L3 (cash flows, NPV rule); L4 s.32–41 (Tesla mini-case)'
minutes: 25
---

::: motivation
Tottenham Hotspur plc is a listed company that owns a football club. Management faces
two big, expensive choices: build a **new, larger stadium**, and/or **sign a new star striker**. Before judging either
one, you need a baseline: what is the club worth *as it is*, and is its share price (£13.80 in the case) fair? This is
capital budgeting applied to a whole company. It is the same "forecast, add a terminal value, discount" logic as the
Tesla mini-case, plus one twist that makes football clubs unusual: **working capital is negative**.
:::

## The decision and the questions

The case (Case 1, discussed 9/28) asks a team to write about two pages with attached calculations. The questions are:

| # | Question | What it really tests |
|---|---|---|
| 1a | Assume the club stays in its current stadium with its current player strategy. Do an NPV analysis of the case's projections. What is Tottenham Hotspur plc worth? | Building FCF from projections; terminal value; discounting |
| 1b | At £13.80 per share, is Tottenham fairly valued? | EV → equity value → value per share; sensitivity |
| 2a | Build the stadium, don't sign the striker | Incremental cash flows of a big capex project |
| 2b | Sign the striker, don't build the stadium | Incremental cash flows with uncertainty (the striker may be injured) |
| 2c | Do both | **Interaction** between projects: the whole is not the sum of the parts |

The guidelines give a starting set of assumptions. You are encouraged to replace them with your own if you justify
them:

- discount rate **\(r = 10.25\%\)** per year;
- working capital **\(= -58\%\)** of total revenue;
- if healthy, the new striker raises revenue by **24% if the stadium is built**;
- **Equity value = PV(cash flows) + cash − debt**;
- no new debt; interest is ignored (the balance-sheet value of debt already contains the PV of the interest payments,
  and the guidelines tell you to treat interest as non-deductible for simplicity).

::: note About the numbers on this page
The case text and its appendix data are not in our course materials, only the questions and assumptions above.
Every number in the worked examples below (revenues, margins, capex, cash, debt, share count, stadium cost, transfer
fee, injury probability) is a **hypothetical illustration** of the method. It is not the case's data and not an
official answer.
:::

## Which course tools the case uses

| Tool | Where it is taught | Role in the case |
|---|---|---|
| Free cash flow \(= (1-\tau)\,EBITDA + \tau\,Dep - CapEx - \Delta WC\) | [Free cash flow](/ch/capital-budgeting/free-cash-flow/) | Turn projected revenues and costs into cash |
| Working capital and \(\Delta WC\) | [Working capital](/ch/capital-budgeting/working-capital/) | The −58% assumption: growth *releases* cash |
| Terminal value \(TV_N = FCF_{N+1}/(r-g)\) | [Valuing a business](/ch/npv/valuing-a-business/), [Perpetuities](/ch/npv/perpetuities/) | Value beyond the forecast horizon |
| Enterprise value → equity value → per share | [DCF valuation](/ch/stocks/dcf-valuation/) | Q1b: compare with £13.80 |
| Incremental cash flows, sunk costs, side effects | [Project valuation](/ch/capital-budgeting/project-valuation/), [NPV rule in practice](/ch/capital-budgeting/npv-rule-in-practice/) | Q2: stadium, striker, both |
| Mutually exclusive alternatives (pick the highest NPV) | [IRR](/ch/capital-budgeting/irr/) (why not IRR), [Capital budgeting in practice](/ch/capital-budgeting/in-practice/) | Q2: choose among a, b, c |

## Step 1: free cash flow when working capital is negative

A football club sells **prepaid tickets** (the guidelines: ticket sales are generally prepaid). It receives the cash
before it plays the games, so until the
matches happen it "owes" the fans the tickets. That debt to fans sits in current liabilities, which is why working
capital is **negative** (−58% of revenue in the case's assumption).

::: definition Negative working capital
If \(WC_t = w \times \text{Revenue}_t\) with \(w < 0\), then
\[ \Delta WC_t = w\,(\text{Revenue}_t - \text{Revenue}_{t-1}). \]
When revenue **grows**, \(\Delta WC_t < 0\). Subtracting a negative \(\Delta WC\) **adds** cash: fans finance the
growth. When revenue **falls**, the release reverses and the club must "repay" that financing.
:::

Example: revenue grows from £104M to £108M with \(w = -0.58\). Then
\(\Delta WC = -0.58 \times 4 = -2.32\), so FCF is **£2.32M higher** than it would be with zero working capital.

<div data-q="cases-tottenham-01"></div>

The cash-flow formula is the one from the capital-budgeting lectures:

::: formula Free cash flow (no interest, per the case guidelines)
\[ FCF_t = (1-\tau)\,EBITDA_t + \tau\,Dep_t - CapEx_t - \Delta WC_t \]
\(\tau\) = corporate tax rate, \(Dep_t\) = depreciation (a non-cash charge that only matters through its tax shield
\(\tau\,Dep_t\)), \(CapEx_t\) = capital expenditure, \(\Delta WC_t = WC_t - WC_{t-1}\). Cash flows are at year-end.
Interest is **not** subtracted: financing is handled at the end by subtracting debt.
:::

## Step 2: value the baseline (Q1a)

The suggested approach is to build a year-by-year statement for the baseline, add a terminal value ("remember the
perpetuity formula") and discount at 10.25%.

:::: example Hypothetical baseline valuation (£ millions)
Assume, **hypothetically**: last actual revenue £100M; forecast revenue 104, 108, 111, 114, 117 in years 1–5; EBITDA
margin 25%; depreciation = capex = £8M a year (a mature club that only maintains its assets); tax rate 30%; working
capital −58% of revenue; growth after year 5 of \(g = 2.5\%\) forever; \(r = 10.25\%\). Value the operations at
\(t=0\).

::: solution
| Year | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| Revenue | 104.00 | 108.00 | 111.00 | 114.00 | 117.00 |
| EBITDA (25%) | 26.00 | 27.00 | 27.75 | 28.50 | 29.25 |
| \((1-\tau)\,EBITDA\) | 18.20 | 18.90 | 19.43 | 19.95 | 20.48 |
| \(+\ \tau\,Dep\) | 2.40 | 2.40 | 2.40 | 2.40 | 2.40 |
| \(-\ CapEx\) | −8.00 | −8.00 | −8.00 | −8.00 | −8.00 |
| WC (−58% of revenue; \(WC_0 = -58\)) | −60.32 | −62.64 | −64.38 | −66.12 | −67.86 |
| \(-\ \Delta WC\) | +2.32 | +2.32 | +1.74 | +1.74 | +1.74 |
| **FCF** | **14.92** | **15.62** | **15.57** | **16.09** | **16.62** |

**Terminal value** at the end of year 5, on the year-6 cash flow:
\[ TV_5 = \frac{FCF_5\,(1+g)}{r-g} = \frac{16.615 \times 1.025}{0.1025 - 0.025} = 219.75. \]

**Discounting:** \(\sum_{t=1}^{5} FCF_t/1.1025^t = 59.09\) and \(TV_5/1.1025^5 = 134.91\), so the enterprise value is
\[ EV = 59.09 + 134.91 = \text{£}194.0\text{M}. \]

**Interpretation.** About 70% of the value comes from the terminal value. The long-run assumptions (\(g\), \(r\), the
steady-state margin) matter more than the five forecast years, which is typical of a going concern. Without the
working-capital releases (\(\Delta WC = 0\)), the same model gives about £172.3M: in this example the fans' prepayments
are worth more than £20M to the club.
:::
::::

<div data-q="cases-tottenham-03"></div>

::: pitfall The terminal value is at year 5, not year 0
\(FCF_6/(r-g)\) is a value **as of the end of year 5**. It must be discounted by \((1+r)^5\), not \((1+r)^6\), and not
left undiscounted. Also check that \(g\) is believable: a growth rate above the economy's long-run growth cannot last
forever, and \(g \ge r\) makes the formula meaningless.
:::

::: pitfall Working capital in the terminal value
The shortcut \(FCF_6 = FCF_5(1+g)\) assumes year 5 is already "steady state". With negative working capital, the
year-5 release reflects year-5 revenue growth. If revenue grows faster in year 5 than \(g\), the release is too large to
capitalise forever. Rebuild year 6 at the long-run growth rate when the two differ a lot. The Strava case makes the same
point much more dramatically.
:::

## Step 3: from enterprise value to the share price (Q1b)

The case gives the bridge explicitly: **Equity value = PV(cash flows) + cash − debt**. Divide by the number of shares
and compare with the £13.80 market price.

:::: example Hypothetical equity bridge
Continue the baseline: \(EV = \text{£}194.0\)M. Suppose (hypothetically) cash = £15M, debt = £60M and 10 million
shares. Is £13.80 a fair price?

::: solution
\[ \text{Equity} = 194.0 + 15 - 60 = \text{£}149.0\text{M}, \qquad \frac{149.0}{10} = \text{£}14.90 \text{ per share}. \]
That is about 8% above £13.80. Now check how much the answer moves with \(r\) and \(g\):

| | \(r = 9\%\) | \(r = 10.25\%\) | \(r = 11.5\%\) |
|---|---:|---:|---:|
| \(g = 1.5\%\) | £16.22 | £13.24 | £11.01 |
| \(g = 2.5\%\) | £18.63 | £14.90 | £12.20 |
| \(g = 3.5\%\) | £21.93 | £17.05 | £13.70 |

Reasonable assumptions give anything from about £11 to £22. A gap of about £1 is well inside the uncertainty, so the
right conclusion is "**roughly fairly valued under the baseline**", not "buy, it's 8% cheap". A write-up should also
ask what the market price already includes: if investors expect the stadium to be built, £13.80 already reflects part
of its NPV, and the baseline value is the wrong benchmark.
:::
::::

<div data-q="cases-tottenham-05"></div>

<div data-q="cases-tottenham-20"></div>

## Step 4: the stadium, the striker, or both (Q2)

The guidelines suggest an **incremental** approach. For each alternative, ask which lines of the cash-flow formula
change relative to the baseline (EBITDA, depreciation, capex, \(\Delta WC\), terminal value). Then discount only the
differences.

::: definition Incremental cash flow
\[ \Delta FCF_t = FCF_t^{\text{with project}} - FCF_t^{\text{baseline}}, \qquad \NPV(\text{project}) = \sum_t \frac{\Delta FCF_t}{(1+r)^t}. \]
Include side effects and opportunity costs. Exclude sunk costs (money already spent) and financing flows.
:::

The three alternatives in Q2 are **mutually exclusive**: you pick one of {baseline, a, b, c}. The rule is to choose the
alternative with the **highest NPV**, not every alternative with a positive NPV, and not the highest IRR.

### Why "both" is not "stadium + striker"

The guidelines tie the striker's 24% revenue boost to the new stadium: it applies **if the stadium is built**. His
effect without the stadium is not given in our materials (check the case), and nothing says it is the same 24%. So
\[ \NPV(\text{both}) = \NPV(\text{stadium}) + \NPV(\text{striker} \mid \text{stadium}) \]
which is in general **not** the same as \(\NPV(\text{stadium}) + \NPV(\text{striker} \mid \text{no stadium})\).
Evaluating 2c by adding the answers to 2a and 2b is the classic mistake.

Additivity (L1 s.24) still holds, but for **cash flows**. With an interaction, the cash flows of "both" are not the sum
of the stand-alone cash flows, so the stand-alone NPVs do not add either. Value the combination from its own cash
flows, or value the second project *given* the first.

### Uncertainty: "if healthy"

The striker delivers the boost only **if healthy**. With a probability \(p\) that he stays healthy, the *expected*
revenue boost is \(p \times 24\%\). Discount **expected** cash flows at the given rate. Do not use the best case.

:::: example Hypothetical incremental analysis (£ millions)
**Stadium (hypothetical):** costs £120M at \(t = 0\) and opens in year 1. It raises revenue by 35% of baseline revenue
(e.g., \(0.35 \times 104 = 36.4\) in year 1). The extra revenue carries a 40% EBITDA margin. Depreciation = maintenance
capex = £3M a year. Same \(\tau = 30\%\), \(w = -58\%\), \(g = 2.5\%\) after year 5. To keep the example short, the
£120M construction cost is **not depreciated for tax**: only the £3M of maintenance capex is. (In a full model you would
depreciate the £120M over the stadium's life and add its tax shield \(\tau \times Dep\) each year, which would raise
the stadium's NPV.)

**Striker (hypothetical):** transfer fee £20M at \(t=0\), amortised (tax-deductibly) at £5M a year over a 4-year
contract; wages £5M a year in years 1–4. If healthy (probability 75%), revenue rises by 8% without the new stadium or
by 24% with it (the case's figure). The extra revenue carries a 50% EBITDA margin. He leaves after year 4.

::: solution
**Q2a: stadium only.** Year 1: \(\Delta EBITDA = 0.40 \times 36.4 = 14.56\). Then
\(\Delta FCF_1 = 0.7 \times 14.56 + 0.3 \times 3 - 3 - (-0.58 \times 36.4) = 10.19 + 0.90 - 3 + 21.11 = 29.20\).
The new stadium's advance ticket sales (−58% of the extra revenue) finance a large part of it.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| \(\Delta\) revenue | | 36.40 | 37.80 | 38.85 | 39.90 | 40.95 |
| \(\Delta FCF\) | −120.00 | 29.20 | 9.30 | 9.39 | 9.68 | 9.97 |

\(TV_5 = 9.975 \times 1.025/0.0775 = 131.93\). Discounting everything at 10.25% gives **NPV(2a) ≈ +£14.8M**.

**Q2b: striker only.** The expected boost is \(0.75 \times 8\% = 6\%\) of revenue (6.24 in year 1). Year 1:
\(\Delta EBITDA = 0.5 \times 6.24 - 5 = -1.88\), so
\(\Delta FCF_1 = 0.7(-1.88) + 0.3 \times 5 + 0.58 \times 6.24 = -1.32 + 1.50 + 3.62 = 3.80\).
In year 5 the boost disappears, so the working capital release **reverses** (an outflow of 3.97).

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| \(\Delta FCF\) | −20.00 | 3.80 | 0.41 | 0.44 | 0.50 | −3.97 |

**NPV(2b) ≈ −£18.0M.** In the old stadium the striker does not pay for himself.

**Q2c: both.** Add the stadium's incremental NPV and the striker's incremental NPV *given the stadium*. The expected
boost is now \(0.75 \times 24\% = 18\%\) of the larger, stadium-level revenue (\(1.35 \times\) baseline): in year 1,
\(0.18 \times 1.35 \times 104 = 25.27\). Year 1: \(\Delta EBITDA = 0.5 \times 25.27 - 5 = 7.64\), so
\(\Delta FCF_1 = 0.7 \times 7.64 + 0.3 \times 5 + 0.58 \times 25.27 = 5.35 + 1.50 + 14.66 = 21.50\).
When he leaves, the release reverses (year 5: \(-0.58 \times 27.70 = -16.07\)).

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| \(\Delta\) revenue (striker, given stadium) | | 25.27 | 26.24 | 26.97 | 27.70 | 0 |
| \(\Delta FCF\) | −20.00 | 21.50 | 7.75 | 7.86 | 8.12 | −16.07 |

Discounting this row at 10.25% gives NPV(striker | stadium) ≈ +£7.4M, so **NPV(2c) ≈ 14.8 + 7.4 = +£22.2M**.

**Ranking:** 2c (+22.2) > 2a (+14.8) > baseline (0) > 2b (−18.0). Under these assumptions, sign the striker *only together
with* the stadium. Adding the NPVs of 2a and 2b would have given −3.2 and the wrong answer.
:::
::::

<div data-q="cases-tottenham-09"></div>

<div data-q="cases-tottenham-19"></div>

::: pitfall Common mistakes in Q2
- Adding NPV(2a) and NPV(2b) to get NPV(2c). This ignores the interaction.
- Treating the striker's 24% as certain. Use \(p \times\) boost (expected cash flows).
- Forgetting that the working-capital release reverses when the extra revenue ends (striker leaves, or revenue falls).
- Counting money already spent (e.g., on design studies or scouting) as a cost of the decision. It is sunk.
- Subtracting interest from the cash flows **and** subtracting debt at the end: that counts financing twice.
:::

## What a good write-up looks like

1. **Introduction:** the decision and the answer in two sentences.
2. **Baseline (Q1):** FCF table, terminal-value assumption with a justified \(g\), EV, equity bridge, value per share
   vs £13.80, and a sensitivity table. Conclude "fair / under / over-valued" with that range in mind.
3. **Projects (Q2):** incremental cash flows for a, b, c; NPV of each; ranking; explain the interaction and the role of
   uncertainty (injury) and working capital.
4. **Recommendation:** choose the highest-NPV alternative, then name the assumptions that could flip it (stadium cost
   overruns, the attendance uplift, the striker's health, \(r\), \(g\)), and the competitive/strategic points from the
   lecture's checklist (sources of positive NPV, competitors' responses).

<div data-q="cases-tottenham-16"></div>

::: exam What could be asked on an exam
- A **cash-flow table** with negative working capital: compute \(\Delta WC\) and FCF, and say why growth *raises* FCF here.
- A **terminal value** at the right date, then EV → equity → price per share, and "is the stock fairly priced?".
- **Incremental NPV** of a project and the choice among mutually exclusive alternatives (highest NPV).
- **True/False** on interactions ("if both projects have positive NPV, doing both has NPV equal to the sum"), on sunk
  costs, and on why interest is not subtracted from FCF.
- **Expected cash flows** with a probability (the injury risk).
:::

::: recap
- Value the firm as \(EV = \sum FCF_t/(1+r)^t + TV_N/(1+r)^N\), then **equity = EV + cash − debt**, then divide by shares.
- With **negative working capital**, revenue growth releases cash and a revenue decline consumes it. The fans are
  financing the club.
- Terminal values dominate the valuation: justify \(g\), discount from year \(N\), and show a sensitivity range before
  calling a stock mis-priced.
- Evaluate projects with **incremental** cash flows: expected values, no sunk costs, no financing flows.
- When projects **interact**, value the combination directly; among mutually exclusive alternatives, pick the highest NPV.
:::
