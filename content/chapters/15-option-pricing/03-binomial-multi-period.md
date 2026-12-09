---
title: 'Multi-Period Binomial Trees, Dynamic Hedging and American Options'
summary: 'Work backwards through the tree, replicating one period at a time; the hedge must be rebalanced at every node, and an American option is worth the larger of holding and exercising.'
slides: 'L18 s.30–38, s.54–57'
minutes: 24
---

::: motivation One period is not enough
Real options live for weeks or years, and stock prices can take many values at maturity, not two. A market maker who
wrote a two-year call cannot set up a hedge today and forget about it: as the stock moves, the option's sensitivity to
the stock changes. And many traded options are **American** — they can be exercised any day before maturity. Should
they be? The multi-period binomial tree answers all three questions with the tool you already have: one-period
replication, applied node by node.
:::

## The two-period tree

Each period the stock moves up by a factor \(u\) or down by \(d\). After two periods there are three possible prices:

| \(t = 0\) | \(t = 1\) | \(t = 2\) |
|---|---|---|
| \(S_0\) | \(S_u = S_0u\), \(S_d = S_0d\) | \(S_{uu} = S_0u^2\), \(S_{ud} = S_{du} = S_0ud\), \(S_{dd} = S_0d^2\) |

Up-then-down gives the same price as down-then-up (the tree **recombines**). At maturity we know the option's payoff
at every final node. We do not know its value at \(t = 1\) or \(t = 0\) — yet.

The key insight (L18 s.31–32): **each little two-branch fork in the tree is a one-period binomial model.** So:

::: definition Backward induction
1. At maturity, compute the payoff at each final node.
2. Step back one period. At each node, find the one-period replicating portfolio \((a, b)\) of the values one step
   ahead, and value the option as \(aS + b\). For an American option, compare with the exercise value (see below).
3. Repeat until you reach \(t = 0\).

You will have a **different replicating portfolio at each node**.
:::

::: formula One step of backward induction
At a node with stock price \(S\), whose two successor nodes have stock prices \(Su\), \(Sd\) and option values
\(V_{\text{up}}\), \(V_{\text{down}}\):
\[ a = \frac{V_{\text{up}} - V_{\text{down}}}{Su - Sd}, \qquad b = \frac{V_{\text{up}} - a\,Su}{1+r} \]
\[ V = aS + b \]
\(r\) is the risk-free rate **per period**; each step discounts by one period only.
:::

:::: example Two-period Intel call (lecture, L18 s.32–35)
\(S_0 = \$50\), \(u = 1.5\), \(d = 0.5\), \(r = 10\%\) per period, European call with \(K = \$50\) maturing at \(t = 2\).

::: solution Show the solution
**Stock tree:** \(S_u = 75\), \(S_d = 25\); \(S_{uu} = 112.5\), \(S_{ud} = 37.5\), \(S_{dd} = 12.5\).

**Payoffs at \(t = 2\):** \(C_{uu} = 62.5\), \(C_{ud} = 0\), \(C_{dd} = 0\).

**Node u** (\(S = 75\)): replicate \((62.5, 0)\):
\[ 112.5a + 1.1b = 62.5,\quad 37.5a + 1.1b = 0 \]
\[ \Rightarrow\; a = \frac{62.5}{75} = 0.8333 \]
\[ b = \frac{-0.8333 \times 37.5}{1.1} = -28.41 \]
\(C_u = 0.8333 \times 75 - 28.41 = \$34.09\).

**Node d** (\(S = 25\)): replicate \((0, 0)\): \(a = 0\), \(b = 0\), \(C_d = \$0\). (The call is dead: even an up move
only gets the stock to \$37.50 < \$50.)

**Node 0** (\(S = 50\)): replicate \((C_u, C_d) = (34.09, 0)\):
\[ 75a + 1.1b = 34.09,\quad 25a + 1.1b = 0 \]
\[ \Rightarrow\; a = \frac{34.09}{50} = 0.6818 \]
\[ b = \frac{-0.6818 \times 25}{1.1} = -15.50 \]
\(C_0 = 0.6818 \times 50 - 15.50 = 34.09 - 15.50 = \$18.60\) (exactly \$18.595; L18 s.40 shows \$18.59). The slides
round \(a\) to 0.68 — keep four decimals when you multiply, or \(0.68 \times 50 - 15.50\) gives a misleading \$18.50.

The two-period call is worth more than the one-period call (\$13.64): more time means more chances for a big up move.
:::
::::

