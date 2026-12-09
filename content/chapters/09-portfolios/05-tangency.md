---
title: 'The Tangency Portfolio, the Sharpe Ratio and the Capital Market Line'
summary: 'Once you can borrow and lend at the risk-free rate, everyone should hold the same risky portfolio, the one with the highest Sharpe ratio, and adjust risk only by mixing it with T-bills.'
slides: 'L11 s.89–94; L20 s.25–27'
minutes: 25
---

::: motivation
The robo-advisor Betterment advertises that its optimized portfolios beat a naive mix of the S&P 500 and a bond index (AGG) at every level of risk (L11 s.93): its frontier sits above the naive one. Why can optimization do that? And does each client, from a cautious retiree to an aggressive 25-year-old, need a different risky portfolio? This section gives the theory. Once investors can borrow and lend at the risk-free rate, the best risky portfolio is the same for everyone: the **tangency portfolio**, the one with the highest reward per unit of risk. Risk preferences only decide how much of it to hold versus the risk-free asset. This result is called **two-fund separation** (it is the theory; real robo-advisors also change the stock–bond split, and bonds are risky). Together with "everyone agrees", it is the bridge to the [CAPM](/ch/capm/).
:::

## Step 1: any risky portfolio plus T-bills gives a straight line

From [section 2](/ch/portfolios/shorting-riskfree/): if you put \(w\) in a risky portfolio \(P\) and \(1-w\) in the risk-free asset, the combinations lie on a straight **line from \(r_f\) through \(P\)**. The slides give a name only to the best such line, the **CML** (below). (Textbooks call any such line a "capital allocation line", CAL; this site sticks to the course's "line from \(r_f\)".)

\[ E[r] = r_f + \frac{E[r_P] - r_f}{\sigma_P}\,\sigma . \]

Its slope is the reward per unit of risk:

::: definition Sharpe ratio
\[ SR_P = \frac{E[r_P] - r_f}{\sigma_P} \]
A portfolio's **risk premium** (expected excess return over \(r_f\)) divided by its **volatility** (L11 s.92). Geometrically, it is the slope of the line from \(r_f\) to \(P\) in (SD, expected return) space.
:::

**A steeper line is better at every level of risk.** Two lines from \(r_f\) start at the same point. The steeper one offers a higher expected return for **every** SD you might want, so every mean–variance investor prefers the line from \(r_f\) with the highest Sharpe ratio.

<div data-q="portfolios-tangency-01"></div>

## Step 2: rotate the line until it just touches the frontier

Which risky portfolio gives the steepest line? Pivot the line around \(r_f\) and rotate it upward through the feasible set. The steepest line that still touches an achievable portfolio is **tangent** to the efficient frontier (L11 s.89). The point of tangency is the **tangency portfolio \(T\)**.

::: definition Tangency portfolio and Capital Market Line
- The **tangency portfolio** \(T\) is the portfolio of risky assets with the **highest possible Sharpe ratio**. It lies on the efficient frontier where a line from \(r_f\) is tangent to it.
- The **capital market line (CML)** is the line from \(r_f\) through \(T\), i.e. all combinations of the risk-free asset and \(T\) (L11 s.91):
\[ E[r_p] = r_f + \frac{E[r_T] - r_f}{\sigma_T}\,\sigma_p . \]
Its slope is the maximum Sharpe ratio. Every portfolio on the CML has the **same** Sharpe ratio as \(T\).
:::

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img">
<line class="grid" x1="56" x2="620" y1="256.0" y2="256.0"/><text x="50" y="260.0" text-anchor="end">0%</text>
<line class="grid" x1="56" x2="620" y1="199.5" y2="199.5"/><text x="50" y="203.5" text-anchor="end">4%</text>
<line class="grid" x1="56" x2="620" y1="143.1" y2="143.1"/><text x="50" y="147.1" text-anchor="end">8%</text>
<line class="grid" x1="56" x2="620" y1="86.6" y2="86.6"/><text x="50" y="90.6" text-anchor="end">12%</text>
<line class="grid" x1="56" x2="620" y1="30.1" y2="30.1"/><text x="50" y="34.1" text-anchor="end">16%</text>
<text x="56.0" y="272" text-anchor="middle">0%</text>
<text x="212.7" y="272" text-anchor="middle">10%</text>
<text x="369.3" y="272" text-anchor="middle">20%</text>
<text x="526.0" y="272" text-anchor="middle">30%</text>
<line class="axis" x1="56" x2="620" y1="256" y2="256"/><line class="axis" x1="56" x2="56" y1="16" y2="256"/>
<text x="338" y="294" text-anchor="middle">Standard deviation</text><text x="14" y="136" text-anchor="middle" transform="rotate(-90 14 136)">Expected return</text>
<path class="s3" d="M379.4 168.5 L375.7 167.6 L372.0 166.8 L368.4 165.9 L364.8 165.1 L361.3 164.2 L357.8 163.4 L354.3 162.5 L350.9 161.7 L347.5 160.8 L344.2 160.0 L340.9 159.2 L337.7 158.3 L334.5 157.5 L331.4 156.6 L328.4 155.8 L325.4 154.9 L322.5 154.1 L319.6 153.2 L316.8 152.4 L314.1 151.5 L311.4 150.7 L308.8 149.8 L306.3 149.0 L303.9 148.1 L301.5 147.3 L299.2 146.4 L297.0 145.6 L294.9 144.8 L292.9 143.9 L291.0 143.1 L289.2 142.2 L287.4 141.4 L285.8 140.5 L284.2 139.7 L282.8 138.8 L281.5 138.0 L280.2 137.1 L279.1 136.3 L278.1 135.4 L277.2 134.6 L276.4 133.7 L275.7 132.9 L275.2 132.0 L274.7 131.2 L274.4 130.4 L274.2 129.5 L274.0 128.7 L274.1 127.8 L274.2 127.0 L274.4 126.1 L274.8 125.3 L275.3 124.4 L275.9 123.6 L276.6 122.7 L277.4 121.9 L278.3 121.0 L279.4 120.2 L280.5 119.3 L281.8 118.5 L283.1 117.6 L284.6 116.8 L286.1 116.0 L287.8 115.1 L289.6 114.3 L291.4 113.4 L293.4 112.6 L295.4 111.7 L297.5 110.9 L299.7 110.0 L302.0 109.2 L304.4 108.3 L306.8 107.5 L309.4 106.6 L312.0 105.8 L314.7 104.9 L317.4 104.1 L320.2 103.2 L323.1 102.4 L326.0 101.6 L329.0 100.7 L332.1 99.9 L335.2 99.0 L338.4 98.2 L341.6 97.3 L344.9 96.5 L348.2 95.6 L351.6 94.8 L355.1 93.9 L358.5 93.1 L362.0 92.2 L365.6 91.4 L369.2 90.5 L372.8 89.7 L376.5 88.8 L380.2 88.0 L384.0 87.2 L387.8 86.3 L391.6 85.5 L395.4 84.6 L399.3 83.8 L403.2 82.9 L407.1 82.1 L411.1 81.2 L415.1 80.4 L419.1 79.5 L423.2 78.7 L427.2 77.8 L431.3 77.0 L435.4 76.1 L439.6 75.3 L443.7 74.4 L447.9 73.6 L452.1 72.8 L456.3 71.9 L460.5 71.1 L464.8 70.2 L469.1 69.4 L473.4 68.5 L477.7 67.7 L482.0 66.8 L486.3 66.0 L490.7 65.1 L495.1 64.3 L499.4 63.4 L503.8 62.6 L508.2 61.7 L512.7 60.9 L517.1 60.0 L521.5 59.2 L526.0 58.4 L530.5 57.5 L535.0 56.7 L539.4 55.8 L543.9 55.0 L548.5 54.1 L553.0 53.3 L557.5 52.4 L562.1 51.6 L566.6 50.7 L571.2 49.9 L575.8 49.0 L580.3 48.2 L584.9 47.3 L589.5 46.5"/>
<path class="s1" d="M56.0 213.6 L588.7 -13.2"/>
<path class="muted" d="M56.0 213.6 L588.7 53.6"/>
<circle class="f3" cx="56.0" cy="213.6" r="4"/>
<text x="65.4" y="224.9" >rf</text>
<circle class="f2" cx="293.3" cy="112.6" r="6"/>
<text x="280.8" y="101.3" text-anchor="end">T (tangency)</text>
<circle class="f3" cx="291.0" cy="143.1" r="3.5"/>
<circle class="f3" cx="526.0" cy="58.4" r="3.5"/>
<text x="322" y="65" text-anchor="end">CML: slope = max Sharpe ratio</text>
<text x="588" y="118" text-anchor="end">line from rf via asset 1 (lower slope)</text>
</svg>
<figcaption>Two risky assets (8%/15% and 14%/30%, ρ = 0.1) with r<sub>f</sub> = 3%. The line from r<sub>f</sub> through asset 1 has slope 0.33. The CML through the tangency portfolio T (64% asset 1, 36% asset 2) has the maximum slope, 0.47. Every portfolio below the CML is dominated (L11 s.90–91).</figcaption>
</figure>

:::: example Searching for the highest Sharpe ratio
Asset 1: \(E = 8\%\), \(\sigma = 15\%\). Asset 2: \(E = 14\%\), \(\sigma = 30\%\). \(\rho = 0.1\), \(r_f = 3\%\). Compute the Sharpe ratio of several mixes.

::: solution
For each weight \(w\) in asset 1: \(E = w(8\%) + (1-w)(14\%)\),
\[ \sigma = \sqrt{w^2(0.0225) + (1-w)^2(0.09) + 2w(1-w)(0.1)(0.15)(0.30)}, \]
and \(SR = (E - 3\%)/\sigma\).

| \(w\) in asset 1 | 100% | 80% | **64%** | 50% | 30% | 0% |
|---|---:|---:|---:|---:|---:|---:|
| \(E[r]\) | 8.00% | 9.20% | **10.16%** | 11.00% | 12.20% | 14.00% |
| \(\sigma\) | 15.00% | 13.94% | **15.15%** | 17.43% | 21.91% | 30.00% |
| Sharpe ratio | 0.333 | 0.445 | **0.473** | 0.459 | 0.420 | 0.367 |

The Sharpe ratio peaks around 64% in asset 1: that is \(T\). Note that it is **not** the minimum-variance portfolio (the 80% mix has lower risk) and **not** the highest-return portfolio. It is the best ratio of reward to risk. Neither asset on its own comes close (0.333 and 0.367), so diversification raises the Sharpe ratio.
:::
::::

::: note Beyond the course: a closed form with two assets
In class (and in PSet 3-2's bonus), the tangency portfolio is found numerically: maximize the Sharpe ratio over the weights with Excel Solver. For two risky assets there is a closed form, with excess returns \(e_i = E[r_i] - r_f\):
\(w_1^T = \dfrac{\sigma_2^2 e_1 - \sigma_{12} e_2}{\sigma_2^2 e_1 + \sigma_1^2 e_2 - \sigma_{12}(e_1 + e_2)}\). You will not be asked to derive or use it. The widget below uses it.
:::

## Step 3: everyone holds T; risk aversion only sets the mix

Since the CML beats every other line from \(r_f\) and every frontier portfolio, **only portfolios on the CML can be someone's best choice** (L11 s.92). That gives the key result, called **two-fund separation** (the slides say investors put money "into only two pots", L13–14 s.9):

1. **Which risky portfolio?** Everyone holds the same one, \(T\). It doesn't depend on risk aversion.
2. **How much risk?** Each investor picks the point on the CML that touches their **highest indifference curve** (L11 s.90):
   - a **more risk-averse** investor (steeper indifference curves) puts relatively more in the **risk-free asset** (a point between \(r_f\) and \(T\): lending);
   - a **less risk-averse** investor (flatter curves) puts relatively more in **\(T\)**, possibly borrowing at \(r_f\) to hold more than 100% (beyond \(T\)).

<div data-widget="portfolios-tangency" data-title="Tangency portfolio and the CML"></div>

Things to try in the widget: move the grey line from \(r_f\) around the frontier and check that it is always flatter than the CML. (Extra, not on the slides and not tested: change \(r_f\) and watch \(T\) move; the slides always work with one given \(r_f\).) Slide "your weight in T" and check that the Sharpe ratio never changes along the CML.

:::: example PSet 3-2 bonus: the tangency portfolio of four stocks
For the four stocks of [section 3](/ch/portfolios/limits-of-diversification/) (A 11%/25%, B 14.5%/35%, C 9%/30%, D 11.5%/32%) with \(r_f = 5\%\), Solver finds the Sharpe-maximizing weights (shorting allowed):
\(w_A = 36.75\%\), \(w_B = 42.11\%\), \(w_C = -2.40\%\), \(w_D = 23.54\%\), with \(\sigma_T = 22.93\%\).
(a) Compute \(E[r_T]\) and the Sharpe ratio, and compare with the equally weighted portfolio (11.5%, 20.97%).
(b) An investor wants a volatility of 15%. What should she hold, and what expected return does she get?

::: solution
(a) \(E[r_T] = 0.3675(11\%) + 0.4211(14.5\%) - 0.0240(9\%) + 0.2354(11.5\%) = 4.04\% + 6.11\% - 0.22\% + 2.71\% = 12.64\%\).
\(SR_T = (12.64 - 5)/22.93 = 0.333\). Equally weighted: \(SR = (11.5 - 5)/20.97 = 0.310\). T has more risk than the equally weighted portfolio, but it is better paid for that risk. Note the small **short** position in C: C has the lowest expected return and is correlated with B and D, so the optimizer sells a little of it.

(b) Hold \(T\) and T-bills: \(w_T = 15/22.93 = 65.4\%\) in \(T\) and 34.6% in T-bills.
\(E[r_p] = 5\% + 0.654(12.64\% - 5\%) = 10.00\%\). Check with the CML: \(5\% + 0.333 \times 15\% = 10.0\%\).
Any other portfolio with 15% volatility made from these assets has a lower expected return.
:::
::::

<div data-q="portfolios-tangency-13"></div>

### Choosing a point on the CML with the utility function

With \(U = E - \frac{\gamma}{2}\sigma^2\) you can rank points on the CML directly.

::: note Notation across the course
- **Risk aversion:** \(\gamma\) here (the L11 annotation) is written \(A\) in L13–14 (\(U = E - \tfrac12 A\,\Var\)). Same thing.
- **Weights:** this site writes \(w\) (section 2) or \(y\) (here) for the weight in the **risky** portfolio. The Risk & Return
  recitation (Example 2) uses \(w\) for the weight in the **risk-free** asset. Always check which weight a problem defines.
- **Market portfolio:** from the CAPM on, the market is written \(M\) or \(m\) (\(r_M\) = \(r_m\)); the slides use both.
:::

::: example Two investors, one tangency portfolio
\(r_f = 3\%\); \(T\) has \(E = 10\%\), \(\sigma = 20\%\). A portfolio with weight \(y\) in \(T\) has \(E = 3\% + 7\%\,y\) and \(\sigma = 20\%\,y\).

| \(y\) (weight in T) | 25% | 50% | 75% | 100% | 150% |
|---|---:|---:|---:|---:|---:|
| \(E[r_p]\) | 4.75% | 6.50% | 8.25% | 10.00% | 13.50% |
| \(\sigma_p\) | 5% | 10% | 15% | 20% | 30% |
| \(U\) for \(\gamma = 4\) | 4.25% | **4.50%** | 3.75% | 2.00% | −4.50% |
| \(U\) for \(\gamma = 1\) | 4.63% | 6.00% | 7.13% | 8.00% | **9.00%** |

The cautious investor (\(\gamma = 4\)) prefers half in T-bills. The tolerant one (\(\gamma = 1\)) prefers to borrow 50% and hold 150% in \(T\). They hold **the same risky portfolio** in different amounts.
:::

::: note Beyond the course: the optimal weight
Maximizing \(U\) over \(y\) gives \(y^* = \dfrac{E[r_T] - r_f}{\gamma\,\sigma_T^2}\) (here \(0.07/(4 \times 0.04) = 0.44\) and \(0.07/(1 \times 0.04) = 1.75\)). It appears only in the optional CAPM-derivation appendix (L13–14 s.44–45, where risk aversion is written \(A\) instead of \(\gamma\) and the weight in the market is \(w\)); no problem set, recitation or review slide uses it, so you won't need it on the exam. Exam questions give you candidates to compare, or a target risk or return.
:::

## Reading the CML: a recitation-style problem

:::: example A portfolio on the CML (in the style of the Risk & Return recitation, Example 2)
\(r_f = 6\%\). The tangency portfolio (here, the market portfolio M) has \(E[r_M] = 15\%\) and \(\sigma_M = 20\%\). A portfolio on the CML has an expected return of 16%. Find (a) its composition, (b) its SD, (c) its correlation with M, and (d) its beta.

::: solution
(a) On the CML the portfolio combines \(r_f\) and M. Weight \(y\) in M: \(16\% = 6\% + y(15\% - 6\%) \Rightarrow y = 10/9 = 111.1\%\). The risk-free weight is \(-11.1\%\): you borrow 11.1% of your wealth.

(b) \(\sigma_p = 1.111 \times 20\% = 22.22\%\). Check with the CML: \(6\% + \frac{9}{20} \times 22.22\% = 16\%\).

(c) The portfolio's only risky component is M, so its return is \(r_p = 1.111\,r_M - 0.111\,r_f\). It moves one-for-one (scaled) with M, so the **correlation is exactly 1**. Every CML portfolio is perfectly correlated with \(T\).

(d) Beta (see [covariance and beta](/ch/risk-statistics/covariance-beta/)) \(= \Cov(r_p, r_M)/\sigma_M^2 = 1.111\,\sigma_M^2/\sigma_M^2 = 1.11\). The risk-free asset contributes zero. This links to portfolio betas in the [CAPM chapter](/ch/capm/).
:::
::::

<div data-q="portfolios-tangency-06"></div>

## Nothing beats the tangency portfolio's Sharpe ratio

Because \(T\) has the **maximum** Sharpe ratio, no asset or portfolio can lie **above** the CML. Individual stocks lie **below** it (L20 s.25–27; the Session 13 recap, L13–14 s.5, plots Alphabet, Meta and Apple as a "cloud of points" to the right of the frontier). They carry idiosyncratic risk that earns no reward, so their Sharpe ratios are low. This gives a quick consistency check (PSet 3-5 style, with \(T\) = the market under the CAPM):

- Asset A: \(E = 9\%\), \(\sigma = 35\%\); tangency portfolio: \(E = 7\%\), \(\sigma = 35\%\). **Inconsistent.** A would have a higher Sharpe ratio than \(T\) for any \(r_f\) (same SD, higher return). \(T\) could not be the tangency portfolio.
- Asset A: \(E = 11\%\), \(\sigma = 35\%\); \(T\): \(E = 12\%\), \(\sigma = 20\%\); \(r_f = 2\%\). \(SR_A = 9/35 = 0.257 < SR_T = 10/20 = 0.50\). **Consistent.** A lies below the CML, as individual assets should.

<div data-q="portfolios-tangency-08"></div>

## From optimal diversification to the CAPM (L20 s.27)

Everything so far is advice for **one** investor. Now suppose **all** investors agree on expected returns, variances and covariances, and can borrow and lend at the same \(r_f\). Then they all compute the **same** \(T\) and all hold it. Every investor's risky holdings are in the same proportions, and together investors own the whole market. So **\(T\) must be the market portfolio**. The CML becomes \(E[r_p] = r_f + \frac{E[r_M] - r_f}{\sigma_M}\sigma_p\).

That is the starting point of the CAPM, covered in the [next chapter](/ch/capm/market-portfolio/). The CML (x-axis: SD, slope = Sharpe ratio of M) describes **efficient portfolios only**. To price **individual** assets the CAPM uses the security market line (x-axis: beta, slope = \(E[r_M] - r_f\)). A stock's expected return is *not* a function of its own volatility.

::: pitfall Common mistakes
- **Sharpe ratio uses the excess return** \(E[r] - r_f\), not \(E[r]\).
- **Leverage does not change the Sharpe ratio.** Borrowing to hold 150% of \(T\) moves you along the CML. Excess return and SD both scale by 1.5.
- **Tangency ≠ GMV.** The tangency portfolio maximizes return per unit of risk. The GMV portfolio minimizes risk. They coincide only in special cases.
- **The CML is for efficient portfolios.** Don't use it to find an individual stock's required return. Stocks lie below it. Use the SML/CAPM.
- **"Risk-averse investors should hold safer stocks."** No. With a risk-free asset, they should hold *less of the same* risky portfolio \(T\).
:::

::: exam How this is tested
The L20 review highlights: the Sharpe ratio, "the tangency portfolio has the highest Sharpe ratio", the CML equation and slope, and the step from tangency to market portfolio. Expect to: compute Sharpe ratios and pick the best portfolio; find the weight in \(T\) for a target return or risk (with borrowing if \(w > 1\)); find the SD, correlation (= 1) and beta of a CML portfolio (recitation style); judge whether a set of numbers is consistent with \(T\) being the tangency/market portfolio (PSet 3-5). Expect True/False on two-fund separation and on leverage not changing the Sharpe ratio.
:::

::: recap
- Sharpe ratio \(= (E[r_P] - r_f)/\sigma_P\) is the slope of the line from \(r_f\) to \(P\).
- The tangency portfolio \(T\) maximizes the Sharpe ratio. The CML \(E[r_p] = r_f + SR_T\,\sigma_p\) dominates every other risky portfolio.
- Two-fund separation: everyone holds \(T\) plus the risk-free asset. Risk aversion only sets the weight in \(T\): lend if cautious, borrow if tolerant.
- All CML portfolios have the same Sharpe ratio and correlation +1 with \(T\). Nothing lies above the CML.
- If everyone agrees on the inputs, \(T\) = the market portfolio, which leads to the CAPM.
:::
