---
title: 'Option Basics: Rights, Not Obligations'
summary: 'What a call and a put are, the key elements of every option contract, who is long and who is short, and why this huge market matters to managers.'
slides: 'L17 s.2–13; L18 s.4'
minutes: 18
---

::: motivation
Mexico sells a lot of oil. If the oil price collapses, the government's budget collapses with it. It could lock in a price with a forward contract — but then it would also give up every dollar of gain if oil *rises*. What Mexico actually wanted was **insurance**: a guaranteed minimum price, with all of the upside kept. Every year for two decades it paid investment banks roughly $1 billion for exactly that — the "Hacienda hedge", Wall Street's largest annual oil trade. The instrument it bought is an **option**. Understanding what Mexico bought, what the banks sold, and what each side can gain or lose is the goal of this chapter.
:::

## From forwards to options: adding a choice

In the [forwards chapter](/ch/forwards-futures/forward-contracts/) a long forward *obliges* you to buy the asset at \(T\) for the forward price \(F_{0,T}\), whatever the spot price \(S_T\) turns out to be. Your payoff is \(S_T - F_{0,T}\): good when the price rises, bad when it falls. No money changes hands today.

Now imagine the same deal with one change: at \(T\) you *may* buy at the agreed price, but you don't have to. If the price ends up below the agreed price you simply walk away. You keep every gain and lose nothing from the downside — that is a **call option**. Because such a contract can only help its owner, nobody will give it away: the owner pays a price today, the **premium**.

<!--FIG basics-call-vs-forward-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Payoff at expiry of a forward contract vs a call option with the same price of 100. The call cuts off the downside — which is exactly why it costs a premium today, while the forward costs nothing to enter."><clipPath id="clip-basics-call-vs-forward-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="216" y2="216"/><text x="41" y="220" text-anchor="end">-100</text><line class="grid" x1="46" x2="548" y1="165" y2="165"/><text x="41" y="169" text-anchor="end">-50</text><text x="41" y="118" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="63" y2="63"/><text x="41" y="67" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">100</text><line class="axis" x1="46" x2="548" y1="114" y2="114"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="111" y2="117"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="171.5" x2="171.5" y1="111" y2="117"/><text x="171.5" y="231" text-anchor="middle">50</text><line class="axis" x1="297" x2="297" y1="111" y2="117"/><text x="297" y="231" text-anchor="middle">100</text><line class="axis" x1="422.5" x2="422.5" y1="111" y2="117"/><text x="422.5" y="231" text-anchor="middle">150</text><line class="axis" x1="548" x2="548" y1="111" y2="117"/><text x="548" y="231" text-anchor="middle">200</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-basics-call-vs-forward-0)" class="s3" d="M46 216 L548 12"/><path clip-path="url(#clip-basics-call-vs-forward-0)" class="s1" d="M46 114 L297 114 L548 12"/><text x="121.3" y="175.2" text-anchor="start" font-size="11">forward loses here…</text><text x="121.3" y="101.8" text-anchor="start" font-size="11">…the call simply is not exercised</text><line class="s3" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Long forward, F<tspan baseline-shift="sub" font-size="9">0,T</tspan> = 100: S<tspan baseline-shift="sub" font-size="9">T</tspan> − 100 (obligation)</text><line class="s1" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Long call, K = 100: max(S<tspan baseline-shift="sub" font-size="9">T</tspan> − 100, 0) (right)</text></svg><figcaption>Payoff at expiry of a forward contract vs a call option with the same "price" of 100. The call cuts off the downside — which is exactly why it costs a premium today, while the forward costs nothing to enter.</figcaption></figure>
<!--/FIG-->

The figure is the whole idea of an option in one picture: **a right, not an obligation**, creates an *asymmetric* (kinked) payoff, and asymmetry is what you pay for.

::: definition Option, call, put
An **option** is a contract that gives its owner the **right — but not the obligation** — to buy or sell an underlying asset at a pre-specified price \(K\), on or before a pre-specified date \(T\) (L17 s.7).

- A **call** gives the right to **buy** the underlying at the strike price.
- A **put** gives the right to **sell** the underlying at the strike price.
:::

The person who has the right is the **buyer** (also: owner, holder, the "long" side; the slides say you *take* an option). The other side is the **seller**, also called the **writer** (the "short" side). The writer receives the premium today and in exchange accepts an **obligation**: if the buyer exercises, the writer must deliver (call) or accept (put) the asset at the strike price.

## The key elements of every option

| Element | Symbol | Meaning |
|---|---|---|
| Type | call / put | right to **buy** / right to **sell** |
| Underlying | \(S_t\) | the asset (stock, index, oil, currency…) and its price at date \(t\); today is \(t = 0\) |
| Exercise (strike) price | \(K\) | the price at which the holder may buy (call) or sell (put) |
| Expiration (maturity) date | \(T\) | the last date on which the option can be exercised |
| Exercise style | European / American | **European:** exercise only **on** \(T\). **American:** exercise **on or before** \(T\) |
| Premium | \(C\) or \(P\) | the price of the option, **paid upfront** (at \(t = 0\)) by the buyer to the writer |