<figure class="fig">
<svg viewBox="0 0 430 250" width="100%" style="max-width:540px" role="img" aria-label="Two-period Intel call tree">
  <line class="s1" x1="88" y1="118" x2="172" y2="66"/><line class="s1" x1="88" y1="118" x2="172" y2="172"/>
  <line class="s1" x1="258" y1="66" x2="330" y2="34"/><line class="s1" x1="258" y1="66" x2="330" y2="122"/>
  <line class="s1" x1="258" y1="172" x2="330" y2="122"/><line class="s1" x1="258" y1="172" x2="330" y2="210"/>
  <text x="6" y="112" style="font-size:15px">S = 50</text><text x="6" y="131" style="font-size:15px;font-weight:700">C = 18.60</text>
  <text x="178" y="60" style="font-size:15px">S = 75</text><text x="178" y="79" style="font-size:15px;font-weight:700">C = 34.09</text>
  <text x="178" y="166" style="font-size:15px">S = 25</text><text x="178" y="185" style="font-size:15px;font-weight:700">C = 0</text>
  <text x="336" y="28" style="font-size:15px">S = 112.5</text><text x="336" y="47" style="font-size:15px;font-weight:700">C = 62.5</text>
  <text x="336" y="116" style="font-size:15px">S = 37.5</text><text x="336" y="135" style="font-size:15px;font-weight:700">C = 0</text>
  <text x="336" y="204" style="font-size:15px">S = 12.5</text><text x="336" y="223" style="font-size:15px;font-weight:700">C = 0</text>
  <text x="44" y="246" text-anchor="middle" style="font-size:13px">t = 0</text><text x="214" y="246" text-anchor="middle" style="font-size:13px">t = 1</text><text x="372" y="246" text-anchor="middle" style="font-size:13px">t = 2</text>
</svg>
<figcaption>Backward induction for the two-period Intel call (\(K = 50\), \(r = 10\%\) per period): payoffs at \(t = 2\), then node values at \(t = 1\) and \(t = 0\). The replicating portfolios are \(a = 0.8333,\ b = -28.41\) at the up node, \(a = b = 0\) at the down node and \(a = 0.6818,\ b = -15.50\) at \(t = 0\) (see the solution above).</figcaption>
</figure>

<div data-q="option-pricing-binomial-multi-period-01"></div>

## Dynamic replication: the hedge must move

In one period, the hedge was static. With two periods, the replicating portfolio **changes after the first move**
(L18 s.36). Follow a market maker who sells the two-period call for \$18.60:

| Date / state | Action | Check |
|---|---|---|
| \(t = 0\) | Collect \$18.60; borrow \$15.50 at 10%; buy 0.6818 shares (\$34.09) | \(18.60 + 15.50 = 34.09 = 0.6818 \times 50\) ✓ |
| \(t = 1\), up (\(S = 75\)) | Portfolio worth \(0.6818 \times 75 - 15.50 \times 1.1 = 51.14 - 17.05 = 34.09 = C_u\). Rebalance to 0.8333 shares: buy 0.1515 more shares for \(0.1515 \times 75 = \$11.36\), financed by **additional borrowing of \$11.36**; total debt \(17.05 + 11.36 = \$28.41\) | matches node-u portfolio \((0.8333, -28.41)\) ✓ |
| \(t = 1\), down (\(S = 25\)) | Portfolio worth \(0.6818 \times 25 - 17.05 = 0\). Sell the shares, repay the loan: hold nothing | matches node-d portfolio \((0, 0)\) ✓ |
| \(t = 2\) | Portfolio pays exactly \(C_{uu} = 62.5\), \(C_{ud} = 0\) or \(C_{dd} = 0\) | e.g. \(0.8333 \times 112.5 - 28.41 \times 1.1 = 93.75 - 31.25 = 62.5\) ✓ |

Notice that **rebalancing at \(t = 1\) is self-financing**: the portfolio at \(t = 1\) is worth exactly the new
portfolio's cost, so no new money is needed in either state. The only cash ever put in is the \$18.60 premium. That is
why its initial cost must be the option price.

::: note Slide typo (L18/L19 s.36)
The slide says the additional borrowing in the up state is \$12.91 and writes "\$28.41 = \$15.5 × 1.1 + \$12.91", and in
the down state "0.68 × \$37.5 = \$17.05". The consistent numbers are: additional borrowing \$11.36
(\(17.05 + 11.36 = 28.41\)) and \(0.68 \times \$25 = \$17.05\) — as in the table above.
:::

Delta changed from 0.68 to 0.83 (after an up move) or to 0 (after a down move). In general **the call's delta rises
when the stock rises** (the option becomes more likely to finish in the money and behaves more like the stock) and
falls when the stock falls. Delta hedging is therefore *dynamic*: buy shares after the stock goes up, sell after it
goes down. Keep this in mind — it is the "portfolio insurance" mechanism behind the 1987 crash discussed in the
[implied volatility section](/ch/option-pricing/implied-volatility/).

