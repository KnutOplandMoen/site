---
title: 'Evaluating Fund Managers with the SML'
summary: 'Alpha is the vertical distance between a fund and the security market line. It is the right yardstick for skill, and the data say most active funds have none, especially after fees.'
slides: 'L13–14 s.48–52; L20 s.29–31'
minutes: 22
---

::: motivation
You sit on the investment committee of a pension fund. Three active equity managers pitch for a mandate. Over the past decade each one earned an average return of **10%** a year with a volatility of **20%**. On a mean–standard-deviation chart they are the same dot. Are they equally talented? Should you be indifferent between them? And how would you know whether *any* of them is worth the fees, compared with simply buying an index fund? The CAPM was built to price risk, and its first practical success is answering exactly this kind of question.
:::

## Where Session 14 picks up

Session 13 ([The CAPM](/ch/capm/)) ended with a theory. If investors like high expected return and dislike variance, agree on expected returns and covariances, and can borrow and lend at \(r_f\), then everybody holds the market portfolio (combined with T-bills). Expected returns then line up on the **security market line (SML)**:

\[ E[r_i] = r_f + \beta_i\,(E[r_m] - r_f). \]

Only systematic risk, measured by beta, is rewarded, and there is **no free lunch**: no asset offers more expected return than its beta justifies.

Session 14 confronts this theory with data, in two parts:

- **A. Successes and limits of the CAPM.** It is a great *benchmark* for judging performance (this section and the [next](/ch/capm-evidence/no-free-lunch/)), but a flawed *description* of average returns ([Limits of the CAPM](/ch/capm-evidence/limits-of-capm/)).
- **B. Extensions and alternatives.** What to make of the failures, and multifactor models ([Factor models](/ch/capm-evidence/factor-models/)).

## Alpha: the CAPM's yardstick for performance

The [estimating-beta section](/ch/capm/estimating-beta/) introduced the regression of a fund's excess return on the market's excess return:

\[ r_{p,t} - r_{f,t} = \alpha_p + \beta_p\,(r_{m,t} - r_{f,t}) + \varepsilon_{p,t}. \]

Take averages and use \(E[\varepsilon]=0\). The intercept \(\alpha_p\) is then the part of the fund's average return that is **not** explained by its exposure to the market. That is precisely the quantity the CAPM says should be zero.

