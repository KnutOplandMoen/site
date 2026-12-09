---
title: 'The Market Portfolio'
summary: 'If all investors agree on the inputs and can borrow and lend at the risk-free rate, they all hold the same risky portfolio, so that portfolio must be the market portfolio.'
slides: 'L13–14 s.1–12 (recap s.4–7), s.41, optional s.43'
minutes: 20
---

::: motivation The question behind this whole chapter
Every NPV needs a discount rate. For a risky project, the discount rate is **the expected return that investors require** for bearing that project's risk. The professor's first-slide note says it directly: "What is the appropriate discount rate? It's the expected return of our investors. It depends on the risk they are taking! But which risk?"

\[ E(R_i) = \underbrace{r_f}_{\text{inflation + compensation for deferring consumption}} + \underbrace{\text{risk premium}}_{\text{compensation for bearing risk}} \]

The diversification chapters told us how *one* investor should build a portfolio. The CAPM takes the next step and asks: **if every investor does this, what must be true about prices and expected returns?** The first answer, and the topic of this section, is that everybody ends up holding the *market portfolio*.
:::

## Recap: the best portfolio of risky assets

You already know the main result of optimal diversification (see [the tangency portfolio](/ch/portfolios/tangency/)):

- Portfolio risk depends mainly on **covariances**, not on each asset's own volatility.
- Diversification removes **idiosyncratic** (firm-specific) risk but not **systematic** (common) risk.
- Draw a line from the risk-free rate to the efficient frontier and rotate it upward until it just touches the frontier. The touching point is the **tangency portfolio** \(T\), and the line is the **Capital Market Line (CML)**. Every portfolio on the CML has the **highest possible Sharpe ratio**, \(\frac{E[r_T] - r_f}{SD[r_T]}\), which is the slope of the CML.
- People dislike risk and like expected return, so every mean-variance investor should hold a portfolio **on the CML**. Any other combination has a lower slope and is dominated.

<figure class="fig">
<svg viewBox="0 0 640 340" width="100%" role="img" aria-label="Efficient frontier, capital market line and individual stocks">
<line class="grid" x1="60" y1="253.3" x2="620" y2="253.3"/><line class="grid" x1="60" y1="206.7" x2="620" y2="206.7"/><line class="grid" x1="60" y1="160" x2="620" y2="160"/><line class="grid" x1="60" y1="113.3" x2="620" y2="113.3"/><line class="grid" x1="60" y1="66.7" x2="620" y2="66.7"/>
<line class="axis" x1="60" y1="300" x2="620" y2="300"/><line class="axis" x1="60" y1="20" x2="60" y2="300"/>
<text x="60" y="316" text-anchor="middle">0</text><text x="153.3" y="316" text-anchor="middle">2</text><text x="246.7" y="316" text-anchor="middle">4</text><text x="340" y="316" text-anchor="middle">6</text><text x="433.3" y="316" text-anchor="middle">8</text><text x="526.7" y="316" text-anchor="middle">10</text><text x="620" y="316" text-anchor="middle">12</text>
<text x="52" y="304" text-anchor="end">0</text><text x="52" y="257" text-anchor="end">2</text><text x="52" y="210" text-anchor="end">4</text><text x="52" y="164" text-anchor="end">6</text><text x="52" y="117" text-anchor="end">8</text><text x="52" y="71" text-anchor="end">10</text>
<text x="340" y="336" text-anchor="middle">Standard deviation (%)</text>
<text x="16" y="160" text-anchor="middle" transform="rotate(-90 16 160)">Expected return (%)</text>
<path class="s2" d="M371.9 225.3 L360.4 220.7 L349.3 216.0 L338.8 211.3 L328.7 206.7 L319.3 202.0 L310.6 197.3 L302.7 192.7 L295.6 188.0 L289.4 183.3 L284.2 178.7 L280.1 174.0 L277.1 169.3 L275.3 164.7 L274.7 160.0 L275.3 155.3 L277.1 150.7 L280.1 146.0 L284.2 141.3 L289.4 136.7 L295.6 132.0 L302.7 127.3 L310.6 122.7 L319.3 118.0 L328.7 113.3 L338.8 108.7 L349.3 104.0 L360.4 99.3 L371.9 94.7 L383.9 90.0 L396.1 85.3 L408.7 80.7 L421.6 76.0 L434.7 71.3 L448.1 66.7 L461.7 62.0 L475.4 57.3 L489.3 52.7"/>
<line class="s1" x1="60" y1="241.7" x2="524.2" y2="20"/>
<circle class="f2" cx="60" cy="241.7" r="5"/><text x="68" y="258">r<tspan dy="3" font-size="9">f</tspan></text>
<circle class="f1" cx="329.5" cy="113" r="6"/><text x="300" y="104">T = M</text>
<circle class="f3" cx="194.7" cy="177.3" r="5"/><text x="184" y="152" text-anchor="end">lender (50% in M)</text>
<circle class="f3" cx="464.2" cy="48.6" r="5"/><text x="452" y="40" text-anchor="end">borrower (150% in M)</text>
<circle class="f4" cx="550" cy="99.3" r="4"/><text x="560" y="96">Alphabet</text>
<circle class="f4" cx="377.3" cy="125" r="4"/><text x="386" y="136">Meta</text>
<circle class="f4" cx="480" cy="136.7" r="4"/><text x="490" y="140">Apple</text>
<circle class="f4" cx="420" cy="170" r="3"/><circle class="f4" cx="520" cy="190" r="3"/><circle class="f4" cx="455" cy="205" r="3"/><circle class="f4" cx="580" cy="150" r="3"/><circle class="f4" cx="395" cy="215" r="3"/>
<text x="445" y="250">individual stocks: a cloud</text>
<text x="445" y="266">to the right of the frontier</text>
<text x="420" y="290">CML slope = Sharpe ratio of M</text>
</svg>
<figcaption>The CML runs from \(r_f\) through the tangency portfolio \(T\). Under the CAPM, \(T\) is the market portfolio \(M\). Individual stocks (red) sit well inside the frontier. Stocks with similar volatilities can have quite different expected returns, so a stock's expected return is not a function of its own volatility. (Illustrative numbers in the spirit of L13–14 s.5–7, 16.)</figcaption>
</figure>

