---
title: 'Building Blocks and Hedging Strategies'
summary: 'Stack the asset, zero-coupon bonds, calls and puts to engineer payoffs; hedge long exposure with a protective put or a collar and short exposure with a call cap.'
slides: 'L17 s.24–32; L18 s.5; L20 s.38–39'
minutes: 24
---

::: motivation
An oil producer is naturally **long** oil: revenues rise and fall with the price. An airline is naturally **short** jet fuel: its costs rise with the price. In the [forwards chapter](/ch/forwards-futures/hedging-with-forwards/) both could lock in a price, but a forward also locks them out of good news. If oil collapses, the hedged airline still pays the high forward price, which is what hurt Delta's hedging programme. With options a firm can buy protection against the bad side **only**: a **floor** for the producer, a **cap** for the consumer. The price is the premium, and the **collar** shows how to cut it. This section teaches you to build these hedges by stacking simple payoff diagrams.
:::

## Two more building blocks

Besides calls and puts, two non-option ingredients appear in almost every strategy (L17 s.24–25):

<!--FIG hs-blocks-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Block 1: the underlying asset"><clipPath id="clip-hs-blocks-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Block 1: the underlying asset</text><line class="grid" x1="46" x2="208" y1="101" y2="101"/><text x="41" y="105" text-anchor="end">100</text><line class="grid" x1="46" x2="208" y1="26" y2="26"/><text x="41" y="30" text-anchor="end">200</text><line class="axis" x1="46" x2="208" y1="176" y2="176"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="173" y2="179"/><text x="127" y="191" text-anchor="middle">100</text><line class="axis" x1="208" x2="208" y1="173" y2="179"/><text x="208" y="191" text-anchor="middle">200</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-blocks-0)" class="s1" d="M46 176 L208 26"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Block 2: zero-coupon bond, face 100"><clipPath id="clip-hs-blocks-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Block 2: zero-coupon bond, face 100</text><line class="grid" x1="46" x2="208" y1="101" y2="101"/><text x="41" y="105" text-anchor="end">100</text><line class="grid" x1="46" x2="208" y1="26" y2="26"/><text x="41" y="30" text-anchor="end">200</text><line class="axis" x1="46" x2="208" y1="176" y2="176"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="173" y2="179"/><text x="127" y="191" text-anchor="middle">100</text><line class="axis" x1="208" x2="208" y1="173" y2="179"/><text x="208" y="191" text-anchor="middle">200</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-blocks-1)" class="s1" d="M46 101 L208 101"/></svg></div></div><figcaption>The two non-option building blocks (L17 s.24–25): the asset pays \(S_T\) (slope +1, "up"); a zero-coupon bond pays its face value whatever happens (slope 0, "flat").</figcaption></figure>
<!--/FIG-->

| Block | Payoff at \(T\) | Shape |
|---|---|---|
| The underlying asset (long) | \(S_T\) | straight line, slope +1 ("up") |
| Short the asset / natural short exposure | \(-S_T\) | slope −1 ("down") |
| Zero-coupon bond, face value \(B\) | \(B\) | horizontal ("flat") |

## Stacking: adding payoff diagrams

The payoff of a portfolio is the **sum** of the payoffs of its parts, price by price. Graphically you add the diagrams **vertically**, segment by segment. Every diagram here is made of straight pieces with slopes −1, 0 or +1, so the lecture's rules (L17 s.26; L18 s.5) are all you need. Read from left to right, region by region:

::: formula Stacking rules (slopes add)
- **Up + Down = Flat**  (\(+1 + (-1) = 0\))
- **Up + Flat = Up**  (\(+1 + 0 = +1\))
- **Down + Flat = Down**  (\(-1 + 0 = -1\))
- **Flat + Flat = Flat**  (\(0 + 0 = 0\))

General recipe (L18 s.5):
1. start with any ingredient (option, risk-free bond, asset);
2. stack the payoffs of each instrument added, one at a time, using the rules;
3. finally push the payoffs **down** by the premiums of options **bought**, and **up** by the premiums of options **sold** to get profit (net payoff).
:::

