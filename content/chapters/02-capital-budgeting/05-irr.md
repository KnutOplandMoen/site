---
title: 'Internal Rate of Return (IRR)'
summary: 'IRR is the discount rate that makes NPV zero. When it agrees with NPV, its four shortcomings (no IRR, several IRRs, scale, horizon), and its one good use as a breakeven rate.'
slides: 'L3 s.26–37; L8 s.16'
minutes: 22
---

::: motivation
Ask a private-equity fund how it did, and it will quote an **IRR**, never an NPV. The lecture's chart from Bain & Company's 2025 private-equity report shows 10-year IRRs of U.S. buyout funds. Top-quartile funds earned roughly 15–30%. The average fund earned about the same as the S&P 500 measured the same way, around 10–17%. A rate of return is intuitive and easy to compare across funds and asset classes of very different sizes. Managers like it too. So why does the lecture say "There are alternatives to NPV, but **buyer beware**"? This section shows exactly when IRR gives the right answer, and the four ways it can mislead you.
:::

## Alternatives to NPV: why they exist

In practice companies also use the IRR, the payback period and the profitability index. These "sometimes give the same answer as NPV, but in general they do not". The lecture's advice is to "use NPV whenever possible, since it maximizes value by design". The alternatives survive for three reasons. They are sometimes useful as **descriptive** tools. They are easier to compute, so they were widely used before spreadsheets and got passed down. And they "may have worked (in combination with common sense)" in the particular situations those firms faced (L3 s.26–27).

## Definition and decision rule

::: definition Internal rate of return
The IRR is the discount rate that makes the project's NPV equal to zero:
\[ CF_0 + \frac{CF_1}{1+\IRR} + \frac{CF_2}{(1+\IRR)^2} + \dots + \frac{CF_T}{(1+\IRR)^T} = 0. \]
**IRR rule.** *Independent* projects: accept if \(\IRR > \IRR^*\), a fixed threshold or "hurdle" rate (normally the discount rate \(r\)). *Mutually exclusive* projects: among those with \(\IRR > \IRR^*\), take the one with the highest IRR.
:::

The IRR depends **only on the project's cash flows**, not on the market discount rate. That is why it is called "internal". You still need a benchmark (the hurdle) to decide; the L8 summary notes that IRR "needs a comparison point".

### Computing an IRR

Without a spreadsheet you can find the IRR exactly in a few special cases, and otherwise **bracket** it:

| Cash-flow pattern | IRR |
|---|---|
| One period: \(-I\) today, \(C_1\) next year | \(\IRR = C_1/I - 1\) |
| Perpetuity: \(-I\), then \(C\) every year forever | \(\IRR = C/I\) |
| Growing perpetuity: \(-I\), then \(C\) growing at \(g\) | \(\IRR = C/I + g\) |
| Anything else | Bracket it: if NPV > 0 at rate \(a\) and NPV < 0 at rate \(b\), the IRR is between them |

For example, \(-100, +60, +60\) (a conventional project, so NPV falls as the rate rises):
\[ \NPV(13\%) = -100 + \frac{60}{1.13} + \frac{60}{1.13^2} = +0.09, \qquad \NPV(14\%) = -100 + \frac{60}{1.14} + \frac{60}{1.14^2} = -1.20. \]
The IRR lies between 13% and 14%. For a decision that is all you need: at any cost of capital up to 13% the project has a positive NPV. And remember the shortcut: to know whether the IRR is above or below \(r\), just check the sign of the NPV at \(r\).

::: note Beyond the course: exact two-period IRRs
With only two future cash flows, \(-I, C_1, C_2\), the IRR solves a quadratic in \(x = 1/(1+\IRR)\): \(C_2 x^2 + C_1 x - I = 0\). For \(-100, 60, 60\) this gives \(x = 0.8844\) and \(\IRR = 13.07\%\). The course never asks you to do this; bracketing (or a financial calculator) is enough.
:::

<div data-q="capital-budgeting-irr-02"></div>

<div data-q="capital-budgeting-irr-04"></div>

### The NPV profile

Plot a project's NPV against the discount rate and you get its **NPV profile**. For a conventional project (an investment followed by inflows), NPV falls as \(r\) rises, because the inflows come later than the outflow and are discounted more heavily. The IRR is where the profile **crosses zero**.