Look at the cloud of individual stocks. Apple is further to the right (more volatile) than Meta but has a *lower* expected return. **A single stock's expected return is not a function of its own standard deviation.** The CAPM has to explain what it *is* a function of. That is the next section. First we need one key fact about the tangency portfolio.

## The CAPM assumptions

::: definition CAPM assumptions (L13–14 s.9, s.26)
1. **Homogeneous expectations.** All investors agree on the expected returns, variances and covariances of all assets.
2. **Risk-free borrowing and lending.** Everyone can borrow or save at the same risk-free rate \(r_f\).
3. **Mean-variance preferences.** Investors want high expected portfolio return and low volatility.
:::

These are strong assumptions. In particular, real investors disagree, and most cannot borrow at the T-bill rate. A model is useful if its predictions are useful, though. We take the assumptions seriously here and test the predictions in [CAPM in the data](/ch/capm-evidence/).

What follows from the assumptions:

1. **Two pots (two-fund separation).** Every investor puts money in only two places: the risk-free asset and **one** portfolio of risky assets, the tangency portfolio. That is just the CML logic from the portfolios chapter.
2. **Same proportions.** Everyone uses the same inputs, so everyone computes the *same* tangency portfolio. All investors hold risky assets **in the same proportions**, equal to the tangency weights. A cautious investor and an aggressive one hold the same risky mix. They differ only in **how much** of it they hold, with the rest lent at \(r_f\) or borrowed at \(r_f\).
3. **Tangency = market.** If all investors hold the tangency portfolio, then **the tangency portfolio is the market portfolio**.

::: intuition Risk aversion only changes the split
Risk aversion decides *where on the CML* you sit, not *which* risky portfolio you hold. The more risk-averse investor sits close to \(r_f\) and lends a lot. The less risk-averse investor sits beyond \(T\): she borrows at \(r_f\) and invests more than 100% of her wealth in \(T\).
:::

<div data-q="capm-market-portfolio-01"></div>

## Why the tangency portfolio must be the market portfolio

The argument is **supply = demand** (L13–14 s.10).

- Add up everyone's portfolios and you get the market as a whole. Every share of Apple is owned by somebody.
- Every investor's risky holdings have the *same* weights (the tangency weights).
- If you add up portfolios that all have the same weights, the total has those weights too. So the weights of the aggregate market must equal the tangency weights.

The professor's one-liner: **"If we all want Apple to be 7% of our risky asset portfolios, then Apple must be 7% of the market!"** Here "the market" means all risky assets, each weighted by its **market value** (its market capitalization) as a share of the total value of all risky assets.

### What forces this to be true? Prices adjust

Is it a coincidence that holding "everything" gives you the best portfolio? No. **Prices make it happen** (optional slide s.43). Suppose stock X made up 9% of the market's value but investors only wanted 7% of their risky money in X.

1. There is **excess supply** of X: more X is outstanding than people want to hold.
2. X's **price falls**, so X's market weight falls.
3. A lower price today, with the same expected future payoff, means a **higher expected return**, since \(1 + E[r] = E[P_1 + D_1]/P_0\).
4. A better reward for the same risk makes X more attractive, so its **tangency weight rises**.
5. This continues until the two weights coincide.