With two "up" pieces (e.g. a stock plus a call) slopes simply add: \(+1 + 1 = +2\). The four rules cover the cases in the slides. The principle is always "add the slopes".

::: intuition Why the kinks are at the strikes
Each option changes slope only at its own strike. So the combined diagram can only bend at the strikes of the options in it. Between strikes it is a straight line whose slope is the sum of the slopes of all pieces there. This is why you only need the payoff at a handful of points, \(S_T = 0\) and each strike, to draw any strategy exactly.
:::

## Hedging long exposure: the protective put (floor)

You hold the asset (a stock, or oil in the ground). You fear a price fall but want to keep the upside. **Buy a put** with strike \(K\):

<!--FIG hs-protective-put-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Hold the asset"><clipPath id="clip-hs-protective-put-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Hold the asset</text><line class="grid" x1="46" x2="208" y1="94.2" y2="94.2"/><text x="41" y="98.2" text-anchor="end">100</text><line class="grid" x1="46" x2="208" y1="26" y2="26"/><text x="41" y="30" text-anchor="end">200</text><line class="axis" x1="46" x2="208" y1="162.4" y2="162.4"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="159.4" y2="165.4"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-protective-put-0)" class="s1" d="M46 162.4 L208 26"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy a put, K = 100"><clipPath id="clip-hs-protective-put-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy a put, K = 100</text><line class="grid" x1="46" x2="208" y1="94.2" y2="94.2"/><text x="41" y="98.2" text-anchor="end">100</text><line class="grid" x1="46" x2="208" y1="26" y2="26"/><text x="41" y="30" text-anchor="end">200</text><line class="axis" x1="46" x2="208" y1="162.4" y2="162.4"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="159.4" y2="165.4"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-protective-put-1)" class="s1" d="M46 94.2 L127 162.4 L208 162.4"/><path clip-path="url(#clip-hs-protective-put-1)" class="s2 dash" d="M46 101 L127 169.2 L208 169.2"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">=</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Protective put"><clipPath id="clip-hs-protective-put-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Protective put</text><line class="grid" x1="46" x2="208" y1="101" y2="101"/><text x="41" y="105" text-anchor="end">90</text><line class="grid" x1="46" x2="208" y1="26" y2="26"/><text x="41" y="30" text-anchor="end">200</text><line class="axis" x1="46" x2="208" y1="162.4" y2="162.4"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="159.4" y2="165.4"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-protective-put-2)" class="s1" d="M46 94.2 L127 94.2 L208 26"/><path clip-path="url(#clip-hs-protective-put-2)" class="s2 dash" d="M46 101 L127 101 L208 32.8"/><text x="52.5" y="70.3" text-anchor="start" font-size="11">floor 100 (net 90)</text></svg></div></div><figcaption>Protective put (L17 s.26–27; L20 s.38): asset + put with \(K=100\). Up (asset) + down (put) = flat below 100; up + flat = up above 100. Net of the $10 premium the floor is $90.</figcaption></figure>
<!--/FIG-->

- **Left of \(K = 100\):** asset (up) + put (down) = **flat** at 100. If the price falls you exercise the right to sell at 100.
- **Right of \(K\):** asset (up) + put (flat at 0) = **up**. You keep all the upside.

So the payoff is \(\max(S_T, K)\): you are guaranteed at least \(K\).

:::: example The protective put of L17 s.26–27 (and L20 s.38)
You hold one unit of an asset and buy a put with \(K = 100\) for a premium of \$10. Find the payoff and the net payoff (profit net of the option premium) at \(S_T = 60, 100, 150\). What is the floor?

::: solution
| \(S_T\) | Asset | Put payoff | Total payoff | Net of \$10 premium |
|---:|---:|---:|---:|---:|
| 60 | 60 | 40 | 100 | 90 |
| 100 | 100 | 0 | 100 | 90 |
| 150 | 150 | 0 | 150 | 140 |

**Floor:** 100 gross, **\$90 net of the premium**. "Everything to the left of \$100 you exercise the right to sell at \$100, minus the \$10 premium: net payoff of \$90."

