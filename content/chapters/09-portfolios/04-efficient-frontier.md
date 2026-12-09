---
title: 'Mean–Variance Preferences and the Efficient Frontier'
summary: 'Investors like expected return and dislike variance. Among all feasible portfolios, only those on the upper edge, the efficient frontier, can be a rational choice.'
slides: 'L11 s.81–88, 99 (optional); L20 s.25'
minutes: 20
---

::: motivation
Why not simply pick the best asset? Because **we don't know in advance which asset will do best** (L11 s.81). Portfolios reduce unnecessary risk and let each investor tune the risk–return trade-off. But with many assets there are infinitely many possible portfolios. Which one is "best"? To answer that we need two things: a description of **what investors want** (preferences), and a map of **what is achievable** (the feasible set and its frontier). This is the mean–variance portfolio-selection framework (Markowitz's, pictured on L11 s.89).
:::

## What investors want: mean–variance preferences

The course assumes investors care about two numbers of their **total** portfolio: they like a higher expected return and dislike a higher standard deviation (L11 s.82). The lecture's annotation turns that into a utility function:

::: formula Mean–variance utility (L11 s.82, annotated)
\[ U(R_p) = E[R_p] - \frac{\gamma}{2}\Var(R_p) \]
\(\gamma > 0\) is the **coefficient of risk aversion**. Higher \(\gamma\) means variance hurts more. Use decimals: \(E = 0.10\), \(\Var = 0.20^2 = 0.04\).
:::

\(U\) works like a risk-adjusted return. It is the return you would accept *for sure* in exchange for the risky portfolio: a **certainty equivalent** (an interpretation, not on the slides, that follows directly from the formula). A risk-free asset has \(\Var = 0\), so its utility is just \(r_f\).

:::: example Choosing among three portfolios
A: \(E = 8\%\), \(\sigma = 10\%\). B: \(E = 12\%\), \(\sigma = 20\%\). C: \(E = 15\%\), \(\sigma = 30\%\).
Which portfolio does an investor with \(\gamma = 3\) choose? And one with \(\gamma = 1\)?

::: solution
\(\gamma = 3\): \(U_A = 0.08 - 1.5(0.01) = 0.065\); \(U_B = 0.12 - 1.5(0.04) = 0.060\); \(U_C = 0.15 - 1.5(0.09) = 0.015\). **A** is best.

\(\gamma = 1\): \(U_A = 0.08 - 0.5(0.01) = 0.075\); \(U_B = 0.12 - 0.5(0.04) = 0.100\); \(U_C = 0.15 - 0.5(0.09) = 0.105\). **C** is best.

The same menu, but different choices: the more risk-averse investor gives up return for safety. The \(\gamma = 3\) investor values A like a sure 6.5%.
:::
::::

<div data-q="portfolios-efficient-frontier-02"></div>

### Indifference curves

An **indifference curve** is the set of (SD, expected return) combinations that give the same utility (L11 s.83). Solving \(U = E - \frac{\gamma}{2}\sigma^2\) for \(E\):

\[ E = U + \frac{\gamma}{2}\sigma^2 . \]

- The curves **slope upward**. To accept more risk, the investor needs more expected return.
- They are **convex**. Each extra unit of risk requires a bigger return premium.
- **Higher curves are better.** The intercept is \(U\): a risk-free return with the same utility (a "certainty equivalent"; interpretation, not on the slides).
- **Higher \(\gamma\) means steeper curves.** The annotation: "the higher the γ, the higher the slope". A very risk-averse investor needs a large return premium to take a little more risk.

The investor's problem (L11 s.83): **maximize expected return for a given amount of risk, or equivalently minimize risk for a given expected return**, and then pick the point on the **highest attainable indifference curve**.

## What is achievable: the feasible set and its frontier

With two risky assets, the achievable portfolios form a single curve (the hyperbola of [section 1](/ch/portfolios/two-asset/)). With three or more, you choose two or more weights freely, and the feasible set becomes an **area**, not a line (L11 s.85–87). The **left edge** of that area is what matters.

