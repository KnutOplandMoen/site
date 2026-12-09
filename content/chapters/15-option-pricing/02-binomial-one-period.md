---
title: 'The One-Period Binomial Model: Pricing by Replication'
summary: 'In a world with two possible stock prices next period, a call can be copied exactly with a shares of stock and b bonds, so its price is the cost of that copy: C0 = aS0 + bB0.'
slides: 'L18 s.15–29; L20 s.40'
minutes: 22
---

::: motivation The market maker's problem
Put-call parity told us that once we know the call price we know the put price — but who tells us the call price?
Imagine you are an option market maker. A client wants to **buy** a one-year call on Intel from you. You have no idea
whether Intel will go up or down, and you do not want to bet on it. What price do you quote, and how do you make sure
you can pay the client whatever she is owed next year? The answer — *build the option yourself out of stock and
bonds* — is the engine of all option pricing (Cox, Ross and Rubinstein, 1979).
:::

## The setup: three assets, two states

The binomial model simplifies the world as much as possible while keeping uncertainty. There is one period (from
\(t = 0\) to \(t = 1\)) and **only two possible states** next period: "up" and "down".

| Asset | Price today | Next period, up state | Next period, down state |
|---|---:|---:|---:|
| Stock | \(S_0\) | \(S_u = S_0 \cdot u\) | \(S_d = S_0 \cdot d\) |
| Risk-free bond | \(B_0 = 1\) | \(B_u = 1 + r\) | \(B_d = 1 + r\) |
| Call (strike \(K\)) | \(C_0 = \;?\) | \(C_u = \max(S_u - K, 0)\) | \(C_d = \max(S_d - K, 0)\) |

The stock and the bond are traded and their prices today are known. The call's payoffs next period are known *in each
state* (they follow from the contract). The only unknown is \(C_0\).

The course's working assumptions (L18 s.20):

1. **No arbitrage.**
2. **Binomial price process**: next period the stock is either \(S_0 u\) or \(S_0 d\). The size of the moves
   (\(u\) and \(d\)) reflects the stock's **volatility** \(\sigma\) and the length of the period.
3. The risk-free return lies **between** the down and up returns: \(d < 1 + r < u\).

Why the third condition? If \(1 + r \ge u\), the bond pays at least as much as the stock in *both* states, so you would
short the stock and buy bonds for a free lunch. If \(1 + r \le d\), the stock beats the bond in both states, so you would
borrow and buy stock. Neither can survive in a market without arbitrage.

<figure class="fig">
<svg viewBox="0 0 480 175" width="100%" style="max-width:600px" role="img" aria-label="One-period trees for Intel stock, the bond and the call">
  <text x="90" y="18" text-anchor="middle" style="font-size:15px;font-weight:700">Stock</text>
  <line class="s3" x1="58" y1="90" x2="118" y2="45"/><line class="s3" x1="58" y1="90" x2="118" y2="135"/>
  <circle class="f3" cx="58" cy="90" r="4"/><text x="50" y="95" text-anchor="end" style="font-size:15px">50</text>
  <text x="124" y="50" style="font-size:15px">75</text><text x="124" y="140" style="font-size:15px">25</text>
  <text x="250" y="18" text-anchor="middle" style="font-size:15px;font-weight:700">Bond</text>
  <line class="s2" x1="218" y1="90" x2="278" y2="45"/><line class="s2" x1="218" y1="90" x2="278" y2="135"/>
  <circle class="f2" cx="218" cy="90" r="4"/><text x="210" y="95" text-anchor="end" style="font-size:15px">1</text>
  <text x="284" y="50" style="font-size:15px">1.10</text><text x="284" y="140" style="font-size:15px">1.10</text>
  <text x="410" y="18" text-anchor="middle" style="font-size:15px;font-weight:700">Call, K = 50</text>
  <line class="s1" x1="386" y1="90" x2="440" y2="45"/><line class="s1" x1="386" y1="90" x2="440" y2="135"/>
  <circle class="f1" cx="386" cy="90" r="4"/><text x="378" y="95" text-anchor="end" style="font-size:15px">C₀ = ?</text>
  <text x="446" y="50" style="font-size:15px">25</text><text x="446" y="140" style="font-size:15px">0</text>
  <text x="240" y="170" text-anchor="middle" style="font-size:14px">up state on top, down state below; r = 10% per period</text>
</svg>
<figcaption>The lecture's Intel example (L18 s.22–23): stock at $50 goes to $75 or $25; the bond grows from $1 to $1.10 in both states; a call with \(K = \$50\) pays $25 or $0.</figcaption>
</figure>