::: pitfall "European" and "American" are not places
The labels have **nothing to do with where the option trades** (L17 s.13). An option listed in Chicago can be European; one traded in Frankfurt can be American. The only difference is *when* you may exercise. An American option gives every right a European one gives, plus more, so it is worth at least as much.
:::

In this chapter we focus on what happens **at expiry**, so the distinction rarely matters here. Early exercise matters for pricing, in the [binomial model](/ch/option-pricing/binomial-multi-period/).

### When does the holder exercise?

At expiry the holder simply compares the strike with the market price:

- **Call (right to buy at \(K\)):** exercise if \(S_T > K\). You buy for \(K\) something worth \(S_T\), a gain of \(S_T - K\). If \(S_T \le K\), buying at \(K\) is pointless (you could buy cheaper in the market), so you let the call expire worthless.
- **Put (right to sell at \(K\)):** exercise if \(S_T < K\). You sell for \(K\) something worth only \(S_T\), a gain of \(K - S_T\). If \(S_T \ge K\) you let it expire.

The writer has no decision to make. They must perform whenever the holder exercises, which is exactly when it hurts them.

:::: example Reading an option contract (in the spirit of L17 s.14)
You buy one European **call on Apple** with strike \(K = \$100\), expiring in 3 months, for a premium of \$10. Today Apple trades at \$120. What happens at expiry if Apple trades at (a) \$130, (b) \$90? Who is on the other side, and what do they experience?

::: solution
**Today.** You pay \$10 to the writer. The writer keeps it whatever happens.

**(a) \(S_T = 130\).** Your right to buy at 100 is valuable. You exercise: pay \$100, receive a share worth \$130. Your **payoff** at expiry is \(130 - 100 = \$30\). Net of the \$10 premium you made \$20. The writer must deliver a share worth \$130 for \$100: a payoff of \(-\$30\), or \(-\$20\) after counting the premium they received.

**(b) \(S_T = 90\).** Buying at 100 something you could buy at 90 makes no sense: you do not exercise. Payoff 0; you are out the \$10 premium. The writer pays nothing at expiry and keeps the \$10.

**Interpretation.** In both cases your gain is exactly the writer's loss: options are a **zero-sum** contract between the two parties. The buyer's loss is limited to the premium; the writer's gain is limited to the premium.
::::

<div data-q="options-option-basics-01"></div>

## Why do managers care?

The lecture (L17 s.7) gives three reasons.

1. **Flexible risk management (and speculation).** Like forwards, options transfer risk. Unlike forwards, they let you remove *only the side of the risk you dislike* — a floor on revenues, a cap on costs — while keeping the other side. The same flexibility makes them powerful tools for speculation.
2. **Information.** Option prices reveal how likely the market thinks large moves are. If insurance against a crash becomes expensive, traders are worried. (The VIX "fear index" is computed from option prices; see [implied volatility](/ch/option-pricing/implied-volatility/).)
3. **Options are everywhere.** Many things that are not called options *behave* like options: a firm's equity, its risky debt, a prepayable mortgage, the choice to expand or abandon a project. Understanding options improves valuation in general. See [Options are everywhere](/ch/options/options-everywhere/).

::: case The two faces of options (L17 s.2–3, 28–29)
**Hedging: the Hacienda hedge.** Mexico is naturally *long* oil: it earns more when the price is high. Each year it bought (Asian-style) **put** options giving it the right to sell oil at a predetermined price. The hedge paid \$5.1 billion in 2009, \$6.4 billion in 2015 and \$2.7 billion in 2016. It cost about \$1 billion a year. The 2020 floor was \$49 a barrel. "The insurance policy isn't cheap… but it's insurance for times like now" (the finance minister).

**Speculation gone wrong: Barings.** In January 1995 Nick Leeson, a Barings trader in Singapore, had **sold** options on the Nikkei 225 (around 19,000). This position profits only if the index stays calm. On 17 January 1995 the Kobe earthquake hit, the Nikkei fell towards 16,000, and the losses mounted. Leeson fled in February, leaving a note saying "I'm Sorry", and Barings was declared insolvent on 26 February 1995. We dissect his position, a *short straddle*, in [Speculative strategies](/ch/options/speculative-strategies/).
:::

## A very old idea, and a very big market

