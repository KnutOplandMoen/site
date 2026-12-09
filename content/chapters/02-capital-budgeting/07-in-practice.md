---
title: 'Capital Budgeting in Practice'
summary: 'What firms actually use (surveys from 1959 to 2022), why their hurdle rates are so high, and three questions to ask before trusting any positive NPV.'
slides: 'L3 s.43–46, 56; L4 s.41'
minutes: 14
---

::: motivation
You now know that NPV is the right rule and that IRR, payback and the PI can mislead. But what do real companies do? And once a spreadsheet shows a positive NPV, should you believe it? The lecture closes the topic with evidence on practice, the strikingly high "hurdle rates" managers use, and three questions to "always ask yourself before making a final decision". These are classic material for discussion questions, for the Tottenham case, and for the judgment part of any capital-budgeting answer.
:::

## What methods do firms use?

**History.** Surveys of the primary capital-budgeting technique used by large U.S. firms (L3 s.43, from Ross, Westerfield & Jordan):

| Survey year | Payback | IRR | NPV |
|---|---:|---:|---:|
| 1959 | 34% | 19% | – |
| 1964 | 24% | 38% | – |
| 1970 | 12% | 57% | – |
| 1975 | 15% | 37% | 26% |
| 1977 | 9% | 54% | 10% |
| 1979 | 10% | 60% | 14% |
| 1981 | 5.0% | 65.3% | 16.5% |

Payback dominated early and faded. IRR took over. Between 1975 and 1981 only about **10–26%** of firms relied on NPV as their primary tool (L3 s.44: "Very few firms (around 10%) used NPV as of 1970s!").

**Today.** John Graham's 2022 *Journal of Finance* presidential address ("Corporate Finance and Reality", L3 s.44) surveys U.S. firms in 2001 and 2022:
- **NPV and IRR/hurdle rates are the most widely used methods**, each used by roughly 70–85% of large firms. Scenario analysis comes next.
- **Payback remains popular with small firms** (around 65%).
- Further down: return on invested capital or book returns, P/E multiples, the profitability index, real options, simulation/VaR and APV.
- The median firm **forecasts cash flows explicitly for about 5 years and then adds a terminal value**. The most common terminal-value method is a **growing perpetuity**, exactly the approach of Chapter 1's [valuing a business](/ch/npv/valuing-a-business/).

The lecture's summary (L3 s.56): "the best way to evaluate a project is to compute the NPV". A large majority of publicly traded companies use NPV. IRR is "frequently used, frequently leads to the same decision as NPV, but it has important shortcomings". Some firms use other rules "for project-specific reasons (e.g., hard to figure out the right discount rate)".

<div data-q="capital-budgeting-in-practice-02"></div>

## Hurdle rates: firms discount at surprisingly high rates

What discount rate do firms actually use? Gormsen and Huber (2022, the Cost of Capital Project) read thousands of corporate conference calls from 2001–2021. The **average discount rate** managers mention is about **15–20%** (peaking near 20.5% around 2008 and drifting down to about 15% by 2021, L3 s.45). Managers usually call it a **hurdle rate**. Some examples from the lecture:

- Halyard Health's CFO (2016) described a **9%** hurdle rate built from market rates and the firm's capital structure, plus "a little bit" for portfolio and execution risk.
- Lincoln National's CFO (2009) said hurdle rates were raised "into the mid teens" for some businesses, "for purposes of being conservative".
- The president of homebuilder Ryland Group (2009): "Our hurdle rates have always been **30 percent**", which "kept us out of a lot of trouble".

These hurdle rates are typically **far above** standard estimates of firms' costs of capital (which you will learn to compute with the CAPM and WACC in the second half). Why might managers set them so high? The lecture leaves this open, but common explanations include: a cushion against **optimistic cash-flow forecasts**; **capital rationing** (limited money or managerial time, so only the best projects get through); and plain conservatism. Whatever the reason, the cost is real. A hurdle above the true cost of capital **rejects positive-NPV projects**.

:::: example The cost of a high hurdle rate (new)
A project costs $1,000k and returns $260k a year for 6 years. The firm's true cost of capital is 8%, but it uses a 15% hurdle rate. What does each rate say?

::: solution
\[ \NPV_{8\%} = -1{,}000 + 260 \times \underbrace{4.6229}_{AF(6,\,8\%)} = +\$202.0\text{k}, \qquad \NPV_{15\%} = -1{,}000 + 260 \times \underbrace{3.7845}_{AF(6,\,15\%)} = -\$16.0\text{k}. \]
The project's IRR is 14.4%. It clears the 8% cost of capital comfortably but fails the 15% hurdle. The firm forgoes $202k of value. If the worry is that the cash flows are optimistic, the better fix is to **correct the forecasts** (or analyse scenarios), not to inflate the discount rate for every project.
:::
::::

## Key issues in estimating NPV

"Always ask yourself these questions before making a final decision!" (L3 s.46, repeated for Tesla on L4 s.41):

