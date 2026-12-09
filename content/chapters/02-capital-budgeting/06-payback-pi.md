---
title: 'Payback Period and the Profitability Index'
summary: 'Two more popular shortcuts. Payback ignores the time value of money and everything after the cutoff; discounted payback fixes only the first problem; the profitability index ignores scale.'
slides: 'L3 s.38–42; L8 s.16'
minutes: 16
---

::: motivation
"How long until we get our money back?" is probably the most natural question a manager asks about an investment. In the survey evidence of the next section, roughly two-thirds of small U.S. firms report using the **payback period**. A second favourite, the **profitability index**, answers "how much value do we get per dollar invested?". Both sound sensible. This section shows what each one measures, when it agrees with NPV, and the lecture's examples of when it picks the wrong project.
:::

## The payback period

::: definition Payback period
The payback period is the **minimum number of periods \(k\)** such that the cash flows received recover the initial investment:
\[ CF_1 + CF_2 + \dots + CF_k \;\ge\; -CF_0 = I_0. \]
**Rule.** Independent projects: accept if \(k \le t^*\), a fixed cutoff. Mutually exclusive projects: among those with \(k \le t^*\), take the one with the **shortest** payback.
:::

The course counts payback in whole periods: the first year-end at which the cumulative cash flow is no longer negative.

:::: example Payback for Projects 1 and 2 (L3 s.39)
Same projects as in the IRR section:

| | CF0 | CF1 | CF2 | CF3 | CF4 | CF5 | CF6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Project 1 | −100 | 20 | 40 | 30 | 10 | 40 | 60 |
| Project 2 | −100 | 10 | 10 | 80 | 5 | 10 | 10 |

::: solution
Cumulative cash flow (starting from CF0):

| End of year | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|
| Project 1 | −80 | −40 | −10 | **0** |
| Project 2 | −90 | −80 | **0** | |

Project 1 pays back in **4 years**, Project 2 in **3 years**. With mutually exclusive projects, the payback rule chooses **Project 2**.

But at \(r = 10\%\), \(\NPV_1 = +39.3\) and \(\NPV_2 = -7.3\). "But we accepted Project 2 instead of Project 1!" (L3 s.40). Payback picked a value-destroying project over a value-creating one.
:::
::::

### Two shortcomings

1. **It ignores the time value of money.** A dollar in year 3 counts the same as a dollar in year 1.
2. **It ignores all cash flows after the cutoff.** Project 1's large late flows (40 and 60 in years 5–6) play no role. Neither does a huge payoff in year 4 if the cutoff is 3 years. Payback is biased against long-lived projects with back-loaded cash flows, such as R&D, infrastructure and brand building.

There is also no economic logic behind the cutoff \(t^*\). Why 3 years and not 4?

<div data-q="capital-budgeting-payback-pi-01"></div>

## Discounted payback

::: definition Discounted payback
The minimum \(k\) such that the **discounted** cash flows recover the investment:
\[ \frac{CF_1}{1+r} + \frac{CF_2}{(1+r)^2} + \dots + \frac{CF_k}{(1+r)^k} \;\ge\; I_0. \]
It "addresses the first shortcoming" (time value) but "still ignores cash flows after \(k\)".
:::

For Projects 1 and 2 at 10%, cumulative discounted cash flows are:

| End of year | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| Project 1 | −81.8 | −48.8 | −26.2 | −19.4 | **+5.4** | +39.3 |
| Project 2 | −90.9 | −82.6 | −22.5 | −19.1 | −12.9 | −7.3 |

Project 1's discounted payback is **5 years**; Project 2 **never** pays back in present-value terms. Note that the last entry of each row is the NPV. If a project's discounted payback exists at all, its NPV is positive, and that holds whatever happens afterwards as long as later cash flows are non-negative. So discounted payback never accepts a negative-NPV project with conventional cash flows. It can still **reject** good ones whose value arrives after the cutoff.

<div data-widget="capital-budgeting-payback" data-title="Payback, discounted payback and NPV on a timeline"></div>

Try the "slow starter" (−200, 0, 0, 0, 500): payback 4 years, NPV at 10% = +141.5. Then try "quick but small" (−200, 120, 90): payback 2 years, but NPV = −16.5. With a 3-year cutoff, payback accepts the bad project and rejects the good one.