Pros and cons (slide annotations): **+ floor**; **− high premium paid upfront.** In good states (\(S_T > 100\)) you end up \$10 worse off than if you had not hedged. That is the cost of the insurance.
::::

::: note What "net payoff" means for hedges
On the hedging slides the dashed "net payoff" line subtracts only the **option premiums**. The asset is something the firm already has (its natural exposure), so its purchase price is not subtracted. Follow this convention in hedging questions unless told otherwise.
:::

::: case The Hacienda hedge as a protective put (L17 s.28–29)
Mexico is naturally long oil (via Pemex), so its revenue looks like the "hold the asset" diagram. Each year it buys puts, giving it the right to sell oil at a predetermined price. Result: a **price floor for next year** (\$49 a barrel for 2020). Below the floor, the puts pay the difference. Above it, Mexico "banks all gains from higher prices". The slide's conclusions: price risk has been hedged, so here derivatives **reduce** speculation rather than create it. But the hedge cost about \$1B a year. *Can we reduce that cost?* That is the collar.
:::

::: note Optional slides: why are puts so expensive? (L17 s.38–40)
The optional slides at the end of L17 show that protection is pricey on average: one-month S&P 500 index puts lost buyers about 39% a month at the money, and far more for deep out-of-the-money strikes (Bondarenko). Put *writers* earned those high average returns, but this is not free money: the writer is exposed to the rare market crash, when the puts pay off in a big way. Background only; it connects to the "out-of-the-money puts are expensive" point in [implied volatility](/ch/option-pricing/implied-volatility/).
:::

<div data-q="options-hedging-strategies-01"></div>

## Collars: the hedge for cost-conscious hedgers

To cut the cost of the put, **sell** something you value less: the upside above some high price. A **collar** = hold the asset + **buy a put** at a low strike \(K_1\) + **write a call** at a high strike \(K_2\). The call premium you collect finances part of the put.