<figure class="fig">
<svg viewBox="0 0 640 290" width="100%" role="img" aria-label="NPV profile of Project 1">
<line class="grid" x1="60" y1="30" x2="620" y2="30"/><line class="grid" x1="60" y1="112" x2="620" y2="112"/><line class="grid" x1="60" y1="260" x2="620" y2="260"/>
<line class="axis" x1="60" y1="194.3" x2="620" y2="194.3"/><line class="axis" x1="60" y1="24" x2="60" y2="264"/>
<text x="54" y="34" text-anchor="end">100</text><text x="54" y="116" text-anchor="end">50</text><text x="54" y="198" text-anchor="end">0</text><text x="54" y="264" text-anchor="end">−40</text>
<text x="60" y="282" text-anchor="middle">0%</text><text x="200" y="282" text-anchor="middle">10%</text><text x="340" y="282" text-anchor="middle">20%</text><text x="480" y="282" text-anchor="middle">30%</text><text x="620" y="282" text-anchor="middle">40%</text>
<rect class="soft1" x="200" y="186" width="154" height="16"/>
<polyline class="s1" points="60,30.0 88,54.5 116,76.4 144,96.1 172,113.8 200,129.7 228,144.1 256,157.2 284,169.0 312,179.8 340,189.7 368,198.7 396,207.0 424,214.6 452,221.6 480,228.1 508,234.1 536,239.6 564,244.8 592,249.6 620,254.0"/>
<line class="s3 dash" x1="200" y1="129.7" x2="200" y2="194.3"/>
<circle class="f3" cx="200" cy="129.7" r="4"/>
<circle class="f1" cx="354" cy="194.3" r="5"/>
<text x="208" y="124">NPV at r = 10%: +39.3</text>
<text x="362" y="184">IRR = 21%</text>
<text x="277" y="216" text-anchor="middle">safety margin</text>
</svg>
<figcaption>NPV profile of Project 1 from L3 s.30 (cash flows −100, 20, 40, 30, 10, 40, 60). The NPV is 100 at r = 0 (the undiscounted sum), 39.3 at 10%, and zero at the IRR of 21%. The gap between r and the IRR shows how wrong the discount rate could be before the decision flips.</figcaption>
</figure>

## When IRR agrees with NPV

:::: example Two projects (L3 s.30)
| Year | Project 1 | Project 2 |
|---|---:|---:|
| 0 | −100 | −100 |
| 1 | 20 | 10 |
| 2 | 40 | 10 |
| 3 | 30 | 80 |
| 4 | 10 | 5 |
| 5 | 40 | 10 |
| 6 | 60 | 10 |
| **IRR** | 21.0% | 7.3% |

With a 10% hurdle rate, which projects pass? Check against NPV.

::: solution
IRR rule: Project 1 (21% > 10%) passes; Project 2 (7.3% < 10%) fails.
NPV at 10%: Project 1 = **+39.3**, Project 2 = **−7.3**. Same decision.
:::
::::

The two rules agree here because the conditions on L3 s.30 hold. **IRR gives the NPV decision when:**
1. there is a cash **outflow only at time 0** (followed by inflows);
2. only **one project** is under consideration (no choice between mutually exclusive projects);
3. the opportunity cost of capital is the **same for all periods**;
4. the threshold rate equals the discount rate.

Under these conditions the NPV profile slopes down and crosses zero once, so "\(\IRR > r\)" is the same statement as "\(\NPV(r) > 0\)". It is "not a terrible idea to use IRR in these cases (but why not just compute NPV?)". You will meet one such case in the bonds chapter: a bond's yield to maturity *is* its IRR.

<div data-q="capital-budgeting-irr-08"></div>

## Four shortcomings (L3 s.31–35)

### 1. The IRR may not exist

:::: example No IRR (L3 s.32)
Project 1: \(-105, +250, -150\). Project 2: \(+105, -250, +150\).

::: solution
Project 1's NPV is **negative at every discount rate**, and Project 2's is its mirror image, positive at every rate, so no IRR exists for either. The closest Project 1 gets to zero is at \(r = 20\%\):
\[ -105 + \frac{250}{1.2} - \frac{150}{1.2^2} = -105 + 208.33 - 104.17 = -0.83. \]
Decision: never do Project 1; always do Project 2. NPV gives this answer instantly; IRR gives no answer at all.
:::
::::

::: note Slide correction
L3 s.32 says that at \(r = 20\%\) the NPVs are −21 and +21. With the cash flows shown, they are **−0.83 and +0.83** (−21 would correspond to an initial cash flow of −125). The conclusion, no IRR and a constant sign of NPV, is unaffected.
:::

