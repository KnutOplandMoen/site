---
title: 'The NPV Rule in Practice: Which Cash Flows Count'
summary: 'The three NPV investment criteria, and the guidelines for deciding which cash flows belong to a project: incremental, after-tax, no sunk costs, with opportunity costs and side effects.'
slides: 'L2 s.21–25, 41; L3 s.4, 20–21; L8 s.13–14'
minutes: 18
---

::: motivation
A firm has money to invest and a list of candidate projects: a new product line, a bigger plant, a new store. Which ones should it fund? Chapter 1 already gave the yardstick: a project's **net present value** is the amount by which it raises the firm's value today. This section turns that idea into operating rules. First, which projects to take. Second, and much harder in practice, **which cash flows to put into the NPV**. Getting the second part wrong is the most common way real analyses (and exam answers) go astray.
:::

## The NPV rule: three investment criteria

Recall the NPV of a stream of cash flows \(CF_0, CF_1, \dots, CF_T\) discounted at rate \(r\):

\[ \NPV = CF_0 + \frac{CF_1}{1+r} + \frac{CF_2}{(1+r)^2} + \dots + \frac{CF_T}{(1+r)^T}. \]

A positive NPV means that the project's future cash flows are worth more today than what it costs. Taking it makes the firm's owners richer by exactly the NPV. The lecture (L2 s.24) turns this into three criteria "to maximize firm value":

::: definition The NPV rule
1. **Single project:** take it if and only if its NPV is positive.
2. **Many independent projects** (taking one does not affect the others): take **every** project with positive NPV.
3. **Mutually exclusive projects** (you can take at most one, e.g. two different uses of the same plot of land): take the one with the **highest positive NPV**.
:::

Why are these right? Because NPVs **add up**. If the firm takes projects A and B, its value rises by \(\NPV_A + \NPV_B\) (the additivity property from Chapter 1). With independent projects, every positive-NPV project adds value, so you want all of them. With mutually exclusive projects you can only collect one NPV, so you pick the biggest. Note that you compare **NPVs in dollars**, not rates of return. That distinction will matter a lot when we meet IRR in [Section 2.5](../irr/).

:::: example Applying the three criteria
A firm with a 10% cost of capital evaluates five projects (NPVs in $ millions):

| Project | A | B | C | D | E |
|---|---:|---:|---:|---:|---:|
| NPV at 10% | +12.0 | −3.5 | +0.8 | +7.2 | −0.4 |

(a) If all five are independent, which should it take, and how much value is created?
(b) If A and D are mutually exclusive (same factory site) but otherwise independent of the rest, what changes?

::: solution
(a) Take every positive-NPV project: A, C and D. Value created = 12.0 + 0.8 + 7.2 = **$20.0 million**. B and E would destroy value. "Small" positive NPVs like C's are still worth taking.

(b) Between A and D take A, the higher NPV. Still take C. Value created = 12.0 + 0.8 = **$12.8 million**.
:::
::::

<div data-q="capital-budgeting-npv-rule-in-practice-01"></div>

::: pitfall "Higher cash flows every year, so higher NPV"?
A past midterm T/F (Spring 2026 Q1a) asked whether a project with the same outlay as another, but higher cash flows at every later date, must have the higher NPV. The answer depends on an assumption you should **state**:
- **Same risk, same discount rate:** yes, at *any* rate. The extra cash is discounted, but a positive amount never becomes negative. A higher common rate shrinks the lead; it cannot reverse it.
- **Different risk:** no. If the higher-cash-flow project is riskier and must be discounted at a higher rate, it can be worth less. Example: A = (−100, 55, 55) discounted at 6% has NPV +0.84; B = (−100, 58, 58), riskier and discounted at 14%, has NPV −4.49.

The official answer ("False, it depends on the discount rate") is right only in the second sense. On an exam, write the assumption first, then the conclusion.
:::

<div data-q="capital-budgeting-npv-rule-in-practice-17"></div>

The criteria are simple. All the difficulty sits in computing each NPV correctly, and that starts with the cash flows.

## Guidelines for implementing the NPV rule

The lecture (L2 s.25, repeated on the midterm-review slide L8 s.14) lists the rules for building a project's cash flows:

::: definition Capital budgeting rules for NPV
1. **Use cash flows** (often called *free cash flows*), **not accounting earnings.**
2. **Calculate cash flows after taxes.**
3. **Use only cash flows attributable to the project**: compare firm value *with* and *without* the project.
   a. Use **incremental** cash flows.
   b. Forget **sunk costs**: "bygones are bygones".
   c. Include investments in **working capital** and **capital expenditures**.
   d. Include **opportunity costs** of using existing facilities.
