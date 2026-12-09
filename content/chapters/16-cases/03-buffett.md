---
title: 'Case 3: Buffett''s Bid for Media General'
summary: 'Value a declining newspaper business at a WACC whose cost of debt matches its credit rating, price a loan sold at a discount and a block of penny warrants, and judge the whole deal from both sides.'
slides: 'Case 3 questions & guidance; L9–L10 (WACC, tax shield, ratings); L13–14 and L20 s.32 (CAPM, pure-play betas); Bonds; Options'
minutes: 30
---

::: motivation
May 2012. Media General (MEG), a Richmond-based TV and newspaper group, is drowning in debt. It owes $658M, its
covenants have been waived only temporarily, and it must raise **$225M by May 25** or default. Warren Buffett's
Berkshire Hathaway, whose chairman once said he would not buy newspapers "at any price", offers a two-part package:
buy 63 of MEG's newspapers for **$142M cash**, *and* lend MEG **$400M** with **penny warrants** attached. Analysts
can't agree whether Buffett is "investing with his heart" or doing "financial engineering". The case lets you settle
it with numbers. It also brings together almost every valuation tool in the second half of the course.
:::

## The decision and the questions

The two parts of the offer are **inseparable**. The guidance sheet asks:

| # | Question | What it really tests |
|---|---|---|
| 1 | **Asset purchase.** What is the newspaper division worth to Berkshire? Is it worth \$142M? Value it at target leverage of 10%, 20% and 30% (D/V). Choose and justify a long-run growth rate, and make the interest rate consistent with the credit rating the leverage implies. Which leverage would you pick, and why? | FCF, terminal value, WACC, rating ↔ cost-of-debt circularity, trade-off theory |
| 2 | **Credit agreement.** What are the term loan and the penny warrants worth to Berkshire? | Pricing a coupon loan at a market yield; warrants as options |
| 3 | **Deal.** NPV of the whole deal for Berkshire? Good deal? What should MEG do, and what are its other options? | Combining NPVs; both sides of a transaction; distress costs |

Inputs given in the guidance: the cost of equity at each leverage ratio and a coverage → rating table (below).

## Which course tools the case uses

| Tool | Where it is taught | Role in the case |
|---|---|---|
| \(FCF = (1-\tau)EBIT + D\&A - CapEx - \Delta NWC\) | [Free cash flow](/ch/capital-budgeting/free-cash-flow/) | Exhibit 10 → cash flows |
| Terminal value with \(g \le 0\) | [Valuing a business](/ch/npv/valuing-a-business/), [Perpetuities](/ch/npv/perpetuities/) | A declining industry |
| WACC \(= (1-\tau)\,r_D\,\frac{D}{V} + r_E\,\frac{E}{V}\) | [WACC](/ch/capital-structure/wacc/), [Interest tax shield](/ch/capital-structure/tax-shield/) | Value at 10/20/30% leverage |
| Ratings, default risk, credit spreads | [Default risk](/ch/bond-risk/default-risk/), [Distress and the trade-off](/ch/capital-structure/distress-tradeoff/) | \(r_D\) must match the rating |
| Pure-play betas, unlevering and relevering | [Levering beta](/ch/capital-structure/levering-beta/), [CAPM cost of capital](/ch/capm/cost-of-capital/) | Where an \(r_E\) table comes from (exam favourite) |
| Coupon bond price and yield to maturity | [Coupon bonds](/ch/bonds/coupon-bonds/), [Yield to maturity](/ch/bonds/ytm/) | The \$400M loan sold at 88.5% of face |
| Options (a call with strike ≈ 0) | [Option basics](/ch/options/option-basics/) | Penny warrants |

## The facts you need

**The offer (May 17, 2012).**

- **Asset purchase:** \$142M cash for 63 daily and weekly papers and their real estate. It **excludes** the pension
  and benefit obligations, the **Tampa Tribune** (asset value about **\$30M** per an analyst), and MEG's tax-loss
  carry-forwards. So Berkshire pays the full **35%** tax rate. The case's cash-flow forecast (Exhibit 10)
  **includes** Tampa.
- **Credit agreement:** a **\$400M term loan** (plus a \$45M revolver) with **10.5% interest paid quarterly**, issued at
  an **11.5% discount to face**: MEG receives **\$354M** but owes payments on \$400M. Maturity **8 years**. Security
  equal to MEG's existing senior secured notes, rated **CCC+**. Plus **penny warrants** on **4.65M** MEG shares
  (19.9% of shares outstanding), exercisable at \$0.01 within 8 years, and a board nomination right.