::: definition Alpha (Jensen's alpha)
A fund's **alpha** is its average (or expected) return in excess of the return the CAPM requires for its beta: "excess return beyond compensation for risk exposure". Graphically, alpha is the **vertical distance between the fund and the SML** in a chart of return against beta. Points above the SML have positive alpha; points below have negative alpha.
:::

::: formula Alpha relative to the SML
\[ \alpha_p = \bar r_p - \big[\, r_f + \beta_p(\bar r_m - r_f) \,\big] \]

- \(\bar r_p\): the fund's average return (annual, in %), over the evaluation period;
- \(\beta_p\): the fund's beta with respect to the market (from the regression above);
- \(r_f\): the risk-free rate; \(\bar r_m - r_f\): the market risk premium (MRP) over the same period;
- the bracket is the fund's **CAPM benchmark** (required return).

**CAPM prediction: \(\alpha_p = 0\)** for every fund and every asset. To get a *net* alpha, subtract the fees: \(\alpha^{\text{net}}_p = \alpha^{\text{gross}}_p - \text{expense ratio}\).
:::

### Why the vertical distance is the right measure

Alpha has a very concrete meaning. Take any fund with beta \(\beta_p\). You can build a **copycat** with the same beta from two cheap ingredients: put a fraction \(\beta_p\) of your money in an index fund (beta 1) and the rest, \(1-\beta_p\), in T-bills (beta 0). (If \(\beta_p > 1\), the T-bill weight is negative: you borrow.) The copycat's beta is \(\beta_p \times 1 + (1-\beta_p)\times 0 = \beta_p\). Its expected return is

\[ \beta_p\, \bar r_m + (1-\beta_p)\, r_f = r_f + \beta_p(\bar r_m - r_f), \]

which is exactly the SML. So **alpha is the return the fund delivers beyond a do-it-yourself portfolio with the same market risk**. You could build that do-it-yourself portfolio for a few basis points a year. A manager who charges 1% to 2% a year must beat it.

::: intuition The job-offer analogy (L13–14 s.39)
Two job offers each pay twice your current salary. In the first, the role is the same: that extra pay is *alpha*, a genuinely better deal. In the second, you must also work twice the hours: the extra pay is just compensation for extra effort, which is *beta*. A fund that earns more because it carries more market risk is the second offer.
:::

## The lecture's example: three funds with the same mean and volatility

:::: example Three mutual funds (L13–14 s.51)
Funds A, B and C each have an **average return of 10%** and **volatility of 20%**. Their betas differ: \(\beta_A \approx 0.6\), \(\beta_B \approx 1.45\), \(\beta_C \approx 1.75\). The T-bill rate is about 2.4%, and fund B sits exactly on the SML. (a) Compare their Sharpe ratios. (b) Find each fund's alpha. (c&#41; Which manager is most talented?

::: solution
**(a) Sharpe ratios.** \(SR = (\bar r_p - r_f)/\sigma_p = (10 - 2.4)/20 = 0.38\) for all three funds. The slide notes this directly: the Sharpe ratios are the **same**, so the mean–standard-deviation view cannot tell the funds apart.

**(b) Alphas.** First recover the SML. It passes through \((0,\ 2.4\%)\) and through B at \((1.45,\ 10\%)\), so its slope (the MRP) is

\[ \text{MRP} = \frac{10 - 2.4}{1.45} = 5.24\%. \]

| Fund | \(\beta\) | CAPM benchmark \(r_f + \beta\,\text{MRP}\) | Actual | Alpha |
|---|---:|---:|---:|---:|
| A | 0.60 | 2.4 + 0.60 × 5.24 = 5.54% | 10% | **+4.5%** |
| B | 1.45 | 2.4 + 1.45 × 5.24 = 10.0% | 10% | **0** |
| C | 1.75 | 2.4 + 1.75 × 5.24 = 11.57% | 10% | **≈ −1.6%** |

(The annotated slide reads these off the chart as about +4.5% and −1.5%.)

**(c&#41; Interpretation.** **A is better.** It earns 10% with little market exposure. Its copycat (60% index, 40% T-bills) would earn only 5.5%, so A adds about 4.5% a year. **B adds nothing**: you could get the same 10% by putting 145% of your money in the index and borrowing 45% at \(r_f\). **C destroys value**: a 175%/−75% index–T-bill mix with the same beta would have earned about 11.6%. Same mean, same volatility, very different skill.
:::
::::

<figure class="fig">
<svg viewBox="0 0 640 340" width="100%" role="img" aria-label="Security market line with funds A, B and C">
<line class="grid" x1="60" x2="600" y1="253.3" y2="253.3"/><line class="grid" x1="60" x2="600" y1="206.7" y2="206.7"/><line class="grid" x1="60" x2="600" y1="160" y2="160"/><line class="grid" x1="60" x2="600" y1="113.3" y2="113.3"/><line class="grid" x1="60" x2="600" y1="66.7" y2="66.7"/><line class="grid" x1="60" x2="600" y1="20" y2="20"/>
<line class="axis" x1="60" y1="300" x2="600" y2="300"/><line class="axis" x1="60" y1="20" x2="60" y2="300"/>
<text x="52" y="304" text-anchor="end">0%</text><text x="52" y="257" text-anchor="end">2%</text><text x="52" y="211" text-anchor="end">4%</text><text x="52" y="164" text-anchor="end">6%</text><text x="52" y="117" text-anchor="end">8%</text><text x="52" y="71" text-anchor="end">10%</text><text x="52" y="24" text-anchor="end">12%</text>
<text x="60" y="318" text-anchor="middle">0</text><text x="195" y="318" text-anchor="middle">0.5</text><text x="330" y="318" text-anchor="middle">1.0</text><text x="465" y="318" text-anchor="middle">1.5</text><text x="600" y="318" text-anchor="middle">2.0</text>
<text x="330" y="336" text-anchor="middle">Beta</text>
<line class="s1" x1="60" y1="244" x2="554.5" y2="20"/>
<line class="muted dash" x1="60" y1="66.7" x2="600" y2="66.7"/>
<line class="s2" x1="222" y1="66.7" x2="222" y2="170.6"/>
<line class="s4" x1="532.5" y1="66.7" x2="532.5" y2="30"/>
<circle class="f3" cx="60" cy="244" r="5"/><text x="70" y="262">T-bill 2.4%</text>
<circle class="f1" cx="330" cy="121.7" r="5"/><text x="338" y="138">M</text>
<circle class="f2" cx="222" cy="66.7" r="6"/><text x="206" y="58">A</text>
<circle class="f1" cx="451.5" cy="66.7" r="6"/><text x="444" y="58">B</text>
<circle class="f4" cx="532.5" cy="66.7" r="6"/><text x="542" y="84">C</text>
<text x="230" y="125">α(A) ≈ +4.5%</text>
<text x="545" y="48">α(C) ≈ −1.6%</text>
<text x="562" y="26">SML</text>
</svg>
<figcaption>Same average return (10%) and the same volatility, but very different alphas. Alpha is the vertical distance to the SML (reconstructed from L13–14 s.51: \(r_f\) = 2.4%, MRP ≈ 5.24%).</figcaption>
</figure>

<div data-q="capm-evidence-evaluating-managers-06"></div>

### Sharpe ratio or alpha: which one should you look at?

Both measures are "return per unit of risk", but they use different kinds of risk:

| | Sharpe ratio | Alpha (SML) |
|---|---|---|
| Risk measure | Total volatility \(\sigma_p\) | Beta (systematic risk only) |
| Chart | Mean vs standard deviation (CML) | Mean vs beta (SML) |
| Right question when… | the fund is (almost) **your whole portfolio** | the fund is **added to an already diversified portfolio** |

Fund A's 20% volatility is mostly **idiosyncratic**: with a beta of only 0.6, most of its swings are unrelated to the market. Inside a diversified portfolio that idiosyncratic risk largely washes out, so what remains is a 10% return for a 0.6 beta. That is why the CAPM, which prices only systematic risk, singles out A. A pension fund that holds dozens of managers should therefore care about alpha, not about each fund's stand-alone Sharpe ratio.

<div data-q="capm-evidence-evaluating-managers-05"></div>

Try it yourself. Move the fund's beta and return and watch its alpha (the vertical gap) change. The buttons load the lecture's funds A, B and C.

<div data-widget="capm-evidence-fund-alpha" data-title="Fund evaluation on the SML"></div>

:::: example A regression-based evaluation, with fees (new)
A large-cap fund's five-year regression of monthly excess returns on the S&P 500's excess returns gives an intercept of **0.15% per month** and a slope of **1.10**. The fund charges a **1.0%** annual expense ratio. Its reported returns are *gross* of fees. (a) What is its annualized gross alpha? (b) Its net alpha? (c&#41; Going forward, with \(r_f = 3\%\) and MRP = 6%, what return should an investor expect from the fund (net of fees) if the CAPM holds?

::: solution
**(a)** The intercept is a monthly alpha. Annualize it simply by multiplying by 12: \(0.15\% \times 12 = 1.8\%\) per year.

**(b)** Net alpha \(= 1.8\% - 1.0\% = 0.8\%\) per year.

**(c&#41;** "If the CAPM holds" means the *future* gross alpha is zero, so the gross expected return is the SML value \(3\% + 1.10 \times 6\% = 9.6\%\). The investor pays the fee regardless, so the net expected return is \(9.6\% - 1.0\% = 8.6\%\). That is below the 9.6% from a 110%-index/−10%-T-bill copycat. A past alpha of 1.8% is only valuable if you believe it will **persist**, which, as the [next section](/ch/capm-evidence/no-free-lunch/) shows, is rarely the case.
:::
::::

<div data-q="capm-evidence-evaluating-managers-11"></div>

## Do fund managers generate alpha? The evidence

### Jensen: the first test (L13–14 s.52)

The very first published use of this yardstick was Michael Jensen's study of **115 open-end (actively managed) U.S. mutual funds** over 1945–1964. He ran the regression above for every fund and plotted the estimated intercepts. The histogram is centred almost exactly on **zero**: most alphas fall between about −3% and +3% a year, and only a handful are large. The finding:

- **Alpha is close to zero for most funds, even before fees.** The returns Jensen used were *gross* of management expenses.
- **After fees, the average alpha is about −1.1% a year** (lecture annotation). The typical investor in an active fund would have done better in a passive portfolio with the same beta.

::: note Citation detail
The Session-14 slide cites Jensen (1968), *Journal of Finance*, "The Performance of Mutual Funds in the Period 1945–1964". The final-review deck (L20 s.29) labels a related chart "Jensen (1969), 1955–1964". Both refer to Jensen's mutual-fund study, and the message is identical.
:::

### Carhart: winners do not stay winners (L20 s.29)

The final-review deck pairs Jensen with a second fact. **Carhart (1997)** sorted funds each year into ten groups by their return over the *previous* year (1962–1987) and followed each group afterwards. The top group's large excess return in the ranking year shrinks dramatically within a year. The bottom group's poor return improves. Within a few years all groups look alike. In the slide's words: "mutual funds sometimes outperform the market… but outperformers tend to **revert back to the mean**!" Picking last year's winner is not a reliable way to find alpha. The [next section](/ch/capm-evidence/no-free-lunch/) shows the same pattern for managers hired by pension funds.

<div data-q="capm-evidence-evaluating-managers-13"></div>

### Asset management has responded (L20 s.30–31)

If the average active fund has an alpha of about zero before fees and negative after fees, the cheapest way to get the market's risk–return trade-off is an **index fund**, which delivers \(\beta \approx 1\) and \(\alpha \approx 0\) at very low cost. Investors have drawn this conclusion. Around 2019, funds tracking broad U.S. equity indexes overtook stock-picking funds in assets for the first time ("Index Funds Are the New Kings of Wall Street"). By the end of 2023, passive funds held more assets than active funds overall (Morningstar: "It's Official: Passive Funds Overtake Active Funds"). The rise of passive investing is the CAPM's benchmark logic in action.

::: note Beyond the course: why average alpha must be about zero
A simple accounting argument, not in the slides, makes Jensen's result less surprising. All investors together hold the market. If passive investors hold exactly the market, then active investors *as a group* must also hold the market, so the average active dollar earns the market return before costs (zero alpha) and less than the market after costs. One active manager's positive alpha is another's negative alpha.
:::

::: pitfall Common mistakes
- **Using the Sharpe ratio to judge skill for a fund you add to a portfolio.** Equal Sharpe ratios (A, B, C) can hide alphas of +4.5%, 0 and −1.6%.
- **Using the fund's return minus the market's return as "alpha".** That ignores beta. A high-beta fund beats the market in good years without any skill. The benchmark is \(r_f + \beta(\bar r_m - r_f)\), not \(\bar r_m\).
- **Forgetting fees.** Jensen's alphas were gross. Net alpha = gross alpha − expense ratio.
- **Annualizing incorrectly.** A monthly regression intercept is a *monthly* alpha (×12 for an annual approximation).
- **Treating a positive past alpha as proof of skill.** It could be noise, a bad market proxy, or exposure to other risks (see [Estimating beta](/ch/capm/estimating-beta/) and the [factor-models section](/ch/capm-evidence/factor-models/)).
:::

::: exam How this is tested
The lecture's three-fund chart is the template: given \(r_f\), the MRP (or \(E[r_m]\)), and each fund's beta and average return, compute the alphas, rank the managers, and explain why identical Sharpe ratios do not mean identical skill. Common twists: recover the MRP from a fund that lies on the SML, subtract fees, annualize a monthly intercept, or name the index/T-bill portfolio that copies a fund. A one-line conceptual answer is often asked: "under the CAPM, alpha should be zero."
:::

::: recap Recap
- **Alpha** = average return − \([r_f + \beta(\bar r_m - r_f)]\) = vertical distance to the SML. The CAPM predicts \(\alpha = 0\).
- Alpha is the return beyond a **copycat** of \(\beta\) in the index and \(1-\beta\) in T-bills, which anyone can build cheaply.
- Same mean and volatility (same Sharpe ratio) ≠ same skill. For a fund added to a diversified portfolio, **beta and alpha** are what matter.
- Jensen (115 funds, 1945–1964): alphas ≈ 0 **before** fees, ≈ −1.1% after fees. Carhart: past winners revert to the mean.
- Consequence: the long shift from active to **passive** funds (index funds ≈ \(\beta = 1\), \(\alpha = 0\), low cost).
:::