Project 2 shows a related trap. It **receives** cash first and pays later, like a loan, so the "outflow first, then inflows" condition under which IRR works (L3 s.30) fails. A deal that gives you +1,000 today against 1,150 next year has an IRR of 15%, above a 10% cost of capital, yet its NPV is \(1{,}000 - 1{,}150/1.1 = -45.5\): you would be borrowing at 15% when money costs you 10%. The lecture's remedy covers this case too: **just compute the NPV**. It needs no adjustment for the pattern of the cash flows.

::: note Beyond the course: the "reversed" IRR rule
Textbooks sometimes add a rule for such borrowing-type cash flows (one inflow first, then only outflows): accept if the IRR is **below** \(r\), because their NPV rises with the discount rate. The lecture does not teach this rule and you will not need it. Whenever the cash flows are not "outflow first, then inflows", compute the NPV at the cost of capital and decide on its sign.
:::

### 2. There may be several IRRs

:::: example Multiple IRRs (L3 s.33)
Project 1: \(-1{,}100, +1{,}000, +1{,}000, +1{,}000, -2{,}000\) (e.g. a mine with a clean-up cost at the end).

::: solution
The NPV profile starts negative (at \(r=0\) the sum is −100), rises above zero, and falls back below. It crosses zero **twice**, at **7.2%** and **33.7%**. Which one is "the" IRR? Neither is meaningful. If the cost of capital is below 7.2% (say 5%), the NPV is **negative** (−22.2), even though both IRRs exceed 5%. Following the IRR rule would accept a value-destroying project. The NPV is positive only for discount rates between the two IRRs (e.g. +20.8 at 10%).

The warning sign is that the cash flows are **not** "outflow first, then only inflows", the condition of L3 s.30: here a large outflow comes at the end. The NPV profile is then no longer downward-sloping, and it can cross zero more than once.
:::
::::

