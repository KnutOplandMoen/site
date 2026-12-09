---
title: 'Working Capital: When Sales Are Not Cash'
summary: 'Why inventory, receivables and payables shift cash flows in time, how to compute ΔWC, and the complete free-cash-flow formula.'
slides: 'L2 s.34–40; L3 s.12–18; L8 s.15'
minutes: 18
---

::: motivation
A chain of clothing stores buys 1,000,000 sweaters this quarter at $30 each and sells them over the next two quarters at $60. This quarter's income statement shows **zero** profit, since nothing has been sold yet. But the firm has just paid out **$30 million** in cash. Accountants record revenues and costs "when the sale is recorded", which "may not be when the cash is actually received" (L2 s.34). Working capital is the bridge between the two. It matters most for fast-growing firms, retailers and, as the Tottenham case shows, businesses whose customers pay in advance.
:::

## Accrual accounting creates timing gaps

Accounting earnings are built on the *accrual* principle: a sale is recorded when the product is delivered, and the cost of a product (COGS) is recorded when that product is sold. Cash does not follow these rules. Three gaps matter (L2 s.35):

- **Inventory.** COGS only counts the cost of items *sold*. Items produced or bought but not yet sold do not appear in COGS, yet they were paid for. When inventory **rises**, COGS **understates** cash outflows. When inventory falls (you sell items bought earlier), COGS overstates them.
- **Accounts receivable (AR).** Money customers owe for goods already delivered. Sales include these unpaid amounts. When AR **rises**, revenues **overstate** cash inflows. When customers pay for past sales, cash inflows exceed revenues.
- **Accounts payable (AP).** Money the firm owes its suppliers for goods already received: the mirror image of AR. When AP **rises**, the firm has received inputs without paying yet. It is in effect borrowing from its suppliers, and cash outflows are **smaller** than costs.

::: definition Working capital
\[ \text{WC} = \text{Inventory} + \text{Accounts receivable} - \text{Accounts payable} \]
(L2 s.34; L8 s.15). A common alternative is **current assets − current liabilities**, "often but not always appropriate". For cash-flow purposes, leave out cash and short-term debt, which are financing items, not operating ones. Other operating items such as **deferred revenue** (cash received before delivery, a liability) can be included when relevant.

**What matters for cash flow is the change, \(\Delta \text{WC}_t = \text{WC}_t - \text{WC}_{t-1}\), not the level.**
:::

::: intuition Cash "trapped" in the business
Think of working capital as cash parked inside the operations: on warehouse shelves (inventory) and in customers' pockets (receivables), partly offset by suppliers' money in yours (payables). When working capital **increases**, more cash gets trapped, which is an **outflow** of the same amount. When it **decreases**, trapped cash is released, which is an **inflow** (L2 s.39).
:::

For XYZ Company (L2 s.27), \(\text{WC} = 1{,}500 + 6{,}000 - 5{,}000 = 2{,}500\) ($ thousands). Note that XYZ's raw current assets minus current liabilities, \(43{,}100 - 12{,}500 = 30{,}600\), is dominated by its $35,000k of **cash**. That is not working capital tied up in operations, which is why the cash-flow definition leaves cash out.

<div data-q="capital-budgeting-working-capital-01"></div>

## The complete free-cash-flow formula

Adding the working-capital correction to the formula from [Section 2.2](../free-cash-flow/) gives the lecture's **takeaway formula** (L2 s.40; L3 s.18; L8 s.15). It is the single most important equation of this chapter.

::: formula Free cash flow
\[ CF = (1-\tau)\times \text{EBITDA} \;+\; \tau \times \text{Depreciation} \;-\; \text{CapEx} \;-\; \Delta \text{WC} \]
\[ \phantom{CF} = (1-\tau)\times \text{EBIT} \;+\; \text{Depreciation} \;-\; \text{CapEx} \;-\; \Delta \text{WC} \]
- EBITDA: revenues − operating costs, ignoring depreciation.
- \(\tau \times \text{Dep}\): the depreciation tax shield (taxes are paid on accounting earnings).
- CapEx: not in accounting earnings, but it is a cash outflow.
- \(\Delta \text{WC} = \text{WC}_t - \text{WC}_{t-1}\): "adjusts for accountants' timing". An increase is an outflow.
:::