## American options: check early exercise at every node

An American option can be exercised at any node. At each node its value is therefore
\[ V = \max(\text{hold value},\; \text{exercise value}), \]
where the hold value is the cost of replicating the option's next-period values, and the exercise value is \(S - K\)
for a call and \(K - S\) for a put. Backward induction handles this automatically: compute
the replication value, compare with the exercise value, and carry the **larger** one back.

### Calls on non-dividend-paying stocks: never exercise early

In the Intel call at node u, exercising gives \(75 - 50 = \$25\), but holding is worth \$34.09: keep it. At node 0,
exercising gives \$0 versus \$18.60. So the American call is also worth \$18.60. The lecture's general rule (L18 s.33):

> **American = European for a call on an asset without dividends.** (Not for a put.)

Why? Parity tells us \(C = P + S - K/(1+r)^T \ge S - K/(1+r)^T > S - K\) whenever \(r > 0\). An unexercised call is
always worth more than its exercise value: exercising early throws away the put-like insurance and pays the strike
earlier than necessary. Selling the call beats exercising it.

### Puts: early exercise can pay

For a put, exercising early gets you \(K\) **now** — and money now earns interest. When the stock has fallen a lot, the
put's remaining upside is small (the stock cannot fall below zero), so it can be better to take \(K\) immediately.

:::: example Two-period Intel put, European and American (lecture, L18 s.54–57)
Same tree (\(S_0 = 50\), \(u = 1.5\), \(d = 0.5\), \(r = 10\%\)), put with \(K = \$50\).

::: solution Show the solution
**Payoffs at \(t = 2\):** \(P_{uu} = 0\), \(P_{ud} = 50 - 37.5 = 12.5\), \(P_{dd} = 50 - 12.5 = 37.5\).

**Node u** (\(S = 75\)): \(112.5a + 1.1b = 0\), \(37.5a + 1.1b = 12.5\) ⇒ \(a = -0.1667\), \(b = 17.05\);
\(P_u = -0.1667 \times 75 + 17.05 = \$4.55\). Exercise value \(\max(50 - 75, 0) = 0\): hold.

**Node d** (\(S = 25\)): \(37.5a + 1.1b = 12.5\), \(12.5a + 1.1b = 37.5\) ⇒ \(a = -1\), \(b = 45.45\);
\(P_d = -25 + 45.45 = \$20.45\) if held. Exercise value \(50 - 25 = \$25\).
- **European:** cannot exercise, \(P_d = 20.45\).
- **American:** \(25 > 20.45\) ⇒ **exercise early**, \(P_d = \$25\). (The slide prints "25 < 20.45", a typo.)

**Node 0, European:** replicate \((4.55, 20.45)\): \(a = (4.55 - 20.45)/50 = -0.3182\), \(b = (4.55 + 0.3182 \times 75)/1.1 = 25.83\);
\(P_0 = -0.3182 \times 50 + 25.83 = -15.91 + 25.83 = \$9.92\) (exactly \$9.917; the slide shows \$9.91). Parity check: \(18.60 + 50/1.21 - 50 = 9.92\) ✓.

**Node 0, American:** replicate \((4.55, 25)\): \(a = (4.55 - 25)/50 = -0.409\), \(b = (4.55 + 0.409 \times 75)/1.1 = 32.02\);
\(P_0 = -0.409 \times 50 + 32.02 = \$11.57\). Exercise at \(t = 0\) gives 0: hold.

The American put is worth \$11.57 > \$9.92: the right to exercise early at node d is worth \$1.65 today.
:::
::::

Why exercise at node d? With \(S = 25\), exercising gives \$25 now. Holding one more period gives either \$12.50
(\(S = 37.5\)) or \$37.50 (\(S = 12.5\)); replicating that costs \$20.45 — less than \$25 in hand. Waiting means giving
up a period of interest on \$50 for a limited remaining upside.

<div data-q="option-pricing-binomial-multi-period-02"></div>

:::: example A new two-period tree with \(K \neq S_0\)
\(S_0 = \$100\), \(u = 1.2\), \(d = 0.9\), \(r = 5\%\) per period, \(K = \$105\), two periods. Price (i) the European
call, (ii) the European put, (iii) the American put.

::: solution Show the solution
Stock: \(S_u = 120\), \(S_d = 90\); \(S_{uu} = 144\), \(S_{ud} = 108\), \(S_{dd} = 81\).