- **Market reaction:** MEG stock rose 33%, **\$3.14 → \$4.18**, on the announcement day, while the S&P 500 fell 1.5%.

**Exhibit 10, newspaper division incl. Tampa (\$M):**

| | 2011A | 2012F | 2013F | 2014F | 2015F | 2016F |
|---|---:|---:|---:|---:|---:|---:|
| Revenue | 299.5 | 287.1 | 282.5 | 288.1 | 293.9 | 299.8 |
| EBIT | 6.3 | 14.2 | 13.7 | 21.3 | 28.1 | 30.0 |
| D&A | 22.1 | 20.0 | 16.0 | 12.0 | 9.0 | 6.0 |
| CapEx | 3.5 | 5.0 | 5.5 | 5.9 | 6.0 | 6.0 |
| Net working capital | 15.0 | 14.4 | 14.1 | 14.4 | 14.7 | 15.0 |

For context: revenue was \$524.8M in 2007 and fell by 8–18% a year to 2011. The forecast has small declines in
2012–13, then +2% a year. By 2016, D&A = CapEx (steady state).

**Media General as a whole (Exhibits 7/8, 2011).** EBIT \$38.4M against interest of \$64.4M: a coverage of
\(38.4/64.4 = 0.60\), deep in CCC territory on the guidance table (below 1.75), which is consistent with the CCC+
rating of its notes. Debt was 95% of total capitalization. Contrast the newspaper subsidiary that Berkshire will
run: at 30% D/V its coverage is about 8.9, an **A** rating (Step 3). Same newspapers, very different leverage.

<div data-q="cases-buffett-28"></div>

**The industry (case text).** Newspapers historically carried market leverage of about **20–40% D/V with an A
rating**. Then advertising collapsed: eight major newspaper bankruptcies in 2008–2010 (among them Tribune,
Philadelphia Newspapers and Journal Register), and the Philadelphia Inquirer and Daily News sold for \$515M in 2006,
\$139M in 2010 and \$55M in 2012. So the 10–30% range in the guidance is the industry's normal range, not an
aggressive one; the risk is in the cash flows.

<div data-q="cases-buffett-30"></div>

**Exhibit 11, 10-year yields (May 16, 2012):** AAA 2.51%, AA 2.66%, A 2.86%, BBB 3.71%, BB 6.26%, B 7.01%,
**CCC+ 10.26%**; 10-year Treasury 1.76%.

**Guidance tables:**

| D/V | 10% | 20% | 30% |
|---|---:|---:|---:|
| Cost of equity \(r_E\) | 12.2% | 13.2% | 14.5% |

| Rating | AAA | AA | A | BBB | BB | B | CCC |
|---|---|---|---|---|---|---|---|
| EBIT / interest | > 16 | 10.5–16 | 7.5–10.5 | 5.25–7.5 | 3.5–5.25 | 1.75–3.5 | < 1.75 |

## Step 1: free cash flows

Valuation date: start of 2012; cash flows at the end of 2012–2016 (\(t = 1\ldots5\)); \(\tau = 35\%\).

| \$M | 2012 | 2013 | 2014 | 2015 | 2016 |
|---|---:|---:|---:|---:|---:|
| \((1-\tau)\,EBIT\) | 9.23 | 8.91 | 13.85 | 18.27 | 19.50 |
| \(+\ D\&A\) | 20.00 | 16.00 | 12.00 | 9.00 | 6.00 |
| \(-\ CapEx\) | −5.00 | −5.50 | −5.90 | −6.00 | −6.00 |
| \(-\ \Delta NWC\) | +0.60 | +0.30 | −0.30 | −0.30 | −0.30 |
| **FCF** | **24.83** | **19.71** | **19.65** | **20.97** | **19.20** |

Early FCF is propped up by D&A far above capex, the harvesting of a shrinking asset base. By 2016, D&A = CapEx and FCF
≈ \((1-\tau)EBIT - \Delta NWC\).

<div data-q="cases-buffett-01"></div>

## Step 2: the long-run growth rate

The terminal value at the end of 2016 is \(TV = FCF_{2016}(1+g)/(WACC - g)\). It is **about 50–65% of the value** (about 58% at \(g = 0\)), so \(g\)
is the most important judgement in the case.

- **Against** \(g = +2\%\) forever: circulation and ad revenue have been falling for a decade (industry ad revenue
  fell by more than half in 2000–2010), and the industry is migrating online.
