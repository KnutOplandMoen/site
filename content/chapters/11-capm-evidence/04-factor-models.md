---
title: 'Alpha or Missing Risk Factor? Fama–French and Beyond'
summary: 'Interpreting CAPM failures, the joint-test problem, the Fama–French three-factor model, macro-announcement days, and why the CAPM remains the benchmark for the cost of equity.'
slides: 'L13–14 s.70–78 (optional s.79–89); L20 s.28, s.32'
minutes: 25
---

::: motivation
You are the CFO of a mid-sized, unglamorous manufacturing firm with a high book-to-market ratio. Your equity beta is 1.0. The CAPM gives a cost of equity of 10%, but an analyst points out that value stocks like yours have historically earned 3–4 points more than the CAPM predicts. Should your hurdle rate be 10% or 14%? On a perpetual project, that difference can flip the NPV from strongly positive to negative. To answer, you must decide what the CAPM's failures *mean*: did investors leave money on the table, or does the CAPM miss risks that investors care about? The final-review deck frames this as "**alpha or missing risk factor?**"
:::

## Three interpretations of CAPM failures (s.71)

First, a precise statement of what the evidence in the [previous section](/ch/capm-evidence/limits-of-capm/) implies. If some strategies (low beta, value, small) earn **predictable alpha**, then the **market portfolio is not mean-variance efficient**. A mean-variance investor could raise her Sharpe ratio by tilting her portfolio toward those positive-alpha strategies, so the market would no longer be the tangency portfolio, contrary to the CAPM.

::: note Slide wording
The printed slide says the investor would "shift **away from**" these strategies. The economics run the other way: an investor who holds the market can improve her Sharpe ratio by shifting **toward** positive-alpha strategies (and away from negative-alpha ones). Either way, the point is that the market is not the best portfolio.
:::

What can we take away? The lecture gives **three** interpretations (the annotation corrects the slide title from "two" to "three"):

::: definition Three interpretations of CAPM failures
1. **Investors are making systematic mistakes.** The CAPM computes required risk premia correctly, but investors ignore opportunities to earn extra return without extra risk. They may be unaware of them, suffer from behavioral biases, or face **frictions** (implementation costs) that leave money on the table. → The alphas are real **mispricing**.
2. **Poor model.** The positive-alpha strategies involve risks that investors dislike but that the CAPM does not capture: **beta with the market does not fully measure systematic risk**. → We need a better model with more risk factors (**multifactor models, ICAPM, APT**). The "alphas" are really **risk premia**.
3. **Data issues.** Empirical tests rest on many assumptions that can fail: constant (not time-varying) betas, a **good proxy for the market portfolio** (the S&P 500 is not the whole market of all assets, including human capital), realized averages ≈ expected returns, etc. → The failures may be partly measurement error.
:::

<div data-q="capm-evidence-factor-models-06"></div>

## The joint-test problem (s.74; L20 s.28)

Suppose we keep finding alpha. Does that prove the market is inefficient? **Maybe — but not necessarily.**

To measure alpha you must first specify what the *right* expected return is, i.e. a **model of risk** (here, the CAPM). Every test of "are there free lunches?" is therefore **jointly** a test of (a) market efficiency and (b) the risk model. If some portfolios earn high returns without high betas, either the market is mispricing them or your model is missing important sources of systematic risk. The data alone cannot tell you which.

::: intuition The broader lesson
"Is the market truly inefficient, or are you missing one or several important sources of systematic risk?" (L20 s.28). Investors likely care about **multiple dimensions of risk**, such as losing their job in a recession, a business failing, or interest rates moving, not just the market's return. An asset that does badly exactly when those things happen should offer a higher expected return, even if its market beta is modest.
:::

**How to argue "alpha or missing risk factor?" in an exam answer.** A complete answer usually has four steps:
1. Compute the alpha against the CAPM (and, if loadings are given, against Fama–French).
2. State the joint-test problem: a nonzero alpha rejects "efficient market **and** this risk model" together, not market efficiency alone.
3. Name the competing explanations: mispricing (investor mistakes or frictions), a missing systematic risk (poor model), or measurement problems (data issues), plus noise and the fact that past alpha need not persist.
4. Say what evidence would tilt the answer. If the alpha disappears once size/value exposures are included, the return came from factor exposure, not manager skill. If the strategy tends to lose exactly in bad economic times (when jobs and business income are also at risk), that supports the risk story.

<div data-q="capm-evidence-factor-models-05"></div>

## The Fama–French three-factor model (s.72–74)