<!--FIG hs-collar-legs-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Hold the asset"><clipPath id="clip-hs-collar-legs-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Hold the asset</text><line class="grid" x1="46" x2="208" y1="160" y2="160"/><text x="41" y="164" text-anchor="end">30</text><line class="grid" x1="46" x2="208" y1="96.2" y2="96.2"/><text x="41" y="100.2" text-anchor="end">50</text><line class="grid" x1="46" x2="208" y1="32.4" y2="32.4"/><text x="41" y="36.4" text-anchor="end">70</text><line class="axis" x1="46" x2="208" y1="176" y2="176"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="173" y2="179"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="173" y2="179"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="173" y2="179"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="173" y2="179"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-collar-legs-0)" class="s1" d="M46 160 L208 32.4"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy put K = 50 ($10)"><clipPath id="clip-hs-collar-legs-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy put K = 50 ($10)</text><line class="grid" x1="46" x2="208" y1="167.2" y2="167.2"/><text x="41" y="171.2" text-anchor="end">-10</text><text x="41" y="127.1" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="78.9" y2="78.9"/><text x="41" y="82.9" text-anchor="end">10</text><line class="grid" x1="46" x2="208" y1="34.8" y2="34.8"/><text x="41" y="38.8" text-anchor="end">20</text><line class="axis" x1="46" x2="208" y1="123.1" y2="123.1"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="120.1" y2="126.1"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="120.1" y2="126.1"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="120.1" y2="126.1"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="120.1" y2="126.1"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-collar-legs-1)" class="s1" d="M46 34.8 L127 123.1 L208 123.1"/><path clip-path="url(#clip-hs-collar-legs-1)" class="s2 dash" d="M46 78.9 L127 167.2 L208 167.2"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Write call K = 60 ($5)"><clipPath id="clip-hs-collar-legs-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Write call K = 60 ($5)</text><line class="grid" x1="46" x2="208" y1="167.2" y2="167.2"/><text x="41" y="171.2" text-anchor="end">-10</text><text x="41" y="127.1" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="101" y2="101"/><text x="41" y="105" text-anchor="end">5</text><line class="grid" x1="46" x2="208" y1="34.8" y2="34.8"/><text x="41" y="38.8" text-anchor="end">20</text><line class="axis" x1="46" x2="208" y1="123.1" y2="123.1"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="46" x2="46" y1="120.1" y2="126.1"/><text x="46" y="191" text-anchor="middle">30</text><line class="axis" x1="127" x2="127" y1="120.1" y2="126.1"/><text x="127" y="191" text-anchor="middle">50</text><line class="axis" x1="167.5" x2="167.5" y1="120.1" y2="126.1"/><text x="167.5" y="191" text-anchor="middle">60</text><line class="axis" x1="208" x2="208" y1="120.1" y2="126.1"/><text x="208" y="191" text-anchor="middle">70</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-collar-legs-2)" class="s1" d="M46 123.1 L167.5 123.1 L208 167.2"/><path clip-path="url(#clip-hs-collar-legs-2)" class="s2 dash" d="M46 101 L167.5 101 L208 145.1"/></svg></div></div><figcaption>The three ingredients of the collar in L17 s.30. The put is the hedge; the written call finances part of it ($5 collected upfront).</figcaption></figure>
<!--/FIG-->

Stack from left to right:

- **\(S_T < 50\):** asset (up) + put (down) + short call (flat) = **flat at 50**: the floor.
- **\(50 < S_T < 60\):** asset (up) + put (flat) + short call (flat) = **up**: you follow the market.
- **\(S_T > 60\):** asset (up) + put (flat) + short call (down) = **flat at 60**: the ceiling. You must deliver at 60.

<!--FIG hs-collar-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Collar = asset + long put (K=50) + short call (K=60). Payoff min(max(S_T,50),60); net cost 10-5=$5 pushes it down to a net floor of 45 and a net ceiling of 55."><clipPath id="clip-hs-collar-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="139.5" y2="139.5"/><text x="41" y="143.5" text-anchor="end">45</text><line class="grid" x1="46" x2="548" y1="114" y2="114"/><text x="41" y="118" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="88.5" y2="88.5"/><text x="41" y="92.5" text-anchor="end">55</text><line class="grid" x1="46" x2="548" y1="63" y2="63"/><text x="41" y="67" text-anchor="end">60</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">70</text><line class="axis" x1="46" x2="548" y1="216" y2="216"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="213" y2="219"/><text x="46" y="231" text-anchor="middle">30</text><line class="axis" x1="171.5" x2="171.5" y1="213" y2="219"/><text x="171.5" y="231" text-anchor="middle">40</text><line class="axis" x1="297" x2="297" y1="213" y2="219"/><text x="297" y="231" text-anchor="middle">50</text><line class="axis" x1="422.5" x2="422.5" y1="213" y2="219"/><text x="422.5" y="231" text-anchor="middle">60</text><line class="axis" x1="548" x2="548" y1="213" y2="219"/><text x="548" y="231" text-anchor="middle">70</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-collar-0)" class="s1" d="M46 114 L297 114 L422.5 63 L548 63"/><path clip-path="url(#clip-hs-collar-0)" class="s2 dash" d="M46 139.5 L297 139.5 L422.5 88.5 L548 88.5"/><text x="58.5" y="106.4" text-anchor="start" font-size="11">floor 50 (net 45)</text><text x="541.7" y="55.3" text-anchor="end" font-size="11">ceiling 60 (net 55)</text><line class="s1" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Profit (net payoff)</text></svg><figcaption>Collar = asset + long put (\(K=50\)) + short call (\(K=60\)). Payoff \(\min(\max(S_T,50),60)\); net cost \(10-5=\$5\) pushes it down to a net floor of 45 and a net ceiling of 55.</figcaption></figure>
<!--/FIG-->

:::: example The collar of L17 s.30: floor 50, ceiling 60
Hold the asset, buy a put with \(K=50\) for \$10, write a call with \(K=60\) for \$5. Find the payoff formula, the net cost, the net floor and the net ceiling. Answer the slide's concept checks.

::: solution
**Payoff:** \(\min(\max(S_T, 50), 60)\): 50 if \(S_T \le 50\), \(S_T\) in between, 60 if \(S_T \ge 60\).

**Net cost of the options:** pay 10, receive 5, net **\$5**. Net payoff = payoff − 5:
- **net floor** \(= 50 - 5 = \$45\);
- **net ceiling** \(= 60 - 5 = \$55\).

**Concept checks.**
1. *Still effective hedging?* Yes: the downside is still floored (at 45 net).
2. *Floor with only the put?* 50 gross, but net of the \$10 put premium only **\$40**. The collar's net floor (45) is *higher* because the call premium pays for half of the put.
3. *Why might an oil producer prefer it?* It is cheaper (\$5 instead of \$10). The producer gives up gains above 60, which it may consider unlikely or less important than the guaranteed floor.
::::

::: intuition Zero-cost collars
Pick the call strike so that the call premium exactly equals the put premium, and the collar costs nothing upfront. Then you are close to a forward: a forward is the extreme case where floor and ceiling coincide.
:::

<!--FIG hs-compare-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="An oil producer's revenue per barrel under four policies (net of option premiums). The forward locks in one price; the put sets a floor and keeps the upside but costs the most; the collar is cheaper but gives up the upside above 60."><clipPath id="clip-hs-compare-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="216" y2="216"/><text x="41" y="220" text-anchor="end">20</text><line class="grid" x1="46" x2="548" y1="148" y2="148"/><text x="41" y="152" text-anchor="end">40</text><line class="grid" x1="46" x2="548" y1="114" y2="114"/><text x="41" y="118" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="80" y2="80"/><text x="41" y="84" text-anchor="end">60</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">80</text><line class="axis" x1="46" x2="548" y1="216" y2="216"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="213" y2="219"/><text x="46" y="231" text-anchor="middle">20</text><line class="axis" x1="129.7" x2="129.7" y1="213" y2="219"/><text x="129.7" y="231" text-anchor="middle">30</text><line class="axis" x1="213.3" x2="213.3" y1="213" y2="219"/><text x="213.3" y="231" text-anchor="middle">40</text><line class="axis" x1="297" x2="297" y1="213" y2="219"/><text x="297" y="231" text-anchor="middle">50</text><line class="axis" x1="380.7" x2="380.7" y1="213" y2="219"/><text x="380.7" y="231" text-anchor="middle">60</text><line class="axis" x1="464.3" x2="464.3" y1="213" y2="219"/><text x="464.3" y="231" text-anchor="middle">70</text><line class="axis" x1="548" x2="548" y1="213" y2="219"/><text x="548" y="231" text-anchor="middle">80</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-compare-0)" class="muted" d="M46 216 L548 12"/><path clip-path="url(#clip-hs-compare-0)" class="s3" d="M46 114 L548 114"/><path clip-path="url(#clip-hs-compare-0)" class="s4" d="M46 148 L297 148 L548 46"/><path clip-path="url(#clip-hs-compare-0)" class="s1" d="M46 131 L297 131 L380.7 97 L548 97"/><line class="muted" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Unhedged: S<tspan baseline-shift="sub" font-size="9">T</tspan></text><line class="s3" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Forward sale at F<tspan baseline-shift="sub" font-size="9">0,T</tspan> = 50 (as in L16 s.50)</text><line class="s4" x1="56" x2="78" y1="50" y2="50"/><text x="83" y="54" font-size="11">Asset + put 50 (net of $10)</text><line class="s1" x1="56" x2="78" y1="66" y2="66"/><text x="83" y="70" font-size="11">Collar 50/60 (net of $5)</text></svg><figcaption>An oil producer's revenue per barrel under four policies (net of option premiums). The forward locks in one price; the put sets a floor and keeps the upside but costs the most; the collar is cheaper but gives up the upside above 60.</figcaption></figure>
<!--/FIG-->

<div data-q="options-hedging-strategies-02"></div>

<div data-q="options-hedging-strategies-22"></div>

## Hedging short exposure: the call cap

Now the firm is naturally **short**: it must *buy* the commodity as an input (airline fuel, a chocolate maker's cocoa). Its payoff is \(-S_T\): the higher the price, the worse. To protect against price increases **without losing the savings if prices fall** (L17 s.31), **buy a call**:

<!--FIG hs-cap-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Short exposure (input buyer)"><clipPath id="clip-hs-cap-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Short exposure (input buyer)</text><line class="grid" x1="46" x2="208" y1="176" y2="176"/><text x="41" y="180" text-anchor="end">-200</text><line class="grid" x1="46" x2="208" y1="110.8" y2="110.8"/><text x="41" y="114.8" text-anchor="end">-100</text><text x="41" y="49.6" text-anchor="end">0</text><line class="axis" x1="46" x2="208" y1="45.6" y2="45.6"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="42.6" y2="48.6"/><text x="127" y="191" text-anchor="middle">100</text><line class="axis" x1="208" x2="208" y1="42.6" y2="48.6"/><text x="208" y="191" text-anchor="middle">200</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-cap-0)" class="s1" d="M46 45.6 L208 176"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy a call, K = 100"><clipPath id="clip-hs-cap-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy a call, K = 100</text><text x="41" y="147.9" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="36.7" y2="36.7"/><text x="41" y="40.7" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="143.9" y2="143.9"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="140.9" y2="146.9"/><text x="127" y="191" text-anchor="middle">100</text><line class="axis" x1="208" x2="208" y1="140.9" y2="146.9"/><text x="208" y="191" text-anchor="middle">200</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-cap-1)" class="s1" d="M46 143.9 L127 143.9 L208 36.7"/><path clip-path="url(#clip-hs-cap-1)" class="s2 dash" d="M46 154.6 L127 154.6 L208 47.4"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">=</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Cap (protective call)"><clipPath id="clip-hs-cap-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Cap (protective call)</text><line class="grid" x1="46" x2="208" y1="176" y2="176"/><text x="41" y="180" text-anchor="end">-200</text><line class="grid" x1="46" x2="208" y1="117.3" y2="117.3"/><text x="41" y="121.3" text-anchor="end">−110</text><text x="41" y="49.6" text-anchor="end">0</text><line class="axis" x1="46" x2="208" y1="45.6" y2="45.6"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="42.6" y2="48.6"/><text x="127" y="191" text-anchor="middle">100</text><line class="axis" x1="208" x2="208" y1="42.6" y2="48.6"/><text x="208" y="191" text-anchor="middle">200</text><text x="208" y="206" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-hs-cap-2)" class="s1" d="M46 45.6 L127 110.8 L208 110.8"/><path clip-path="url(#clip-hs-cap-2)" class="s2 dash" d="M46 52.1 L127 117.3 L208 117.3"/><text x="204.8" y="143.4" text-anchor="end" font-size="11">cap −100 (net −110)</text></svg></div></div><figcaption>Hedging a natural short position (L17 s.31–32; L20 s.39): the firm buys the asset as an input, so its payoff is \(-S_T\). Down + up = flat above 100: input costs are capped at 100 (110 including the $10 call premium).</figcaption></figure>
<!--/FIG-->

- **Left of \(K=100\):** short exposure (down) + call (flat) = **down**. If prices fall, costs fall too, and you keep the savings.
- **Right of \(K\):** short exposure (down) + call (up) = **flat at −100**. If prices rise above 100, the call pays \(S_T - 100\), offsetting the extra cost.

So the payoff is \(-\min(S_T, K)\): the input never costs more than \(K\). Net of a \$10 premium, the worst case is **−110** (L20 s.39, "Cap (protective call)": "there is now a cap, or ceiling, on input costs").

::: note Slide typo: L17 s.31–32
The L17 slides that build this hedge (s.31–32) carry the title "No downside risk (protective put)", copied from the earlier put slides. The position is a **long call** added to a short exposure: a **cap** (the review deck, L20 s.39, correctly calls it "Cap (protective call)"). A put would protect a *long* exposure against price *falls*, which is the opposite problem.
:::

::: case Would Delta have benefited? (L17 s.32)
In the [forwards chapter](/ch/forwards-futures/hedging-with-forwards/), Delta was heavily hedged when oil prices crashed in the mid-2010s, so it kept paying high locked-in prices while unhedged rivals (American stopped hedging in 2014) enjoyed cheap fuel. Its CEO complained "we have been burned" by hedging. With **calls** instead, the answer on the slide is: **"Yes, Delta could have simply not exercised their options!"** The calls would have expired worthless (Delta loses only the premium) and Delta would have bought cheap fuel in the market. The trade-off: options cost a premium upfront, while forwards cost nothing upfront.
:::

:::: example An airline caps its fuel cost
An airline must buy 1 million gallons of jet fuel in 6 months. It buys 6-month calls on 1 million gallons with strike \$2.50/gal at a premium of \$0.20/gal (ignore interest). What is its effective cost per gallon if the fuel price in 6 months is \$1.90, \$2.50 or \$3.40? What is the maximum it can pay?

::: solution
Effective cost = market price − call payoff + premium \(= S_T - \max(S_T - 2.50, 0) + 0.20\).

| \(S_T\) | Market price paid | Call payoff | Premium | Effective cost |
|---:|---:|---:|---:|---:|
| 1.90 | 1.90 | 0 | 0.20 | 2.10 |
| 2.50 | 2.50 | 0 | 0.20 | 2.70 |
| 3.40 | 3.40 | 0.90 | 0.20 | 2.70 |

**Maximum cost:** \(K + C = 2.50 + 0.20 = \$2.70\)/gal, i.e. \$2.7 million in total. If fuel falls to \$1.90 the airline pays only \$2.10 all-in. A forward at, say, \$2.60 would have forced it to pay \$2.60 even then.
::::

<div data-q="options-hedging-strategies-03"></div>

## Choosing the right hedge

| Natural exposure | Fear | Option hedge | Resulting payoff | Cost |
|---|---|---|---|---|
| Long (producer, investor) | price **falls** | **buy a put** (protective put) | floor at \(K\) | put premium |
| Long, cost-conscious | price falls | **collar**: buy put \(K_1\), write call \(K_2\) | floor \(K_1\), ceiling \(K_2\) | put − call (can be ≈ 0) |
| Short (input buyer) | price **rises** | **buy a call** (cap) | cost capped at \(K\) | call premium |

Two mistakes to avoid: a producer who buys **calls** adds to its oil exposure (that is speculation, not hedging), and a firm that **writes** puts to "earn premium" takes on more downside, not less.

## Try it: build the hedges

Use the presets "Protective put", "Cap" and "Collar 50 / 60". Turn on *each leg* to see the stacking. Then change the put strike: a higher floor costs a higher premium.

<div data-widget="options-payoff-builder" data-preset="protective-put" data-presets="protective-put,collar,cap,long-put,long-call,empty" data-title="Hedging with options: floor, collar, cap"></div>

::: pitfall Common mistakes
- Forgetting that the floor is **net of the premium**: protective put floor = \(K - P\) (90, not 100, on the slide).
- Mixing up which option hedges which exposure. Long exposure → **put** (or collar). Short exposure → **call**.
- In a collar, adding the call premium to the cost instead of subtracting it: the written call **reduces** the cost.
- Treating "hedged" as "riskless": a protective put still has upside risk (that is the point) and a premium cost.
:::

::: exam How this shows up
L20 s.38–39 reviewed exactly the protective put (floor 100 / net 90) and the protective call (cap −100 / net −110). Expect to draw the stacked diagram, state the floor or cap with and without premium, compute net cost and net floor/ceiling of a collar, and explain in words which hedge fits a producer vs a consumer, and why options would have helped Delta.
:::

::: recap
- Building blocks: asset (up), short asset (down), zero-coupon bond (flat), and the four option hockey sticks. **Stack** by adding slopes region by region (Up + Down = Flat, etc.), then shift by premiums.
- **Protective put** = asset + put: payoff \(\max(S_T, K)\), net floor \(K - P\) (100 → 90). The Hacienda hedge is a protective put.
- **Collar** = asset + put \(K_1\) − call \(K_2\): floor \(K_1\), ceiling \(K_2\); net cost \(P - C\) (50/60 → 45/55 with net cost 5).
- **Cap** = short exposure + call: payoff \(-\min(S_T, K)\), worst case \(-(K + C)\) (−100 → −110). Options let Delta-style hedgers keep the savings when prices fall.
:::