- **For** \(g\) near 0: community papers with local news have loyal readers, the forecast already includes cost cuts,
  and Buffett's own late-2011 view was that such papers "have a decent future".
- **The formula works for \(g < 0\)**: a declining perpetuity is fine as long as \(g < r\).

A defensible base case is **\(g = 0\%\)**, with \(\pm 2\%\) as sensitivity.

## Step 3: WACC with a rating-consistent cost of debt (Q1)

The circularity: the **rating** sets \(r_D\); \(r_D\) sets the **interest bill**; the interest bill sets **coverage**
\(= EBIT/\text{interest}\), which sets the **rating**. Break it by iterating:

::: definition Rating-consistency loop
1. Guess a rating (start optimistic, e.g. AAA) → \(r_D\) from Exhibit 11.
2. \(WACC = (1-\tau)\,r_D\,\tfrac{D}{V} + r_E\,\tfrac{E}{V}\) (with \(r_E\) from the table) → value \(V\) by DCF.
3. Debt \(D = (D/V) \times V\); interest \(= r_D \times D\); coverage \(= EBIT/\text{interest}\) → rating.
4. If the rating differs from the guess, repeat with the new rating until it stops changing.
:::

Which EBIT goes into coverage? This guide uses **2012F EBIT (\$14.2M)**, the year the new debt is first serviced and the
weakest year. With 2016F EBIT (\$30M), every leverage level comes out AAA. State your choice.

:::: example The loop at 30% leverage, zero growth
Find the consistent rating, WACC and value at \(D/V = 30\%\).

::: solution
**Guess AAA** (2.51%): \(WACC = 0.3 \times 0.65 \times 2.51\% + 0.7 \times 14.5\% = 10.639\%\), so \(V = 187.47\),
\(D = 56.24\), interest \(= 1.412\), coverage \(= 14.2/1.412 = 10.06\) → **A**, not AAA.

**Try A** (2.86%): \(WACC = 0.3 \times 0.65 \times 2.86\% + 0.7 \times 14.5\% = 0.558\% + 10.150\% = 10.708\%\).
DCF: PV of the 2012–16 FCFs = 78.49. \(TV_{2016} = 19.20/0.10708 = 179.31\), with PV \(179.31/1.10708^5 = 107.82\).
So \(V = 186.31\), \(D = 0.3 \times 186.31 = 55.89\), interest \(= 0.0286 \times 55.89 = 1.599\), and coverage
\(= 14.2/1.599 = 8.88\) → **A**. Consistent.

**Result:** A rating, \(WACC = 10.71\%\), \(V \approx \$186.3\)M.
:::
::::

Doing the same at each leverage ratio (\(g = 0\)):

| D/V | Consistent rating | \(r_D\) | \(r_E\) | WACC | Value \(V\) (\$M) | V − Tampa \$30M | vs \$142M |
|---|---|---:|---:|---:|---:|---:|---:|
| 10% | AAA (coverage 31.6) | 2.51% | 12.2% | 11.14% | 179.3 | 149.3 | +7.3 |
| 20% | AA (coverage 14.6) | 2.66% | 13.2% | 10.91% | 183.0 | 153.0 | +11.0 |
| 30% | A (coverage 8.9) | 2.86% | 14.5% | 10.71% | 186.3 | 156.3 | **+14.3** |

Growth sensitivity at 30% leverage, keeping the A-rated WACC of 10.708%: \(g = -2\%\) gives \(V \approx 167.5\), so net
of Tampa \(\approx 137.5\), slightly **below** \$142M. \(g = +2\%\) gives \(V \approx 213.7\), net \(\approx 183.7\).
(At \(g = -2\%\) the coverage, about 10.6, sits right on the AA/A boundary; an AA rate would give \(V \approx 168.0\).
The difference is immaterial.)

<div data-q="cases-buffett-05"></div>

<div data-q="cases-buffett-24"></div>