Fama and French argue that their size and value evidence is still consistent with a **risk–return trade-off**. CAPM failures simply mean there is **more than one source of systematic risk**. Other factors, such as labor or entrepreneurial income risk, help determine expected returns. Because firm size and book-to-market predict returns, they use them as **proxies** for whatever other risks investors care about.

::: definition The two new factors
- **SMB ("Small Minus Big")**, \(r_{smb}\): the return on a portfolio that is **long small stocks and short big stocks**.
- **HML ("High Minus Low")**, \(r_{hml}\): the return on a portfolio that is **long high-B/M (value) stocks and short low-B/M (growth) stocks**.

Both are **zero-investment** (long–short) portfolios: the short side finances the long side. Their returns are therefore already "excess" returns, and you **do not subtract \(r_f\)** from them.
:::

::: formula Fama–French three-factor model
\[ E(r_i) - r_f = \underbrace{\beta_{i,m}\,[E(r_m) - r_f]}_{\text{the CAPM part}} + \beta_{i,smb}\,E(r_{smb}) + \beta_{i,hml}\,E(r_{hml}) \]

- \(\beta_{i,m}, \beta_{i,smb}, \beta_{i,hml}\): asset \(i\)'s **factor loadings** (exposures), estimated by a **multiple regression** of \(r_i - r_f\) on \(r_m - r_f\), \(r_{smb}\) and \(r_{hml}\);
- \(E(r_m) - r_f\), \(E(r_{smb})\), \(E(r_{hml})\): the **factor premia**, estimated as the sample-average factor returns;
- a positive \(\beta_{i,smb}\) means the asset behaves like a small stock; a positive \(\beta_{i,hml}\) means it behaves like a value stock, a negative one like a growth stock;
- the model implies zero alpha in the regression \(r_i - r_f = \alpha_i + \beta_{i,m}(r_m - r_f) + \beta_{i,smb} r_{smb} + \beta_{i,hml} r_{hml} + \varepsilon_i\).
:::

**Implementation:** "To implement the model, we now need to estimate three betas in our regression!" Regress the returns of asset \(i\) on the market excess return, the SMB return and the HML return. Then plug the loadings and the factor premia into the formula. The mechanics are the same as for the CAPM (see [Estimating beta](/ch/capm/estimating-beta/)), with two more right-hand-side variables.

:::: example A growth stock under Fama–French (new)
A stock has loadings \(\beta_{m} = 1.1\), \(\beta_{smb} = 0.5\) and \(\beta_{hml} = -0.3\). The market risk premium is 6%, \(E(r_{smb}) = 2\%\), \(E(r_{hml}) = 4\%\), and \(r_f = 3\%\). Compute its expected return under the CAPM and under Fama–French.

::: solution
**CAPM:** \(3\% + 1.1 \times 6\% = 9.6\%\).

**Fama–French:**
\[ E(r_i) = 3\% + 1.1 \times 6\% + 0.5 \times 2\% + (-0.3) \times 4\% = 3\% + 6.6\% + 1.0\% - 1.2\% = 9.4\%. \]

The stock behaves somewhat like a small stock (+1.0%), but its **negative HML loading** (it moves like a growth stock) lowers its required return by 1.2%. On net, Fama–French gives 0.2 points less than the CAPM.
:::
::::

<div data-q="capm-evidence-factor-models-03"></div>

:::: example Why the model choice matters for a capital-budgeting decision (new)
Back to the CFO in the motivation. The all-equity firm has \(\beta_m = 1.0\), \(\beta_{smb} = 0.8\), \(\beta_{hml} = 0.6\). Use \(r_f = 4\%\), MRP = 6%, \(E(r_{smb}) = 2.5\%\), \(E(r_{hml}) = 3.5\%\). A project of average risk for the firm costs $80M and produces $10M a year forever (first cash flow in one year). Compute the cost of equity and the project's NPV under each model.

::: solution
**CAPM:** \(r_E = 4\% + 1.0 \times 6\% = 10\%\). PV \(= 10/0.10 = \$100\text{M}\), so NPV \(= 100 - 80 = +\$20\text{M}\).

**Fama–French:** \(r_E = 4\% + 6\% + 0.8 \times 2.5\% + 0.6 \times 3.5\% = 4\% + 6\% + 2\% + 2.1\% = 14.1\%\).
PV \(= 10/0.141 = \$70.92\text{M}\), so NPV \(= 70.92 - 80 = -\$9.08\text{M}\).

**Interpretation.** The decision flips. If the value and size premia are compensation for real risks (interpretation 2), the firm's investors demand about 14%, and the project destroys value. If they are mispricing (interpretation 1), the firm's shares are simply "cheap", and the true opportunity cost of capital is closer to the CAPM's 10%. This is why practitioners compute both and apply judgment.
:::
::::

