---
title: 'Put-Call Parity'
summary: 'A call plus a bond pays exactly what a put plus the stock pays, so the two must cost the same: C + K/(1+r)^T = P + S.'
slides: 'L18 s.8–14, s.57; L20 s.40'
minutes: 18
---

::: motivation Two prices that cannot be set independently
You are an options trader. A one-year European call on a stock with strike $50 trades at $13.64, the stock is at $50,
and the one-year risk-free rate is 10%. A client asks you to quote the one-year $50 **put**. You have no model of the
stock and no view on where it is going. Can you still quote a price? Yes — and you must quote one specific number,
because any other number lets someone make money from you for free. This section shows why.
:::

## The Pizza Theorem: same thing, same price

The lecture opens with a menu. The restaurant has no "meat-and-mushroom" pizza on the menu, but you can still order one
in two ways:

| Recipe | Price |
|---|---:|
| Mushroom pizza (€6) + extra meat (€2) | €8 |
| Meat pizza (€7) + extra mushrooms (€1) | €8 |

Both recipes deliver the **identical** pizza, so they must cost the same: *mushroom pizza + meat = meat pizza +
mushrooms*. If one recipe were cheaper, nobody would order the other one — and if you could also *sell* pizzas, you
would buy the cheap recipe and sell the expensive one all day long.

Put-call parity is exactly this argument with financial ingredients. The "pizza" is a payoff of
\(\max(S_T, K)\) at maturity: **you get the stock, but never less than \(K\)** — a protective put.

## Two ways to build the same payoff

Fix a stock with price \(S\) today, a strike \(K\) and a maturity \(T\). Consider two portfolios.

- **Portfolio A — Call + Bond:** one European call with strike \(K\), plus a zero-coupon risk-free bond with face value
  \(K\) maturing at \(T\).
- **Portfolio B — Put + Stock:** one European put with strike \(K\), plus one share of the stock.

Look at what each pays at \(T\):

| At maturity \(T\) | If \(S_T < K\) | If \(S_T \ge K\) |
|---|---:|---:|
| Call | 0 | \(S_T - K\) |
| Bond (face \(K\)) | \(K\) | \(K\) |
| **Portfolio A = Call + Bond** | **\(K\)** | **\(S_T\)** |
| Put | \(K - S_T\) | 0 |
| Stock | \(S_T\) | \(S_T\) |
| **Portfolio B = Put + Stock** | **\(K\)** | **\(S_T\)** |

In *every* state both portfolios pay \(\max(S_T, K)\). Portfolio A says: "I hold the bond, which guarantees \(K\), and the
call lets me swap up to the stock when it is worth more." Portfolio B says: "I hold the stock, and the put lets me sell
it for \(K\) when it is worth less."

<figure class="fig">
<svg viewBox="0 0 680 250" width="100%" role="img" aria-label="Call plus bond and put plus stock both pay max of S_T and K">
  <line class="axis" x1="40" y1="210" x2="305" y2="210"/><line class="axis" x1="40" y1="210" x2="40" y2="25"/>
  <line class="s3 dash" x1="40" y1="120" x2="300" y2="120"/>
  <polyline class="s2" points="40,212 170,212 300,122" fill="none"/>
  <polyline class="s1" points="40,118 170,118 300,30" fill="none"/>
  <text x="172" y="40">Call + Bond</text>
  <text x="245" y="112">bond = K</text><text x="240" y="170">call</text>
  <text x="170" y="228" text-anchor="middle">K</text><text x="290" y="228">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><text x="18" y="124">K</text>
  <line class="axis" x1="380" y1="210" x2="645" y2="210"/><line class="axis" x1="380" y1="210" x2="380" y2="25"/>
  <line class="s3 dash" x1="380" y1="210" x2="640" y2="30"/>
  <polyline class="s2" points="380,122 510,212 640,212" fill="none"/>
  <polyline class="s1" points="380,118 510,118 640,30" fill="none"/>
  <text x="512" y="40">Put + Stock</text>
  <text x="560" y="105">stock</text><text x="400" y="165">put</text>
  <text x="510" y="228" text-anchor="middle">K</text><text x="630" y="228">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><text x="358" y="124">K</text>
</svg>
<figcaption>Left: a call (gold) plus a bond paying \(K\) (blue, dashed) gives the green payoff \(\max(S_T, K)\). Right: a put (gold) plus a share (blue, dashed) gives the very same green payoff. Same payoff ⇒ same price.</figcaption>
</figure>

## The parity relationship

Since A and B pay the same in every state, by no arbitrage they must cost the same today. The cost of A is the call
price plus the present value of \(K\); the cost of B is the put price plus the stock price.

::: formula Put-call parity (European options, no dividends)
\[ C + \frac{K}{(1+r)^T} = P + S \]
- \(C\), \(P\): prices today of a European call and a European put with the **same** strike \(K\), the **same**
  maturity \(T\) (in years), on the **same** underlying;