::: definition Minimum-variance frontier, GMV portfolio, efficient frontier
- **Minimum-variance (mean–variance) frontier**: for each target expected return, the portfolio with the **lowest** possible SD. It is the left boundary of the feasible set.
- **Global minimum-variance (GMV) portfolio**: the leftmost point of the frontier, the lowest-risk portfolio of risky assets.
- **Efficient frontier**: the **upper** part of the minimum-variance frontier, above the GMV portfolio. These portfolios have the highest expected return for their level of risk. Points below the GMV are **inefficient**: another portfolio has the same SD and a higher expected return.
:::

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img">
<line class="grid" x1="56" x2="620" y1="256.0" y2="256.0"/><text x="50" y="260.0" text-anchor="end">4%</text>
<line class="grid" x1="56" x2="620" y1="182.2" y2="182.2"/><text x="50" y="186.2" text-anchor="end">8%</text>
<line class="grid" x1="56" x2="620" y1="108.3" y2="108.3"/><text x="50" y="112.3" text-anchor="end">12%</text>
<line class="grid" x1="56" x2="620" y1="34.5" y2="34.5"/><text x="50" y="38.5" text-anchor="end">16%</text>
<text x="56.0" y="272" text-anchor="middle">0%</text>
<text x="212.7" y="272" text-anchor="middle">10%</text>
<text x="369.3" y="272" text-anchor="middle">20%</text>
<text x="526.0" y="272" text-anchor="middle">30%</text>
<line class="axis" x1="56" x2="620" y1="256" y2="256"/><line class="axis" x1="56" x2="56" y1="16" y2="256"/>
<text x="338" y="294" text-anchor="middle">Standard deviation</text><text x="14" y="136" text-anchor="middle" transform="rotate(-90 14 136)">Expected return</text>
<path class="s4 dash" d="M274.0 162.9 L274.1 164.0 L274.3 165.1 L274.6 166.2 L275.0 167.3 L275.5 168.4 L276.1 169.5 L276.9 170.6 L277.7 171.8 L278.7 172.9 L279.8 174.0 L281.0 175.1 L282.3 176.2 L283.7 177.3 L285.2 178.4 L286.8 179.5 L288.5 180.6 L290.3 181.7 L292.2 182.8 L294.1 183.9 L296.2 185.0 L298.4 186.2 L300.6 187.3 L302.9 188.4 L305.3 189.5 L307.8 190.6 L310.4 191.7 L313.0 192.8 L315.7 193.9 L318.5 195.0 L321.3 196.1 L324.2 197.2 L327.2 198.3 L330.2 199.4 L333.3 200.6 L336.5 201.7 L339.7 202.8 L342.9 203.9 L346.2 205.0 L349.6 206.1 L353.0 207.2 L356.4 208.3 L359.9 209.4 L363.4 210.5 L367.0 211.6 L370.6 212.7 L374.3 213.8 L378.0 215.0 L381.7 216.1 L385.4 217.2 L389.2 218.3 L393.1 219.4 L396.9 220.5"/>
<path class="s1" d="M274.0 162.9 L274.1 161.8 L274.3 160.7 L274.6 159.6 L275.0 158.5 L275.5 157.4 L276.1 156.2 L276.9 155.1 L277.7 154.0 L278.7 152.9 L279.8 151.8 L281.0 150.7 L282.3 149.6 L283.7 148.5 L285.2 147.4 L286.8 146.3 L288.5 145.2 L290.3 144.1 L292.2 143.0 L294.1 141.8 L296.2 140.7 L298.4 139.6 L300.6 138.5 L302.9 137.4 L305.3 136.3 L307.8 135.2 L310.4 134.1 L313.0 133.0 L315.7 131.9 L318.5 130.8 L321.3 129.7 L324.2 128.6 L327.2 127.4 L330.2 126.3 L333.3 125.2 L336.5 124.1 L339.7 123.0 L342.9 121.9 L346.2 120.8 L349.6 119.7 L353.0 118.6 L356.4 117.5 L359.9 116.4 L363.4 115.3 L367.0 114.2 L370.6 113.0 L374.3 111.9 L378.0 110.8 L381.7 109.7 L385.4 108.6 L389.2 107.5 L393.1 106.4 L396.9 105.3 L400.8 104.2 L404.7 103.1 L408.7 102.0 L412.7 100.9 L416.7 99.8 L420.7 98.6 L424.7 97.5 L428.8 96.4 L432.9 95.3 L437.0 94.2 L441.2 93.1 L445.4 92.0 L449.5 90.9 L453.7 89.8 L458.0 88.7 L462.2 87.6 L466.5 86.5 L470.8 85.4 L475.0 84.2 L479.4 83.1 L483.7 82.0 L488.0 80.9 L492.4 79.8 L496.8 78.7 L501.2 77.6 L505.6 76.5 L510.0 75.4 L514.4 74.3 L518.8 73.2 L523.3 72.1 L527.7 71.0 L532.2 69.8 L536.7 68.7 L541.2 67.6 L545.7 66.5 L550.2 65.4 L554.8 64.3 L559.3 63.2 L563.8 62.1 L568.4 61.0"/>
<path class="s2 dash" d="M56.0 204.7 L63.8 204.7 L71.7 204.6 L79.5 204.3 L87.3 204.0 L95.2 203.6 L103.0 203.1 L110.8 202.5 L118.7 201.8 L126.5 201.0 L134.3 200.1 L142.2 199.2 L150.0 198.1 L157.8 196.9 L165.7 195.7 L173.5 194.4 L181.3 192.9 L189.2 191.4 L197.0 189.8 L204.8 188.1 L212.7 186.3 L220.5 184.4 L228.3 182.4 L236.2 180.3 L244.0 178.2 L251.8 175.9 L259.7 173.5 L267.5 171.1 L275.3 168.6 L283.2 165.9 L291.0 163.2 L298.8 160.4 L306.7 157.5 L314.5 154.5 L322.3 151.4 L330.2 148.2 L338.0 144.9 L345.8 141.6 L353.7 138.1 L361.5 134.5 L369.3 130.9 L377.2 127.2 L385.0 123.3 L392.8 119.4 L400.7 115.4 L408.5 111.3 L416.3 107.1 L424.2 102.8 L432.0 98.4 L439.8 93.9 L447.7 89.4 L455.5 84.7 L463.3 79.9 L471.2 75.1 L479.0 70.2 L486.8 65.1 L494.7 60.0 L502.5 54.8 L510.3 49.5 L518.2 44.1 L526.0 38.6 L533.8 33.0 L541.7 27.3 L549.5 21.6"/>
<path class="s2" d="M56.0 182.6 L63.8 182.5 L71.7 182.4 L79.5 182.2 L87.3 181.9 L95.2 181.4 L103.0 180.9 L110.8 180.3 L118.7 179.6 L126.5 178.9 L134.3 178.0 L142.2 177.0 L150.0 175.9 L157.8 174.8 L165.7 173.5 L173.5 172.2 L181.3 170.8 L189.2 169.3 L197.0 167.6 L204.8 165.9 L212.7 164.1 L220.5 162.2 L228.3 160.3 L236.2 158.2 L244.0 156.0 L251.8 153.7 L259.7 151.4 L267.5 148.9 L275.3 146.4 L283.2 143.8 L291.0 141.1 L298.8 138.2 L306.7 135.3 L314.5 132.3 L322.3 129.2 L330.2 126.1 L338.0 122.8 L345.8 119.4 L353.7 115.9 L361.5 112.4 L369.3 108.7 L377.2 105.0 L385.0 101.2 L392.8 97.3 L400.7 93.2 L408.5 89.1 L416.3 84.9 L424.2 80.6 L432.0 76.3 L439.8 71.8 L447.7 67.2 L455.5 62.5 L463.3 57.8 L471.2 52.9 L479.0 48.0 L486.8 43.0 L494.7 37.9 L502.5 32.6 L510.3 27.3 L518.2 21.9 L526.0 16.4"/>
<path class="s2 dash" d="M56.0 160.4 L63.8 160.4 L71.7 160.3 L79.5 160.0 L87.3 159.7 L95.2 159.3 L103.0 158.8 L110.8 158.2 L118.7 157.5 L126.5 156.7 L134.3 155.8 L142.2 154.9 L150.0 153.8 L157.8 152.6 L165.7 151.4 L173.5 150.1 L181.3 148.6 L189.2 147.1 L197.0 145.5 L204.8 143.8 L212.7 142.0 L220.5 140.1 L228.3 138.1 L236.2 136.0 L244.0 133.9 L251.8 131.6 L259.7 129.2 L267.5 126.8 L275.3 124.3 L283.2 121.6 L291.0 118.9 L298.8 116.1 L306.7 113.2 L314.5 110.2 L322.3 107.1 L330.2 103.9 L338.0 100.6 L345.8 97.3 L353.7 93.8 L361.5 90.2 L369.3 86.6 L377.2 82.9 L385.0 79.0 L392.8 75.1 L400.7 71.1 L408.5 67.0 L416.3 62.8 L424.2 58.5 L432.0 54.1 L439.8 49.6 L447.7 45.1 L455.5 40.4 L463.3 35.6 L471.2 30.8 L479.0 25.9 L486.8 20.8"/>
<circle class="f2" cx="318.5" cy="130.8" r="5.5"/>
<circle class="f4" cx="274.0" cy="162.9" r="4.5"/>
<text x="266" y="170" text-anchor="end">GMV</text>
<circle class="f3" cx="291.0" cy="182.2" r="4"/>
<text x="286" y="207" text-anchor="middle">Asset 1</text>
<circle class="f3" cx="526.0" cy="71.4" r="4"/>
<text x="534" y="58" text-anchor="start">Asset 2</text>
<text x="526.0" y="123.1" text-anchor="middle">Efficient frontier</text>
<text x="408" y="234" text-anchor="start">Inefficient branch</text>
<text x="64" y="121" >Indifference curves (γ = 2)</text>
<text x="309.1" y="116.0" text-anchor="end">Best choice</text>
</svg>
<figcaption>Two risky assets (asset 1: E = 8%, σ = 15%; asset 2: E = 14%, σ = 30%; ρ = 0.1). The solid upper branch is the efficient frontier, starting at the GMV portfolio (red). The dashed lower branch is inefficient. The investor (γ = 2) picks the frontier point that touches the highest indifference curve (gold). The dashed gold curves are a lower (worse) and a higher (unattainable) level of utility.</figcaption>
</figure>