<div data-q="capital-budgeting-working-capital-04"></div>

:::: example Sweaters: profit vs cash (L2 s.36; L3 s.12–14)
A chain of sweater stores buys 1,000,000 sweaters this quarter (Q0) at $30.00 each and pays cash. It sells 500,000 sweaters in each of the next two quarters (Q1, Q2) at $60.00, for cash. There is no CapEx or depreciation, and the tax rate is 20%. Compute after-tax profit, inventory and cash flow each quarter. (The answer slides are not in the posted deck; here is the full solution.)

::: solution
In $ millions. COGS each selling quarter \(= 500{,}000 \times 30 = 15\); revenue \(= 500{,}000 \times 60 = 30\).

| Quarter | Revenue | COGS | After-tax profit | Inventory (= WC) | ΔWC | Cash flow = profit − ΔWC |
|---|---:|---:|---:|---:|---:|---:|
| Q0 | 0 | 0 | 0 | 30 | +30 | **−30** |
| Q1 | 30 | 15 | 0.8 × 15 = 12 | 15 | −15 | **27** |
| Q2 | 30 | 15 | 12 | 0 | −15 | **27** |
| **Total** | | | **24** | | 0 | **24** |

In Q0, the income statement shows nothing because no sweater has been sold, but $30M of cash has gone into inventory. In Q1 and Q2, half the inventory is sold each quarter. Profit is 12, and cash flow is 15 higher because the inventory paid for in Q0 is being turned back into cash.

**Totals are equal (24 = 24); only the timing differs.** And because NPV discounts later cash more heavily, the timing matters: the cash-flow stream is worth less than the profit stream suggests. (Implicit assumptions: suppliers are paid on purchase, customers pay on sale, taxes are paid in the quarter.)
:::
::::

## Working capital in a project

In capital-budgeting problems working capital usually appears in one of three ways:

1. **A lump sum set aside at the start and recovered at the end.** Examples are inventory needed to launch the product (Turbo-Widgets: $250,000 "needed at start... resold after 15 years for the same amount") or the $5M set aside for a solar farm (Spring 2026 midterm). The cash flows are \(-\text{WC}\) at \(t=0\) and \(+\text{WC}\) in the final year.
2. **Never recovered, for a project that runs forever.** The 2025 midterm's data center set aside $1M at \(t=0\) and kept it constant forever: \(-1\) at \(t=0\) and \(\Delta \text{WC} = 0\) every year after, with no recovery.
3. **Proportional to sales.** WC is a percentage of revenue, so it **grows when sales grow** (an outflow) and **shrinks when sales fall**, with a full release when the project ends. The course's default (Tesla, L4 s.38; Tottenham) is that \(\text{WC}_t\) is a percentage of the **same year's** sales: \(\text{WC}_t = k \times \text{Sales}_t\). If a problem says instead that working capital must be in place *before* the sales it supports, shift it one period earlier.

Even when every dollar of working capital comes back, it is **not free**. Tying up $10M for 5 years at 10% costs \(10 - 10/1.1^5 = \$3.79\)M in present value, the time value of the money that sat on the shelf.

:::: example Working capital proportional to sales (new)
A new product line runs for 3 years, with revenues of $100k, $150k and $150k in years 1, 2 and 3. Working capital equals **20% of the same year's revenue** (\(\text{WC}_t = 0.20 \times \text{Revenue}_t\); none is needed before sales start). All working capital is recovered when the line closes at the end of year 3. Find the working-capital cash flows and their PV at 10%.