- \(S\): price of the underlying today;
- \(r\): risk-free rate per year (annually compounded), so \(K/(1+r)^T\) is the price today of a zero-coupon bond paying
  \(K\) at \(T\).

Rearranged: \(P = C + \dfrac{K}{(1+r)^T} - S\) and \(C = P + S - \dfrac{K}{(1+r)^T}\).
:::

::: definition Arbitrage-free price
A price is *arbitrage-free* if there is no way to combine it with other traded assets into a strategy that costs
nothing (or brings in cash) today and never loses money later, while sometimes making money. Put-call parity is the
only relationship between \(C\), \(P\), \(S\) and the bond price that is arbitrage-free.
:::

::: note Compounding convention
The course writes parity only in this discrete form, \(C + K/(1+r)^T = P + S\) (L18 s.13, s.57; L20 s.40), and that is
the form to use whenever \(r\) is an annual (or per-period) rate. In words: **call + PV(strike) = put + stock**.

*Black-Scholes setting (derived, not on the slides).* Black-Scholes quotes \(r\) continuously compounded, so there the
present value of the strike is \(Ke^{-rT}\) and parity reads \(C + Ke^{-rT} = P + S\). This is the same relation with
the matching discount factor (a continuous rate \(r\) is the annual rate \(e^{r} - 1\), and
\(K/(1+e^{r}-1)^T = Ke^{-rT}\)). Use it only next to a Black-Scholes price (see the
[Black-Scholes section](/ch/option-pricing/black-scholes/)).
:::

### What parity does and does not tell you

The lecture's takeaway (L18 s.14) is short: **"You know \(C\) → you know \(P\); you know \(P\) → you know \(C\)."**
Puts look like insurance and calls look like lottery tickets, yet they are tightly linked: given \(C\), \(S\) and the
interest rate there is exactly **one** put price with the same strike and maturity.

What parity does *not* do is tell you what \(C\) itself should be. It is a **relative** pricing result. To get an
absolute price for the call you need a model of how the stock can move — that is the binomial model of the next two
sections.

<div data-q="option-pricing-put-call-parity-01"></div>

:::: example Pricing a put from a call (lecture, L18 s.57)
A two-year European call on a stock trading at \(S = \$50\) has strike \(K = \$50\) and costs \(C = \$18.60\).
The risk-free rate is 10% per year. What must the two-year \(\$50\) put cost?

::: solution Show the solution
Price of the bond paying \(K = 50\) in two years: \(50/1.1^2 = 41.32\). Then
\[ P = C + \frac{K}{(1+r)^T} - S = 18.60 + 41.32 - 50 = \$9.92. \]
The slide reports \$9.91 (rounding; the exact binomial value of the call is \$18.595, which gives \$9.917). This
is the same number you get by pricing the put directly in a two-period binomial tree — "don't reinvent the wheel":
once you have the call, parity hands you the put.
:::
::::

:::: example A put with a strike different from the stock price, half a year to maturity
\(S = \$62\), \(K = \$60\), \(T = 0.5\) years, \(r = 4\%\) per year (annual compounding), \(C = \$4.80\). Find \(P\).

::: solution Show the solution
\[ \frac{K}{(1+r)^T} = \frac{60}{1.04^{0.5}} = 58.835, \qquad P = 4.80 + 58.835 - 62 = \$1.63. \]
Interpretation: the call is in the money (\(S > K\)) and therefore expensive; the put is out of the money and cheap.
Note \(T = 0.5\) enters as a fractional exponent.
:::
::::

<div data-q="option-pricing-put-call-parity-02"></div>

## When parity fails: the arbitrage

Suppose the market quotes prices that violate parity. Then the two "recipes" for \(\max(S_T, K)\) have different prices,
and the recipe for profit is the pizza logic: **buy the cheap side, sell the expensive side.** At maturity the two
sides pay exactly the same, so your positions cancel and you keep the difference you collected today.

| Situation | Cheap side (buy) | Expensive side (sell) |
|---|---|---|
| \(C + K/(1+r)^T > P + S\) | buy put, buy stock | sell (write) call, borrow \(K/(1+r)^T\) |
| \(C + K/(1+r)^T < P + S\) | buy call, lend \(K/(1+r)^T\) | sell put, short-sell stock |

"Selling the bond" means **borrowing** the present value of \(K\); "buying the bond" means **lending** it.

:::: example A mispriced put
\(S = \$50\), \(K = \$50\), one year, \(r = 10\%\). The call trades at its fair value \$13.64, but the put is quoted at
only \$7.00. Is there an arbitrage? Construct it.

::: solution Show the solution
Parity value of the put: \(13.64 + 50/1.1 - 50 = 13.64 + 45.45 - 50 = \$9.09\). The quoted put (\$7.00) is too
cheap, so the "put + stock" side is cheap: \(7.00 + 50 = 57.00\) versus \(13.64 + 45.45 = 59.09\).