::: definition The five determinants of option value (L18 s.21)
In the binomial model, the option price depends on: (1) the price of the underlying \(S_0\); (2) its volatility
\(\sigma\) (through the size of the up and down moves); (3) the time to maturity \(T\); (4) the interest rate \(r\);
(5) the strike \(K\). As the lecture annotation stresses: **no need to model probabilities, no need to model expected
returns.**
:::

## The idea: copy the option

With two states and two traded assets (stock and bond), we can combine them to produce **any** pair of payoffs —
in particular the call's pair \((C_u, C_d)\). Buy \(a\) shares and \(b\) bonds. Next period this portfolio is worth
\(aS_u + bB_u\) in the up state and \(aS_d + bB_d\) in the down state. Choose \(a\) and \(b\) so that these match the call:

::: formula Replicating portfolio (one period)
\[ a\,S_u + b\,B_u = C_u \qquad\qquad a\,S_d + b\,B_d = C_d \]
Two equations, two unknowns. Subtracting the second from the first (\(B_u = B_d\) cancels):
\[ a = \Delta = \frac{C_u - C_d}{S_u - S_d}, \qquad b = \frac{C_u - a\,S_u}{1+r} = \frac{C_d - a\,S_d}{1+r} \]
By no arbitrage, the option costs what its replicating portfolio costs:
\[ C_0 = a\,S_0 + b\,B_0 = a\,S_0 + b \quad (\text{since } B_0 = 1) \]
- \(a\): number of shares — the option's **delta** or **hedge ratio**;
- \(b\): number of \$1 bonds; \(b < 0\) means **borrowing** \(|b|\) dollars today (repay \(|b|(1+r)\) next period);
- \(r\): risk-free rate per period.
:::

Two-step recipe (L18 s.24): **(1) solve for \(a\) and \(b\); (2) price the portfolio today.**

:::: example Intel call, one period (lecture, L18 s.22–27)
\(S_0 = \$50\), \(S_u = \$75\), \(S_d = \$25\), \(K = \$50\), \(r = 10\%\) per period, no dividends. Price the European call.

::: solution Show the solution
Payoffs: \(C_u = \max(75 - 50, 0) = 25\); \(C_d = \max(25 - 50, 0) = 0\). Bond: \(B_u = B_d = 1.1\).

Replication equations:
\[ 75a + 1.1b = 25, \qquad 25a + 1.1b = 0. \]
Subtract: \(50a = 25 \Rightarrow a = 0.5\). Then \(1.1b = -25 \times 0.5 = -12.5 \Rightarrow b = -11.36\).

Price: \(C_0 = 0.5 \times 50 - 11.36 = \$13.64\).

**Interpretation:** "buy ½ share and borrow \$11.36". Check: up state \(0.5 \times 75 - 11.36 \times 1.1 = 37.50 - 12.50 = 25\) ✓;
down state \(0.5 \times 25 - 12.50 = 0\) ✓. The delta is \(\Delta = 0.5\): one call behaves like half a share,
financed partly with borrowed money.
:::
::::

<div data-q="option-pricing-binomial-one-period-01"></div>

## Why the price *must* be \(C_0 = aS_0 + b\)

Suppose the Intel call traded at \$15 instead of \$13.64. Then:

| Trade today | Cash today | Up state | Down state |
|---|---:|---:|---:|
| Write (sell) the call | \(+15.00\) | \(-25\) | \(0\) |
| Buy 0.5 shares | \(-25.00\) | \(+37.50\) | \(+12.50\) |
| Borrow \$11.36 | \(+11.36\) | \(-12.50\) | \(-12.50\) |
| **Total** | **\(+1.36\)** | **0** | **0** |

A riskless \$1.36 today with no future obligations — an arbitrage. If instead the call traded *below* \$13.64, you would
buy the call and do the reverse of the replicating portfolio (short 0.5 shares, lend \$11.36). Only \(C_0 = \$13.64\)
leaves no free lunch.

## Delta hedging: how a market maker "produces" options

Back to the market maker (L18 s.28–29). The client buys a call from you at \$13.64. You now owe her \$25 if Intel goes
up and \$0 if it goes down. To hedge:

- take the \$13.64 premium, **borrow \$11.36**, and use the \$25 total to **buy ½ share** of Intel (\$25);
- next period, up: your half share is worth \$37.50, you repay \$12.50, and the remaining \$25 is exactly what you owe;
- down: your half share is worth \$12.50, which exactly repays the loan; you owe the client nothing.

This is **delta hedging**. Two lessons from the lecture:

1. The hedge needs **no capital beyond the premium** — the replicating portfolio *is* the "production process" for
   the option. If you charge more than \$13.64, the excess is pure arbitrage profit.
