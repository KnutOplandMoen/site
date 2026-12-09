---
title: 'Payoffs, Profits and Break-Even'
summary: 'The four basic payoff diagrams, moneyness, why payoff is not profit, and how to compute break-even prices and maximum gains and losses.'
slides: 'L17 s.14–22; L20 s.37'
minutes: 22
---

::: motivation
You are offered a 3-month call on Apple with strike \$100 for \$10. Is it a good bet? Before you can answer, you must know two things for every possible Apple price in three months: what the call will **pay** you, and whether that is enough to recover the \$10 you paid. The tool that answers both at a glance is the **payoff diagram**. It is the single most important picture in this part of the course, and the exam expects you to draw it quickly and read it fluently.
:::

## Payoff tables: start with numbers

Take the European Apple call from L17 s.14–15: strike \(K = \$100\), today's price \(S_0 = \$120\). The **payoff** is the cash flow the option generates **at expiry** — not the overall profit. List possible prices at expiry and ask "would I exercise?":

| \(S_T\) | Exercise? | Payoff at \(T\) |
|---:|---|---:|
| 70 | no | 0 |
| 80 | no | 0 |
| 90 | no | 0 |
| 100 | no (indifferent) | 0 |
| 110 | yes | 10 |
| 120 | yes | 20 |
| 130 | yes | 30 |
| \(S_T > 100\) | yes | \(S_T - 100\) |

Two observations: the payoff is **never negative** (the holder never exercises at a loss), and above the strike it rises one-for-one with the price. In one formula:

::: formula Payoffs at expiry (per option)
\[ \text{Call: } \max(S_T - K,\ 0) \qquad\qquad \text{Put: } \max(K - S_T,\ 0) \]
\(S_T\) = price of the underlying at expiry \(T\); \(K\) = strike. For a **writer** (short position) the payoff is the **negative** of these: \(-\max(S_T-K,0)\) and \(-\max(K-S_T,0)\). Payoffs are cash flows **at \(T\)**.
:::

Note that today's price \(S_0 = 120\) plays **no role** in the payoff at expiry. It matters for the option's *price*, not for what it pays.

## The four basic diagrams

Plot the payoff against \(S_T\) and you get the famous "hockey sticks" (L17 s.16–17, 21). With \(K=100\):

