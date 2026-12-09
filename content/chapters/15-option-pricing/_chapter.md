---
title: 'Options II: Pricing Options'
short: 'Option Pricing'
lectures: 'L18/L19; L20 s.40–43'
bmae: 'Ch. 21–22'
instructor: 'Prof. Taillard'
summary: 'How much is an option worth today? Build it from stocks and bonds, and no arbitrage pins down its price: put-call parity, the binomial model, Black-Scholes, and real options.'
objectives:
  - 'State put-call parity \(C + K/(1+r)^T = P + S\), derive it from two portfolios with identical payoffs, and use it to price a put from a call (and vice versa) or to construct an arbitrage.'
  - 'Price a European call or put in a one-period binomial model by replication: solve for \(a\) (shares, the delta) and \(b\) (bonds), then \(C_0 = aS_0 + bB_0\).'
  - 'Explain how a market maker delta-hedges a written option, and why probabilities, expected returns and risk aversion do not enter the price.'
  - 'Price options in a two-period tree by backward induction, describe the dynamic replicating strategy, and check early exercise for American options (calls on non-dividend stocks: never; puts: sometimes).'
  - 'State the Black-Scholes-Merton formula, interpret it as a replicating portfolio, compute a price when \(N(\cdot)\) values are given, and sign the effect of \(S, K, T, \sigma\) on option values.'
  - 'Explain implied volatility, the VIX, and why implied volatilities differ across strikes after 1987.'
  - 'Recognize real options (wait, expand, abandon, vary output), map them to underlying and strike, and value a simple one in a binomial tree.'
---
In the previous chapter you learned what options *do*: their payoffs at maturity, how to stack them into floors, caps,
collars, spreads and straddles. Every one of those strategies came with a price tag — a premium \(C\) or \(P\) — that
we simply took as given. This chapter answers the obvious next question: **where does that premium come from, and
what is the right number?**

The answer is the most important idea in all of derivatives pricing, and it is the same idea you met for forwards:
**no arbitrage through replication**. If you can build a portfolio of the stock and a risk-free bond whose payoff is
*identical* to the option's payoff in every state of the world, then the option must cost exactly what that portfolio
costs. Otherwise somebody buys the cheap one, sells the expensive one, and pockets a riskless profit. Notice what this
argument does *not* need: you never have to forecast whether the stock will go up, how likely that is, or how much
investors dislike risk. That is why option pricing is so powerful — and why it works for market makers who have no
view on the stock at all.

**Why a manager cares.** Option-pricing tools value much more than exchange-traded calls and puts. Executive stock
options, convertible bonds, warrants (the "penny warrants" in the Buffett case), the equity of a levered firm, and —
above all — the *flexibility* in real investment projects (to wait, to expand, to abandon) are all options. A DCF that
ignores this flexibility systematically undervalues young growth firms and risky R&D projects.

### Roadmap

1. **Put-call parity** — two portfolios with the same payoff (call + bond = put + stock) must cost the same. Know \(C\),
   you know \(P\); a violation is an arbitrage.
2. **One-period binomial model** — replicate a call with \(a\) shares and \(b\) bonds (the Intel example,
   \(C_0 = \$13.64\)); delta hedging is how option dealers "manufacture" options.
3. **Multi-period binomial model** — backward induction (\(C_0 = \$18.60\)), dynamic replication, and American vs
   European options (early exercise of a put).
4. **Black-Scholes-Merton** — the continuous-time limit of the binomial model; formula, interpretation as a levered
   stock position, the Microsoft example (\(\$14.21\)), and how \(S, K, T, \sigma\) move the price.
5. **Implied volatility** — reading the market's volatility forecast out of option prices; the VIX "fear gauge";
   the 1987 crash and the volatility smile.
6. **Real options** — managerial flexibility as an option; types, mapping to option inputs, and a binomial
   valuation of the option to wait, expand and abandon.

### What the exam tends to ask

The final review (L20 s.40–43) singles out exactly these skills: put-call parity pricing and arbitrage; one- and
two-period binomial replication (find \(a\), \(b\), \(C_0\); check early exercise); delta and the market maker's hedge;
"which inputs are **not** needed" (probabilities, expected returns, risk aversion); and Black-Scholes comparative
statics. **You will not be asked to compute \(N(x)\)** — if a Black-Scholes number is needed, the \(N(\cdot)\) values
are given. Expect True/False-with-explanation items on volatility ("higher volatility always raises an option's
value"), American vs European options, and real options. Practice with examples where \(K \neq S_0\), as the
lecture recommends.