::: intuition Why value rises with leverage here, and where it stops
From 10% to 30%, \(r_E\) rises (MM II: equity gets riskier), but each extra dollar of debt is cheap: 2.5–2.9% before
tax, about 1.6–1.9% after tax, because the rating stays investment grade. The tax shield wins and WACC falls. Push leverage
further and coverage falls into BB/B territory, where \(r_D\) jumps to 6–7% and expected distress costs rise. For
example, at 40% D/V with \(r_E = 16.2\%\) (extending the table's pattern), the loop slides AAA → BBB → BB → B, and
\(V\) drops to about \$173M, below the \$186M at 30%. That is the **trade-off theory** in one table. (At 30%, BBB and BB are also self-consistent "fixed points" with *lower* values,
which is why you start the loop from an optimistic guess and report the best consistent rating.) Answer to "which
leverage?": **30% of the three**, because it is the most tax-efficient level that keeps an A rating.
:::

<div data-q="cases-buffett-21"></div>

::: exam Where the cost-of-equity table comes from (pure-play betas)
The case hands you \(r_E\) at each D/V. On an exam you may have to build it with the **pure-play** method that the final
review cites with this very case ("newspaper beta in the Media General case"). Unlever comparable newspaper betas,
average them, then relever at the target D/V. With \(\beta_D = 0\): \(\beta_A = \beta_E\,(1 - D/V)\) and
\(\beta_E = \beta_A\,(1 + D/E)\). For example: A.H. Belo (\(\beta_E = 1.49\), D/V = 0) → \(\beta_A = 1.49\); Gannett
(\(\beta_E = 2.11\), D/V = 41%) → \(\beta_A = 2.11 \times 0.59 = 1.245\). Average \(\beta_A \approx 1.37\). Relevered
at 30%: \(\beta_E = 1.37/0.7 \approx 1.95\). Then CAPM gives \(r_E\). Do **not** use MEG's own beta (2.29 at 84%
leverage, distorted by distress) or radio and TV companies for a newspaper business.

**Exhibit 12, the full comparables list** (D/V = book debt / (book debt + market equity), 2-year average; equity
betas from 2 years of daily returns against the S&P 500):