<!--FIG pp-calls-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 230" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy (take) a call"><clipPath id="clip-pp-calls-0"><rect x="46" y="24" width="164" height="174"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy (take) a call</text><line class="grid" x1="46" x2="208" y1="126.5" y2="126.5"/><text x="41" y="130.5" text-anchor="end">−C</text><text x="41" y="115" text-anchor="end">0</text><line class="axis" x1="46" x2="208" y1="111" y2="111"/><line class="axis" x1="46" x2="46" y1="26" y2="196"/><line class="axis" x1="127" x2="127" y1="108" y2="114"/><text x="127" y="211" text-anchor="middle">K</text><text x="208" y="226" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-pp-calls-0)" class="s1" d="M46 111 L127 111 L208 33.7"/><path clip-path="url(#clip-pp-calls-0)" class="s2 dash" d="M46 126.5 L127 126.5 L208 49.2"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 230" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Sell (write) a call"><clipPath id="clip-pp-calls-1"><rect x="46" y="24" width="164" height="174"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Sell (write) a call</text><line class="grid" x1="46" x2="208" y1="95.5" y2="95.5"/><text x="41" y="99.5" text-anchor="end">+C</text><text x="41" y="115" text-anchor="end">0</text><line class="axis" x1="46" x2="208" y1="111" y2="111"/><line class="axis" x1="46" x2="46" y1="26" y2="196"/><line class="axis" x1="127" x2="127" y1="108" y2="114"/><text x="127" y="211" text-anchor="middle">K</text><text x="208" y="226" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-pp-calls-1)" class="s1" d="M46 111 L127 111 L208 188.3"/><path clip-path="url(#clip-pp-calls-1)" class="s2 dash" d="M46 95.5 L127 95.5 L208 172.8"/></svg></div></div><figcaption>Calls. Solid = payoff at expiry, dashed = profit (net of the premium \(C\)). The buyer can lose at most \(C\); the writer collects \(C\) but faces an unlimited loss as \(S_T\) rises.</figcaption></figure>
<!--/FIG-->

<!--FIG pp-puts-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 230" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Buy (take) a put"><clipPath id="clip-pp-puts-0"><rect x="46" y="24" width="164" height="174"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Buy (take) a put</text><line class="grid" x1="46" x2="208" y1="126.5" y2="126.5"/><text x="41" y="130.5" text-anchor="end">−P</text><line class="grid" x1="46" x2="208" y1="33.7" y2="33.7"/><text x="41" y="37.7" text-anchor="end">K</text><line class="axis" x1="46" x2="208" y1="111" y2="111"/><line class="axis" x1="46" x2="46" y1="26" y2="196"/><line class="axis" x1="127" x2="127" y1="108" y2="114"/><text x="127" y="211" text-anchor="middle">K</text><text x="208" y="226" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-pp-puts-0)" class="s1" d="M46 33.7 L127 111 L208 111"/><path clip-path="url(#clip-pp-puts-0)" class="s2 dash" d="M46 49.2 L127 126.5 L208 126.5"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><svg viewBox="0 0 220 230" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Sell (write) a put"><clipPath id="clip-pp-puts-1"><rect x="46" y="24" width="164" height="174"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Sell (write) a put</text><line class="grid" x1="46" x2="208" y1="188.3" y2="188.3"/><text x="41" y="192.3" text-anchor="end">−K</text><line class="grid" x1="46" x2="208" y1="95.5" y2="95.5"/><text x="41" y="99.5" text-anchor="end">+P</text><line class="axis" x1="46" x2="208" y1="111" y2="111"/><line class="axis" x1="46" x2="46" y1="26" y2="196"/><line class="axis" x1="127" x2="127" y1="108" y2="114"/><text x="127" y="211" text-anchor="middle">K</text><text x="208" y="226" text-anchor="end" font-size="11">S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-pp-puts-1)" class="s1" d="M46 188.3 L127 111 L208 111"/><path clip-path="url(#clip-pp-puts-1)" class="s2 dash" d="M46 172.8 L127 95.5 L208 95.5"/></svg></div></div><figcaption>Puts. The put buyer's payoff is largest (\(=K\)) if the asset becomes worthless; the put writer's worst case is \(-K + P\). Every gain of the buyer is a loss of the writer: options are a zero-sum game.</figcaption></figure>
<!--/FIG-->

How to read them:

- **Buy a call:** flat at 0 to the left of \(K\), then slope **+1**. Unlimited upside.
- **Buy a put:** slope **−1** to the left of \(K\) (worth \(K\) if \(S_T = 0\)), flat at 0 to the right. The largest possible payoff is \(K\).
- **Sell a call:** the mirror image of the long call. Flat at 0, then slope **−1**. At \(S_T = 110\) the writer "must buy at 110 and deliver at 100: a loss of 10" (L17 s.17).
- **Sell a put:** the mirror image of the long put. At \(S_T = 90\) the writer is "obliged to buy at 100 something worth 90: a loss of 10". The worst case is \(-K\), if the asset becomes worthless.

A writer's payoff at expiry is never positive. The writer's compensation comes **upfront**, as the premium.

::: definition Moneyness
Compare the underlying price \(S\) with the strike \(K\):

| | \(S < K\) | \(S = K\) | \(S > K\) |
|---|---|---|---|
| Call | out of the money (OTM) | at the money (ATM) | in the money (ITM) |
| Put | in the money (ITM) | at the money (ATM) | out of the money (OTM) |

"In the money" means that exercising *right now* would produce a positive payoff. At expiry, only in-the-money options are exercised. Traders also use moneyness *before* expiry, relative to today's price: an "out-of-the-money put" has a strike below the current price.
:::

<!--FIG pp-moneyness-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Moneyness compares the underlying price with the strike. An option is exercised at expiry only if it finishes in the money."><clipPath id="clip-pp-moneyness-0"><rect x="46" y="10" width="504" height="208"/></clipPath><text x="41" y="186" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="97" y2="97"/><text x="41" y="101" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">100</text><line class="axis" x1="46" x2="548" y1="182" y2="182"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="179" y2="185"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="171.5" x2="171.5" y1="179" y2="185"/><text x="171.5" y="231" text-anchor="middle">50</text><line class="axis" x1="297" x2="297" y1="179" y2="185"/><text x="297" y="231" text-anchor="middle">K = 100</text><line class="axis" x1="422.5" x2="422.5" y1="179" y2="185"/><text x="422.5" y="231" text-anchor="middle">150</text><line class="axis" x1="548" x2="548" y1="179" y2="185"/><text x="548" y="231" text-anchor="middle">200</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><line class="muted dash" x1="297" x2="297" y1="216" y2="12"/><path clip-path="url(#clip-pp-moneyness-0)" class="s1" d="M46 182 L297 182 L548 12"/><path clip-path="url(#clip-pp-moneyness-0)" class="s3" d="M46 12 L297 182 L548 182"/><text x="171.5" y="32.4" text-anchor="middle" font-size="11" font-weight="600">S<tspan baseline-shift="sub" font-size="9">T</tspan> &lt; K</text><text x="171.5" y="52.8" text-anchor="middle" font-size="11">call: out of the money</text><text x="171.5" y="73.2" text-anchor="middle" font-size="11">put: in the money</text><text x="422.5" y="32.4" text-anchor="middle" font-size="11" font-weight="600">S<tspan baseline-shift="sub" font-size="9">T</tspan> &gt; K</text><text x="422.5" y="52.8" text-anchor="middle" font-size="11">call: in the money</text><text x="422.5" y="73.2" text-anchor="middle" font-size="11">put: out of the money</text><text x="297" y="205.8" text-anchor="middle" font-size="11">at the money</text><line class="s1" x1="60" x2="82" y1="150" y2="150"/><text x="87" y="154" font-size="11">call payoff</text><line class="s3" x1="60" x2="82" y1="166" y2="166"/><text x="87" y="170" font-size="11">put payoff</text></svg><figcaption>Moneyness compares the underlying price with the strike. An option is exercised at expiry only if it finishes in the money.</figcaption></figure>
<!--/FIG-->

<div data-q="options-payoffs-profits-01"></div>

## Payoff is not profit

The payoff ignores what you paid for the option. To get **profit** (the slides call it **net payoff**), subtract the premium if you bought the option, and add it if you sold it.

:::: example Break-even of the Apple call, with and without interest (L17 s.18–20)
The 3-month Apple call (\(K = 100\)) costs \$10. The 3-month interest rate is 0.5% (not annualized). At what \(S_T\) do you break even?

::: solution
**Exactly, in future-value terms.** The \$10 is paid today; to compare with the payoff at \(T\), carry it forward: \(10 \times 1.005 = \$10.05\).

| \(S_T\) | Exercise? | Payoff | Net payoff (FV) |
|---:|---|---:|---:|
| ≤ 100 | no | 0 | −10.05 |
| 110 | yes | 10 | −0.05 |
| 120 | yes | 20 | 9.95 |
| 130 | yes | 30 | 19.95 |

The net payoff is zero when \(S_T - 100 = 10.05\), i.e. **\(S_T = \$110.05\)**.

**Lecture convention.** "Going forward, we will ignore the time value of money on the upfront premium" (L17 s.19). Then the profit is \(\max(S_T - 100, 0) - 10\) and the **break-even is \(S_T = K + C = \$110\)**. The difference (5 cents) is tiny for short maturities. Use the simple convention unless a question gives you an interest rate and asks for the future-value break-even.
::::

<!--FIG pp-apple-call-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Long Apple call, K=$100, premium C=$10 (L17 s.18–20). Solid: payoff max(S_T-100,0). Dashed: profit = payoff − 10. Break-even at S_T = 110."><clipPath id="clip-pp-apple-call-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="184.6" y2="184.6"/><text x="41" y="188.6" text-anchor="end">-10</text><text x="41" y="172.9" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="90.5" y2="90.5"/><text x="41" y="94.5" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">100</text><line class="axis" x1="46" x2="548" y1="168.9" y2="168.9"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="165.9" y2="171.9"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="171.5" x2="171.5" y1="165.9" y2="171.9"/><text x="171.5" y="231" text-anchor="middle">50</text><line class="axis" x1="297" x2="297" y1="165.9" y2="171.9"/><text x="297" y="231" text-anchor="middle">100</text><line class="axis" x1="322.1" x2="322.1" y1="165.9" y2="171.9"/><text x="322.1" y="231" text-anchor="middle">110</text><line class="axis" x1="422.5" x2="422.5" y1="165.9" y2="171.9"/><text x="422.5" y="231" text-anchor="middle">150</text><line class="axis" x1="548" x2="548" y1="165.9" y2="171.9"/><text x="548" y="231" text-anchor="middle">200</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><line class="muted dash" x1="46" x2="297" y1="184.6" y2="184.6"/><text x="282.4" y="198.6" text-anchor="end" font-size="11">−10 = premium paid</text><path clip-path="url(#clip-pp-apple-call-0)" class="s1" d="M46 168.9 L297 168.9 L548 12"/><path clip-path="url(#clip-pp-apple-call-0)" class="s2 dash" d="M46 184.6 L297 184.6 L548 27.7"/><circle cx="322.1" cy="168.9" r="3.5" class="f2"/><text x="328.1" y="184.9" text-anchor="start" font-size="11">break-even 110</text><line class="s1" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Profit (net payoff)</text></svg><figcaption>Long Apple call, \(K=\$100\), premium \(C=\$10\) (L17 s.18–20). Solid: payoff \(\max(S_T-100,0)\). Dashed: profit = payoff − 10. Break-even at \(S_T = 110\).</figcaption></figure>
<!--/FIG-->

::: formula Payoff and profit table (L17 s.22)

| | \(S_T < K\) | \(S_T = K\) | \(S_T > K\) |
|---|---|---|---|
| Call payoff | 0 | 0 | \(S_T - K\) |
| Call profit | \(-C\) | \(-C\) | \(S_T - K - C\) |
| Put payoff | \(K - S_T\) | 0 | 0 |
| Put profit | \(K - S_T - P\) | \(-P\) | \(-P\) |

\(C, P\) = call and put premiums paid at \(t=0\) (time value ignored). Writers: flip every sign.
**Break-even** (long or short, same price): call \(S_T = K + C\); put \(S_T = K - P\).
:::

::: note Slide typo: L20 s.37
The review deck's long-call diagram (L20 s.37) labels the flat part of the **net payoff** "−K". It should be **−C**: below the strike the call expires worthless and you have lost only the premium. With \(K = 100\) and \(C = 10\), the net payoff for \(S_T \le 100\) is −\$10, not −\$100.
:::

::: pitfall The buyer can still lose money when the option is in the money
At \(S_T = 105\) the Apple call is in the money and you **should exercise**: exercising gives \$5, not exercising gives \$0. Yet your profit is \(5 - 10 = -\$5\). The premium is **sunk** at expiry, so the exercise decision depends only on \(S_T\) vs \(K\), never on the premium. "In the money" ≠ "profitable".
:::

<div data-q="options-payoffs-profits-02"></div>

## Premiums ensure there is no free lunch

Look again at the long-call diagram: the payoff is never negative. If the call were free, it would be a free lottery ticket, an arbitrage. The premium shifts the whole payoff **down** by \(C\) for the buyer (and **up** by \(C\) for the writer), so the profit can be negative (L17 s.21). How much each side can win or lose:

| Position | Max profit | Max loss | Break-even |
|---|---|---|---|
| Long call | unlimited | \(C\) | \(K + C\) |
| Short call | \(C\) | **unlimited** | \(K + C\) |
| Long put | \(K - P\) (if \(S_T = 0\)) | \(P\) | \(K - P\) |
| Short put | \(P\) | \(K - P\) (if \(S_T = 0\)) | \(K - P\) |

This is the "you can lose your shirt when you sell" warning in numbers. A call writer's loss grows without limit as the price rises. A put writer can lose up to \(K - P\).

:::: example A put, start to finish
A put on a stock has strike \(K = \$80\) and costs \(P = \$6\). Fill in the payoff and profit for the buyer and the writer at \(S_T = 50, 74, 80, 100\). Find the break-even, the buyer's maximum profit and the writer's maximum loss.

::: solution
Buyer's payoff \(\max(80 - S_T, 0)\); buyer's profit = payoff − 6. The writer's numbers are the negatives.

| \(S_T\) | Buyer payoff | Buyer profit | Writer payoff | Writer profit |
|---:|---:|---:|---:|---:|
| 50 | 30 | 24 | −30 | −24 |
| 74 | 6 | 0 | −6 | 0 |
| 80 | 0 | −6 | 0 | +6 |
| 100 | 0 | −6 | 0 | +6 |

- **Break-even:** \(K - P = 80 - 6 = \$74\), the same for both sides.
- **Buyer's maximum profit** (at \(S_T = 0\)): \(80 - 6 = \$74\). **Maximum loss:** \$6.
- **Writer's maximum loss:** \$74. **Maximum profit:** \$6.

The buyer profits only if the stock falls below 74. Buying a put without owning the stock is a **bearish** bet.
::::

<!--FIG pp-put-example-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Long put, K=$80, premium P=$6. Break-even S_T = K - P = 74; maximum profit 80 - 6 = 74 if the stock goes to zero."><clipPath id="clip-pp-put-example-0"><rect x="46" y="10" width="504" height="208"/></clipPath><line class="grid" x1="46" x2="548" y1="197.6" y2="197.6"/><text x="41" y="201.6" text-anchor="end">-6</text><text x="41" y="189.4" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="144.6" y2="144.6"/><text x="41" y="148.6" text-anchor="end">20</text><line class="grid" x1="46" x2="548" y1="103.8" y2="103.8"/><text x="41" y="107.8" text-anchor="end">40</text><line class="grid" x1="46" x2="548" y1="63" y2="63"/><text x="41" y="67" text-anchor="end">60</text><line class="grid" x1="46" x2="548" y1="22.2" y2="22.2"/><text x="41" y="26.2" text-anchor="end">80</text><line class="axis" x1="46" x2="548" y1="185.4" y2="185.4"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="182.4" y2="188.4"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="129.7" x2="129.7" y1="182.4" y2="188.4"/><text x="129.7" y="231" text-anchor="middle">20</text><line class="axis" x1="213.3" x2="213.3" y1="182.4" y2="188.4"/><text x="213.3" y="231" text-anchor="middle">40</text><line class="axis" x1="297" x2="297" y1="182.4" y2="188.4"/><text x="297" y="231" text-anchor="middle">60</text><line class="axis" x1="355.6" x2="355.6" y1="182.4" y2="188.4"/><text x="355.6" y="231" text-anchor="middle">74</text><line class="axis" x1="380.7" x2="380.7" y1="182.4" y2="188.4"/><text x="380.7" y="231" text-anchor="middle">80</text><line class="axis" x1="464.3" x2="464.3" y1="182.4" y2="188.4"/><text x="464.3" y="231" text-anchor="middle">100</text><line class="axis" x1="548" x2="548" y1="182.4" y2="188.4"/><text x="548" y="231" text-anchor="middle">120</text><text x="548" y="246" text-anchor="end" font-size="11">Price at expiry S<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-pp-put-example-0)" class="s1" d="M46 22.2 L380.7 185.4 L548 185.4"/><path clip-path="url(#clip-pp-put-example-0)" class="s2 dash" d="M46 34.4 L380.7 197.6 L548 197.6"/><circle cx="355.6" cy="185.4" r="3.5" class="f2"/><text x="351.6" y="201.4" text-anchor="end" font-size="11">break-even 74</text><line class="s1" x1="330" x2="352" y1="18" y2="18"/><text x="357" y="22" font-size="11">Payoff</text><line class="s2 dash" x1="330" x2="352" y1="34" y2="34"/><text x="357" y="38" font-size="11">Profit (net payoff)</text></svg><figcaption>Long put, \(K=\$80\), premium \(P=\$6\). Break-even \(S_T = K - P = 74\); maximum profit \(80 - 6 = 74\) if the stock goes to zero.</figcaption></figure>
<!--/FIG-->

## Try it: the payoff builder

Pick a preset, or change strikes and prices, and move \(S_T\). The readout gives payoff, profit, break-even and moneyness. Check each number in this section against the widget. Then switch between the four basic positions and watch the mirror images appear.

<div data-widget="options-payoff-builder" data-preset="long-call" data-presets="long-call,long-put,short-call,short-put,empty" data-title="Payoff and profit of a single option"></div>

<div data-q="options-payoffs-profits-03"></div>

## Payoff diagrams versus forwards

A long forward at \(F_{0,T}\) pays \(S_T - F_{0,T}\): a straight line through \(F_{0,T}\) with slope +1, negative below \(F_{0,T}\). A long call is the same line with the negative part cut off. That missing downside is what the call premium buys. A short forward is a straight line with slope −1, and a long put is that line with its negative part cut off. Forwards are **linear** and options are **kinked**: this is why options can hedge one side of a risk only.

::: exam How this shows up
- "Fill in the payoff table / draw the payoff and profit diagram of …" — label both axes, the strike, the premium level and the break-even.
- Break-even questions: \(K + C\) for calls and \(K - P\) for puts. If an interest rate is given and the question asks for the exact break-even, use the **future value** of the premium (\(K + C(1+r)\)).
- T/F: "the payoff of a long option position can be negative" (false; the *profit* can be), "you should not exercise an in-the-money call if the payoff is below the premium" (false: the premium is sunk).
:::

::: recap
- **Payoff at expiry:** call \(\max(S_T-K,0)\), put \(\max(K-S_T,0)\); writers get the negatives.
- Four hockey sticks: long call (flat, then +1), long put (−1, then flat), and their mirror images for writers.
- **Moneyness:** a call is ITM if \(S > K\), a put if \(S < K\). Only ITM options are exercised at expiry.
- **Profit = payoff − premium** (buyer) or **payoff + premium** (writer); time value of the premium is ignored by convention (exact FV break-even: 110.05 vs 110).
- **Break-even:** call \(K + C\), put \(K - P\). The buyer's maximum loss is the premium; the call writer's loss is unlimited.
:::