:::

Rules 1 and 2 are the subject of [Section 2.2](../free-cash-flow/) and [Section 2.3](../working-capital/). Here we focus on rule 3, the **with-versus-without** principle. It is one idea with several consequences.

### The with-versus-without principle

Picture the firm in two possible futures: one where it takes the project, one where it does not. A cash flow belongs in the project analysis **if and only if it differs between the two futures**. Everything else is noise, however "related" to the project it looks.

::: intuition A test you can apply to any line item
Ask: *"If we reject the project, does this cash flow still happen?"*
- If **yes**, the cash flow is the same with or without the project. Leave it out.
- If **no**, it is incremental. Put it in, with the sign it has for the firm.
:::

Let us run the usual suspects through this test.

**Sunk costs: leave them out.** Money already spent, or already committed and impossible to recover, is gone whether or not you take the project. A market study done last year, R&D spent over the past three years, or the first half of a factory already built are all sunk. The only question is whether the **future** cash flows justify the **future** outlays.

**Opportunity costs: put them in.** Using an asset the firm already owns is not free if the asset has an alternative use. Suppose the project uses a building the firm could otherwise rent out or sell. Then the rent or sale price you give up is a cost of the project, because "without the project" the firm would have collected it. The fact that the building was bought (and paid for) years ago is irrelevant. That payment is sunk; the alternative use is not.

**Side effects: put them in.** A new product often changes the cash flows of the firm's *existing* products. When it steals sales from them (**cannibalization**), the lost profit on the old product is a cost of the new one. When it boosts them (a complementary product, the mirror image of cannibalization under the same rule), the extra profit is a benefit. The accounting may book these effects in another division. The with-versus-without test does not care which division gets the entry.