| Position today | Cash flow today | Payoff at \(T\) if \(S_T < 50\) | if \(S_T \ge 50\) |
|---|---:|---:|---:|
| Buy put | \(-7.00\) | \(50 - S_T\) | 0 |
| Buy stock | \(-50.00\) | \(S_T\) | \(S_T\) |
| Write call | \(+13.64\) | 0 | \(-(S_T - 50)\) |
| Borrow PV(50) | \(+45.45\) | \(-50\) | \(-50\) |
| **Total** | **\(+2.09\)** | **0** | **0** |

You collect \$2.09 today and owe nothing in any state at maturity: a pure arbitrage. Traders doing this would buy
puts (pushing \(P\) up) until \(P = \$9.09\).
:::
::::

<div data-q="option-pricing-put-call-parity-20"></div>

### Derived (not on the slides): a floor under the call price

Parity also tells you something when only the **call** is quoted. Rearrange it as \(C = P + S - K/(1+r)^T\). A put can
never be worth less than zero (it is a right, not an obligation), so
\[ C \ge S - \frac{K}{(1+r)^T} \quad \text{(and, likewise, } P \ge \tfrac{K}{(1+r)^T} - S\text{)}. \]
This one-step consequence of parity is not on the slides, but it is how you spot an arbitrage without a put quote.
If a call trades **below** \(S - K/(1+r)^T\), buy the call, short one share and lend \(K/(1+r)^T\). You collect the
gap today. At maturity the loan repays \(K\) and you return the share: if \(S_T > K\) you exercise the call and the
net is 0; if \(S_T \le K\) the net is \(K - S_T \ge 0\). You can never lose later.

*Mini example.* \(S = \$50\), \(K = \$50\), one year, \(r = 10\%\): the floor is \(50 - 50/1.1 = \$4.55\). A call quoted
at \$4.00 gives \(+50 - 45.45 - 4.00 = +\$0.55\) today with no possible loss at maturity.

Try it yourself: enter market quotes below. The checker computes both sides of parity, tells you which side is cheap,
lists the arbitrage trades and shows that the combined payoff at maturity is zero whatever the stock does.

<div data-widget="option-pricing-parity" data-title="Put-call parity arbitrage checker"></div>

## Synthetic positions

Because parity is an identity among four assets, any one of them can be **manufactured** from the other three:

| Rearrangement | Read it as |
|---|---|
| \(P = C + K/(1+r)^T - S\) | synthetic put = long call + lend PV(K) + short stock |
| \(C = P + S - K/(1+r)^T\) | synthetic call = long put + long stock + borrow PV(K) |
| \(S = C - P + K/(1+r)^T\) | synthetic stock = long call + short put + lend PV(K) |
| \(C - P = S - K/(1+r)^T\) | long call + short put = a forward-like bet paying \(S_T - K\) |

The last line connects to the [forwards chapter](/ch/forwards-futures/forward-pricing/): long call + short put with the
same strike pays \(S_T - K\) in every state, just like a long forward with delivery price \(K\). If \(K\) equals the
forward price \(S(1+r)^T\), the right-hand side is zero, so **\(C = P\) exactly when the strike equals the forward price**,
not when it equals today's stock price.

<div data-q="option-pricing-put-call-parity-03"></div>

::: pitfall Common mistakes
- **Forgetting to discount \(K\).** The bond in portfolio A pays \(K\) *at maturity*; today it costs \(K/(1+r)^T\).
  Writing \(C + K = P + S\) is the single most common error.
- **Using it for American options.** Parity as an equality holds for **European** options. An American put can be
  exercised early, so its price can exceed the parity value.
- **Mismatched contracts.** \(C\) and \(P\) must have the same strike, the same maturity and the same underlying.
- **Getting the arbitrage backwards.** Compute both sides first; buy the *cheaper* side, sell the *dearer* side. Then
  verify that the combined payoff at \(T\) is zero in every state.
:::

::: exam How this is tested
Final-review slide L20 s.40 lists parity first under "option pricing relies on no arbitrage". Expect: compute a put
(or call) from the other via parity; check whether quoted prices violate parity and lay out the arbitrage trades and
profit; True/False on "calls and puts with the same strike always cost the same" or "parity requires a model of the
stock". Show the two portfolios and the no-arbitrage argument — the explanation earns the points.
:::

::: recap Key takeaways
- Call + bond paying \(K\) and put + stock both pay \(\max(S_T, K)\) at maturity, so **\(C + K/(1+r)^T = P + S\)**.
- Parity is pure no arbitrage: no probabilities, no expected returns, no model of the stock.
- It is a *relative* price: it links \(C\) and \(P\) but does not tell you \(C\) by itself.
- A violation is an arbitrage: buy the cheap side, sell the expensive side, lock in the difference today.
- Holds for European options with the same \(K\), \(T\), underlying (no dividends); \(C = P\) when \(K = S(1+r)^T\).
:::