Options are ancient. Aristotle's *Politics* (4th century BCE) tells of Thales securing, for a small deposit, the right to use olive presses at harvest time: an option on the olive harvest. The modern market took off in **1973**. That year the Chicago Board Options Exchange (CBOE) opened (26 April), and Black, Scholes and Merton published their pricing theory. Cheap programmable calculators (a 1975 TI SR-52 cost about \$400) put the formula on every trader's desk. The Options Clearing Corporation and electronic price reporting followed in 1975. Merton and Scholes received the 1997 Nobel Prize. The first all-electronic options exchange (ISE) opened in 2000, and Robinhood opened options to retail traders in 2017 (L17 s.8–9).

The market is now enormous (L17 s.10–11):

| Measure (2022) | Value |
|---|---:|
| Total **notional** value of options outstanding | ≈ \$99 trillion |
| Global GDP | ≈ \$96 trillion |
| Global wealth | ≈ \$500 trillion |
| Total **market value** of options | ≈ \$2.5 trillion |

::: definition Notional value vs market value
The **notional value** of an option is the value of the underlying it refers to (number of units × price of the underlying, or × strike). It measures how much exposure is "written on". The **market value** is what the options themselves are worth: the sum of premiums. Market value is much smaller because an option is worth only a fraction of its underlying.
:::

So roughly \$99T / \$500T ≈ 20 cents of every dollar of world wealth has an option written on it. Yet the options themselves are worth "only" about \$2.5T. Retail activity has exploded: single-stock option trading now rivals stock trading in daily notional. Retail traders favour cheap, very short-dated (weekly) options, pay wide bid–ask spreads (12.6% on average in one study) and **lose money on average** (Bryzgalova et al., 2022).

:::: example Notional vs market value
A trader buys 50 call contracts on a stock trading at \$80. Each contract covers 100 shares, and the premium is \$2.40 per share. What is the notional value of the position, and what did it cost?

::: solution
Shares covered: \(50 \times 100 = 5{,}000\).

- **Notional (using the stock price):** \(5{,}000 \times \$80 = \$400{,}000\) of stock exposure.
- **Market value (cost):** \(5{,}000 \times \$2.40 = \$12{,}000\).

The position costs only 3% of the exposure it controls: \(12{,}000 / 400{,}000 = 3\%\). This is why notional numbers (\$99T) dwarf market values (\$2.5T), and why options are a cheap way to take on, or to shed, a lot of risk.
::::

<div data-q="options-option-basics-02"></div>

## Who bears which risk?

| | Buyer (long, "take") | Writer (short, "write") |
|---|---|---|
| Cash flow today | pays premium (\(-C\) or \(-P\)) | receives premium (\(+C\) or \(+P\)) |
| At expiry | **chooses** whether to exercise | **must** perform if the buyer exercises |
| Worst case | loses the premium | call: unlimited; put: \(K\) minus the premium |
| Best case | call: unlimited; put: \(K\) minus the premium | keeps the premium |

The annotation on L17 s.21 sums it up: *"Premium paid upfront — that's the most you can lose when you buy!"* and *"When you sell, you can lose your shirt."* Writers are typically banks and dealers who hedge their exposure. Writing options with no hedge, like Leeson, is a bet that big moves won't happen.

::: intuition Insurance language
A **put** is like insurance on an asset you own. The premium is the insurance premium, the strike is the insured value, and exercise is a claim. A **call** is like insurance against a price *rise*, for someone who must buy later: an airline buying fuel, a manufacturer buying copper. The writer is the insurance company.
:::

<div data-q="options-option-basics-03"></div>

::: exam How this shows up
Definitions are rarely asked on their own; they are the vocabulary of every T/F item. Typical traps: "an American option can only be exercised at maturity" (false: on **or before**), "the buyer of a put is obliged to sell" (false: right, not obligation), "a call writer's loss is limited to the premium" (false: unlimited). Always say *who* holds the right and *who* bears the obligation.
:::

::: pitfall Common mistakes
- Mixing up **buyer/writer** with **call/put**. "Short a put" means you *wrote* a put: you *receive* the premium and may be forced to *buy* the asset at \(K\).
- Thinking the premium is paid at exercise. It is paid **upfront**, at \(t = 0\), and it is gone whether or not you exercise.
- Confusing **notional** (exposure) with **value** (what the options are worth).
:::

::: recap
- An option is a **right, not an obligation**: a call is the right to buy, a put the right to sell, at strike \(K\), on (European) or on-or-before (American) the expiry \(T\).
- The **buyer** pays the **premium upfront** and decides; the **writer** collects the premium and must perform.
- At expiry: exercise a call iff \(S_T > K\), a put iff \(S_T < K\).
- Options are a zero-sum contract: the buyer's gain is the writer's loss. Buyers risk only the premium; writers can "lose their shirt".
- Uses: hedging (Hacienda puts), speculation (Leeson's short straddle), information, and option-like payoffs everywhere.
- The market is huge: notional ≈ \$99T (about world GDP) but market value ≈ \$2.5T.
:::