::: note Beyond the course: counting sign changes
Textbooks add a rule of thumb: a stream can have at most as many IRRs as it has changes of sign between outflows and inflows (Descartes' rule of signs). The slides do not state it and it is not tested; the course's test is simply whether the s.30 pattern holds, and if it does not, compute the NPV.
:::

::: note Slide correction
L3 s.33 gives Project 2's (\(-1{,}200, 1{,}400, 400, 300, -800\)) IRR as 27.5%. Recomputing gives **25.3%** (plus a meaningless negative root near −12.8%). At 10% its NPV is +82.3.
:::

<div data-q="capital-budgeting-irr-05"></div>

### 3. IRR ignores the scale of the project

:::: example Scale (L3 s.34)
Two mutually exclusive projects, discount rate 10%:

| | CF0 | CF1 | IRR | NPV at 10% |
|---|---:|---:|---:|---:|
| Project 1 | −10,000 | +20,000 | 100% | 8,182 |
| Project 2 | −20,000 | +36,000 | 80% | 12,727 |

::: solution
IRR picks Project 1, NPV picks Project 2. NPV is right: the firm becomes $12,727 richer with Project 2, versus $8,182 with Project 1. A 100% return on a small investment is worth less than an 80% return on twice the money.

Two ways to reconcile the rules:
- **Incremental cash flows.** Going from Project 1 to Project 2 means investing an extra 10,000 today for an extra 16,000 next year. That increment has an IRR of **60% > 10%** (NPV +4,545), so it is worth doing: take Project 2.
- **Can Project 1 be scaled up?** If you could do Project 1 twice (−20,000 → +40,000), it would beat Project 2, and IRR and NPV would agree. "Smaller projects can often have higher IRR"; the key question is whether they can be scaled up without sacrificing profitability.
:::
::::

This is exactly the Spring 2026 midterm T/F item: two mutually exclusive projects with IRRs of 15% and 12% and a 10% cost of capital. Must you choose the 15% one? **False**, because the 12% project may be larger and have the higher NPV.

### 4. IRR does not fully account for different horizons

:::: example Horizon (L3 s.35)
Mutually exclusive, discount rate 10%. Project 1: \(-90, 60, 50, 40\), then nothing. Project 2: \(-90\), then 18 every year forever.

::: solution
| | IRR | NPV at 10% |
|---|---:|---:|
| Project 1 | 33.3% | 35.92 |
| Project 2 | 18/90 = 20% | 18/0.10 − 90 = 90.00 |

IRR picks Project 1, NPV picks Project 2. Project 1 earns a high rate but only for three years; Project 2 earns a lower rate for ever. The fix is again incremental: check Project 1 against the hurdle, then check the incremental flows (2 − 1) against the same hurdle. Here the incremental flows (0, −42, −32, −22, then +18 forever) have an IRR of about 15.6% > 10%, so take Project 2. As the lecture puts it: "even more difficult... why not just use NPV?"
:::
::::

<div data-widget="capital-budgeting-npv-profile" data-title="NPV profiles and IRR: the lecture's examples"></div>

Use the widget to see each shortcoming. In the *scale* and *horizon* examples, the two curves **cross**. To the left of the crossing (low \(r\)) the NPV ranking is the opposite of the IRR ranking, and at \(r = 10\%\) you are on the left. The rate at which the two NPVs are equal is the **incremental IRR**, the IRR of the incremental cash flows (2 − 1) that L3 s.35 and s.42 use: 60% in the scale example, about 15.6% in the horizon example. Whenever the cost of capital is below the incremental IRR (and the increment is an outlay followed by inflows), the bigger or longer project has the higher NPV. In the *multiple IRRs* example, slide \(r\) below 7.2% and watch Project 1's NPV turn negative while both its IRRs are "above the hurdle".

## The good use of IRR: a breakeven rate

When it is well defined, the IRR is the **breakeven discount rate**: the highest cost of capital at which the project still pays (L3 s.36). That makes it a useful **sanity check** on an NPV. The gap between the IRR and your preferred \(r\) tells you how sensitive the decision is to the discount rate, which is often the most uncertain input.

- Turbo-Widgets: IRR = 9.30% vs \(r = 10\%\). The decision is a close call. A slightly lower cost of capital would flip it.
- The lecture's AI-strategy (vaccine) example (L3 s.37; L1 s.25–30): Strategy A (\(-1{,}000, 500, 400, 300\)) has IRR 10.6%, and Strategy B (\(-200, -200, 300, 300\)) has IRR 22.5%. At the assumed \(r = 5\%\), B's NPV (140.8) beats A's (98.2). Both have the same undiscounted total of 200, so both profiles start at 200 at \(r = 0\). A's profile falls faster: all 1,200 of its inflows are discounted while its 1,000 outlay at \(t=0\) is not. B's second outlay, at \(t=1\), is itself discounted, which partly offsets the discounting of B's inflows. B's decision is robust to large errors in \(r\); A's is not.

<div data-q="capital-budgeting-irr-18"></div>

::: pitfall IRR mistakes to avoid
- Choosing between **mutually exclusive** projects by the higher IRR (scale and horizon problems). Compare NPVs, or use the IRR of the *incremental* cash flows.
- Applying "accept if IRR > r" to cash flows with **outflows after the inflows** (possible multiple IRRs) or that start with an **inflow** (borrowing-type). In both cases compute the NPV instead.
- Assuming an IRR always exists.
- Forgetting that the IRR needs a **benchmark**: an IRR of 12% means nothing until you compare it with the cost of capital.
:::

::: exam How this shows up
- **T/F** (Spring 2026 Q1b): "mutually exclusive, IRR_A = 15% > IRR_B = 12% > r = 10%, so always choose A". False: scale. The ideal answer names the problem (scale), adds that both would be accepted if they were independent, and says NPV is the right criterion.
- Short numerical parts: the IRR of a one-period or perpetuity project; "is the IRR above or below r?" (just check the sign of NPV at r); bracketing the IRR from the NPVs at two rates (as for Turbo-Widgets: +41.2 at 9%, −89.9 at 10%); or the IRR as a breakeven rate.
- Exact IRR solving (beyond one-period and perpetuity cases) is not expected without a financial calculator. Bracketing is enough.
:::

::: recap
- IRR: the rate at which NPV = 0. Rule: accept if IRR > hurdle.
- It agrees with NPV for a single, conventional project (outflow first, then inflows) with a constant discount rate.
- Four shortcomings: may not exist; may have several values; ignores scale; ignores horizon. With mutually exclusive projects, **compare NPVs** (or the IRR of incremental flows).
- When the cash flows are not "outflow first, then inflows" (later outflows, or an inflow first), do not use the IRR rule: compute the NPV.
- Good use: IRR as a **breakeven** discount rate. The gap between IRR and r measures how sensitive the decision is to r.
:::