So in equilibrium, prices (and therefore expected returns) settle where the demand for each asset, the tangency weight, equals its supply, the market weight.

<div data-q="capm-market-portfolio-02"></div>

### The risk-free asset is in zero net supply

The same accounting gives a second fact. **Total borrowing equals total lending.** In our simplified economy, risk-free "bonds" are just loans between investors: every dollar one investor lends, another investor borrows. Adding up across all investors, the net position in the risk-free asset is **zero**, and total wealth equals the value of the risky assets.

**Derived (not on the slides): what if everyone becomes more risk-averse?** Combine the two facts above. If, at current prices, investors as a group want to move money from risky assets into T-bills, they cannot all lend: with zero net supply, someone must borrow every dollar lent. There is excess supply of risky assets, so (exactly as for stock X above, s.43) their prices fall, their expected returns rise, and the **market risk premium rises** until investors again willingly hold all risky assets with borrowing equal to lending. The slides show the price adjustment only for a single stock; this aggregate version is a one-step extension, and the questions that use it are labelled as such.

## Worked examples

:::: example Three risky assets and a risk-free bond (L13–14 s.11–12)
The market has three risky assets, A, B and C. The tangency portfolio is \(w_A = 25\%\), \(w_B = 50\%\), \(w_C = 25\%\). There are three investors with wealth \$500bn, \$1,000bn and \$1,500bn. Their risk-free positions are \$100bn, \$200bn and \(-\$300\)bn (investor 3 borrows). Fill in each investor's holdings and find the market portfolio.

::: solution
**Step 1: how much each investor puts into risky assets.** Risky money = wealth − risk-free position.

- Investor 1: \(500 - 100 = 400\)
- Investor 2: \(1{,}000 - 200 = 800\)
- Investor 3: \(1{,}500 - (-300) = 1{,}800\) (borrowing \$300bn gives \$1,800bn to deploy)

**Step 2: split the risky money with the tangency weights** (25/50/25).

| Investor | Riskless | A | B | C | Check: total |
|---|---:|---:|---:|---:|---:|
| 1 | 100 | 100 | 200 | 100 | 500 |
| 2 | 200 | 200 | 400 | 200 | 1,000 |
| 3 | −300 | 450 | 900 | 450 | 1,500 |
| **Total** | **0** | **750** | **1,500** | **750** | **3,000** |

**Step 3: market weights** = value of each asset / total value of risky assets (\$3,000bn):
\[ A: \tfrac{750}{3{,}000} = 25\%, \qquad B: \tfrac{1{,}500}{3{,}000} = 50\%, \qquad C: \tfrac{750}{3{,}000} = 25\%. \]

**Interpretation.** The market portfolio has exactly the tangency weights. The riskless column sums to zero: investor 3's borrowing is exactly the lending of investors 1 and 2. Investor 3 is the most risk-tolerant, since she holds 120% of her wealth in risky assets.
:::
::::

::: note A slip in one annotated copy
In one section's annotated copy of slide 11, investor 3's holding of A is handwritten as "430". The correct number is \(25\% \times 1{,}800 = 450\), as on the printed solution (s.12) and the other section's copy.
:::

:::: example A four-investor economy (new numbers)
Tangency weights: X 40%, Y 35%, Z 25%. Four investors have wealth (in \$bn) 200, 300, 400 and 100. Investors 1–3 hold risk-free positions of 80, 150 and −180. (a) What is investor 4's risk-free position? (b) How much X does investor 3 hold? (c&#41; Verify the market weight of X.

::: solution
**(a)** The risk-free asset is in zero net supply: \(80 + 150 - 180 + b_4 = 0 \Rightarrow b_4 = -50\). Investor 4 **borrows \$50bn**.

**(b)** Investor 3's risky money \(= 400 - (-180) = 580\). Holding of X \(= 40\% \times 580 = \$232\)bn.

