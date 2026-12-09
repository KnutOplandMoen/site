---
title: 'Implied Volatility, the VIX and the Volatility Smile'
summary: 'Run Black-Scholes backwards: the volatility that makes the formula match the market price is the market''s forward-looking estimate of risk — the VIX is exactly this for the S&P 500.'
slides: 'L18 s.46–53'
minutes: 16
---

::: motivation The one input you cannot look up
Of the five Black-Scholes inputs, four are on your screen: the stock price, the strike, the time to maturity and the
interest rate. The fifth — the volatility the stock will have *over the life of the option* — is a forecast. Traders
therefore turn the problem around: instead of plugging a volatility into the formula to get a price, they take the
**market price** and ask what volatility it implies. That number turns out to be one of the most watched indicators
in finance: when the S&P 500's implied volatility (the VIX) jumps, markets are scared.
:::

## Turning the formula around

Black-Scholes maps a volatility into a price: \(\sigma \mapsto C(S, K, T, r, \sigma)\). Because the call price
**increases** with \(\sigma\) (previous section), the map is one-to-one: every price (within the no-arbitrage bounds)
corresponds to exactly one volatility. The lecture pictures this as a two-faced Janus (L18 s.46): **option price ⟺
implied volatility**.

::: definition Implied volatility
The **implied volatility** of an option is the value of \(\sigma\) that, plugged into the Black-Scholes formula
together with the observed \(S, K, T, r\), reproduces the option's **market price**. It is the market's
forward-looking estimate of the underlying's volatility — as seen *through the Black-Scholes model*.
:::

Because the price rises with \(\sigma\), comparisons are easy:

- market price **above** the Black-Scholes price at \(\sigma = 30\%\) ⇒ implied volatility **above** 30%;
- market price **below** it ⇒ implied volatility **below** 30%.