2. In a one-period model the hedge is **static** (set once). With more periods it becomes **dynamic**: \(\Delta\) must
   be recomputed at every node (next section).

<div data-q="option-pricing-binomial-one-period-02"></div>

## What the price does *not* depend on

Notice what we never used: the **probability** of an up move, the stock's **expected return**, or how **risk averse**
investors are (L18 s.38). How can that be? Whatever investors believe about the probabilities is already reflected in
today's stock price \(S_0\). The option is priced **relative** to the stock and the bond: since the replicating
portfolio pays the same as the call in every state, the two must cost the same no matter how likely each state is.
Two investors who disagree about whether Intel will go up still agree on the call price — if they agree on \(S_0\),
\(S_u\), \(S_d\), \(r\) and \(K\).

::: pitfall Do not "expected-value" the option
It is tempting to compute \(C_0\) as "probability × payoff, discounted at \(r\)". With real-world probabilities that is
wrong: the call is riskier than a bond, so discounting its expected payoff at the risk-free rate overvalues it (and you
do not know the right risk-adjusted rate either). Replication sidesteps both problems.
:::

::: note Beyond the course: risk-neutral probabilities
Textbooks often rewrite the replication result as \(C_0 = [q\,C_u + (1-q)\,C_d]/(1+r)\) with
\(q = \frac{(1+r) - d}{u - d}\) (here \(q = 0.6\), giving \(0.6 \times 25/1.1 = 13.64\)). The number \(q\) is *not* the
real probability of an up move; it is just a compact way of writing the replication answer. The course teaches
replication, and that is what you should show on the exam.
:::

## Puts work the same way

A put has payoffs \(P_u = \max(K - S_u, 0)\) and \(P_d = \max(K - S_d, 0)\). The same two equations apply.

:::: example Intel put, one period
Same tree, \(K = \$50\). Price the European put by replication and check with parity.

::: solution Show the solution
\(P_u = 0\), \(P_d = 25\).
\[ 75a + 1.1b = 0, \qquad 25a + 1.1b = 25 \;\Rightarrow\; 50a = -25,\; a = -0.5,\; b = \frac{0 + 0.5 \times 75}{1.1} = 34.09. \]
\(P_0 = -0.5 \times 50 + 34.09 = \$9.09\): **short ½ share and lend \$34.09**.
Parity check: \(13.64 + 50/1.1 - 50 = 9.09\) ✓.
:::
::::

The signs tell the story: a put gains when the stock falls, so its replicating portfolio is **short** the stock
(\(a < 0\)) and **lends** (\(b > 0\)). A call is long the stock (\(a > 0\)) and borrows (\(b < 0\)) — a call is like a
**levered** position in the stock.

| | Call | Put |
|---|---|---|
| Delta \(a\) | between 0 and 1 | between −1 and 0 |
| Bond position \(b\) | \(\le 0\) (borrow) | \(\ge 0\) (lend) |

For the same strike and tree, \(\Delta_{\text{call}} - \Delta_{\text{put}} = 1\) (Intel: \(0.5 - (-0.5) = 1\)). This is
parity in "delta" form: call − put = stock − bond, and the stock has a delta of 1 while the bond has a delta of 0.

:::: example A call with \(K \neq S_0\) (new)
\(S_0 = \$40\); next year the stock is \$50 or \$32 (\(u = 1.25\), \(d = 0.8\)); \(r = 5\%\); \(K = \$42\).
Find \(\Delta\), \(b\) and \(C_0\).

::: solution Show the solution
\(C_u = 50 - 42 = 8\), \(C_d = 0\).
\[ \Delta = \frac{8 - 0}{50 - 32} = 0.4444, \qquad b = \frac{0 - 0.4444 \times 32}{1.05} = -13.55. \]
\(C_0 = 0.4444 \times 40 - 13.55 = 17.78 - 13.55 = \$4.23\).
Check \(d < 1 + r < u\): \(0.8 < 1.05 < 1.25\) ✓. The call costs \$4.23 although its "expected" payoff depends on
probabilities we never needed.
:::
::::

<div data-q="option-pricing-binomial-one-period-03"></div>

## What moves the price? Volatility and the interest rate

The five determinants (L18 s.21) are not just a list: you can watch two of them at work by re-running the Intel
example with one input changed. Keep \(S_0 = \$50\) and \(K = \$50\) throughout. The later sections (Black-Scholes)
refer back to these two numbers.

:::: example Less volatility: a \$60/\$40 tree
Suppose Intel is **less volatile**: next period it is worth \$60 or \$40 instead of \$75 or \$25. \(r = 10\%\).
Price the call.