**Why only the efficient frontier?** Take any portfolio on the lower branch. Move straight **up** to the upper branch: same SD, higher expected return. Every investor who likes return and dislikes risk prefers the upper point, whatever their \(\gamma\). The lecture marks this "same volatility, higher return!" on the IBM–Merck curve (L11 s.84). Interior points of the feasible area are dominated in the same way: move left to the frontier for less risk at the same return.

<div data-q="portfolios-efficient-frontier-05"></div>

### Locating the GMV portfolio: read it off a table

The course finds the frontier the way the lecture does on L11 s.70: **compute the mean and SD for a grid of weights, then look**. The row with the lowest SD is (close to) the GMV portfolio. Rows on one side of it form the efficient branch, and rows on the other side are inefficient. With many assets the same search is done with Excel Solver (L11 s.99). You can also slide the weight in the [two-asset widget](/ch/portfolios/two-asset/) and watch the SD.

:::: example Would anyone invest in a dominated stock? (PSet 3-1 Q1)
ABC: \(E[r] = 20\%\), \(\sigma = 20\%\). XYZ: \(E[r] = 15\%\), \(\sigma = 25\%\). \(\rho = 0.2\). ABC has a higher expected return **and** lower risk. Would any mean–variance investor hold XYZ?

::: solution
**Yes.** With \(\sigma_{12} = 0.2(0.2)(0.25) = 0.01\), compute a few mixes with the two-asset formulas of [section 1](/ch/portfolios/two-asset/):

