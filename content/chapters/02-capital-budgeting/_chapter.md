---
title: 'Capital Budgeting'
short: 'Capital Budgeting'
lectures: 'L2 s.21–41, L3'
bmae: 'Ch. 5–6'
instructor: 'Prof. Choukhmane'
summary: 'How a firm decides which projects to fund: turn accounting forecasts into incremental after-tax free cash flows, take the NPV, and know why IRR, payback and the profitability index can mislead.'
objectives:
  - 'Apply the NPV rule to a single project, to many independent projects and to mutually exclusive projects.'
  - 'Decide which cash flows belong in a project analysis: incremental and after-tax; ignore sunk costs and allocated overhead; include opportunity costs, side effects such as cannibalization, capital expenditures and working capital.'
  - 'Translate accounting numbers into free cash flow with \(CF = (1-\tau)\,\text{EBITDA} + \tau \times \text{Dep} - \text{CapEx} - \Delta \text{WC}\), and explain the depreciation tax shield.'
  - 'Compute straight-line depreciation, the after-tax salvage value and working-capital investment and recovery, and build a full year-by-year cash-flow table with an NPV and a recommendation.'
  - 'Compute and interpret IRR, payback, discounted payback and the profitability index, and say when each gives the same decision as NPV and when it fails (no IRR or several, scale, horizon, ignored late cash flows).'
  - 'Discuss how firms budget capital in practice (surveys, hurdle rates) and the questions to ask before trusting a positive NPV.'
---
Chapter 1 gave you the tool: discount every cash flow and add them up. This chapter answers the question a manager faces next. **Which projects should the firm fund, and what exactly are the cash flows?** In the lecture's words, capital budgeting is "exactly like it sounds". You have capital, there are many possible projects, and you must budget the money across them.

The decision rule is the easy part: **take positive-NPV projects, and among mutually exclusive ones take the highest NPV.** The hard part is the inputs. Companies report *accounting earnings*, and earnings are not cash. Earnings spread a big machine purchase over years of depreciation. They book a sale when it is recorded, not when the customer pays. They also ignore the inventory sitting in the warehouse. The lecture's big-tech chart makes this concrete. By 2025 Amazon, Alphabet and Microsoft all reported record EBITDA, yet their simplified cash flows fell sharply (Amazon's to about −$12bn a quarter) because of enormous capital spending on AI. A valuation built on earnings would get these firms badly wrong.

So most of the chapter is about **free cash flow**. You will learn which cash flows belong to a project and which do not (sunk costs, allocated overhead, financing costs). You will see how to undo the accountants' depreciation while keeping its tax benefit, and why working capital "traps" cash. The pieces then come together in a full cash-flow table with an NPV. After that we look at the popular alternatives to NPV (IRR, payback, the profitability index) and see why the lecture says "buyer beware". The chapter ends with what firms actually do.

**Roadmap**

1. [The NPV rule in practice](npv-rule-in-practice/): the three investment criteria and the rules for choosing which cash flows count.
2. [From accounting to free cash flow](free-cash-flow/): the income statement, EBITDA, depreciation and the tax shield.
3. [Working capital](working-capital/): why inventory, receivables and payables change cash flow timing.
4. [Valuing a project: the full cash-flow table](project-valuation/): salvage value, Turbo-Widgets, and exam-style tables.
5. [Internal rate of return](irr/): what IRR is, its four pitfalls, and its one good use.
6. [Payback and the profitability index](payback-pi/): two more shortcuts and how they mislead.
7. [Capital budgeting in practice](in-practice/): surveys, hurdle rates, and the key questions to ask, with a link to the Tottenham case.

::: exam What the exam asks
**Every past midterm has a 25-point capital-budgeting problem.** You get a story (a solar farm, a data center), a blank year-by-year table to fill in (Revenue, Costs, EBITDA, \((1-\tau)\)EBITDA, CapEx, WC, ΔWC, Depreciation, CF, discounted CF, NPV), and a request to "make a recommendation". The traps are always the same few: a **sunk cost** placed in the text as a distractor, the **depreciation tax shield**, **working capital** set aside and later recovered, an **after-tax salvage value**, and a tax-depreciation life that differs from the economic life. The True/False block regularly tests sunk costs and "choose the higher IRR" (false: scale). The final is cumulative, so expect at least one such item there too.
:::

This chapter takes the discount rate \(r\) as given. Where it comes from (CAPM, WACC) is the subject of the second half of the course. Interest payments are also left out of project cash flows for now. Their tax benefit returns with the WACC in [Capital Structure](/ch/capital-structure/).