**(i) Call.** Payoffs \(39, 3, 0\).
Node u: \(a = (39 - 3)/(144 - 108) = 1\), \(b = (3 - 108)/1.05 = -100\), \(C_u = 120 - 100 = 20\).
Node d: \(a = (3 - 0)/(108 - 81) = 0.1111\), \(b = (0 - 0.1111 \times 81)/1.05 = -8.571\), \(C_d = 10 - 8.571 = 1.429\).
Node 0: \(a = (20 - 1.429)/(120 - 90) = 0.619\), \(b = (1.429 - 0.619 \times 90)/1.05 = -51.70\),
\(C_0 = 61.90 - 51.70 = \$10.20\).

**(ii) European put.** Payoffs \(0, 0, 24\).
Node u: \(P_u = 0\) (both children 0). Node d: \(a = (0 - 24)/27 = -0.8889\), \(b = (0 + 0.8889 \times 108)/1.05 = 91.43\),
\(P_d = -80 + 91.43 = 11.43\). Node 0: \(a = (0 - 11.43)/30 = -0.381\), \(b = (0 + 0.381 \times 120)/1.05 = 43.54\),
\(P_0 = -38.10 + 43.54 = \$5.44\). Parity: \(10.20 + 105/1.05^2 - 100 = 10.20 + 95.24 - 100 = 5.44\) ✓.

**(iii) American put.** At node d the exercise value is \(105 - 90 = 15 > 11.43\): exercise, \(P_d = 15\).
Node 0: \(a = (0 - 15)/30 = -0.5\), \(b = (0 + 0.5 \times 120)/1.05 = 57.14\), \(P_0 = -50 + 57.14 = \$7.14\)
(exercise at \(t = 0\) gives \(\$5\) < \$7.14: hold). The early-exercise right adds \$1.70.
:::
::::

## Explore: build your own tree

Pick 2 or 3 periods, switch between call and put, European and American. Red nodes are where early exercise beats
holding. Try to find *any* inputs for which an American call is exercised early — you will not (no dividends here).

<div data-widget="option-pricing-binomial" data-title="Multi-period binomial tree" data-periods="2" data-type="put" data-style="am"></div>

<div data-q="option-pricing-binomial-multi-period-03"></div>

## What did we need — and what not? (L18 s.37–38)

To price the option we **replicated** it with stocks and bonds using a dynamic, self-financing strategy — the market
maker's "production process" — and by no arbitrage its price equals the initial cost of that strategy. The inputs were:

- the current stock price \(S_0\);
- the size of the possible moves \(u\), \(d\) (i.e. the **volatility**);
- the risk-free rate \(r\);
- the strike \(K\) and the **time to maturity** (number of periods).

Not needed: the **probabilities** of up and down moves (hence the stock's expected return) and investors' **attitudes
toward risk**. For an American call on a non-dividend stock, American = European; for a put, use backward induction
with the early-exercise check — or, for a European put, simply **put-call parity**.

As the number of periods grows and each period gets shorter, the tree produces more and more possible final prices
and the binomial price converges to the **Black-Scholes** price — the next section.

::: pitfall Common mistakes
- **Discounting over the whole horizon at each step.** Each step uses \(1 + r\) for **one period** only.
- **Pricing \(C_0\) from the terminal payoffs directly.** You must go through \(C_u\) and \(C_d\) first; the replicating
  portfolio at \(t = 0\) replicates the \(t = 1\) *values*, not the \(t = 2\) payoffs.
- **Forgetting the early-exercise check** at intermediate nodes (and at \(t = 0\)) for American options, or computing
  it but then stepping back with the *held* value instead of the larger exercise value.
- **Exercising American calls early** on non-dividend stocks: never optimal.
- **Treating the hedge as static.** The number of shares changes at every node; rebalancing is self-financing.
:::

::: exam How this is tested
Two-period binomial pricing is the most likely "big" numeric question on options: price a call or put by backward
induction (show \(a\), \(b\) at each node), state the dynamic hedge (how many shares at \(t = 0\), what happens after
an up move), and decide whether an American option would be exercised early at some node. T/F favourites: "an American
call on a non-dividend stock is worth more than the European call" (false) and "an American put is always worth the
same as a European put" (false). Use put-call parity to check a European put.
:::

::: recap Key takeaways
- Multi-period trees are solved **backwards**, one fork at a time, with a new replicating portfolio at each node.
- Intel, two periods: \(C_u = 34.09\), \(C_d = 0\), \(C_0 = \$18.60\); hedge 0.68 → 0.83 shares after an up move.
- The replicating strategy is **dynamic and self-financing**: only the initial premium is ever invested.
- American value = max(hold, exercise) at each node. Calls on non-dividend stocks: never exercise early.
- Puts can be exercised early (Intel node d: \$25 > \$20.45), so American put > European put (\$11.57 vs \$9.92).
:::
