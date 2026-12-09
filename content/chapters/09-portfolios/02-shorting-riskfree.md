---
title: 'Short Selling, Borrowing and the Risk-Free Asset'
summary: 'Negative weights let you bet against a stock or invest borrowed money. Mixing any risky asset with T-bills traces a straight line in mean–SD space.'
slides: 'L11 s.64–65, 71–72'
minutes: 20
---

::: motivation
Two practical questions come up in every portfolio. First: can I earn an expected return **above** the best stock I own? With long-only weights, no, because a weighted average can't exceed its largest input. A broker lets you go further: you can **sell short** one stock, or **borrow on margin**, and put more than 100% of your money in another. Second: what is the simplest way to make a risky portfolio safer, or riskier? Mix it with the **risk-free asset** (T-bills), or borrow to lever it up. Both ideas run on the same formulas as the last section, with weights that may be negative.
:::

## Short selling: negative weights

::: definition Short sale
To **short** a stock, you borrow shares from a broker, sell them today at \(P_0\), and later buy them back at \(P_1\) to return them. You also owe the lender any dividend \(D_1\) paid in the meantime. Your cash flows are \(+P_0\) today and \(-(P_1 + D_1)\) later. That is the exact opposite of owning the stock. You gain when the price **falls**.
:::

In portfolio terms, a short position is a **negative weight**. The weights must still sum to 1, so the short sale proceeds finance an investment above 100% in something else.

:::: example A 150/−50 long–short portfolio
You have $10,000. You short $5,000 of stock B and invest $15,000 (your money plus the proceeds) in stock A.
A: \(E[r] = 12\%\), \(\sigma = 20\%\). B: \(E[r] = 8\%\), \(\sigma = 15\%\). \(\rho_{AB} = 0.5\).
Find the weights, the expected return and the SD.

::: solution
**Weights** (relative to your $10,000 of net worth): \(w_A = 15{,}000/10{,}000 = 150\%\), \(w_B = -5{,}000/10{,}000 = -50\%\). They sum to 100%.

**Expected return.** \(E[r_p] = 1.5(12\%) + (-0.5)(8\%) = 18\% - 4\% = 14\%\). That is above the 12% of the best stock.

**Variance.** Same formula with a negative weight:
\[ \begin{aligned} \sigma_p^2 &= 1.5^2(0.04) + (-0.5)^2(0.0225) + 2(1.5)(-0.5)(0.5)(0.20)(0.15) \\ &= 0.09 + 0.005625 - 0.0225 = 0.073125 \end{aligned} \]
\(\sigma_p = 27.04\%\), well above both stocks.

**Interpretation.** Shorting B *adds* expected return because you pay B's 8% and earn A's 12% on the proceeds. The cross term is now **negative**: since A and B are positively correlated, part of the short B position hedges the extra A exposure. Even so, the leverage makes the portfolio riskier than either stock.
:::
::::

<div data-q="portfolios-shorting-riskfree-09"></div>

### Short sales extend the frontier (L11 s.71)

With long-only weights, the IBM–Merck curve stops at the two stocks. Allowing a negative weight on one stock and more than 100% on the other **extends the curve beyond the endpoints**. For example, 150% IBM and −50% Merck gives

\[ \begin{aligned} E[r_p] &= 1.5(0.96\%) - 0.5(0.90\%) = 0.99\%, \\ \sigma_p &= \sqrt{2.25(0.005914) + 0.25(0.004872) - 1.5(0.000848)} = 11.51\% \end{aligned} \]

per month. The expected return is above IBM's 0.96%, but the volatility rises fast. The lecture's annotation calls this an "extension of your portfolio set if shorting is allowed". You can see it as the dashed part of the curve in the [two-asset widget](/ch/portfolios/two-asset/).

::: note Short-selling in practice
Real short sales need collateral and a borrow fee, and the lender can recall the shares. The course ignores these frictions: a short position is simply a negative weight.
:::

## The risk-free asset

The lecture (L11 s.72) lists three properties of the **risk-free asset** (think of a T-bill held to maturity):

1. Its return is the risk-free rate \(r_f\), known in advance.
2. It has **no risk**: \(\sigma_f = 0\).
3. It has **zero covariance (and zero correlation) with every risky asset**. When the stock market goes up, nothing happens to its value. When the market goes down, nothing happens either.

### Mixing a risky asset with the risk-free asset

Put weight \(w\) in risky asset 1 and \(1-w\) in the risk-free asset. Plug \(\sigma_2 = 0\) and \(\sigma_{12} = 0\) into the two-asset formulas. Two of the three variance terms vanish:

\[ \Var(r_p) = w^2\sigma_1^2 + (1-w)^2 \cdot 0 + 2w(1-w)\cdot 0 = w^2\sigma_1^2 . \]