| Weight in ABC | 100% | 90% | 80% | 70% | 60% | 50% | 40% |
|---|---:|---:|---:|---:|---:|---:|---:|
| \(E[r_p]\) | 20.00% | 19.50% | 19.00% | 18.50% | 18.00% | 17.50% | 17.00% |
| \(\sigma_p\) | 20.00% | 18.66% | 17.69% | 17.15% | 17.09% | 17.50% | 18.36% |

Moving from 100% ABC to 90% ABC costs 0.5 percentage points of expected return but cuts the SD from 20% to 18.66%. The SD keeps falling until about 60–70% ABC (lowest in the table: 17.09% at 60%) and then rises again. So the GMV portfolio holds roughly a third of its money in XYZ, and every frontier portfolio between the GMV and ABC contains some XYZ. A cautious investor prefers these mixes to ABC alone.

XYZ is **dominated as a stand-alone asset**, but its low correlation with ABC makes it **useful in a portfolio**. Investors care about the risk and return of the total portfolio, not of each asset in isolation. Notice also the rows at 50% and 40% ABC: each has a *higher* SD and a *lower* expected return than the 60% row. They are on the inefficient branch.
:::
::::

<div data-q="portfolios-efficient-frontier-08"></div>

::: example IBM and Merck (L11 s.70 and s.84)
The lecture's table (section 1) gives the SD for weights of 0%, 10%, …, 100% IBM. The SD is lowest at 40% IBM (5.57%) and almost the same at 50% (5.58%), so the GMV portfolio lies between 40% and 50% IBM. A finer grid (or Solver) puts it at about 44% IBM, with \(\sigma \approx 5.56\%\) and a mean of about 0.927% per month.

