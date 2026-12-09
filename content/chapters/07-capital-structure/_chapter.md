---
title: 'Capital Structure and the WACC'
short: 'Capital Structure'
lectures: 'L9, L10 s.3–12'
bmae: 'Ch. 17–19 (standard BMAE chapters; not listed in the syllabus)'
instructor: 'Prof. Taillard'
summary: 'How should a firm finance its projects — and can the mix of debt and equity change what the firm is worth and the rate at which we discount its cash flows?'
objectives:
  - 'Read a market-value balance sheet \(A = D + E\), compute the leverage ratio \(D/(D+E)\), and show how leverage amplifies asset gains and losses into equity gains and losses (Lehman, CoreWeave).'
  - 'State the Modigliani–Miller (1958) irrelevance result and its assumptions, and prove it with the Firm U / Firm L no-arbitrage argument.'
  - 'Compute \(r_A\) as the value-weighted average of \(r_D\) and \(r_E\), and the levered cost of equity with MM Proposition II, \(r_E = r_A + \frac{D}{E}(r_A - r_D)\).'
  - 'Explain why financing a project with "cheap" debt does not change its NPV when there are no frictions, and redo the calculation correctly.'
  - 'Compute the interest tax shield \(\tau \times \text{Interest}\), levered free cash flow, and firm value \(V_L = V_U + PV(\text{ITS})\).'
  - 'Compute the after-tax WACC, value a firm or project by discounting all-equity free cash flows at the WACC, and state when this is valid (constant \(D/V\), same risk as the firm).'
  - 'Describe direct and indirect costs of financial distress, credit ratings and CDS spreads, and use the tradeoff theory to explain optimal leverage across industries.'
  - 'Unlever and relever betas, combine them with the CAPM to get \(r_E\), and compute a WACC for a target capital structure (PSet 3-3 style).'
---
## The CFO's question

Every firm has to pay for its assets somehow. It can issue **equity** (an IPO, a seasoned offering, private equity), borrow — **debt** from banks or bond investors — or plow back **internal funds**. The resulting mix of debt and equity is the firm's **capital structure**, and choosing it is one of the CFO's core jobs. The questions sound simple: *can a good financing policy create value? Is there an optimal amount of debt, and does it depend on the type of firm?*

In practice, the answers are clearly not "anything goes". Utilities and telecom carriers finance close to half of their value with debt, while software and semiconductor firms use almost none. In 2008, Lehman Brothers held about $30 of assets for every $1 of equity. A fall of just over 3% in its asset values wiped out its shareholders, and the result was the largest bankruptcy in US history. Shortly before the October 21 lecture, CoreWeave's shares sold off after its CEO said its capacity to borrow was "unlimited". Debt clearly matters for shareholders. The puzzle this chapter solves is *when and why* it matters.

## How the chapter is built

The chapter follows the logic of Lecture 9 (and its continuation at the start of Session 10):

1. **[Leverage and risk](leverage-and-risk/).** Market-value balance sheets, leverage ratios, and how debt magnifies the ups and downs of equity.
2. **[Modigliani–Miller](modigliani-miller/).** The benchmark. Without frictions, slicing the pizza differently cannot make it bigger: firm value and project NPVs do not depend on financing. Leverage does raise the cost of equity (MM Proposition II), so debt only *looks* cheap.
3. **[The interest tax shield](tax-shield/).** The first friction. Interest is tax-deductible, so debt shrinks the government's slice: \(V_L = V_U + PV(\text{ITS})\).
4. **[The WACC](wacc/).** How the tax benefit is usually built into valuation: discount all-equity free cash flows at the after-tax weighted average cost of capital. The section includes the WG Flower Farm mini-case.
5. **[Financial distress and the tradeoff theory](distress-tradeoff/).** Why firms do not borrow 100%. Distress costs, credit ratings, CDS spreads, and an optimal leverage where the marginal tax benefit equals the marginal distress cost.
6. **[Levering and unlevering beta](levering-beta/).** The bridge to the CAPM. You turn comparable firms' equity betas into an asset beta and relever it to get the cost of equity (and the WACC) at the capital structure you want.

This chapter uses the free-cash-flow machinery from [capital budgeting](/ch/capital-budgeting/) and the perpetuity formulas from [Chapter 1](/ch/npv/). Its last section feeds directly into [the CAPM and the cost of capital](/ch/capm/cost-of-capital/). The [Buffett / Media General case](/ch/cases/buffett/) uses every tool here at once: WACC at several leverage ratios, credit ratings and yields, and pure-play newspaper betas.

## What the final exam asks

The final review (L20 s.19–20, 32) lists the testable ideas:

- **MM 1958:** financing does not change cash flows, so it does not change NPV. Purely financial transactions do not create value.
- **MM 1963 and the tradeoff theory:** the tax shield adds value, and distress costs eventually outweigh it.
- **The WACC formula and its caveats:** it accounts for taxes but not distress costs, requires a constant \(D/V\), and must match the project's risk.
- **Asset betas:** unlevering and relevering them.

Expect numerical problems on these:

- computing a WACC and valuing a perpetuity with it;
- reconciling \(V_L = V_U + PV(\text{ITS})\);
- MM II for \(r_E\);
- the PSet 3-3 chain: beta → \(r_A\) → relevered \(\beta_E\) → \(r_E\) → WACC.

Also expect True/False items on the "cheap debt" fallacy, leverage and equity risk, the tradeoff theory, and when the WACC is the right discount rate. Pecking-order theory was **not covered** in class (L20 s.19) and is not tested here.

::: exam How to use this chapter
Read each section's motivation and worked examples first. Then do the practice questions until you can do the medium-difficulty (two-dot) ones without notes. Finish with the 60-minute chapter exam. Before the final, put the formulas from the [formula sheet](/formulas/#ch-capital-structure) on your own two pages of notes.
:::