::: formula Risky asset + risk-free asset
\[ E[r_p] = w\,E[r_1] + (1-w)\,r_f = r_f + w\,(E[r_1] - r_f) \]
\[ \Var(r_p) = w^2\Var(r_1), \qquad SD(r_p) = w\,SD(r_1) \quad (w \ge 0) \]
\(w\): weight in the risky asset; \(1-w\): weight in the risk-free asset (negative means borrowing at \(r_f\)). For \(w < 0\), the SD is \(|w|\sigma_1\).
:::

Both \(E[r_p]\) and \(\sigma_p\) are **linear** in \(w\). Eliminate \(w = \sigma_p/\sigma_1\) and you get a straight line in the (SD, expected return) plane:

\[ E[r_p] = r_f + \frac{E[r_1] - r_f}{\sigma_1}\,\sigma_p . \]

It starts at \(r_f\) on the vertical axis (\(w = 0\)), passes through the risky asset (\(w = 1\)), and continues beyond it if you borrow (\(w > 1\)). Its slope, the extra expected return per unit of SD, is the **Sharpe ratio** of asset 1. That number is central to [section 5](/ch/portfolios/tangency/).

<figure class="fig">
<svg viewBox="0 0 640 300" width="100%" role="img">
<line class="grid" x1="56" x2="620" y1="256.0" y2="256.0"/><text x="50" y="260.0" text-anchor="end">0%</text>
<line class="grid" x1="56" x2="620" y1="196.0" y2="196.0"/><text x="50" y="200.0" text-anchor="end">4%</text>
<line class="grid" x1="56" x2="620" y1="136.0" y2="136.0"/><text x="50" y="140.0" text-anchor="end">8%</text>
<line class="grid" x1="56" x2="620" y1="76.0" y2="76.0"/><text x="50" y="80.0" text-anchor="end">12%</text>
<line class="grid" x1="56" x2="620" y1="16.0" y2="16.0"/><text x="50" y="20.0" text-anchor="end">16%</text>
<text x="56.0" y="272" text-anchor="middle">0%</text>
<text x="212.7" y="272" text-anchor="middle">10%</text>
<text x="369.3" y="272" text-anchor="middle">20%</text>
<text x="526.0" y="272" text-anchor="middle">30%</text>
<line class="axis" x1="56" x2="620" y1="256" y2="256"/><line class="axis" x1="56" x2="56" y1="16" y2="256"/>
<text x="338" y="294" text-anchor="middle">Standard deviation</text><text x="14" y="136" text-anchor="middle" transform="rotate(-90 14 136)">Expected return</text>
<path class="s3" d="M56.0 211.0 L369.3 106.0"/>
<path class="s2" d="M369.3 106.0 L588.7 32.5"/>
<circle class="f3" cx="56.0" cy="211.0" r="4"/>
<circle class="f1" cx="369.3" cy="106.0" r="5"/>
<circle class="f3" cx="212.7" cy="158.5" r="3.5"/>
<circle class="f2" cx="526.0" cy="53.5" r="3.5"/>
<text x="68.5" y="223.0" >rf = 3% (w = 0)</text>
<text x="378.7" y="121.0" >Risky asset: E = 10%, σ = 20% (w = 1)</text>
<text x="222.1" y="176.5" >w = 0.5: lending</text>
<text x="494.7" y="38.5" text-anchor="end">w = 1.5: borrowing</text>
</svg>
<figcaption>Combining a risky asset (E = 10%, σ = 20%) with a 3% risk-free asset. Between r<sub>f</sub> and the asset you are <b>lending</b> (buying T-bills). Beyond the asset you are <b>borrowing</b> at r<sub>f</sub> to invest more than 100% (L11 s.72).</figcaption>
</figure>

::: intuition Why a straight line, not a curve?
Diversification curves come from the cross term \(2w_1w_2\sigma_{12}\). The risk-free asset has zero covariance with everything, so there is no cross term and nothing bends the line. The T-bill doesn't diversify the risky asset. It just **dilutes** it: half the money in T-bills means half the risk, and half the risk premium.
:::

:::: example Lending and borrowing (L11 s.72 annotation: 120% risky, −20% risk-free)
A stock fund has \(E[r] = 10\%\), \(\sigma = 20\%\); \(r_f = 3\%\). Find the mean and SD of (a) 50% fund / 50% T-bills, and (b) 120% fund / −20% T-bills.

::: solution
(a) \(E[r_p] = 0.5(10\%) + 0.5(3\%) = 6.5\%\); \(\sigma_p = 0.5(20\%) = 10\%\). This is lending.

(b) \(E[r_p] = 1.2(10\%) + (-0.2)(3\%) = 12\% - 0.6\% = 11.4\%\); \(\sigma_p = 1.2(20\%) = 24\%\). This is borrowing: for every $100 of your own money you borrow $20 at 3% and invest $120 in the fund.