::: solution
| Date \(t\) | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Revenue of the year | 0 | 100 | 150 | 150 |
| \(\text{WC}_t\) (20% of the year's revenue) | 0 | 20 | 30 | 0 (closed) |
| \(\Delta \text{WC}_t = \text{WC}_t - \text{WC}_{t-1}\) | 0 | +20 | +10 | −30 |
| Cash-flow effect \(-\Delta \text{WC}_t\) | **0** | **−20** | **−10** | **+30** |

At \(t = 3\) the year-3 working capital (30) is still needed for year-3 sales, but the line closes at the end of the year and all of it is released, so the level falls to 0. The flows sum to zero (everything is recovered), but
\[ \text{PV} = -\frac{20}{1.1} - \frac{10}{1.1^2} + \frac{30}{1.1^3} = -18.18 - 8.26 + 22.54 = -\$3.91\text{k}. \]
Working capital costs this product line $3.91k of value. Growth absorbs cash, and the cash comes back only later.

If the problem had said that working capital must be **in place at the start of each year** (\(\text{WC}_0\) supporting year 1's sales), the build-up would come one year earlier (−20 at \(t=0\), −10 at \(t=1\), 0 at \(t=2\), +30 at \(t=3\)) and the PV would be −$6.55k. Use that timing only when the problem states it.
:::
::::

<div data-q="capital-budgeting-working-capital-12"></div>

A **going concern** is different. A firm that operates forever never gets its working capital back, and if its sales keep growing with WC a fixed percentage of sales, it must invest a little more working capital every year, forever. Those outflows are a permanent drag on free cash flow, which is why growth "costs" cash for a firm with positive working capital.

<div data-q="capital-budgeting-working-capital-17"></div>

## Negative working capital: getting paid first

Some businesses collect cash **before** they deliver: airlines, subscription software, and football clubs selling season tickets. The cash received early is a liability (deferred revenue, or in the Tottenham case "accounts payable": the club "owes" fans the matches they prepaid). In those businesses working capital can be **negative**. The Tottenham case assumes **WC = −58% of total revenues**.

With negative working capital, growth **releases** cash instead of absorbing it. If revenue rises from £400M to £460M, WC goes from \(-232\) to \(-266.8\), so \(\Delta \text{WC} = -34.8\) and free cash flow is **higher** by £34.8M. Keep the sign convention straight: always compute \(\Delta \text{WC} = \text{WC}_t - \text{WC}_{t-1}\) and subtract it.

::: case Tottenham Hotspur (Case 1)
Valuing Tottenham requires projecting EBITDA, taxes, depreciation, capex **and working capital** under each strategy (new stadium, new striker, both). Negative working capital means that strategies raising revenue also release cash. See the [Tottenham case guide](/ch/cases/tottenham/).
:::

::: pitfall Working-capital traps
- **Using the level instead of the change.** If WC is $5M at every date from \(t=0\) on, the only cash flows are −5 at \(t=0\) (and +5 if it is recovered at the end), not −5 every year.
- **Wrong sign.** An *increase* in WC is a cash *outflow*; payables and deferred revenue *reduce* WC.
- **Forgetting the recovery** at the end of a finite project, or recovering it in a perpetual project, where it never comes back.
- **Taxing the recovery.** Recovering working capital is just getting your own cash back. It is not income and is not taxed.
- **Putting cash or short-term debt in WC.** They are financing, not operating, items.
:::

::: exam How this shows up
The exam's cash-flow table has separate rows for **Working capital** (the level) and **Change in WC**. Fill in the level first, then difference it, then subtract the change in the CF row. Both recent midterms set WC aside at \(t=0\): one recovered it at the end (Spring 2026), the other kept it forever (Spring 2025).
:::

::: recap
- \(\text{WC} = \text{Inventory} + \text{AR} - \text{AP}\) (alternative: operating current assets − current liabilities, excluding cash and short-term debt).
- Only **changes** matter: \(\Delta \text{WC} > 0\) is a cash outflow, \(\Delta \text{WC} < 0\) an inflow.
- Full formula: \(CF = (1-\tau)\text{EBITDA} + \tau\,\text{Dep} - \text{CapEx} - \Delta \text{WC}\).
- Over a project's life WC flows usually net to zero, but they still cost value because the cash comes back later.
- Negative working capital (prepaid customers, e.g. Tottenham) makes growth release cash.
:::