Every mix with **less** IBM than that lies on the inefficient lower branch. Take 10% IBM (mean 0.91%, SD 6.45%). On the upper branch, a mix with about 79% IBM has exactly the same SD of 6.45% and a mean of about 0.947%. Same risk, more return: the 10% mix is dominated. (The table's 80% row, mean 0.95% and SD 6.52%, is almost the same point.)
:::

::: note Beyond the course: a closed form for the two-asset GMV weight
Setting the derivative of \(w^2\sigma_1^2 + (1-w)^2\sigma_2^2 + 2w(1-w)\sigma_{12}\) to zero gives \(w_1^{GMV} = \dfrac{\sigma_2^2 - \sigma_{12}}{\sigma_1^2 + \sigma_2^2 - 2\sigma_{12}}\) (e.g. 63.6% ABC above, 44.3% IBM). This formula is not on the slides and is not tested. On the exam, locate the minimum-variance mix from computed portfolios, as in the tables above. The special case \(\rho = -1\), where \(w_1 = \sigma_2/(\sigma_1+\sigma_2)\) makes the portfolio riskless, follows from L11 s.67 and *is* course material ([section 1](/ch/portfolios/two-asset/)).
:::

## More assets push the frontier north-west

Adding a third stock (GE) to IBM and Merck fills an area and moves the frontier **up and to the left**: lower risk for each expected return (L11 s.87). With six stocks it moves further (L11 s.88).

**Why adding assets can never hurt:** you can always put a weight of zero on the new asset and keep your old portfolio. So the new frontier contains every old portfolio and can only be better (L11 s.88). It improves strictly whenever the new asset is not perfectly correlated with what you already hold.

<div data-q="portfolios-efficient-frontier-10"></div>

::: intuition Efficient portfolios carry no diversifiable risk (L20 s.25)
Suppose a portfolio still carried some idiosyncratic risk. You could diversify that risk away by spreading the money more widely. You would get the same expected return with a lower SD, so the original portfolio could not have been on the frontier. Hence **portfolios on the efficient frontier contain no avoidable, diversifiable risk**. Individual stocks contain a lot of it, which is why they sit well inside the frontier.
:::

## Putting preferences and the frontier together

Without a risk-free asset, the investor's best portfolio is where the **highest indifference curve touches the efficient frontier** (L11 s.84; the gold point in the figure above). A risk-averse investor (steep curves) chooses a point near the GMV portfolio. A risk-tolerant investor (flat curves) moves up the frontier toward riskier, higher-return portfolios. So **different investors hold different risky portfolios**. The [next section](/ch/portfolios/tangency/) shows how adding a risk-free asset changes this.

::: pitfall "Tangency" on L11 s.84 is not the tangency portfolio T
The professor's annotation on L11 s.84 labels this utility-maximizing point "(tangency portfolio)". That refers to the **tangency between the indifference curve and the frontier**, and the point depends on each investor's \(\gamma\). It is *not* the tangency portfolio \(T\) of the [next section](/ch/portfolios/tangency/), which is the maximum-Sharpe-ratio portfolio, needs a risk-free asset, and is the same for every investor.
:::

<div data-q="portfolios-efficient-frontier-18"></div>

::: note Optional (L11 s.99): how the frontier is computed
Formally, each frontier portfolio solves: minimize \(\sum_i\sum_j w_iw_j\sigma_{ij}\) subject to \(\sum_i w_i = 1\) and \(\sum_i w_iE[r_i] = \bar\mu\). Equivalently, maximize expected return for a given variance. With many assets this is done numerically (Excel Solver; see the "Efficient Frontier Excel Guide" on Canvas). Slide 99 is optional material. On the exam you work with portfolios whose means and SDs you can compute, and read the frontier from them.
:::

::: pitfall Common mistakes
- **Minimum-variance frontier ≠ efficient frontier.** The lower branch of the minimum-variance frontier is inefficient.
- **"A dominated asset is worthless."** False: what matters is its contribution to the portfolio (correlation!), as in PSet 3-1.
- **Utility in percent units.** With \(E = 10\) and \(\sigma = 20\) in percent, \(\frac{\gamma}{2}\sigma^2\) explodes. Use decimals.
- **Steep vs flat.** More risk-averse means **steeper** indifference curves, not flatter.
- **The efficient portfolio is not "the" best portfolio** for everyone. Without a risk-free asset, the choice along the frontier depends on \(\gamma\).
:::

::: exam How this is tested
Typical items: True/False about dominated portfolios and the efficient frontier ("only the upper part of the frontier is chosen", "adding assets cannot hurt", "efficient portfolios carry no diversifiable risk"). Expect PSet 3-1 Q1 ("would anyone invest in XYZ?"), locating the minimum-variance mix and the inefficient mixes in a table of computed portfolios (as on L11 s.70), and possibly a short calculation ranking portfolios with \(U = E - \frac{\gamma}{2}\sigma^2\) for a given \(\gamma\) (the course shows this formula only as an annotation on L11 s.82–83, so it is lower priority). Explain your reasoning in one or two sentences: the explanation earns the points.
:::

::: recap
- Mean–variance investors maximize \(U = E[R_p] - \frac{\gamma}{2}\Var(R_p)\). Indifference curves slope upward, and higher \(\gamma\) makes them steeper.
- With 3+ assets the feasible set is an area. Its left boundary is the minimum-variance frontier, and its upper half (above the GMV portfolio) is the efficient frontier.
- Find the GMV portfolio as the lowest-SD mix in a table of computed portfolios. Mixes on its inefficient side are dominated: another mix has the same SD and a higher return.
- Adding assets never hurts: the frontier moves north-west.
- Efficient portfolios carry no diversifiable risk. Without a risk-free asset, each investor picks the frontier point on their highest indifference curve.
:::