Both points lie on the same line with slope \((10 - 3)/20 = 0.35\). Check (b): \(3\% + 0.35(24\%) = 11.4\%\).
:::
::::

<div data-q="portfolios-shorting-riskfree-03"></div>

## Buying on margin (L11 s.65)

Borrowing to invest is called **buying on margin**. In weight terms, the risk-free bond gets a **negative** weight. Annotation on the slide: "borrowing (if positive, it would be lending)".

::: example Doubling a portfolio with borrowed money (L11 s.65)
Start from the $100,000 portfolio of section 1 (A 10%, B 60%, C 30%). Borrow $100,000 at \(r_f\) and double every holding:

| Asset | Shares | Price | Dollar investment | Weight |
|---|---:|---:|---:|---:|
| A | 400 | $50 | $20,000 | 20% |
| B | 2,000 | $60 | $120,000 | 120% |
| C | 1,500 | $40 | $60,000 | 60% |
| Risk-free bond | −100,000 | $1 | −$100,000 | −100% |
| **Total (net worth)** | | | **$100,000** | **100%** |

Weights are always computed relative to **your own net investment** ($100,000), so they still sum to 100%. The risky weights total 200%: the portfolio has twice the exposure, and therefore twice the risk premium and twice the SD of the unlevered portfolio.
:::

<div data-q="portfolios-shorting-riskfree-17"></div>

## Leverage cuts both ways

Leverage scales the **realized** return as well as the expected return. With weight \(w\) in the risky asset, \(r_p = w\,r_1 + (1-w)\,r_f\). Suppose you hold 150% in the stock fund (\(r_f = 3\%\)) and the fund falls 20%:

\[ r_p = 1.5(-20\%) + (-0.5)(3\%) = -30\% - 1.5\% = -31.5\% . \]

You lose more than the fund, plus the interest on the loan. Leverage buys a higher expected return with proportionally higher risk. It does not change the risk–return trade-off (the slope of the line). Margin calls and the cost of borrowing make things worse in practice.

## Hitting a target with the risk-free asset

Because everything is linear, targets are easy:

- **Target expected return** \(\bar\mu\): \(w = \dfrac{\bar\mu - r_f}{E[r_1] - r_f}\).
- **Target volatility** \(\bar\sigma\): \(w = \bar\sigma / \sigma_1\).

:::: example Target return with leverage
A fund has \(E[r] = 12\%\), \(\sigma = 18\%\); \(r_f = 4\%\). You have $200,000 and want an expected return of 16%. How much do you borrow, and what is your SD?

::: solution
\(w = (16 - 4)/(12 - 4) = 1.5\): 150% in the fund and −50% in the risk-free asset.
You borrow \(0.5 \times \$200{,}000 = \$100{,}000\) and invest $300,000 in the fund.
\(\sigma_p = 1.5 \times 18\% = 27\%\).
:::
::::

::: pitfall Common mistakes
- **Weights relative to what?** Always relative to your own net investment (equity). Borrowed money shows up as a negative risk-free weight, not as extra wealth.
- **Adding a variance term for the T-bill.** \(\sigma_f = 0\) and \(\Cov(r_1, r_f) = 0\), so only \(w^2\sigma_1^2\) survives. Don't invent a correlation with the risk-free asset.
- **Forgetting the interest cost** in realized levered returns: \(r_p = w\,r_1 + (1-w)\,r_f\) with \(1-w < 0\).
- **Short positions earn minus the return** of the stock (and owe its dividends). A short position in a stock with positive expected return has negative expected return *by itself*. The proceeds, though, are invested elsewhere.
- **Negative SDs don't exist:** if \(w < 0\) in the risky asset, \(\sigma_p = |w|\sigma_1\).
:::

::: exam How this is tested
Expect to compute the mean and SD of a mix of a risky portfolio with T-bills, often with borrowing (\(w > 1\)). Typical questions find the weight for a target return or volatility, or translate a margin position into weights. True/False items test that the line is straight because \(\sigma_f = 0\) and the covariance is zero, and that leverage raises expected return and risk in proportion. In the next chapters the same algebra gives you the CML ([section 5](/ch/portfolios/tangency/)) and portfolio betas ([CAPM](/ch/capm/)).
:::

::: recap
- A short sale is a negative weight. The proceeds can fund weights above 100% elsewhere, extending the frontier beyond the individual assets.
- The risk-free asset has \(\sigma_f = 0\) and zero covariance with risky assets.
- Risky asset + risk-free asset: \(E[r_p] = r_f + w(E[r_1] - r_f)\), \(\sigma_p = w\sigma_1\). This is a straight line with slope \((E[r_1]-r_f)/\sigma_1\).
- \(w < 1\): lending (part in T-bills). \(w > 1\): borrowing at \(r_f\) (margin), with a negative risk-free weight.
- Leverage scales expected excess return and risk by the same factor, and magnifies realized losses.
:::