There is no closed-form solution for \(\sigma\); in practice a computer (or Excel's Goal Seek) tries volatilities
until the formula matches the price. The course treats implied volatility conceptually: on the exam you would at most
be asked to **bracket** it (is the implied volatility above or below a given level?).

### Microsoft: where the 39.95% came from

The lecture's Microsoft example (L18 s.47) did not pick \(\sigma = 39.95\%\) out of thin air. It is the implied
volatility that Yahoo Finance reported on 4/27/2026 for the May 29, 2026 call with strike \$440, with Microsoft at
\$424.82 and a last traded price of \$14.00. Plugging 39.95% back in gives the \$14.21 we computed — close to the
quoted price. (Data providers compute implied volatilities from bid/ask quotes and their own rate and dividend
assumptions; solving exactly for a \$14.00 price gives about 39.5%. Small gaps like this are normal.)

Does a perfect match mean Black-Scholes is "correct"? **No** — by construction the implied volatility always makes the
formula fit the price. As the lecture puts it, implied volatility is the volatility implied by the price **and** the
Black-Scholes model; if the model is missing something (for instance dividends), that shows up in the implied
volatility.

:::: example Bracketing an implied volatility
A six-month at-the-money call (\(S = K = 100\), \(T = 0.5\), \(r = 4\%\)) trades at \$9.00. Black-Scholes prices at
several volatilities are:

| \(\sigma\) | 20% | 25% | 30% | 35% | 40% |
|---|---:|---:|---:|---:|---:|
| \(C\) | 6.63 | 8.01 | 9.39 | 10.77 | 12.15 |

Between which two volatilities in the table does the implied volatility lie? Is it above or below 30%?

::: solution Show the solution
The Black-Scholes price rises with \(\sigma\). \$9.00 lies between \$8.01 (25%) and \$9.39 (30%), so the implied
volatility is **between 25% and 30%**, i.e. below 30%. The market is pricing the option as if the stock will be a
little less volatile than 30% per year.
:::
::::

::: note Beyond the course: getting a number
If you want a point estimate, linear interpolation between the two bracketing rows gives
\(\sigma \approx 25\% + 5\% \times (9.00 - 8.01)/(9.39 - 8.01) \approx 28.6\%\) (an exact numerical solution gives
28.59%). The same logic works in a one-period binomial tree with moves \(S_0(1 \pm s)\): a higher call price implies
a larger move size \(s\). Both are illustrations only; the lecture does not ask you to compute an implied
volatility.
:::

<div data-q="option-pricing-implied-volatility-01"></div>

## A test of the model: one stock, one volatility

The Black-Scholes model assumes the stock has **one constant volatility**. So if the model were literally true, all
options on the same stock — whatever their strike or maturity — would have the **same** implied volatility (L18 s.46).
Implied volatilities are therefore a convenient diagnostic: plot them against the strike and see whether you get a flat
line.

## The VIX: the market's "fear gauge"

::: definition VIX
The **VIX** is the Black-Scholes-style implied volatility of **one-month options on the S&P 500** index (on the S&P 100
before 12/29/1989), quoted in annualized percent. A VIX of 20 means option prices imply about 20% annual volatility
for the index over the next month.
:::

::: note Beyond the course: from annual to monthly
The VIX is quoted as an annual volatility. Because \(\sigma\sqrt{T}\) is the standard deviation over a horizon \(T\),
a VIX of 20 corresponds to roughly \(20\%/\sqrt{12} \approx 5.8\%\) over one month. This conversion is an
illustration and is not tested.
:::

The VIX spikes when investors are frightened and rush to buy protection (puts), driving option prices up (L18 s.48):
Black Monday 1987 (about 150), the 1998 Russian crisis, the dot-com collapse, 9/11, the Lehman bankruptcy in 2008
(about 80), the European debt crisis, the US debt-ceiling standoff, the Greek debt crisis, COVID-19 in 2020 (about 83)
and the 2025 US tariff shock (about 52). In calm times it sits in the low teens.

How good a forecast is it? L18 s.49 compares the VIX with the volatility actually realized over the following 20
trading days (2005–2025). The VIX extracts **forward-looking** estimates of market participants' views about future
risk; risk clearly fluctuates over time, and the VIX predicts future realized volatility **partly, but not fully**.

<div data-q="option-pricing-implied-volatility-02"></div>

## Since 1987: portfolio insurance, the crash and the smile

*(L18 s.51–53 are optional supplementary slides — know the story, not the details.)*

**Portfolio insurance.** Before October 1987, many funds bought "insurance" for their stock portfolios not by buying
index puts but by **replicating** puts synthetically with Black-Scholes delta hedging. A put's replicating portfolio is
short stock, and its delta becomes more negative as the market falls — so the strategy **sells stocks when prices fall
and buys when they rise** (the mirror image of the call hedge in the [multi-period section](/ch/option-pricing/binomial-multi-period/)).

**Black Monday, 10/19/1987.** The largest one-day percentage decline in history: the Dow fell 22.6%. Many attribute
the crash partly to the portfolio insurers' feedback loop: falling prices triggered program selling, which pushed
prices down further. (Similar feedback, in reverse, showed up in the 2021 GameStop/AMC episode, when dealers who had
sold calls bought shares as prices rose.)

**The smile (skew).** After 1987, faith in Black-Scholes's stark assumptions weakened. Implied volatilities now differ
across strikes: in the lecture's example (L18 s.53), the implied volatility is 16.25% for a put with strike 72.50,
14.90% for strike 75, 13.42% for a call with strike 80 and 12.83% for strike 82.50. **Out-of-the-money puts — the
crash insurance — are much more expensive than Black-Scholes with a single volatility would predict.** Investors pay up
for protection against large drops ("The Big Short" theme).

<figure class="fig">
<svg viewBox="-26 0 586 230" width="100%" role="img" aria-label="Implied volatility falls as the strike rises: volatility skew">
  <text x="-10" y="105" text-anchor="middle" transform="rotate(-90 -10 105)">Implied volatility</text>
  <line class="axis" x1="60" y1="190" x2="530" y2="190"/><line class="axis" x1="60" y1="190" x2="60" y2="20"/>
  <line class="grid" x1="60" y1="140" x2="530" y2="140"/><line class="grid" x1="60" y1="90" x2="530" y2="90"/><line class="grid" x1="60" y1="40" x2="530" y2="40"/>
  <text x="52" y="194" text-anchor="end">12%</text><text x="52" y="144" text-anchor="end">13.5%</text><text x="52" y="94" text-anchor="end">15%</text><text x="52" y="44" text-anchor="end">16.5%</text>
  <polyline class="s1" points="110,48.3 210,93.3 410,142.7 510,162.3" fill="none"/>
  <circle class="f1" cx="110" cy="48.3" r="5"/><circle class="f1" cx="210" cy="93.3" r="5"/><circle class="f3" cx="410" cy="142.7" r="5"/><circle class="f3" cx="510" cy="162.3" r="5"/>
  <line class="s2 dash" x1="60" y1="120" x2="530" y2="120"/>
  <text x="110" y="208" text-anchor="middle">72.50</text><text x="210" y="208" text-anchor="middle">75</text><text x="410" y="208" text-anchor="middle">80</text><text x="510" y="208" text-anchor="middle">82.50</text>
  <text x="295" y="226" text-anchor="middle">Strike (puts at low strikes, calls at high strikes)</text>
  <text x="120" y="38">OTM puts: 16.25%</text><text x="400" y="178">OTM calls: 12.83%</text>
  <text x="525" y="114" text-anchor="end">Black-Scholes: one flat volatility</text>
</svg>
<figcaption>The volatility skew in the lecture's example (L18 s.53): implied volatility is highest for low-strike (out-of-the-money) puts. If Black-Scholes held exactly, all points would lie on one flat line.</figcaption>
</figure>

Yet Black-Scholes remains the **benchmark**: option prices are routinely **quoted as Black-Scholes implied
volatilities** ("the May 440 calls are trading at 40 vol"), just as bond prices are quoted as yields. The model is the
common language, even if nobody believes it is literally true.

## Try it: solve for the implied volatility

Type a market price into the box. The calculator finds the volatility at which Black-Scholes matches it (this is
what traders' software does; you will not have to do it by hand). With the
Microsoft preset, enter 14.00 and compare with 39.95%; then raise the price and watch the implied volatility rise.

<div data-widget="option-pricing-bs" data-title="Implied volatility solver" data-preset="msft" data-iv="14.00"></div>

<div data-q="option-pricing-implied-volatility-03"></div>

::: pitfall Common mistakes
- **Implied ≠ historical.** Implied volatility comes from today's option prices and looks *forward*; historical
  volatility is computed from past returns.
- **A perfect fit proves nothing.** Implied volatility always makes the formula match the price; it is model-dependent.
- **Direction.** Higher option price ⇔ higher implied volatility (for both calls and puts).
- **VIX units.** The VIX is an *annualized* volatility in percent (a VIX of 20 means about 20% per year). It is
  not a forecast of how far the index will fall.
:::

::: exam How this is tested
Conceptual questions: define implied volatility; explain why it should be the same across strikes if Black-Scholes
were true and what the smile says (OTM puts expensive); interpret the VIX (forward-looking, fear gauge, spikes in
crises); decide whether a market price implies a volatility above or below a given level. True/False items such as
"the VIX measures the S&P 500's realized volatility over the past month" (false) are natural candidates.
:::

::: recap Key takeaways
- Implied volatility = the \(\sigma\) that makes the Black-Scholes price equal the market price; unique because \(C\)
  rises with \(\sigma\).
- It is the market's forward-looking volatility estimate — but through the lens of the model.
- If Black-Scholes were exactly right, all options on one stock would share one implied volatility.
- VIX = implied volatility of one-month S&P 500 options; spikes in crises; partly predicts realized volatility.
- Since 1987, out-of-the-money puts trade at higher implied volatilities (the skew); options are still quoted in
  Black-Scholes vols.
:::
