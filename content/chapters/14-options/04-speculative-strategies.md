---
title: 'Speculative Strategies: Spreads, Straddles and Butterflies'
summary: 'Option combinations without underlying exposure, used to bet on direction (bull spread) or on volatility (straddles, butterflies), and how to read the positions off any payoff diagram.'
slides: 'L17 s.33–37; LQ 9.1, 9.2'
minutes: 26
---

::: motivation
So far, options *removed* risk from an exposure the firm already had. Now take away the underlying exposure altogether — "without underlying exposure, i.e. **speculating**" (L17 s.33 annotation). With only calls and puts you can bet that a stock will rise *a bit*, that it will move *a lot* in either direction, or that it will stay *quiet*. That last bet is the one that sank Barings. A trader, a corporate treasurer evaluating a bank's "structured" product, or an exam question will show you a payoff diagram and ask: *what positions create this, what does it cost, and when does it make money?* This section gives you a systematic way to answer.
:::

## The bull spread: a capped bullish bet

Buy a call with a low strike \(K_1\) and **write** a call with a higher strike \(K_2\) (L17 s.33–34).

<!--FIG ss-bull-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy call K = 50 ($10)"><clipPath id="clip-ss-bull-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy call K = 50 ($10)</text><line class="grid" x1="46" x2="208" y1="167.2" y2="167.2"/><text x="41" y="171.2" text-anchor="end">-10</text><text x="41" y="127.1" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="78.9" y2="78.9"/><text x="41" y="82.9" text-anchor="end">10</text><line class="grid" x1="46" x2="208" y1="34.8" y2="34.8"/><text x="41" y="38.8" text-anchor="end">20</text><line class="axis" x1="46" x2="208" y1="123.1" y2="123.1"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="120.1" y2="126.1"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="120.1" y2="126.1"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="120.1" y2="126.1"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="120.1" y2="126.1"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-bull-0)" class="s1" d="M46 123.1 L127 123.1 L208 34.8"/><path clip-path="url(#clip-ss-bull-0)" class="s2 dash" d="M46 167.2 L127 167.2 L208 78.9"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Write call K = 60 ($3)"><clipPath id="clip-ss-bull-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Write call K = 60 ($3)</text><line class="grid" x1="46" x2="208" y1="167.2" y2="167.2"/><text x="41" y="171.2" text-anchor="end">-10</text><text x="41" y="127.1" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="109.8" y2="109.8"/><text x="41" y="113.8" text-anchor="end">3</text><line class="grid" x1="46" x2="208" y1="34.8" y2="34.8"/><text x="41" y="38.8" text-anchor="end">20</text><line class="axis" x1="46" x2="208" y1="123.1" y2="123.1"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="120.1" y2="126.1"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="120.1" y2="126.1"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="120.1" y2="126.1"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="120.1" y2="126.1"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-bull-1)" class="s1" d="M46 123.1 L167.5 123.1 L208 167.2"/><path clip-path="url(#clip-ss-bull-1)" class="s2 dash" d="M46 109.8 L167.5 109.8 L208 153.9"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">=</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Bull spread"><clipPath id="clip-ss-bull-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Bull spread</text><line class="grid" x1="46" x2="208" y1="153.9" y2="153.9"/><text x="41" y="157.9" text-anchor="end">-7</text><text x="41" y="127.1" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="109.8" y2="109.8"/><text x="41" y="113.8" text-anchor="end">3</text><line class="grid" x1="46" x2="208" y1="78.9" y2="78.9"/><text x="41" y="82.9" text-anchor="end">10</text><line class="grid" x1="46" x2="208" y1="34.8" y2="34.8"/><text x="41" y="38.8" text-anchor="end">20</text><line class="axis" x1="46" x2="208" y1="123.1" y2="123.1"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="120.1" y2="126.1"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="120.1" y2="126.1"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="120.1" y2="126.1"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="120.1" y2="126.1"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-bull-2)" class="s1" d="M46 123.1 L127 123.1 L167.5 78.9 L208 78.9"/><path clip-path="url(#clip-ss-bull-2)" class="s2 dash" d="M46 153.9 L127 153.9 L167.5 109.8 L208 109.8"/><circle cx="155.4" cy="123.1" r="3.5" class="f2"/><text x="159.4" y="137.1" text-anchor="start" font-size="11">57</text></svg></div></div><figcaption>Bull spread (L17 s.33–34): long call 50 + short call 60. Payoff capped at 10; net cost \(10-3=7\); profit ranges from −7 to +3 with break-even at 57.</figcaption></figure>
<!--/FIG-->

Stacking left to right:

- **\(S_T < 50\):** flat + flat = **flat at 0**;
- **\(50 < S_T < 60\):** up + flat = **up** (the long call is in the money);
- **\(S_T > 60\):** up + down = **flat at 10**. "Get a cap on payoff."

::: formula Bull spread (long call \(K_1\), short call \(K_2\), \(K_1 < K_2\))
Payoff \(= \max(S_T-K_1,0) - \max(S_T-K_2,0)\), which by region is
\[ \begin{cases} 0 & \text{if } S_T \le K_1 \\ S_T - K_1 & \text{if } K_1 \le S_T \le K_2 \\ K_2 - K_1 & \text{if } S_T \ge K_2 \end{cases} \]
Net cost \(= C(K_1) - C(K_2) > 0\) (the lower-strike call is more expensive). Max profit \(= (K_2 - K_1) - \text{net cost}\); max loss = net cost; break-even \(= K_1 + \text{net cost}\).
:::

:::: example The bull spread of L17 s.34
Buy the 50-call for \$10, write the 60-call for \$3. Find the net cost, the profit at \(S_T = 40, 55, 57, 65\), the maximum profit and loss, and the break-even.

::: solution
**Net cost** \(= 10 - 3 = \$7\).

| \(S_T\) | Long 50-call | Short 60-call | Payoff | Profit (−7) |
|---:|---:|---:|---:|---:|
| 40 | 0 | 0 | 0 | −7 |
| 55 | 5 | 0 | 5 | −2 |
| 57 | 7 | 0 | 7 | 0 |
| 65 | 15 | −5 | 10 | +3 |

- **Max loss:** \$7 (for \(S_T \le 50\)). **Max profit:** \(10 - 7 = \$3\) (for \(S_T \ge 60\)).
- **Break-even:** \(50 + 7 = \$57\), the "57 breakeven" on the slide.

**Interpretation:** a **bullish bet** ("make money above \$50 before taking the premium into account"). It is cheaper than the 50-call alone (\$7 vs \$10) because you sell off the upside above 60. Choose it if you think the stock will rise moderately, not explode.
::::

<div data-q="options-speculative-strategies-01"></div>

## Straddles: betting on volatility

Buy a call **and** a put with the **same strike** (L17 s.35–36):

<!--FIG ss-straddle-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy call K = 100"><clipPath id="clip-ss-straddle-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy call K = 100</text><text x="41" y="147.9" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="36.7" y2="36.7"/><text x="41" y="40.7" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="143.9" y2="143.9"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="140.9" y2="146.9"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-straddle-0)" class="s1" d="M46 143.9 L127 143.9 L208 36.7"/><path clip-path="url(#clip-ss-straddle-0)" class="s2 dash" d="M46 154.6 L127 154.6 L208 47.4"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy put K = 100"><clipPath id="clip-ss-straddle-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy put K = 100</text><text x="41" y="147.9" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="36.7" y2="36.7"/><text x="41" y="40.7" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="143.9" y2="143.9"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="140.9" y2="146.9"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-straddle-1)" class="s1" d="M46 36.7 L127 143.9 L208 143.9"/><path clip-path="url(#clip-ss-straddle-1)" class="s2 dash" d="M46 47.4 L127 154.6 L208 154.6"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">=</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Long straddle"><clipPath id="clip-ss-straddle-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Long straddle</text><line class="grid" x1="46" x2="208" y1="165.3" y2="165.3"/><text x="41" y="169.3" text-anchor="end">-20</text><text x="41" y="147.9" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="36.7" y2="36.7"/><text x="41" y="40.7" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="143.9" y2="143.9"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="110.8" x2="110.8" y1="140.9" y2="146.9"/><text x="110.8" y="191" text-anchor="middle">80</text><line class="axis" x1="143.2" x2="143.2" y1="140.9" y2="146.9"/><text x="143.2" y="191" text-anchor="middle">120</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-straddle-2)" class="s1" d="M46 36.7 L127 143.9 L208 36.7"/><path clip-path="url(#clip-ss-straddle-2)" class="s2 dash" d="M46 58.1 L127 165.3 L208 58.1"/><circle cx="110.8" cy="143.9" r="3.5" class="f2"/><circle cx="143.2" cy="143.9" r="3.5" class="f2"/></svg></div></div><figcaption>Long straddle (L17 s.35–36) with illustrative premiums \(C=P=\$10\): payoff \(|S_T-100|\), cost 20, break-evens at 80 and 120. A bet on volatility — on a big move, in either direction.</figcaption></figure>
<!--/FIG-->

- **Left of \(K\):** flat (call) + down (put) = **down**;
- **Right of \(K\):** up (call) + flat (put) = **up**.

The payoff is a V: \(|S_T - K|\). You win if the price moves **far from \(K\) in either direction**. The direction does not matter, only the size of the move: a **"volatility bet"**. The cost is \(C + P\), so the profit is negative near \(K\) and there are two break-evens.

::: formula Long straddle (call + put, same \(K\))
Payoff \(= |S_T - K|\); cost \(= C + P\); profit \(= |S_T - K| - (C + P)\).
Break-evens: \(S_T = K - (C + P)\) and \(S_T = K + (C + P)\). Max loss \(= C + P\) at \(S_T = K\); unlimited upside.
:::

### The short straddle: what Leeson sold

Write the call and the put instead and everything flips. You **collect** \(C + P\) upfront and win if the price stays near \(K\): a bet on **calm markets** (short volatility). Your loss grows without limit as the price moves away in either direction. Leeson "was selling these" on the Nikkei 225. Then came the Kobe earthquake (L17 s.36).

<!--FIG ss-short-straddle-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="A short straddle (Leeson's position) with stylized numbers: strike 19,000, total premium collected 1,000 index points. The writer wins only if the index stays between 18,000 and 20,000; a crash to 16,000 costs 3,000 − 1,000 = 2,000 points per unit."><clipPath id="clip-ss-short-straddle-0"><rect x="46" y="10" width="492" height="208"/></clipPath><line class="grid" x1="46" x2="536" y1="216" y2="216"/><text x="41" y="220" text-anchor="end">-4000</text><line class="grid" x1="46" x2="536" y1="178.9" y2="178.9"/><text x="41" y="182.9" text-anchor="end">-3000</text><line class="grid" x1="46" x2="536" y1="141.8" y2="141.8"/><text x="41" y="145.8" text-anchor="end">-2000</text><line class="grid" x1="46" x2="536" y1="104.7" y2="104.7"/><text x="41" y="108.7" text-anchor="end">-1000</text><text x="41" y="71.6" text-anchor="end">0</text><line class="grid" x1="46" x2="536" y1="30.5" y2="30.5"/><text x="41" y="34.5" text-anchor="end">1000</text><line class="axis" x1="46" x2="536" y1="67.6" y2="67.6"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="64.6" y2="70.6"/><text x="46" y="231" text-anchor="middle">14000</text><line class="axis" x1="144" x2="144" y1="64.6" y2="70.6"/><text x="144" y="231" text-anchor="middle">16000</text><line class="axis" x1="242" x2="242" y1="64.6" y2="70.6"/><text x="242" y="231" text-anchor="middle">18000</text><line class="axis" x1="291" x2="291" y1="64.6" y2="70.6"/><text x="291" y="231" text-anchor="middle">K</text><line class="axis" x1="340" x2="340" y1="64.6" y2="70.6"/><text x="340" y="231" text-anchor="middle">20000</text><line class="axis" x1="438" x2="438" y1="64.6" y2="70.6"/><text x="438" y="231" text-anchor="middle">22000</text><line class="axis" x1="536" x2="536" y1="64.6" y2="70.6"/><text x="536" y="231" text-anchor="middle">24000</text><text x="536" y="246" text-anchor="end" font-size="11">Nikkei 225 at expiry</text><path clip-path="url(#clip-ss-short-straddle-0)" class="s1" d="M46 253.1 L291 67.6 L536 253.1"/><path clip-path="url(#clip-ss-short-straddle-0)" class="s2 dash" d="M46 216 L291 30.5 L536 216"/><circle cx="144" cy="141.8" r="3.5" class="f4"/><text x="55.8" y="81.7" text-anchor="start" font-size="11">Kobe crash:</text><text x="55.8" y="98.4" text-anchor="start" font-size="11">Nikkei ≈ 16,000,</text><text x="55.8" y="115.1" text-anchor="start" font-size="11">profit −2,000 (dot)</text><line class="s1" x1="330" x2="352" y1="18" y2="18"/><text x="357" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="330" x2="352" y1="34" y2="34"/><text x="357" y="38" font-size="11">Profit (net payoff)</text></svg><figcaption>A short straddle (Leeson's position) with stylized numbers: strike 19,000, total premium collected 1,000 index points. The writer wins only if the index stays between 18,000 and 20,000; a crash to 16,000 costs 3,000 − 1,000 = 2,000 points per unit.</figcaption></figure>
<!--/FIG-->

:::: example Leeson's short straddle (stylized numbers)
Suppose a trader writes one call and one put on the Nikkei, both with strike 19,000, collecting 1,000 index points in total. Find the break-evens and the profit (in index points per unit) if the Nikkei ends at 19,000, at 19,500, and at 16,000.

::: solution
Profit \(= 1{,}000 - |S_T - 19{,}000|\).

- \(S_T = 19{,}000\): \(+1{,}000\), the best case (both options expire worthless).
- \(S_T = 19{,}500\): \(1{,}000 - 500 = +500\).
- \(S_T = 16{,}000\): \(1{,}000 - 3{,}000 = -2{,}000\). The put writer must buy at 19,000 an index worth 16,000.

**Break-evens:** \(19{,}000 \pm 1{,}000\), i.e. 18,000 and 20,000. Upside is capped at the premium collected; downside is (nearly) unlimited. Multiplied across thousands of contracts, this is how one trader brought down Barings.
::::

<div data-q="options-speculative-strategies-02"></div>

## The butterfly: betting on *low* volatility, with limited risk

A short straddle bets on calm markets but has unlimited risk. The **butterfly spread** makes a similar bet with limited risk. It appears in the lecture questions (LQ 9.1(c), LQ 9.2): **buy 1 call at \(K_1\), write 2 calls at \(K_2\), buy 1 call at \(K_3\)**, with equally spaced strikes \(K_1 < K_2 < K_3\).

:::: example DraftQueens call butterfly (LQ 9.2)
One-month calls on DraftQueens: \(K = 20\) costs \$5, \(K = 30\) costs \$2, \(K = 40\) costs \$1. You buy one 20-call, write two 30-calls and buy one 40-call. The interest rate is 0%. (a) What investment is required? (b) Above which price is the profit positive? (c) Below which price is it positive?

::: solution
**(a) Cost:** \(5 - 2 \times 2 + 1 = \$2\) (a net debit: you pay \$2).

**Payoff by region** (stack the slopes: +1 at 20, −2 at 30, +1 at 40):

| Region | Payoff | Profit (−2) |
|---|---|---|
| \(S_T \le 20\) | 0 | −2 |
| \(20 \le S_T \le 30\) | \(S_T - 20\) | \(S_T - 22\) |
| \(30 \le S_T \le 40\) | \((S_T-20) - 2(S_T-30) = 40 - S_T\) | \(38 - S_T\) |
| \(S_T \ge 40\) | \((S_T-20) - 2(S_T-30) + (S_T-40) = 0\) | −2 |

**(b)** On the rising leg, profit \(> 0 \iff S_T - 20 > 2 \iff S_T > \$22\).
**(c)** On the falling leg, profit \(> 0 \iff 40 - S_T > 2 \iff S_T < \$38\).

So you profit if the price ends **between 22 and 38**. The maximum profit is \(10 - 2 = \$8\) at \(S_T = 30\), and the maximum loss is \$2. A **bet on low volatility** (the price staying near \$30) with the loss capped at \$2.
::::

<!--FIG ss-butterfly-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Long call butterfly from LQ 9.2: buy one 20-call ($5), write two 30-calls ($2 each), buy one 40-call ($1). Cost $2; payoff is a tent peaking at 10 when S_T=30; profit is positive between 22 and 38."><clipPath id="clip-ss-butterfly-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="175.2" y2="175.2"/><text x="41" y="179.2" text-anchor="end">-2</text><text x="41" y="165.6" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="107.2" y2="107.2"/><text x="41" y="111.2" text-anchor="end">8</text><line class="grid" x1="46" x2="548" y1="93.6" y2="93.6"/><text x="41" y="97.6" text-anchor="end">10</text><line class="grid" x1="46" x2="548" y1="25.6" y2="25.6"/><text x="41" y="29.6" text-anchor="end">20</text><line class="axis" x1="46" x2="548" y1="161.6" y2="161.6"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="158.6" y2="164.6"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="129.7" x2="129.7" y1="158.6" y2="164.6"/><text x="129.7" y="231" text-anchor="middle">10</text><line class="axis" x1="213.3" x2="213.3" y1="158.6" y2="164.6"/><text x="213.3" y="231" text-anchor="middle">20</text><line class="axis" x1="230.1" x2="230.1" y1="158.6" y2="164.6"/><text x="230.1" y="231" text-anchor="middle">22</text><line class="axis" x1="297" x2="297" y1="158.6" y2="164.6"/><text x="297" y="231" text-anchor="middle">30</text><line class="axis" x1="363.9" x2="363.9" y1="158.6" y2="164.6"/><text x="363.9" y="231" text-anchor="middle">38</text><line class="axis" x1="380.7" x2="380.7" y1="158.6" y2="164.6"/><text x="380.7" y="231" text-anchor="middle">40</text><line class="axis" x1="464.3" x2="464.3" y1="158.6" y2="164.6"/><text x="464.3" y="231" text-anchor="middle">50</text><line class="axis" x1="548" x2="548" y1="158.6" y2="164.6"/><text x="548" y="231" text-anchor="middle">60</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-butterfly-0)" class="muted" d="M46 161.6 L213.3 161.6 L548 -110.4"/><path clip-path="url(#clip-ss-butterfly-0)" class="muted" d="M46 161.6 L297 161.6 L548 569.6"/><path clip-path="url(#clip-ss-butterfly-0)" class="muted" d="M46 161.6 L380.7 161.6 L548 25.6"/><path clip-path="url(#clip-ss-butterfly-0)" class="s1" d="M46 161.6 L213.3 161.6 L297 93.6 L380.7 161.6 L548 161.6"/><path clip-path="url(#clip-ss-butterfly-0)" class="s2 dash" d="M46 175.2 L213.3 175.2 L297 107.2 L380.7 175.2 L548 175.2"/><circle cx="230.1" cy="161.6" r="3.5" class="f2"/><circle cx="363.9" cy="161.6" r="3.5" class="f2"/><line class="s1" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Profit (net payoff)</text><line class="muted" x1="56" x2="78" y1="50" y2="50"/><text x="83" y="54" font-size="11">individual legs (clipped)</text></svg><figcaption>Long call butterfly from LQ 9.2: buy one 20-call ($5), write two 30-calls ($2 each), buy one 40-call ($1). Cost $2; payoff is a tent peaking at 10 when \(S_T=30\); profit is positive between 22 and 38.</figcaption></figure>
<!--/FIG-->

::: note Same payoff, different ingredients
A butterfly can also be built with **puts**: buy a put at \(K_1\), write two puts at \(K_2\), buy a put at \(K_3\). Check the slopes: left of \(K_1\) the three puts contribute \(-1 + 2 - 1 = 0\), and at \(S_T = 0\) the payoff is \(K_1 - 2K_2 + K_3 = 0\) for equally spaced strikes; between \(K_1\) and \(K_2\) the slope is \(+2 - 1 = +1\); between \(K_2\) and \(K_3\) it is \(-1\); above \(K_3\) it is 0. Same tent. In LQ 9.1 either answer replicates the diagram. The call version is the standard one.
:::

::::: note Beyond the course: the strangle
The **strangle** is not on the course slides and is not examined; it is shown here only because LQ 9.1 asks you to replicate a two-strike diagram with one option at each strike, and a strangle is one possible reading of diagram (a). That diagram was not reproduced in the course materials, so this reading is an inference. On the exam you would simply **name the positions** ("long put at \(K_1\), long call at \(K_2\)") from the slope changes, which the method below does without any new vocabulary.

A **long strangle** is a long put at \(K_1\) plus a long call at \(K_2 > K_1\): a V with a flat bottom between the strikes. Like the straddle it is a volatility bet. It is cheaper, because both options are out of the money when you set it up, but the price has to move further before you profit.

<!--FIG ss-strangle-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Long strangle: buy a put at K_1=90 ($5.50) and a call at K_2=110 ($6.50). A flat-bottomed V: cheaper than the 100-straddle (cost $12 vs $20) but the price must move further (break-evens 78 and 122 vs 80 and 120)."><clipPath id="clip-ss-strangle-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="205.8" y2="205.8"/><text x="41" y="209.8" text-anchor="end">-12</text><text x="41" y="169" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="97" y2="97"/><text x="41" y="101" text-anchor="end">20</text><line class="grid" x1="46" x2="548" y1="29" y2="29"/><text x="41" y="33" text-anchor="end">40</text><line class="axis" x1="46" x2="548" y1="165" y2="165"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="162" y2="168"/><text x="46" y="231" text-anchor="middle">40</text><line class="axis" x1="129.7" x2="129.7" y1="162" y2="168"/><text x="129.7" y="231" text-anchor="middle">60</text><line class="axis" x1="205" x2="205" y1="162" y2="168"/><text x="205" y="231" text-anchor="middle">78</text><line class="axis" x1="255.2" x2="255.2" y1="162" y2="168"/><text x="255.2" y="231" text-anchor="middle">90</text><line class="axis" x1="338.8" x2="338.8" y1="162" y2="168"/><text x="338.8" y="231" text-anchor="middle">110</text><line class="axis" x1="389" x2="389" y1="162" y2="168"/><text x="389" y="231" text-anchor="middle">122</text><line class="axis" x1="464.3" x2="464.3" y1="162" y2="168"/><text x="464.3" y="231" text-anchor="middle">140</text><line class="axis" x1="548" x2="548" y1="162" y2="168"/><text x="548" y="231" text-anchor="middle">160</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-strangle-0)" class="s1" d="M46 -5 L255.2 165 L338.8 165 L548 -5"/><path clip-path="url(#clip-ss-strangle-0)" class="s2 dash" d="M46 35.8 L255.2 205.8 L338.8 205.8 L548 35.8"/><circle cx="205" cy="165" r="3.5" class="f2"/><circle cx="389" cy="165" r="3.5" class="f2"/><line class="s1" x1="230" x2="252" y1="18" y2="18"/><text x="257" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="230" x2="252" y1="34" y2="34"/><text x="257" y="38" font-size="11">Profit (net payoff)</text></svg><figcaption>Long strangle: buy a put at \(K_1=90\) ($5.50) and a call at \(K_2=110\) ($6.50). A flat-bottomed V: cheaper than the 100-straddle (cost $12 vs $20) but the price must move further (break-evens 78 and 122 vs 80 and 120).</figcaption></figure>
<!--/FIG-->

:::: example Strangle vs straddle
A stock trades at 100. Puts and calls are available: put \(K=90\) costs \$5.50, call \(K=110\) costs \$6.50. A 100-strike straddle costs \$20 (\(C = P = 10\)). Compare cost and break-evens of the 90/110 strangle and the straddle. At \(S_T = 125\), which is better?

::: solution
**Strangle:** cost \(5.50 + 6.50 = \$12\). Payoff \(\max(90 - S_T, 0) + \max(S_T - 110, 0)\). Break-evens \(90 - 12 = 78\) and \(110 + 12 = 122\). Max loss \$12 for any \(S_T\) between 90 and 110.

**Straddle:** cost \$20; break-evens \(80\) and \(120\); max loss \$20 at \(S_T = 100\).

**At \(S_T = 125\):** strangle profit \(= 15 - 12 = +\$3\); straddle profit \(= 25 - 20 = +\$5\). The straddle wins here: beyond the strikes it pays \$10 more than the strangle but costs only \$8 more. The strangle does better only if the price stays within \$8 of 100. At \(S_T = 100\) the strangle loses only \$12 against the straddle's \$20. That is the trade-off: the strangle costs less and loses less if the market stays quiet, but it needs a bigger move (78 / 122 vs 80 / 120) and earns less when the big move comes.
::::
:::::

<div data-q="options-speculative-strategies-03"></div>

## Reading positions off any payoff diagram

This is the LQ 9.1 skill: given a diagram (with no labels other than the strikes), name the options. It is the stacking rules in reverse.

::: formula The slope-change method
1. Mark the strikes (the kinks) and write the **slope** of each straight segment, from left to right.
2. At each strike compute the **change in slope** (slope to the right − slope to the left). A change of \(+n\) means you are **long \(n\) options** at that strike; \(-n\) means **short \(n\)**. (A long call *and* a long put both bend the line upwards by +1 at their strike.)
3. Decide calls vs puts with the **far-left slope**. To the left of all strikes every call is flat, so only puts (slope −1 if long, +1 if short) and the asset (+1) can tilt the line there: **far-left slope = −(net number of long puts) (+1 per unit of the asset held)**. So:
   - far-left slope **0**: use calls only (e.g. bull spread, butterfly);
   - far-left slope **−1**: you are net **long one put**, at the lowest strike (e.g. long put, long straddle V);
   - far-left slope **+1**: you are net **short one put** at the lowest strike (e.g. the short straddle Λ), or you hold the asset;
   - fill the remaining slope changes with calls. A put and a call at the same strike bend the line the same way; swapping a long call for a long put keeps every slope change but tilts the whole line by −1 and shifts its level, which is why the far-left slope and the level (step 4) decide between them.
4. **Check the level** at one point (e.g. \(S_T = 0\) or at a strike). If the shape is right but the level is off, the difference is a bond (or the premium, for profit diagrams).
:::

<!--FIG ss-slopes-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Reading a diagram from left to right: the change in slope at each kink tells you how many calls to buy (+) or sell (−) at that strike."><clipPath id="clip-ss-slopes-0"><rect x="46" y="10" width="504" height="208"/></clipPath><text x="41" y="174.7" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="57.3" y2="57.3"/><text x="41" y="61.3" text-anchor="end">10</text><line class="axis" x1="46" x2="548" y1="170.7" y2="170.7"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="213.3" x2="213.3" y1="167.7" y2="173.7"/><text x="213.3" y="231" text-anchor="middle">K<tspan baseline-shift="sub" font-size="9">1</tspan> = 20</text><line class="axis" x1="297" x2="297" y1="167.7" y2="173.7"/><text x="297" y="231" text-anchor="middle">K<tspan baseline-shift="sub" font-size="9">2</tspan> = 30</text><line class="axis" x1="380.7" x2="380.7" y1="167.7" y2="173.7"/><text x="380.7" y="231" text-anchor="middle">K<tspan baseline-shift="sub" font-size="9">3</tspan> = 40</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-ss-slopes-0)" class="s1" d="M46 170.7 L213.3 170.7 L297 57.3 L380.7 170.7 L548 170.7"/><text x="129.7" y="159.3" text-anchor="middle" font-size="11">slope 0</text><text x="230.1" y="102.7" text-anchor="end" font-size="11">slope +1</text><text x="363.9" y="102.7" text-anchor="start" font-size="11">slope −1</text><text x="464.3" y="159.3" text-anchor="middle" font-size="11">slope 0</text><text x="213.3" y="204.7" text-anchor="middle" font-size="11">+1: buy 1 call</text><text x="297" y="34.7" text-anchor="middle" font-size="11">−2: sell 2 calls</text><text x="380.7" y="204.7" text-anchor="middle" font-size="11">+1: buy 1 call</text></svg><figcaption>Reading a diagram from left to right: the change in slope at each kink tells you how many calls to buy (+) or sell (−) at that strike.</figcaption></figure>
<!--/FIG-->

Apply it to the classics:

| Diagram (left → right) | Slope changes | Positions |
|---|---|---|
| 0, +1 | +1 at \(K\) | long call |
| −1, 0 | +1 at \(K\), far-left −1 | long put |
| −1, +1 (V) | +2 at \(K\), far-left −1 | long put + long call at \(K\) (**long straddle**) |
| +1, −1 (Λ) | −2 at \(K\), far-left +1 | short put + short call at \(K\) (**short straddle**) |
| 0, +1, 0 | +1 at \(K_1\), −1 at \(K_2\) | long call \(K_1\), short call \(K_2\) (**bull spread**) |
| −1, 0, +1 | +1 at \(K_1\), +1 at \(K_2\), far-left −1 | long put \(K_1\), long call \(K_2\) (a "strangle"; the name is beyond the course) |
| 0, +1, −1, 0 | +1, −2, +1 | call \(K_1\), −2 calls \(K_2\), call \(K_3\) (**butterfly**) |

<div data-q="options-speculative-strategies-28"></div>

::: exam The LQ 9.1 hedging question
*"You are short volatility: you lose money if the market moves too much in either direction. Which payoff hedges you?"* You need a position that **gains on big moves both ways**: a **long straddle** (or any other combination of a long put and a long call). A long butterfly is itself *short* volatility and would add to your exposure. A bull spread bets on direction, not on volatility.
:::

## Matching a view to a strategy

| Your view | Strategy | Risk profile |
|---|---|---|
| Strongly bullish | buy a call | lose at most \(C\); unlimited upside |
| Moderately bullish, want it cheaper | **bull spread** (long call \(K_1\), short call \(K_2\)) | limited loss, limited gain |
| Bearish | buy a put | lose at most \(P\); gain up to \(K - P\) |
| Big move coming, direction unknown | **long straddle** | lose at most \(C + P\); large gains on big moves |
| Market will stay calm | short straddle (unlimited risk!) or **long butterfly** (limited risk) | small gains, large / limited losses |

## Practice: replicate the target

The widget draws a target payoff at expiry. Choose positions at each strike until your line sits on the target. Use the slope-change method, and try both the call and the put versions where possible.

<div data-widget="options-replicate" data-title="Which positions replicate this payoff?"></div>

And to explore costs and profits of the strategies in this section:

<div data-widget="options-payoff-builder" data-preset="bull-spread" data-presets="bull-spread,long-straddle,short-straddle,butterfly,empty" data-title="Speculative strategies: payoff, profit, break-evens"></div>

::: pitfall Common mistakes
- Forgetting to multiply the premium by the number of options: the butterfly's two written calls bring in \(2 \times 2 = \$4\), not \$2.
- Giving only one break-even for a straddle or a butterfly. Each has **two**.
- Calling a short straddle "low risk" because it usually makes a small profit. The rare loss is unlimited (Barings).
- Confusing the payoff (tent height 10) with the profit (max 8) in LQ 9.2.
:::

::: recap
- **Bull spread** (long call \(K_1\), short call \(K_2\)): capped bullish bet. Slide numbers: cost 7, max profit 3, max loss 7, break-even 57.
- **Long straddle** (call + put at \(K\)): volatility bet, payoff \(|S_T - K|\), break-evens \(K \pm (C+P)\). **Short straddle** = Leeson's bet on calm markets, with unlimited loss.
- **Butterfly** (+1, −2, +1 calls): limited-risk bet on low volatility. LQ 9.2: cost \$2, profit between \$22 and \$38, max profit \$8.
- Read any diagram with **slope changes at the strikes**: +n = long n options, −n = short n; the far-left slope tells you whether puts are needed; then check the level.
:::