### Evidence: order is (largely) restored (s.73)

Plot each size and B/M portfolio's **Fama–French predicted** excess return against its **actual** average excess return (Ken French data, 1963–2024). The points now cluster around the 45° line: predictions of about 5.5–12.6% against actual returns of about 7–11.7%. "Portfolio returns appear related to their factor exposures in the way we would expect." The lecture's verdict: "**Brings order back to the world!** Just need to account for additional risk factors, and then can calculate expected returns more robustly."

Broader lessons (s.74):
- The model explains most of the returns on B/M and size portfolios: good fit (**high \(R^2\)**) and **small alphas**. The final-review deck adds that it "explains CAPM alphas on the book-to-market and size portfolios, as well as many other alphas on other assets".
- Other researchers propose other factors, but the intuition is the same: **include proxies for all the sources of systematic risk**.
- The general principle is the **Arbitrage Pricing Theory (APT)** of Stephen Ross (former MIT Sloan faculty): there is *some* statistical factor model of returns under which every investment has zero alpha. Note what the APT does **not** do: it does not tell you which factors those are. Fama and French picked size and B/M empirically, as proxies, which is why other researchers can propose other factors.

<div data-q="capm-evidence-factor-models-23"></div>

<div data-q="capm-evidence-factor-models-09"></div>

## Macroeconomic announcements: when the CAPM works (s.75–76)

Savor and Wilson (2014) split trading days into days with **scheduled macroeconomic announcements** ("a-days") and all other days ("n-days"):

| 1961–2014 | Days/yr | Mean excess return | St. dev. | Sharpe ratio |
|---|---:|---:|---:|---:|
| All days | 252 | 6.19% | 15.59% | 0.40 |
| Announcement | 30 | 3.36% | 6.23% | 0.54 |
| No announcement | 222 | 2.82% | 14.29% | 0.20 |

| 1997–2014 | Days/yr | Mean excess return | St. dev. | Sharpe ratio |
|---|---:|---:|---:|---:|
| All days | 252 | 7.44% | 20.14% | 0.37 |
| Announcement | 50 | 8.24% | 9.37% | 0.88 |
| No announcement | 202 | −0.78% | 17.79% | −0.04 |