::: definition Three questions to ask about any positive NPV
1. **Competitive response.** Do the cash-flow forecasts take into account how **competitors** will react? High profits attract entry, price cuts and imitation.
2. **Capital rationing.** Is there a **limit to the company's scale**: money, managers, production capacity? If so, which projects should get the scarce resource?
3. **A believable source of positive NPV.** Why should *this* firm earn more than its cost of capital on *this* project? A credible pitch is either a **short-run competitive advantage** ("right place at the right time") or a **long-run competitive advantage** (patents, technology, economies of scale, and so on).
:::

In a competitive market, positive NPVs should be rare. If your spreadsheet shows a large one and you cannot name the advantage that protects it, the most likely explanation is an error or an optimistic forecast.

:::: example Competitors arrive (new)
A firm can invest $250k in a new product that, as long as it has the market to itself, generates $50k of after-tax cash flow a year for 10 years. The discount rate is 10%. (a) What is the NPV if no one copies the product? (b) Competitors are expected to enter after year 3, halving the cash flow to $25k a year for the remaining years. What is the NPV now?

::: solution
(a) \(\NPV = -250 + 50 \times \text{AF}(10, 10\%) = -250 + 50 \times 6.1446 = +\$57.2\)k.

(b) Years 1–3 at 50, years 4–10 at 25:
\[ \NPV = -250 + 50 \times \underbrace{2.4869}_{AF_3} + 25 \times (\underbrace{6.1446}_{AF_{10}} - 2.4869) = -250 + 124.3 + 91.4 = -\$34.2\text{k}. \]

The "same" project goes from +57 to −34 once competitive response is included. The sources-of-NPV question becomes: what keeps competitors out for long enough? (With the same numbers, the project needs about 6 years of protection to break even.)
:::
::::

<div data-q="capital-budgeting-in-practice-08"></div>

<div data-q="capital-budgeting-in-practice-17"></div>

### Capital rationing

With **independent** projects and **unlimited** capital, take every positive-NPV project. The course raises capital rationing only as a question to ask (L3 s.46): is there a limit to the company's scale? If there is, the goal does not change: create as much value as possible, that is, the highest **total NPV** the firm can fund within its budget. That may mean passing up some positive-NPV projects.

::: note Beyond the course: choosing the best set of projects
How to find the best combination under a budget is not taught in the course and is not tested. For illustration: with a $10M budget and indivisible projects A (cost 6, NPV 3.0), B (cost 5, NPV 2.6) and C (cost 4, NPV 2.2), A + B is over budget, and A + C (NPV 5.2) beats B + C (NPV 4.8). Textbooks also rank projects by the profitability index in this setting; the course does not.
:::

<div data-q="capital-budgeting-in-practice-07"></div>

## From projects to whole firms: Tesla and Tottenham

A firm is just a portfolio of projects, so the same tools value a whole company. Forecast free cash flows for a few years, add a terminal value, and discount. The lecture's Tesla mini-case (L4 s.32–41) does exactly this and ends with the same three questions. It is covered in the [Stocks chapter](/ch/stocks/dcf-valuation/).

::: case Tottenham Hotspur (Case 1)
Case 1 asks you to value Tottenham Hotspur plc by NPV and compare the result with its share price of £13.80. You then evaluate building a new stadium, signing a new striker, or both. Everything in this chapter is used:
- free cash flows from projected EBITDA, taxes, depreciation, capex and **negative working capital** (−58% of revenue, because fans prepay tickets);
- a **terminal value** and a 10.25% discount rate;
- **incremental cash flows** for each strategy relative to the baseline;
- an **interaction**: the striker's 24% revenue boost happens only if the stadium is built, so the value of "both" is not the sum of "stadium only" and "striker only".

See the [Tottenham case guide](/ch/cases/tottenham/).
:::

<div data-q="capital-budgeting-in-practice-09"></div>

::: pitfall Judgment traps
- Using a hurdle rate far above the cost of capital "to be safe". It rejects value-creating projects. Fix the forecasts instead.
- Believing a large NPV without a story for **why** competitors will not compete it away.
- Adding up the NPVs of options that **interact** (e.g. stadium and striker). Value the combination directly.
:::

::: exam How this shows up
Mostly as **T/F or short discussion**: why NPV is preferred; what a positive NPV requires (a competitive advantage); the effect of a hurdle rate above the cost of capital; the role of competition. In case write-ups and long problems, a one-sentence sanity check on the source of NPV earns credit for judgment.
:::

::: recap
- Practice moved from payback (1950s) to IRR (1960s–80s) to today's mix, in which **NPV and IRR dominate** among large firms. Payback survives among small firms.
- Firms often discount at **hurdle rates of 15–20%**, well above typical costs of capital. This rejects some positive-NPV projects.
- Before deciding, ask: **competitive response**, **capital rationing**, and a **believable source of positive NPV** (short- or long-run advantage).
- Valuing a firm (Tesla, Tottenham) uses the same toolkit: FCF + terminal value + incremental analysis.
- Bottom line of the chapter: **compute the NPV**, with incremental, after-tax free cash flows.
:::