**(c&#41;** Risky money by investor: \(120, 150, 580, 150\), which sums to \(1{,}000\) = total wealth (as it must, since net lending is zero). X holdings: \(48 + 60 + 232 + 60 = 400\), so X's market weight \(= 400/1{,}000 = 40\%\), the tangency weight.

Investors 3 and 4 are the borrowers. Investor 3 holds 145% of her wealth in risky assets and investor 4 holds 150%.
:::
::::

<div data-q="capm-market-portfolio-03"></div>

## What "the market portfolio" means in practice

- **In theory:** *all* risky assets (stocks, bonds, real estate, private businesses, even human capital), each weighted by market value.
- **In practice:** we use a **value-weighted stock index**, usually the **S&P 500**, as a proxy (L13–14 s.15). Keep in mind that the S&P 500 is not the entire market. That gap matters when we interpret estimated alphas in [estimating beta](/ch/capm/estimating-beta/).
- **The investment implication** is striking: under the CAPM, the best risky portfolio for everyone is the **market itself**, which you can buy cheaply through an index fund. The rise of passive investing is discussed in [CAPM in the data](/ch/capm-evidence/).
- **The pricing implication** is the bridge to the next section. Everyone holds the market, so the only risk investors cannot diversify away is **market risk**: *systematic risk = market risk*. An asset's risk premium can therefore only depend on how it moves with the market.

## The CML: risk and return of efficient portfolios

Every efficient portfolio is a mix of T-bills and the market, so the CML can be written with market quantities. If you put a fraction \(w\) of your wealth in \(M\) and \(1-w\) in the risk-free asset:

::: formula Capital Market Line (efficient portfolios only)
\[ E[r_p] = r_f + w\,(E[r_m] - r_f), \qquad \sigma_p = w\,\sigma_m \quad\Longrightarrow\quad E[r_p] = r_f + \frac{E[r_m]-r_f}{\sigma_m}\,\sigma_p \]
- \(w\) = fraction of wealth in the market portfolio. \(w<1\) means lending at \(r_f\); \(w>1\) means borrowing at \(r_f\) (leverage).
- \(\frac{E[r_m]-r_f}{\sigma_m}\) = slope of the CML = the **market's Sharpe ratio**, which is the highest Sharpe ratio available.
- Rates are per year, in the same units (all decimals or all percent).
:::

:::: example Choosing a point on the CML (new numbers)
\(r_f = 4\%\), \(E[r_m] = 10\%\), \(\sigma_m = 18\%\). (a) A cautious investor wants a volatility of 12%. What is her expected return and allocation? (b) An aggressive investor targets 13% expected return. What is his allocation and volatility?

::: solution
**(a)** \(w = \sigma_p/\sigma_m = 12/18 = 2/3\). She puts 66.7% in the market and lends 33.3% at \(r_f\). \(E[r_p] = 4\% + \tfrac23(10\% - 4\%) = 8\%\). (Check: Sharpe ratio \(= 6/18 = 0.333\), and \(4\% + 0.333 \times 12\% = 8\%\).)

**(b)** \(13\% = 4\% + w \times 6\% \Rightarrow w = 1.5\). He invests 150% of his wealth in the market, **borrowing 50%** at \(r_f\). \(\sigma_p = 1.5 \times 18\% = 27\%\).

Both investors hold the same risky portfolio (the market). They only use different amounts of lending or borrowing.
:::
::::

::: pitfall Common mistakes
- **Thinking risk-averse investors hold "safer stocks".** Under the CAPM, all investors hold the *same* risky portfolio. A risk-averse investor holds *less of it* and more T-bills. She does not tilt toward low-volatility stocks.
- **Forgetting that net borrowing is zero.** In the investor-table problems, the riskless column must sum to 0, and total wealth must equal the total value of risky assets. Use this to fill in a missing entry.
- **Using the CML for a single stock.** The CML describes only *efficient* portfolios (T-bills + market). Individual stocks lie *below* it. To price a single stock you need the SML of [the next section](/ch/capm/capm-sml/).
- **Computing risky money as wealth + borrowing with the wrong sign.** A riskless position of \(-300\) means the investor *borrowed* 300, so risky money = wealth **+** 300.
:::

::: exam How this shows up
Typical items: a T/F on "the tangency portfolio is the market portfolio because…" (answer: supply = demand under homogeneous expectations), the three-investor table (fill the holdings, show the riskless total is zero, compute market weights, identify the borrower), and CML arithmetic (allocation, volatility, Sharpe ratio). The explanation matters as much as the numbers. Practise saying *why* everyone holds the same risky portfolio.
:::

::: recap
- CAPM assumptions: investors agree on means, variances and covariances; can borrow and lend at \(r_f\); and care about mean and variance.
- Then everyone holds T-bills plus **the same** tangency portfolio, and risk aversion only sets the split.
- Supply = demand ⇒ **tangency portfolio = market portfolio** (value-weighted). Price adjustments enforce it.
- The risk-free asset is in **zero net supply**: total borrowing = total lending.
- Efficient portfolios lie on the CML: \(E[r_p] = r_f + \frac{E[r_m]-r_f}{\sigma_m}\sigma_p\). Individual stocks lie below it.
- Since everyone holds the market, **systematic risk = market risk**. That is what gets priced (next section).
:::