<div data-q="capital-budgeting-payback-pi-05"></div>

<div data-q="capital-budgeting-payback-pi-19"></div>

## The profitability index

::: definition Profitability index (PI)
The ratio of the present value of the project's **future** cash flows (from \(t=1\) on) to the initial investment:
\[ \text{PI} = \frac{PV(CF_1, \dots, CF_T)}{-CF_0} = \frac{PV(CF_1, \dots, CF_T)}{I_0}. \]
**Rule.** Independent projects: accept all projects with \(\text{PI} > 1\). Mutually exclusive: among those with \(\text{PI} > 1\), take the highest PI.
:::

PI measures "dollars of present value per dollar invested". For a single project it is **identical to the NPV rule**:
\[ \text{PI} > 1 \iff \text{PV}(CF_1,\dots,CF_T) > I_0 \iff \NPV = \text{PV} - I_0 > 0. \]

::: note Notation
The slide writes the numerator as "NPV(\(CF_1, \dots, CF_T\))", meaning the present value of the cash flows from \(t = 1\) on, *excluding* \(CF_0\). The L8 review slide says it plainly: "ratio of the present value of future cash flows to the initial cost". Some textbooks define PI as \(\NPV/I_0\) instead. Then the threshold is 0 instead of 1, and the rankings are the same.
:::

### The shortcoming: scale again

PI scales every project by its investment, so like the IRR it **ignores the size of the project**. That makes it unreliable for choosing among mutually exclusive projects.

:::: example PI and scale (L3 s.42)
Mutually exclusive projects, \(r = 10\%\):

| | CF0 | CF1 | IRR | NPV at 10% | PI at 10% |
|---|---:|---:|---:|---:|---:|
| Project 1 | −1,000 | 2,000 | 100% | 818.18 | 1.82 |
| Project 2 | −2,000 | 3,600 | 80% | 1,272.73 | 1.64 |
| Project 2 − 1 | −1,000 | 1,600 | 60% | 454.55 | 1.45 |

::: solution
PI (like IRR) prefers Project 1: 1.82 > 1.64. NPV prefers Project 2, which adds $1,272.73 rather than $818.18 of value.
Checks: \(\text{PI}_1 = (2{,}000/1.1)/1{,}000 = 1.82\); \(\text{PI}_2 = (3{,}600/1.1)/2{,}000 = 1.64\).

These are exactly the projects of the IRR scale example in [Section 2.5](../irr/), with every cash flow divided by 10 (−10,000/+20,000 there, −1,000/+2,000 here). Dividing all cash flows by 10 leaves the IRR and the PI unchanged and divides the NPV by 10, so the lesson is the same: PI, like IRR, is a ratio and cannot see that Project 2 is twice as large.

The lecture's ways around the problem: use **incremental cash flows**. The extra 1,000 invested in Project 2 has PI 1.45 > 1, so it is worth it, and you should take Project 2. Or ask whether the smaller project can be **scaled up**. "Or just use NPV!"
:::
::::

<div data-q="capital-budgeting-payback-pi-09"></div>

::: pitfall Payback and PI traps
- Treating "pays back faster" as "is worth more". Payback ignores time value and all later cash flows.
- Thinking discounted payback fixes everything. It still ignores cash flows after the cutoff.
- Including \(CF_0\) in the PI numerator. That gives NPV/\(I_0\), whose threshold is 0, not 1.
- Ranking **mutually exclusive** projects by PI (or IRR). Both ignore scale. Compare NPVs.
:::

::: exam How this shows up
Payback and PI have not yet appeared in the posted midterms, but they are on the L8 review slide (s.16), so expect a T/F item ("a project with a shorter payback period always has a higher NPV": false) or a short computation of payback, discounted payback or PI alongside an NPV.
:::

::: recap
- **Payback**: first \(k\) with \(\sum_{t=1}^{k} CF_t \ge I_0\). Ignores the time value of money and cash flows after \(k\); the cutoff is arbitrary.
- **Discounted payback**: same with discounted cash flows. Fixes time value; still ignores later cash flows.
- **PI** \(= \text{PV}(\text{future CFs})/I_0\). Accept if > 1, the same as NPV for a single project; it ignores scale when ranking.
- When methods disagree, **NPV wins**: it is the only rule that measures the value added in dollars.
:::