| Company | Business | D/V | \(\beta_E\) |
|---|---|---:|---:|
| Media General | Newspapers + TV (the target's parent) | 84% | 2.29 |
| A.H. Belo | Newspapers only (4 dailies) | 0% | 1.49 |
| Gannett | Newspapers (82 dailies, incl. USA Today) | 41% | 2.11 |
| Journal Communications | 48% publishing / 52% broadcasting | 31% | 2.24 |
| Beasley Broadcast | Radio | 60% | 1.11 |
| Saga Communications | Radio / TV | 52% | 1.05 |
| Courier Corp. | Book manufacturing / publishing | 11% | 1.21 |

Only Belo and Gannett are newspaper pure plays. Averaging all six non-MEG companies gives an asset beta of about
1.05 instead of 1.37: more comparables are not better if they are in a different business.
:::

<div data-q="cases-buffett-27"></div>

::: note Derived (not on the slides): the r_A and r_D implied by the cost-of-equity table
MM II, \(r_E = r_A + \frac{D}{E}(r_A - r_D)\) (chapter 7), applied to two rows of the case's table: at 10% D/V
(\(D/E = 1/9\)) \(12.2 = r_A + (r_A - r_D)/9\); at 20% (\(D/E = 0.25\)) \(13.2 = r_A + 0.25\,(r_A - r_D)\).
Subtracting, \(1.0 = 0.1389\,(r_A - r_D)\), so \(r_A - r_D = 7.2\%\), \(r_A = 11.4\%\) and \(r_D = 4.2\%\). At 30%
(\(D/E = 3/7\)) the same line predicts \(r_E = 11.4 + \tfrac{3}{7} \times 7.2 = 14.49\%\), matching the table's 14.5%.
So the table is consistent with MM II with a fixed \(r_D\) of about 4.2% (higher than the 2.5–2.9% investment-grade
yields, so it is a modelling assumption, not a market yield).
:::

<div data-q="cases-buffett-29"></div>

## Step 4: the loan and the warrants (Q2)

**The loan from Berkshire's side.** Berkshire pays \$354M today. It receives \(10.5\%/4 \times 400 = \$10.5\)M every
quarter for 32 quarters, plus \$400M at the end of year 8.

::: formula Loan value and NPV to the lender
\[ PV = \sum_{k=1}^{32} \frac{10.5}{(1+y/4)^k} + \frac{400}{(1+y/4)^{32}}, \qquad \NPV_{\text{loan}} = PV - 354. \]
\(y\) = the market yield for debt of the same risk, here read as an APR with quarterly compounding to match the
quarterly payments. This is an assumption: the course's Bonds chapters quote annually compounded yields, and that reading
gives a somewhat higher value (see below). State your choice.
:::

- **Yield Berkshire earns:** the quarterly IRR that sets \(PV = 354\) is 3.205%, i.e. **12.82% APR** (13.45%
  effective). That is well above the 10.5% coupon, because the discount to face adds return.
- **Market yield for this risk:** the loan ranks with MEG's CCC+ secured notes, so use the CCC+ yield, **10.26%**.
  At \(y/4 = 2.565\%\): \(PV = 10.5 \times 21.651 + 400 \times 0.44466 = 227.33 + 177.86 = \$405.2\)M.
- **Loan NPV ≈ 405.2 − 354 = +\$51.2M** (about +\$59M if 10.26% is treated as an effective annual rate).

**The penny warrants.** A call with a strike of \$0.01 is almost the same as the share itself. Time value and volatility
barely matter.
\[ \text{Warrants} \approx 4.65\text{M} \times (P - 0.01) = \$14.6\text{M at } P = \$3.14 \;(\text{or } \$19.4\text{M at } \$4.18). \]
The \$4.18 post-announcement price already includes the market's view of the deal, *including* the dilution from these
warrants. The pre-announcement \$3.14 is the cleaner "before" value. This first pass ignores dilution: exercising
warrants on 19.9% more shares would lower the price per share somewhat, which the simple shares × (price − strike)
formula does not capture. The course does not ask you to adjust for it.

<div data-q="cases-buffett-10"></div>

## Step 5: the deal (Q3)

:::: example Illustrative deal NPV for Berkshire (zero growth, 30% leverage)
Combine the pieces.

::: solution
| Component | NPV to Berkshire (\$M) |
|---|---:|
| Newspapers: \(186.3 - 30\ \text{(Tampa)} - 142\) | +14.3 |
| Term loan: \(405.2 - 354\) | +51.2 |
| Penny warrants at \$3.14 | +14.6 |
| **Deal** | **≈ +80** |

The range runs from about +\$61M (\(g = -2\%\)) to about +\$107M (\(g = +2\%\)). **The deal is positive whatever you
assume about the newspapers, and most of the value comes from the financing side.** "Financial engineering" is a fair
description, and Buffett's heart was not needed to justify it.
:::
::::

**And for Media General?** Its borrowing costs about 12.8% (more than its 11.75% notes), and it gives away 19.9% of
its equity. So why accept? The alternative is **default on May 25**. Bankruptcy would bring legal costs, lost
advertisers, forced asset sales, and management distraction: the **costs of financial distress**. Removing them
creates value that both sides can share. The market agreed: MEG's market value rose by roughly \$24M
(\(\approx 23\)M shares \(\times\) \$1.04) on a down day for the market. Other options the case lists: find another
buyer for the papers, sell TV stations, restructure or refinance the debt, issue equity, or file for bankruptcy. Each
must be achievable **before May 25**, which is what gives Berkshire its bargaining power.

<div data-q="cases-buffett-19"></div>

::: exam What could be asked on an exam
- Build **FCF** from EBIT, D&A, capex and NWC (watch the sign of \(\Delta NWC\)); a **terminal value with \(g \le 0\)**.
- A **WACC** at a target D/V, with \(r_D\) checked against a **coverage → rating** table; why value rises with leverage
  and then falls.
- **Pure-play beta:** unlever comparables, average, relever, CAPM → \(r_E\) → WACC. The final review cites this case.
- **Price a loan** issued at a discount to face at a market yield, and compute its NPV and the lender's yield.
- **Penny warrants** ≈ shares × (price − strike); why time value barely matters.
- **True/False:** "more debt always lowers WACC"; "a negative growth rate breaks the perpetuity formula"; "the deal
  cannot be good for both sides".
:::

::: recap
- FCF \(= (1-\tau)EBIT + D\&A - CapEx - \Delta NWC\): about \$20–25M a year; the terminal value (with a justified
  \(g \le 0\)) is more than half the value.
- The cost of debt must match the rating that the leverage implies: iterate rating → \(r_D\) → coverage → rating.
- With \(g = 0\): value \(\approx\) \$179M / \$183M / \$186M at 10/20/30% D/V. Value rises with leverage while the
  rating stays investment grade (trade-off theory). Net of Tampa it is about \$156M vs \$142M.
- Loan: Berkshire earns about 12.8% on CCC+ risk priced at 10.26% → NPV \(\approx +\$51\)M. Warrants \(\approx +\$15\)M.
  Deal NPV \(\approx +\$80\)M, mostly from financing.
- MEG accepts expensive money to avoid default. Avoided distress costs are why both sides can win.
:::