::: solution Show the solution
\(C_u = 60 - 50 = 10\), \(C_d = 0\).
\[ a = \frac{10 - 0}{60 - 40} = 0.5, \qquad b = \frac{0 - 0.5 \times 40}{1.1} = -18.18, \qquad C_0 = 0.5 \times 50 - 18.18 = \$6.82. \]
With \$75/\$25 moves the call was worth \$13.64; with \$60/\$40 moves it is worth only \$6.82. In both trees the call
pays nothing in the down state, so the bigger drop to \$25 costs the call holder nothing. The bigger rise to \$75,
though, raises the up-state payoff from \$10 to \$25. **Wider moves mean more volatility, and more volatility means a
more valuable option.**
:::
::::

:::: example A zero interest rate
Back to the \$75/\$25 tree, but now the risk-free rate is **0%** instead of 10%. Price the call.

::: solution Show the solution
\(C_u = 25\), \(C_d = 0\), so \(a = 25/50 = 0.5\) as before. The bond now pays \(B_u = B_d = 1\):
\[ b = \frac{0 - 0.5 \times 25}{1.0} = -12.50, \qquad C_0 = 0.5 \times 50 - 12.50 = \$12.50. \]
At \(r = 10\%\) the call was worth \$13.64. The replicating portfolio must repay \$12.50 next period in both states.
At 10% that repayment is worth only \(12.50/1.1 = \$11.36\) today; at 0% it is worth the full \$12.50. **A higher
interest rate lowers the present value of the borrowing (in effect, of the strike), so the call is worth more.** The
slides do not state the effect of \(r\); this example shows it with the course's own replication method.
:::
::::

| Intel call, \(S_0 = K = \$50\) | \(S_u\) / \(S_d\) | \(r\) | \(C_0\) |
|---|---:|---:|---:|
| Lecture example | \$75 / \$25 | 10% | \$13.64 |
| Less volatile stock | \$60 / \$40 | 10% | \$6.82 |
| Zero interest rate | \$75 / \$25 | 0% | \$12.50 |

<div data-q="option-pricing-binomial-one-period-18"></div>

## Explore the tree

Set one period and change the inputs. Watch how \(\Delta\) is the slope \((C_u - C_d)/(S_u - S_d)\), how \(b\) turns
from borrowing to lending when you switch to a put, and how the price reacts to wider up/down moves (more volatility).

<div data-widget="option-pricing-binomial" data-title="Binomial tree: replication at every node" data-periods="1"></div>

::: pitfall Common mistakes
- **Bond payoff:** with \(B_0 = 1\), the bond pays \(1 + r\) in *both* states — not 1. Then \(b\) is in dollars today.
- **Sign of \(b\):** a negative \(b\) is borrowing. "\(C_0 = 0.5 \times 50 + 11.36\)" (adding the loan) is a classic error.
- **Checking the no-arbitrage condition:** if \(1 + r\) is not between \(d\) and \(u\), the model itself contains an
  arbitrage and the "price" means nothing.
- **Deep in-the-money calls:** if the call pays off in both states, \(\Delta = 1\) and \(C_0 = S_0 - K/(1+r)\) —
  don't be surprised by a delta of exactly 1.
:::

::: exam How this is tested
The final review (L20 s.40) shows exactly these equations: \(S_u a + B_1 b = C_u\), \(S_d a + B_1 b = C_d\),
\(C_0 = aS_0 + bB_0\). Typical questions: price a call or put in a one-period tree (often with \(K \neq S_0\));
interpret \(a\) (delta, shares to buy to hedge) and \(b\) (borrowing or lending); describe the market maker's hedge;
show the arbitrage if the option trades at the wrong price; True/False "a higher probability of an up move raises the
call price" (false within the model). Always write down both equations and state what \(a\) and \(b\) mean.
:::

::: recap Key takeaways
- With two states and two assets, any payoff can be replicated: solve \(aS_u + bB_u = C_u\), \(aS_d + bB_d = C_d\).
- No arbitrage ⇒ \(C_0 = aS_0 + bB_0\). Intel: \(a = 0.5\), \(b = -11.36\), \(C_0 = \$13.64\).
- \(a = \Delta = (C_u - C_d)/(S_u - S_d)\) is the hedge ratio; calls: long stock + borrow; puts: short stock + lend.
- A market maker who writes a call and holds the replicating portfolio is perfectly hedged using only the premium.
- Probabilities, expected returns and risk aversion do not enter; volatility (the spread of \(S_u, S_d\)) does.
  Narrower Intel moves (\$60/\$40) cut the call from \$13.64 to \$6.82; a 0% rate cuts it to \$12.50.
:::