(Each row's Sharpe ratio is simply mean ÷ standard deviation of the annual excess return earned on those days. The announcement and no-announcement means add up to the all-days mean: 3.36 + 2.82 ≈ 6.19.)

**Macroeconomic announcements appear to earn a huge risk premium.** Over 1961–2014, about 12% of trading days delivered more than half of the equity premium (3.36 of 6.19 points). Since 1997, **all** of the premium (8.24 > 7.44) came on about 50 announcement days a year, and the other 202 days earned slightly negative excess returns.

:::: example Premium per day (from s.75)
Using the 1961–2014 numbers: (a) what fraction of the annual equity premium is earned on announcement days? (b) Compare the average excess return per announcement day with that per non-announcement day.

::: solution
**(a)** \(3.36/6.19 = 54.3\%\) of the premium on \(30/252 = 11.9\%\) of the days.

**(b)** Per a-day: \(3.36\%/30 = 0.112\% = 11.2\) bps. Per n-day: \(2.82\%/222 = 0.0127\% = 1.27\) bps. An announcement day earns about **8.8 times** as much as an ordinary day.
:::
::::

<figure class="fig">
<svg viewBox="0 0 660 320" width="100%" role="img" aria-label="Average daily excess return versus beta on announcement and non-announcement days">
<line class="grid" x1="60" x2="620" y1="254.0" y2="254.0"/><text x="54" y="258" text-anchor="end">0</text><line class="grid" x1="60" x2="620" y1="202.0" y2="202.0"/><text x="54" y="206" text-anchor="end">4</text><line class="grid" x1="60" x2="620" y1="150.0" y2="150.0"/><text x="54" y="154" text-anchor="end">8</text><line class="grid" x1="60" x2="620" y1="98.0" y2="98.0"/><text x="54" y="102" text-anchor="end">12</text><line class="grid" x1="60" x2="620" y1="46.0" y2="46.0"/><text x="54" y="50" text-anchor="end">16</text>
<line class="axis" x1="60" x2="620" y1="254.0" y2="254.0"/><line class="axis" x1="60" x2="60" y1="20" y2="280"/>
<text x="60.0" y="298" text-anchor="middle">0.4</text><text x="140.0" y="298" text-anchor="middle">0.6</text><text x="220.0" y="298" text-anchor="middle">0.8</text><text x="300.0" y="298" text-anchor="middle">1.0</text><text x="380.0" y="298" text-anchor="middle">1.2</text><text x="460.0" y="298" text-anchor="middle">1.4</text><text x="540.0" y="298" text-anchor="middle">1.6</text><text x="620.0" y="298" text-anchor="middle">1.8</text><text x="340" y="316" text-anchor="middle">CAPM beta of the portfolio</text><text x="14" y="150" text-anchor="middle" transform="rotate(-90 14 150)">Avg daily excess return (bps)</text>
<line class="s1" x1="60.0" y1="212.9" x2="600.0" y2="33.0"/>
<line class="s4 dash" x1="60.0" y1="229.8" x2="600.0" y2="256.0"/>
<circle class="f1" cx="80.0" cy="212.4" r="5"/><rect class="f4" x="76" y="238.3" width="8" height="8"/><circle class="f1" cx="112.0" cy="196.8" r="5"/><rect class="f4" x="108" y="226.6" width="8" height="8"/><circle class="f1" cx="128.0" cy="185.1" r="5"/><rect class="f4" x="124" y="226.6" width="8" height="8"/><circle class="f1" cx="160.0" cy="173.4" r="5"/><rect class="f4" x="156" y="233.1" width="8" height="8"/><circle class="f1" cx="200.0" cy="165.6" r="5"/><rect class="f4" x="196" y="226.6" width="8" height="8"/><circle class="f1" cx="220.0" cy="140.9" r="5"/><rect class="f4" x="216" y="233.1" width="8" height="8"/><circle class="f1" cx="272.0" cy="159.1" r="5"/><rect class="f4" x="268" y="229.2" width="8" height="8"/><circle class="f1" cx="324.0" cy="129.2" r="5"/><rect class="f4" x="320" y="237" width="8" height="8"/><circle class="f1" cx="408.0" cy="109.7" r="5"/><rect class="f4" x="404" y="242.2" width="8" height="8"/><circle class="f1" cx="552.0" cy="38.2" r="5"/><rect class="f4" x="548" y="255.2" width="8" height="8"/>
<text x="100" y="72">announcement days (a-days)</text><text x="280" y="271">no-announcement days (n-days)</text>
</svg>
<figcaption>Beta-sorted portfolios: on announcement days (circles) average returns rise steeply with CAPM beta, just as the CAPM predicts; on other days (squares) the relation is flat or slightly negative (shape of L13–14 s.76, Savor–Wilson 2014; points approximate).</figcaption>
</figure>

**CAPM and announcements (s.76).** Now sort stocks into beta portfolios and look separately at the two kinds of day. On **a-days** the average excess return rises steeply with beta, from about 3 bps at β ≈ 0.45 to about 16.6 bps at β ≈ 1.6. "**If you looked only on announcement days, the plain CAPM would hold!**" On **n-days** the line is flat or slightly negative. "The failure of the CAPM comes from days with little macroeconomic news." The annotation explains why: announcement days are when **big movements in the market** happen for fundamental reasons. That is when market risk is most clearly being borne and rewarded. A similar result holds for betas estimated only from large price jumps (Bollerslev, Li and Todorov, 2016).

<div data-q="capm-evidence-factor-models-13"></div>

## What do firms and experts actually use? (s.77)

- **CFOs (Graham, *Journal of Finance* 2022).** Asked how they estimate the cost of equity, more than **80%** of large firms say they always or almost always use the **CAPM** (in both 2001 and 2022). Many **augment** it with multi-factor models (about two-thirds of large firms in 2022). Historical averages, investor expectations, the dividend discount model and regulatory decisions are used much less. The lecture's annotation draws the link: this is the \(r_E\) in the **WACC**, \(r_E = r_f + \beta[E(R_m) - r_f]\) (see [Cost of capital](/ch/capm/cost-of-capital/) and [WACC](/ch/capital-structure/wacc/)).
- **Finance professors (IGM survey, April 2023).** "Despite its shortcomings, a shareholder-value-maximizing publicly traded firm should still use the CAPM to calculate the cost of equity in capital budgeting." Strongly agree 0%, agree 27%, uncertain 38%, disagree 33%, strongly disagree 3%. John Campbell (Harvard, disagree) wrote that the CAPM may be a reasonable first approximation, but the cost of capital is better described by a Fama–French-style multifactor model or an intertemporal CAPM.

So practice and academia diverge. Practitioners value the CAPM's simplicity, transparency and theoretical grounding. Academics know its empirical problems but do not agree on what should replace it.

<div data-q="capm-evidence-factor-models-14"></div>

## Session 14 in one slide (s.78)

- The CAPM has limitations: the market return is **not the only source of aggregate risk**. But it is **still the most widely used benchmark** model for expected returns.
- The **Fama–French three-factor model** describes equity returns better than the CAPM. Other sources of systematic risk are rewarded with higher expected returns, and the "best" multifactor model is still debated.
- Across all models, **idiosyncratic risk does not affect the discount rate** (L16 recap): diversifiable risk is never priced. What is debated is *which* systematic risks are priced.

::: note Optional supplementary material (s.79–89): awareness only
The deck ends with bonus slides. (Only the one-line APT principle from the core slide s.74, "some factor model gives zero alpha, but the APT does not say which factors", and one awareness-level True/False on background risk are asked here.) In brief:
- **APT (Ross).** Returns follow a factor model \(r_i - r_f = \alpha_i + \beta_{i,1} f_1 + \dots + \beta_{i,n} f_n + \varepsilon_i\). No-arbitrage then implies \(E(r_i) - r_f = \sum_k \beta_{i,k} \times (\text{premium on factor } k)\). Implementation: (1) identify the factors, (2) estimate the loadings, (3) estimate the factor premia. Strength: very general. Weakness: it **does not say what the right factors are**. The APT rests on no-arbitrage and a statistical model (little economic content); the CAPM is a full equilibrium model of investors' portfolio demand.
- **Background risk.** Most households' largest "asset" is non-tradable **labor income** (labor is about 70–75% of U.S. national income). A mean-variance investor should evaluate portfolios together with this background risk. One implication: **it rarely makes sense to hold your employer's stock**, because it is correlated with your job. A two-factor model adds a labor-income factor: \(E[r_i] - r_f = \beta_{im}(E[r_m] - r_f) + \beta_{iy}(E[r_y] - r_f)\).
- **Dynamic portfolio choice (Merton's ICAPM).** Long-lived investors care about changing investment opportunities (e.g. reinvestment-rate risk, recall the bonds chapter), which creates additional priced factors.
- **Alternatives to factor models.** Use comparables' historical average returns, or the **implied cost of capital (ICC)**: the discount rate that equates the PV of analysts' forecast cash flows to the observed market price, "like an IRR". Research at Sloan (Thesmar) finds ICCs fit the data better than the CAPM in many cases.
:::

::: pitfall Common mistakes
- **Subtracting \(r_f\) from SMB and HML.** They are long–short (zero-investment) returns, so only the market term has "\(- r_f\)".
- **Dropping the \(r_f\) at the end.** The formula gives \(E(r_i) - r_f\). Add \(r_f\) back to get the expected return.
- **Sign errors on loadings.** A growth stock typically has a **negative** HML loading, which *lowers* its required return.
- **"A positive alpha proves the market is inefficient."** It might be a missing risk factor or a data problem: the joint-test problem.
- **"Since the CAPM fails, firms don't use it."** More than 80% of large-firm CFOs do; it remains the benchmark for \(r_E\) in the WACC.
- **Quoting the optional APT/background-risk material as the main model.** For the exam, the model to know is Fama–French with given loadings and premia.
:::

::: exam How this is tested
- **Formula application:** given loadings and premia, compute \(E(r_i)\) under Fama–French (and compare with the CAPM). Variants: back out a factor premium, compute a fund's FF alpha vs its CAPM alpha, or show how the cost of equity changes an NPV.
- **"Alpha or missing risk factor?"** Explain the three interpretations and the joint-test problem (L20 s.28's "broader lesson").
- **T/F:** "the CAPM is no longer used by firms" (false); "a positive historical alpha proves mispricing" (false); "the APT tells you which factors to use" (false); "on macro-announcement days, high-beta stocks earn much more than low-beta stocks" (true).
- **Sharpe-ratio arithmetic** on the Savor–Wilson table.
:::

::: recap Recap
- CAPM failures ⇒ the market is not mean-variance efficient. Three interpretations: **investor mistakes**, **poor model** (missing risk factors), **data issues**.
- **Joint-test problem:** alpha is always measured relative to a risk model, so "inefficiency" and "wrong model" cannot be separated.
- **Fama–French:** \(E(r_i) - r_f = \beta_{i,m}[E(r_m) - r_f] + \beta_{i,smb}E(r_{smb}) + \beta_{i,hml}E(r_{hml})\). SMB and HML are long–short, so no \(r_f\) is subtracted. Loadings come from a multiple regression. It fits size and B/M portfolios with small alphas.
- On **macro-announcement days** the CAPM works. The failure comes from days without macro news.
- **Practice:** about 80%+ of large-firm CFOs use the CAPM (often plus multifactor models); professors are split. The CAPM remains the course's benchmark for \(r_E\).
:::
