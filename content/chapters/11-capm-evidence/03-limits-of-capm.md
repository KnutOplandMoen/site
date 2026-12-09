---
title: 'Limits of the CAPM: Buffett, the Flat SML, Size and Value'
summary: 'In the data, average returns rise with beta far less than the CAPM predicts. Low-beta stocks beat the SML, high-beta stocks fall short of it, and small and value stocks earn more than their betas justify.'
slides: 'L13–14 s.64–69'
minutes: 22
---

::: motivation
Berkshire Hathaway turned $1 invested in October 1976 into several thousand dollars by 2023. The S&P 500 turned it into about $150, and Berkshire did this with similar or lower volatility. If the CAPM is right and alpha should be zero, how can Warren Buffett exist? The question matters beyond Omaha. Every cost-of-capital number a CFO plugs into a WACC comes from the SML. If the SML is wrong, so is the hurdle rate. This section looks at what the data say about the CAPM's central prediction: **higher beta ⇒ higher average return, one-for-one with the market risk premium.**
:::

## Limit 1: if the CAPM worked, why would Warren Buffett exist? (s.64)

Berkshire's cumulative return from October 1976 to August 2023 dwarfs the S&P 500's (on the lecture's log-scale chart, roughly $1 → several thousand dollars vs. $1 → about $150), with **similar or lower volatility**. The lecture offers three ways to think about it:

1. **How he did it.** Berkshire used **leverage**: it financed part of its investments with debt. And it **bought low-beta stocks**. (See the paper "Buffett's Alpha" posted on Canvas.) Keep this in mind: the next subsection shows that low-beta stocks have historically had *positive* CAPM alphas.
2. **Luck?** If millions of people try to beat the market, some are bound to succeed spectacularly by chance. A single famous winner is weak evidence against the CAPM.
3. **Or the CAPM is a good, but not perfect, approximation of reality.**

<div data-q="capm-evidence-limits-of-capm-14"></div>

## Limit 2: does the CAPM work? Beta-sorted portfolios (s.65–67)

### How the test works

Individual stock betas are noisy (see [Estimating beta](/ch/capm/estimating-beta/)). Researchers therefore **sort stocks into portfolios by their past betas**: the lowest-beta 10% of stocks, the next 10%, and so on. Then they ask whether the portfolios' realized average returns line up on the SML. Portfolios diversify away idiosyncratic noise, so their betas and average returns are measured much more precisely.

The CAPM makes three sharp predictions for such a plot of average **excess** return against beta:
- the points lie on a straight line;
- the line goes through the **origin** (zero beta ⇒ zero risk premium);
- its slope equals the **market risk premium**.

### Early evidence: Fischer Black (1931–1991)

Fischer Black's study ("Beta and return", 1993) of ten beta-sorted portfolios found that average returns are **significantly related to beta**: high-beta portfolios earned more on average. The fit was not perfect, though. **High-beta portfolios fell below the SML and low-beta portfolios landed above it**, so a line fitted through the ten points is **flatter** than the SML. For example, the lowest-beta portfolio (β ≈ 0.5) earned a risk premium of about 8–9% a year, while the highest (β ≈ 1.55) earned about 17%, well below the roughly 22% the market line predicts.

### Updated evidence is less supportive (1963–2024)

With Ken French's data (U.S. stocks, monthly, July 1963 – December 2024), the picture gets worse for the CAPM:

| Five beta-sorted portfolios | Lowest β | 2 | 3 | 4 | Highest β |
|---|---:|---:|---:|---:|---:|
| Average annual return | 11.2% | 12.8% | 13.0% | 13.7% | 14.8% |

Average returns do rise with beta, but only by about 3.6 percentage points from the lowest to the highest quintile ("notice the y-axis scale!": the bar chart starts at 10%). With ten portfolios the realized excess returns are roughly **flat at 7–10%** across betas from about 0.6 to 1.6. The CAPM line rises from about 4% to about 11% over the same range.

:::: example Alphas of beta-sorted portfolios (L13–14 s.67, approximate readings)
The CAPM line on the slide implies a market risk premium of about 7% (it passes through the origin and about 12.5% at β = 1.75). The lowest-beta portfolio (β ≈ 0.6) had a realized excess return of about 7.1% a year, and the highest-beta portfolio (β ≈ 1.6) about 9.4%. (a) Compute each portfolio's CAPM alpha. (b) Compare the slope of the line through these two points with the SML's slope.

::: solution
**(a)** CAPM predictions (excess-return form, \(\beta \times \text{MRP}\)):
- Low β: \(0.6 \times 7\% = 4.2\%\) predicted vs 7.1% realized ⇒ \(\alpha \approx +2.9\%\).
- High β: \(1.6 \times 7\% = 11.2\%\) predicted vs 9.4% realized ⇒ \(\alpha \approx -1.8\%\).

**(b)** Empirical slope \(= (9.4 - 7.1)/(1.6 - 0.6) = 2.3\%\) per unit of beta, about a third of the SML's 7%. The slide does not print the fitted line's numbers; reading the points off the chart, a line through all ten portfolios has an intercept of roughly 5–6% and a slope of roughly 2–3.5% (approximate, our own reading), where the CAPM predicts 0 and 7%. **The empirical SML is too flat:** low-beta stocks earn more than the CAPM says, and high-beta stocks less.
:::
::::

The lecture also posts an Excel file on Canvas with the ten beta-sorted portfolios, as an optional exercise: compute each portfolio's CAPM prediction and see how far the realized returns are from it. The widget below lets you do the same thing visually.

<div data-widget="capm-evidence-flat-sml" data-title="The flat SML: beta-sorted portfolios vs the CAPM"></div>

<div data-q="capm-evidence-limits-of-capm-07"></div>

### Connecting the dots: low beta plus leverage

The flat SML explains how "buy low-beta stocks and lever them up" can beat the market, the strategy the lecture attributes to Berkshire ("Warren Buffett exposure to low beta stock is high", s.67).

:::: example Levering a low-beta portfolio (new)
Let \(r_f = 3\%\) and MRP = 6%. A portfolio of low-beta stocks has \(\beta_L = 0.7\) and, as in the historical data, earns an average return of 9% a year. (a) What is its CAPM alpha? (b) How much do you invest in L, per dollar of your own money, to reach a beta of 1 by borrowing at \(r_f\)? (c&#41; What is the levered portfolio's expected return, and how does it compare with the market's?

::: solution
**(a)** Required: \(3\% + 0.7 \times 6\% = 7.2\%\). \(\alpha_L = 9\% - 7.2\% = +1.8\%\).

**(b)** Put weight \(w\) in L and \(1-w\) in T-bills: \(w \times 0.7 = 1 \Rightarrow w = 1/0.7 = 142.9\%\). Borrow 42.9% at \(r_f\).

**(c&#41;** \(E[r] = r_f + w\,(E[r_L] - r_f) = 3\% + 1.429 \times 6\% = 11.57\%\), versus 9% for the market with the same beta of 1. The levered portfolio's alpha is \(1.429 \times 1.8\% = 2.57\%\): **leverage scales up the alpha along with the beta.**

If the CAPM held, \(\alpha_L\) would be zero and leverage would just reproduce the market's 9%. The strategy works only because the empirical SML is flat. It also needs the ability to borrow cheaply and steadily, which Berkshire had and most investors do not.
:::
::::

<div data-q="capm-evidence-limits-of-capm-11"></div>

## Limit 3: Fama and French: size and value (s.68–69)

Fama and French (1992) sorted stocks on two characteristics other than beta:
- **size**: market capitalization;
- **book-to-market (B/M)**: book value of equity divided by market value of equity. **High B/M = "value" stocks** (cheap relative to their accounting book value, often mature or out-of-favor firms). **Low B/M = "growth" stocks** (the market prices in a lot of future growth).

::: definition The size and value effects
- **Size effect:** small stocks outperformed large stocks, by more than their betas predict.
- **Value effect:** high-B/M (value) stocks outperformed low-B/M (growth) stocks, **even though growth stocks have higher betas**. Under the CAPM, growth stocks should therefore have earned *more*.
:::

The lecture's updated data (each year, all U.S. stocks are sorted into ten portfolios on the previous year's B/M or size; July 1963 – July 2025):


| Decile | B/M sort (1 = growth … 10 = value) | Size sort (1 = smallest … 10 = largest) |
|---|---:|---:|
| 1 | 7.2 | 9.2 |
| 2 | 8.2 | 9.3 |
| 3 | 8.2 | 9.9 |
| 4 | 7.2 | 9.5 |
| 5 | 7.3 | 9.8 |
| 6 | 8.9 | 8.9 |
| 7 | 7.8 | 9.3 |
| 8 | 10.0 | 8.9 |
| 9 | 11.6 | 8.2 |
| 10 | 11.5 | 7.1 |

(Average annual excess returns in %, read from the slide's bar charts.)

The slide's second row of charts compares each portfolio's **CAPM-predicted** excess return with its **actual** average excess return:
- **B/M portfolios lie far off the 45° line.** The CAPM predicts roughly 6.5–8.3% for all of them, but actual returns range from about 7% to 11.6%. The value portfolios have **large positive CAPM alphas** (about +3% to +4%).
- **Size portfolios lie close to the 45° line.** Their betas explain their returns reasonably well, so the CAPM does better on size than on value. (The slide adds that the fit "looks slightly better for longer-horizon returns".)

The slide's verdict: value firms (and, more weakly, small firms) earn higher returns, and this **doesn't align with the CAPM**.

<figure class="fig">
<svg viewBox="0 0 680 270" width="100%" role="img" aria-label="Average excess returns of book-to-market and size deciles">
<line class="grid" x1="50" x2="320" y1="220.0" y2="220.0"/><text x="44" y="224" text-anchor="end">0%</text><line class="grid" x1="50" x2="320" y1="156.7" y2="156.7"/><text x="44" y="160.7" text-anchor="end">4%</text><line class="grid" x1="50" x2="320" y1="93.3" y2="93.3"/><text x="44" y="97.3" text-anchor="end">8%</text><line class="grid" x1="50" x2="320" y1="30.0" y2="30.0"/><text x="44" y="34" text-anchor="end">12%</text>
<rect class="f2" x="54" y="106.0" width="19" height="114.0"/><rect class="f2" x="81" y="90.2" width="19" height="129.8"/><rect class="f2" x="108" y="90.2" width="19" height="129.8"/><rect class="f2" x="135" y="106.0" width="19" height="114.0"/><rect class="f2" x="162" y="104.4" width="19" height="115.6"/><rect class="f2" x="189" y="79.1" width="19" height="140.9"/><rect class="f2" x="216" y="96.5" width="19" height="123.5"/><rect class="f2" x="243" y="61.7" width="19" height="158.3"/><rect class="f2" x="270" y="36.3" width="19" height="183.7"/><rect class="f2" x="297" y="37.9" width="19" height="182.1"/>
<line class="axis" x1="50" x2="320" y1="220" y2="220"/><text x="185" y="18" text-anchor="middle">10 book-to-market portfolios</text><text x="50" y="238">Growth (low B/M)</text><text x="320" y="238" text-anchor="end">Value (high B/M)</text>
<line class="grid" x1="385" x2="655" y1="220.0" y2="220.0"/><text x="379" y="224" text-anchor="end">0%</text><line class="grid" x1="385" x2="655" y1="156.7" y2="156.7"/><text x="379" y="160.7" text-anchor="end">4%</text><line class="grid" x1="385" x2="655" y1="93.3" y2="93.3"/><text x="379" y="97.3" text-anchor="end">8%</text><line class="grid" x1="385" x2="655" y1="30.0" y2="30.0"/><text x="379" y="34" text-anchor="end">12%</text>
<rect class="f3" x="389" y="74.3" width="19" height="145.7"/><rect class="f3" x="416" y="72.7" width="19" height="147.3"/><rect class="f3" x="443" y="63.3" width="19" height="156.7"/><rect class="f3" x="470" y="69.6" width="19" height="150.4"/><rect class="f3" x="497" y="64.8" width="19" height="155.2"/><rect class="f3" x="524" y="79.1" width="19" height="140.9"/><rect class="f3" x="551" y="72.7" width="19" height="147.3"/><rect class="f3" x="578" y="79.1" width="19" height="140.9"/><rect class="f3" x="605" y="90.2" width="19" height="129.8"/><rect class="f3" x="632" y="107.6" width="19" height="112.4"/>
<line class="axis" x1="385" x2="655" y1="220" y2="220"/><text x="520" y="18" text-anchor="middle">10 size portfolios</text><text x="385" y="238">Smallest</text><text x="655" y="238" text-anchor="end">Largest</text>
<text x="340" y="262" text-anchor="middle">Average annual excess return, U.S. stocks, July 1963 – July 2025</text>
</svg>
<figcaption>Value (high B/M) portfolios earned about 4 percentage points more per year than growth portfolios, and the smallest firms earned about 2 points more than the largest (L13–14 s.69, values read from the slide).</figcaption>
</figure>

:::: example Value vs growth through the CAPM's eyes (new, numbers in the spirit of s.69)
Suppose the growth decile (lowest B/M) has \(\beta = 1.10\) and the value decile (highest B/M) has \(\beta = 0.95\). Their average excess returns are 7.2% and 11.5%, and the MRP is 6.5%. (a) What return difference does the CAPM predict between value and growth? (b) What is the actual difference? (c&#41; What is the difference in their CAPM alphas?

::: solution
**(a)** Predicted value − growth \(= (0.95 - 1.10) \times 6.5\% = -0.975\%\). The CAPM says growth should earn about 1 point **more**, because it has the higher beta.

**(b)** Actual: \(11.5\% - 7.2\% = +4.3\%\). Value earned 4.3 points **more**.

**(c&#41;** \(\alpha_V - \alpha_G = 4.3\% - (-0.975\%) = 5.275\% \approx 5.3\%\) a year. The CAPM gets not just the size but the **sign** of the value–growth spread wrong.
:::
::::

<div data-q="capm-evidence-limits-of-capm-09"></div>

### So, what would a hedge fund manager do?

The lecture ends Part A with a provocative question: "If you were a hedge fund manager, what would you do with this info? **Can you get return without risk… or is CAPM beta just not the full measure of risk?**"

A manager might buy value and low-beta stocks (levered) and short growth and high-beta stocks. Whether this is a free lunch or fair compensation for some *other* risk is exactly the question of the [next section](/ch/capm-evidence/factor-models/). For now, the slide's bottom line: **"CAPM is a good starting point… but not the end of the story."**

::: note Beyond the course: why it might matter for managers
The table below is our own reading of what the evidence *could* mean for corporate practice. It is interpretation, not slide content, and it is not tested.

| Evidence | A possible implication for practice (interpretation) |
|---|---|
| Flat SML (low β above, high β below) | Taken literally, CAPM hurdle rates may be too **low** for low-beta projects and too **high** for high-beta ones, relative to what investors have historically earned. |
| Value effect | A mature, high-B/M firm may face a higher cost of equity than its beta suggests. A glamorous growth firm may face a lower one. |
| Size effect | Weaker in recent data, and size portfolios sit close to the CAPM line. Don't add an automatic "small-firm premium" without thinking. |
| Buffett | Investors who can lever low-beta stocks have historically earned positive alpha. Most cannot borrow as cheaply. |

Even so, as the [factor-models section](/ch/capm-evidence/factor-models/) shows, most CFOs still use the CAPM, often cross-checked with a multifactor model. Whether these patterns are risk or mispricing is not settled.
:::

::: pitfall Common mistakes
- **"Value stocks earn more because they are riskier in CAPM terms."** No. Growth stocks have the *higher* betas, so the value premium is a CAPM **failure**, not a CAPM prediction.
- **"Small firms underperform."** The opposite: small firms have earned somewhat more than large firms (though the size portfolios are close to the CAPM line).
- **"Beta is unrelated to returns."** Too strong. Early tests found a significant positive relation; the problem is that it is **flatter** than predicted.
- **Reading the SML in excess returns.** When the y-axis is the *excess* return, the CAPM line goes through the **origin**, not through \(r_f\).
- **Ignoring leverage when evaluating a levered low-beta strategy.** Leverage multiplies beta *and* alpha by the same factor.
- **Forgetting the borrowing rate.** The levered low-beta trade beats the market only if you can borrow at (close to) \(r_f\). At a higher borrowing rate, each extra point of borrowing cost on the borrowed amount comes straight out of the return (a friction, s.71).
:::

::: exam How this is tested
Expect T/F items such as "high-beta stocks have historically earned as much more as the CAPM predicts" (false: flatter SML), "value stocks have higher betas than growth stocks" (false), "small firms underperform large ones" (false), and "Buffett's record proves the CAPM wrong" (not necessarily: luck, or leverage plus low beta). Numerically: compute alphas of beta-sorted or B/M-sorted portfolios from a given MRP, the slope of an empirical line vs the SML, or the return of a levered low-beta portfolio.
:::

::: recap Recap
- Buffett: much higher returns than the S&P 500 with similar volatility, via **leverage + low-beta stocks**. Luck, or the CAPM is only an approximation.
- Beta-sorted portfolios: returns rise with beta (Black: significant), but the empirical SML is **flatter** than predicted. Low-β portfolios have positive alphas, high-β negative. Since 1963 the line is almost flat (lowest to highest quintile: 11.2% → 14.8%).
- Fama–French (1992): **small** stocks and **value** (high B/M) stocks earned more than the CAPM predicts, even though growth stocks have higher betas. B/M portfolios are far from the CAPM line; size portfolios are close.
- "CAPM is a good starting point… but not the end of the story." Next: is it alpha, or a missing risk factor?
:::
