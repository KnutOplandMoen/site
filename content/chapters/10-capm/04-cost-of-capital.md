---
title: 'From CAPM to the Cost of Capital'
summary: 'The CAPM return is the discount rate. Use the asset beta of the project''s industry (pure plays), relever it to get the cost of equity, and combine with the cost of debt into the WACC.'
slides: 'L13–14 s.15 (annotation), s.37; L20 s.20, s.32; PSet 3-3 Q6–8; Buffett case; Recitation 9 s.18'
minutes: 25
---

::: motivation The CFO's question
You are the CFO of the company that issued stock A in Problem Set 3-3. A project lands on your desk. What discount rate should you use? The CAPM gives investors' required return for any risk, so it is also **your cost of capital**. Two practical problems remain. First, the beta you observe in the market is the beta of your firm's **equity**, and equity risk depends on how much debt the firm has. Second, a new project may be riskier or safer than the firm's existing business. This section chains the tools together: **beta → asset beta → relevered equity beta → cost of equity → WACC**. The final review deck lists this chain (L20 s.20, s.32) and the Buffett case uses it. It is one of the most likely multi-part problems on the final.
:::

## Step 1: an all-equity firm, where the CAPM return is the cost of capital

For a firm financed entirely with equity, the shareholders bear all the risk of the assets. Their required return *is* the firm's cost of capital (annotation on s.15: "All-equity financed: this is your cost of capital"):
\[ r_A = r_f + \beta_A\,(E[r_m] - r_f). \]
A project with the same risk earns exactly this return and has **NPV = 0** (the lecture's \$100M → \$112M at 12% example in [the CAPM and the SML](/ch/capm/capm-sml/)). Positive NPV means beating the CAPM required return for the project's beta.

::: example All-equity cost of capital (Problem Set 3-3, Q6)
Stock A has \(\beta = 0.84\) (from \(\Cov(A, M)/\Var(M) = 0.0525/0.0625\)). The firm is 100% equity financed, \(r_f = 3\%\) and \(E[r_m] = 10\%\). Cost of capital:
\[ r_A = 3\% + 0.84 \times (10\% - 3\%) = 3\% + 5.88\% = 8.88\%. \]
:::

<div data-q="capm-cost-of-capital-01"></div>

## Step 2: leverage changes equity beta, not asset beta

Think of the firm's market-value balance sheet (L20 s.32):

| Assets | Claims |
|---|---|
| Assets: \(V\), \(r_A\), \(\beta_A\) | Debt: \(D\), \(r_D\), \(\beta_D\) |
| | Equity: \(E\), \(r_E\), \(\beta_E\) |

Owning all the debt and all the equity is owning the assets. A portfolio's beta is the value-weighted average of its components' betas (the portfolio-beta rule from [the previous sections](/ch/capm/capm-sml/)), so:

::: formula Asset beta, unlevering and relevering
\[ \beta_A = \frac{D}{D+E}\,\beta_D + \frac{E}{D+E}\,\beta_E \qquad\text{(unlevering)} \]
\[ \beta_E = \beta_A + (\beta_A - \beta_D)\,\frac{D}{E} \qquad\text{(relevering)}; \qquad \text{if } \beta_D = 0:\; \beta_E = \beta_A\Big(1 + \frac{D}{E}\Big),\;\; \beta_A = \beta_E\,\frac{E}{V} \]
- \(\beta_A\) is the asset (unlevered) beta: the risk of the business itself, as if it were all-equity financed.
- \(\beta_D\) is the debt beta. Course convention: \(\beta_D = 0\) when the firm can borrow at (about) the risk-free rate. The recitation notes it is still a good approximation for ratings above BBB.
- Use **market values**. Note that the formula uses \(D/E\), not \(D/V\).
- In returns, this is MM Proposition II: \(r_E = r_A + \frac{D}{E}(r_A - r_D)\).
- The course's relevering formula has **no tax term**. Taxes enter later, through the after-tax cost of debt in the WACC.
:::

The derivation, and why leverage makes equity riskier without changing firm value, is in [levering and unlevering beta](/ch/capital-structure/levering-beta/). Here we apply it.

**Why it matters.** Two firms with identical businesses (same \(\beta_A\)) can have very different equity betas if one is heavily levered. Debt holders take a fixed claim, so the equity holders absorb a magnified share of the asset risk. That is why you must **unlever before comparing** betas across firms, and **relever before using** a beta at a different capital structure.

:::: example Relevering and the WACC (Problem Set 3-3, Q7–8)
Continuing the PSet 3-3 firm (\(\beta_A = 0.84\), \(r_f = 3\%\), \(E[r_m] = 10\%\)), the firm moves to 40% debt and 60% equity. Debt is risk-free (\(\beta_D = 0\), \(r_D = 3\%\)) and the corporate tax rate is 30%. Find the new cost of equity and the WACC.

::: solution
**Relever:** \(D/E = 40/60 = 0.667\), so \(\beta_E = 0.84 \times (1 + 0.667) = 0.84/0.6 = 1.40\).

**Cost of equity (CAPM):** \(r_E = 3\% + 1.40 \times 7\% = 12.8\%\).
Check with MM II: \(8.88\% + 0.667 \times (8.88\% - 3\%) = 12.8\%\). ✓

**WACC:**
\[ r_{WACC} = \frac{E}{V}\,r_E + \frac{D}{V}\,r_D\,(1-\tau) = 0.6 \times 12.8\% + 0.4 \times 3\% \times 0.7 = 7.68\% + 0.84\% = 8.52\%. \]
Without taxes the WACC would be \(0.6 \times 12.8\% + 0.4 \times 3\% = 8.88\% = r_A\): leverage alone does not change the cost of capital (MM). The drop to 8.52% is entirely the **interest tax shield**. (Derived, not on the slides: with \(\beta_D = 0\) and the course's no-tax relevering, this always works out to \(r_{WACC} = r_A - \tau\,r_D\,D/V\); here \(8.88\% - 0.3 \times 3\% \times 0.4 = 8.52\%\).)
:::
::::

<div data-q="capm-cost-of-capital-02"></div>

## Step 3: the WACC

::: formula Weighted average cost of capital (L20 s.20)
\[ r_{WACC} = \frac{E}{D+E}\,r_E + \frac{D}{D+E}\,(1-\tau)\,r_D, \qquad V_0 = \sum_{t=1}^{T}\frac{CF_t}{(1 + r_{WACC})^t} \]
- \(r_E\) comes **from the CAPM** using the (relevered) equity beta. \(r_D\) is the cost of debt: its expected return, \(r_f + \beta_D \times \text{MRP}\). For safe (investment-grade) debt the yield is a good proxy. For risky debt, remember that the yield is the *promised* return, which exceeds the expected return because of possible default. The course (e.g. the Buffett case) still uses the yield as an approximation for \(r_D\).
- \(CF_t\) = expected after-tax free cash flows of the project **as if all-equity financed**. The tax shield is in the discount rate, not in the cash flows.
- Valid when \(D/V\) is held constant. The WACC captures the tax benefit of debt but **not** financial-distress costs.
:::

See [the WACC](/ch/capital-structure/wacc/) for the full treatment. In the CAPM chapter what matters is where \(r_E\) comes from.

## Projects are not firms: use the project's beta

The final review adds a warning (L20 s.20): **a firm-level WACC may not be appropriate for projects whose risk differs from the firm's.** The discount rate belongs to the *project's* risk, not to the company that happens to undertake it. Picture the SML next to a single company-wide hurdle rate:

<figure class="fig">
<svg viewBox="0 0 640 340" width="100%" role="img" aria-label="SML versus a single company-wide hurdle rate">
<line class="grid" x1="60" y1="222.2" x2="620" y2="222.2"/><line class="grid" x1="60" y1="144.4" x2="620" y2="144.4"/><line class="grid" x1="60" y1="66.7" x2="620" y2="66.7"/>
<line class="axis" x1="60" y1="300" x2="620" y2="300"/><line class="axis" x1="60" y1="20" x2="60" y2="300"/>
<text x="60" y="316" text-anchor="middle">0</text><text x="200" y="316" text-anchor="middle">0.5</text><text x="340" y="316" text-anchor="middle">1.0</text><text x="480" y="316" text-anchor="middle">1.5</text><text x="620" y="316" text-anchor="middle">2.0</text>
<text x="52" y="304" text-anchor="end">0%</text><text x="52" y="226" text-anchor="end">5%</text><text x="52" y="148" text-anchor="end">10%</text><text x="52" y="71" text-anchor="end">15%</text>
<text x="340" y="336" text-anchor="middle">Project beta</text>
<text x="16" y="160" text-anchor="middle" transform="rotate(-90 16 160)">Expected / required return</text>
<line class="s1" x1="60" y1="253.3" x2="620" y2="35.6"/>
<line class="s2 dash" x1="60" y1="144.4" x2="620" y2="144.4"/>
<text x="70" y="136">company-wide hurdle rate (firm β = 1): 10%</text>
<text x="545" y="40">SML</text>
<line class="s3" x1="200" y1="167.8" x2="200" y2="198.9"/><circle class="f3" cx="200" cy="167.8" r="6"/>
<text x="72" y="172">L: β 0.5, 8.5%</text>
<text x="72" y="188">wrongly rejected</text>
<line class="s4" x1="508" y1="105.6" x2="508" y2="79.1"/><circle class="f4" cx="508" cy="105.6" r="6"/>
<text x="518" y="112">H: β 1.6, 12.5%</text>
<text x="518" y="128">wrongly accepted</text>
</svg>
<figcaption>\(r_f = 3\%\), MRP = 7%. With a single 10% hurdle rate, the safe project L (expected return 8.5%, but required only \(3\% + 0.5 \times 7\% = 6.5\%\)) is rejected even though it has positive NPV. The risky project H (12.5%, but required \(3\% + 1.6 \times 7\% = 14.2\%\)) is accepted even though it destroys value. Over time the firm drifts into riskier, value-destroying projects. (Illustrative numbers: the slide states only the warning; this picture is the standard textbook way to show it.)</figcaption>
</figure>

## Pure plays: where a project's beta comes from

A new project has no stock price, so you cannot regress its returns. The professor's answer, also used for Zoom in [estimating beta](/ch/capm/estimating-beta/), is to borrow the beta of **comparable firms** ("pure plays") that are entirely in the project's line of business (L20 s.32):

1. **Find pure plays**: listed firms whose business is just like the project.
2. **Estimate each one's equity beta** (regression, 3–5 years of weekly/monthly data).
3. **Unlever each**: \(\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E\), using that firm's own market-value leverage.
4. **Average the asset betas** to get the **industry beta**. Averaging reduces estimation noise.
5. **Relever** at the project's (or your firm's) target capital structure: \(\beta_E = \beta_A + (\beta_A - \beta_D)D/E\).
6. **CAPM** gives \(r_E\), and the **WACC** gives the project's discount rate.

:::: example A solar-panel project (new numbers)
A utility considers entering solar-panel manufacturing. Three listed pure plays (debt assumed risk-free, \(\beta_D = 0\)):

| Firm | Equity beta | D/V (market) |
|---|---:|---:|
| SunCo | 1.60 | 20% |
| PanelTech | 1.95 | 40% |
| BrightPower | 1.30 | 0% |

The project will be financed with 30% debt at \(r_D = r_f = 4\%\). MRP = 6%, tax rate 25%. Find the project's WACC.

::: solution
**Unlever:** \(\beta_A = \beta_E \times E/V\).
- SunCo: \(1.60 \times 0.8 = 1.28\)
- PanelTech: \(1.95 \times 0.6 = 1.17\)
- BrightPower: \(1.30 \times 1 = 1.30\)

Industry asset beta \(= (1.28 + 1.17 + 1.30)/3 = 1.25\). Note how PanelTech has the *highest* equity beta but the *lowest* asset beta: its equity beta is mostly leverage.

**Relever at 30% debt:** \(D/E = 0.3/0.7\), so \(\beta_E = 1.25 \times (1 + 0.3/0.7) = 1.25/0.7 = 1.786\).

**Cost of equity:** \(r_E = 4\% + 1.786 \times 6\% = 14.71\%\).

**WACC:** \(0.7 \times 14.71\% + 0.3 \times 4\% \times (1 - 0.25) = 10.30\% + 0.90\% = 11.20\%\).

For comparison, the unlevered cost of capital is \(r_A = 4\% + 1.25 \times 6\% = 11.5\%\). The WACC is lower only because of the tax shield. If the utility's own WACC is, say, 7%, using it here would badly overstate the project's NPV.
:::
::::

<div data-q="capm-cost-of-capital-03"></div>

::: case Buffett's bid for Media General: the "newspaper beta"
The final review cites this case as the example of an industry beta (L20 s.32). Exhibit 12 gives equity betas and leverage for comparables. The pure newspaper companies are **A.H. Belo** (\(\beta_E = 1.49\), D/V 0%) and **Gannett** (\(\beta_E = 2.11\), D/V 41%). With \(\beta_D = 0\) (our computation; the exhibit gives only equity betas and D/V, where D uses book debt) their asset betas are 1.49 and \(2.11 \times 0.59 = 1.24\), averaging about **1.37**. Media General's *own* numbers (\(\beta_E = 2.29\) at 84% D/V) imply an asset beta of only \(2.29 \times 0.16 = 0.37\). That is not credible for a newspaper business. The problem is that at 84% leverage and a CCC+ rating the debt is far from risk-free, so the assumption \(\beta_D = 0\) fails badly. This is exactly when to rely on pure plays instead of the firm's own beta. The full case is in [Buffett's bid for Media General](/ch/cases/buffett/).
:::

## Do managers really use this?

Yes. Survey evidence shown in the final review (Gormsen & Huber, 2022; L20 s.32) plots firms' **self-reported cost of capital against their CAPM beta**: firms with higher betas report higher costs of capital. The CAPM, with all its empirical limitations (see [CAPM in the data](/ch/capm-evidence/)), remains **the benchmark** for the cost of equity in practice.

::: pitfall Common mistakes
- **Using a levered comparable's equity beta as the project's beta.** Unlever first, then relever at *your* leverage.
- **Using \(D/V\) where the formula needs \(D/E\)** (or the reverse). \(\beta_E = \beta_A(1 + D/E)\) and \(\beta_A = \beta_E \cdot E/V\). With 40% debt, \(D/E = 0.667\), not 0.4.
- **One hurdle rate for every project.** Discount each project at the rate that matches *its* beta.
- **Double-counting the tax shield.** It is either in the WACC (after-tax \(r_D\)) or added separately as \(V_L = V_U + PV(\text{tax shields})\), never both. With the WACC, use all-equity free cash flows.
- **Assuming \(\beta_D = 0\) for distressed firms.** Risky debt has a positive beta. With \(\beta_D = 0\) the unlevered beta of a highly levered firm comes out far too low (Media General).
- **Thinking debt is "cheap" so more debt lowers the cost of capital.** Without taxes, cheaper debt is exactly offset by more expensive equity (MM). Only the tax shield (and, later, distress costs) changes the WACC.
:::

::: exam How this shows up
The final review explicitly lists the unlever → average → relever → CAPM → WACC chain. Expect a multi-part problem in the style of PSet 3-3 Q6–8: compute beta from covariances, the all-equity cost of capital, the cost of equity after a recapitalization (\(\beta_D = 0\)), then the WACC with taxes. Possibly add a pure-play table with an averaging step, and a project NPV. Also T/F items: "a firm should evaluate all its projects at its own WACC" (false), "leverage raises the equity beta" (true), "replacing equity with cheaper debt lowers the cost of capital in a world without taxes" (false).
:::

::: recap
- The CAPM return for the asset's beta is the **cost of capital**. A project earning exactly it has NPV = 0.
- \(\beta_A = \frac{D}{V}\beta_D + \frac{E}{V}\beta_E\). Relever with \(\beta_E = \beta_A + (\beta_A - \beta_D)\frac{D}{E}\), which becomes \(\beta_A(1 + D/E)\) if \(\beta_D = 0\).
- PSet 3-3 chain: \(\beta_A = 0.84\) → \(r_A = 8.88\%\) → at 40% debt \(\beta_E = 1.4\), \(r_E = 12.8\%\) → WACC = 8.52% with 30% tax.
- Projects: use the project's beta from **pure plays** (unlever each, average, relever), not the firm's WACC.
- \(r_{WACC} = \frac{E}{V}r_E + \frac{D}{V}(1-\tau)r_D\), applied to all-equity free cash flows. Firms really do link their cost of capital to beta.
:::