**Allocated overhead: leave it out, unless it really changes.** This is an application of the with-versus-without rule (like the Turbo-Widgets painting machine, which "currently runs at a cost of $30,000 regardless of how much it is used", L3 s.20); the slides do not use the word "overhead". Accountants often charge each project a share of head-office costs (rent, the CEO's salary, IT). If those total costs are the same whether or not the project goes ahead, the allocation just moves an existing cost around and is not incremental. Only the *extra* overhead the project causes (a new manager hired for it, say) counts.

**Working capital and capital expenditures: put them in.** Cash spent on machines, and cash tied up in inventory or unpaid customer bills, are real outflows even though the income statement does not show them as expenses. More on this in the next two sections.

**Financing costs (interest): leave them out.** Do not subtract interest payments on a loan that funds the project. The cost of financing is captured by the **discount rate**. Subtracting interest as well would count it twice. The lecture explicitly sets interest aside ("supposing there are no interest expenses, as we'll discuss these later"). Its tax benefit returns with the WACC in [Capital Structure](/ch/capital-structure/).

<div data-q="capital-budgeting-npv-rule-in-practice-02"></div>

:::: example Turbo-Widgets: sorting the facts (L3 s.20–21)
401Corp is considering a new product, Turbo-Widgets. Which of these facts produce incremental cash flows?

1. Turbo-Widgets were developed at an R&D cost of $1 million over the past three years.
2. A new machine costing $2 million is needed.
3. Painting can use the excess capacity of an existing painting machine, which "currently runs at a cost of $30,000 (regardless of how much it is used)".
4. Turbo-Widgets will take some customers from 401Corp's existing widgets, lowering their EBITDA by $20,000 a year.
5. Working capital of $250,000 (inventory) is needed at the start and recovered at the end.

::: solution
1. **Sunk.** The $1 million has been spent whatever 401Corp decides now. Exclude it.
2. **Incremental capital expenditure.** The machine is bought only if the project goes ahead. Include −$2 million at \(t=0\).
3. **Not incremental.** The painting machine costs $30,000 a year with or without Turbo-Widgets, and its spare capacity has no stated alternative use, so its opportunity cost is zero. (If 401Corp could rent the spare capacity to someone else, the forgone rent would be an opportunity cost to include.)
4. **Incremental side effect (cannibalization).** "With" the project the old widgets earn $20,000 less each year. Include −$20,000 a year.
5. **Incremental investment in working capital.** Include −$250,000 at the start and +$250,000 when it is recovered.

We will finish the Turbo-Widgets valuation in [Section 2.4](../project-valuation/). The decision turns out to hinge on item 4.
:::
::::

:::: example A new bakery in an owned warehouse (new numbers)
A bakery chain owns a warehouse that it currently rents out to a tenant for $120,000 a year. It is considering converting the warehouse into a new bakery instead. Forecasts, per year, for 8 years:

- Sales of the new bakery: $1,200,000; operating costs (ingredients, staff, leased equipment): $850,000.
- Some customers of a nearby existing bakery will switch, reducing that bakery's EBITDA by $60,000.
- Head office will allocate $45,000 of its (unchanged) overhead to the new bakery.
- A consultant was paid $80,000 last month for a feasibility study.
- The conversion is financed with a bank loan costing $35,000 a year in interest.

The tax rate is 20% and the discount rate 10%. There are no other investments, no depreciation and no working capital. Compute the incremental annual cash flow and the NPV.

::: solution
Apply the with-versus-without test line by line:

| Item ($ thousands per year) | Treatment | Amount |
|---|---|---:|
| Sales of new bakery | incremental | +1,200 |
| Operating costs | incremental | −850 |
| Lost EBITDA at existing bakery | side effect, include | −60 |
| Forgone rent from the tenant | opportunity cost, include | −120 |
| Allocated overhead | not incremental, exclude | 0 |
| Feasibility study | sunk, exclude | 0 |
| Interest on the loan | financing, exclude | 0 |
| **Incremental EBITDA** | | **170** |

After tax: \(CF = (1-0.20) \times 170 = 136\) thousand per year, for 8 years.

\[ \NPV = 136 \times \frac{1}{0.10}\left[1 - \frac{1}{1.10^{8}}\right] = 136 \times 5.3349 = \$725.5\text{ thousand}. \]

Positive, so convert the warehouse. Notice how much the opportunity cost matters. Forgetting the forgone rent would overstate the NPV by \(0.8 \times 120 \times 5.3349 = \$512\)k.
:::
::::

## Sunk costs and the decision to continue

Sunk costs deserve special attention, because they are psychologically hard to ignore ("we've already put $40 million into this!"). They are a favourite True/False item on the midterm (Spring 2025 Q1b asked whether a project that cost $10M last year should be abandoned when the PV of its future cash flows is below $10M; the answer is *false*).

At any date, the decision to continue a project compares only **what is still to come**: the future cash flows if you continue against the future cash flows if you stop (including anything you can recover by selling the assets). What you spent in the past is identical in both cases and drops out.

:::: example Finish the plant or sell it?
A company has spent $40M on a half-built plant. Finishing it requires another $15M today. Once finished, the plant's future cash flows have a PV of $25M today. Alternatively, the half-built plant can be sold today for $8M (after tax). What should the company do?

::: solution
Compare the two futures, ignoring the $40M (sunk):
- **Continue:** −15 + 25 = **+$10M**.
- **Sell:** **+$8M**.

Continuing is worth $2M more than selling, so finish the plant. The answer is the same whether the firm has already spent $40M, $4M or $400M. If the PV of future cash flows were only $22M, continuing would yield +$7M < $8M, and selling would be better.
:::
::::

<div data-q="capital-budgeting-npv-rule-in-practice-03"></div>

::: pitfall Classic mistakes with "which cash flows count"
- **Counting sunk costs**, e.g. adding past R&D to the initial investment. In Turbo-Widgets this would lower the NPV by a full $1 million.
- **Treating owned assets as free**: ignoring the rent or sale value given up.
- **Ignoring cannibalization** because the loss shows up in another division's accounts.
- **Charging allocated overhead** that does not actually change.
- **Subtracting interest** in the project cash flows *and* discounting at a rate that already reflects the cost of capital.
- Using a **rate of return comparison** for mutually exclusive projects instead of comparing NPVs.
:::

::: exam How this shows up
- **True/False** (Q1 of every midterm): "higher cash flows every year means higher NPV" (state whether the discount rates are the same); sunk-cost statements ("the manager should abandon the project because the PV of future cash flows is below the amount already invested": false), and "choose the project with the higher IRR/return" (false: compare NPVs).
- **Distractors in the cash-flow problem**: the 2026 midterm's solar-farm problem opened with "$3M already spent on a feasibility study and land survey". It is sunk and must not appear in your table. Expect at least one such sentence; say explicitly in your answer that you are ignoring it and why.
:::

::: recap
- NPV rule: single project, take if NPV > 0; independent projects, take all with NPV > 0; mutually exclusive, take the highest positive NPV.
- Use **incremental, after-tax cash flows**: compare the firm *with* vs *without* the project.
- **Ignore** sunk costs, unchanged allocated overhead and interest/financing costs.
- **Include** opportunity costs of assets you already own, side effects (cannibalization or complementary sales), capital expenditures and working capital.
- Decisions to continue or abandon look only forward: future inflows vs future outflows and abandonment value.
:::
