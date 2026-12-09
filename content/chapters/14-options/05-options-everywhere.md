---
title: 'Options Are Everywhere'
summary: 'Recognise option-like payoffs in corporate securities and everyday decisions: risky debt = safe bond − put, equity = call on the firm, prepayable mortgages, internships, and real options in projects.'
slides: 'L18 s.5–7; L20 s.43'
minutes: 16
---

::: motivation
Few managers trade options on an exchange. But almost every manager deals with option-like payoffs. Shareholders of a firm with debt hold a call on its assets. A lender holds a bond with a put written into it. A homeowner who can refinance holds a put on interest rates. A firm that can delay, expand or abandon a project holds a portfolio of **real options**. If you can recognise *what* the option is — the underlying, the strike, the maturity, who holds it — you can reason about who gains from risk, why flexibility is valuable, and when standard NPV gets it wrong (L20 s.43: "changes everything about how we view valuation, especially for young firms with growth opportunities").
:::

## Synthetic corporate debt: risky debt = safe bond − put

L18 s.5 poses a puzzle. You want the payoff of a company's bond (face value \(D\): the promised repayment of the debt; we keep \(F_{0,T}\) for forward prices), but you can only trade risk-free bonds and options on the firm's assets. What should you do?

Think about what a corporate bondholder receives at maturity. If the firm's assets \(V_T\) are worth more than \(D\), the bond is repaid in full: \(D\). If \(V_T < D\), the firm defaults and the bondholders take the assets (the collateral): \(V_T\). So the risky-debt payoff is \(\min(V_T, D)\): a 45° line up to \(D\), then flat.

Now stack (L18 s.5 recipe):

<!--FIG oe-risky-debt-->
<figure class="fig"><div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:8px"><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700;visibility:hidden" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Safe bond, face D = 100"><clipPath id="clip-oe-risky-debt-0"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Safe bond, face D = 100</text><line class="grid" x1="46" x2="208" y1="169.2" y2="169.2"/><text x="41" y="173.2" text-anchor="end">-100</text><text x="41" y="105" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="32.8" y2="32.8"/><text x="41" y="36.8" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="101" y2="101"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="98" y2="104"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">firm value V<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-oe-risky-debt-0)" class="s1" d="M46 32.8 L208 32.8"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">+</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Sell a put, K = D = 100"><clipPath id="clip-oe-risky-debt-1"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Sell a put, K = D = 100</text><line class="grid" x1="46" x2="208" y1="169.2" y2="169.2"/><text x="41" y="173.2" text-anchor="end">-100</text><text x="41" y="105" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="32.8" y2="32.8"/><text x="41" y="36.8" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="101" y2="101"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="98" y2="104"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">firm value V<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-oe-risky-debt-1)" class="s1" d="M46 169.2 L127 101 L208 101"/></svg></div><div style="display:flex;align-items:center;flex:1 1 180px;max-width:300px;min-width:0"><span style="flex:0 0 1.1em;text-align:center;font-size:1.35rem;font-weight:700" aria-hidden="true">=</span><svg viewBox="0 0 220 210" width="100%" style="flex:1 1 auto;min-width:0;max-width:280px;margin:0" role="img" aria-label="Risky debt"><clipPath id="clip-oe-risky-debt-2"><rect x="46" y="24" width="164" height="154"/></clipPath><text x="110" y="15" text-anchor="middle" font-weight="600">Risky debt</text><line class="grid" x1="46" x2="208" y1="169.2" y2="169.2"/><text x="41" y="173.2" text-anchor="end">-100</text><text x="41" y="105" text-anchor="end">0</text><line class="grid" x1="46" x2="208" y1="32.8" y2="32.8"/><text x="41" y="36.8" text-anchor="end">100</text><line class="axis" x1="46" x2="208" y1="101" y2="101"/><line class="axis" x1="46" x2="46" y1="26" y2="176"/><line class="axis" x1="127" x2="127" y1="98" y2="104"/><text x="127" y="191" text-anchor="middle">100</text><text x="208" y="206" text-anchor="end" font-size="11">firm value V<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-oe-risky-debt-2)" class="s1" d="M46 101 L127 32.8 L208 32.8"/><text x="204.8" y="53.3" text-anchor="end" font-size="11">min(V<tspan baseline-shift="sub" font-size="9">T</tspan>, 100)</text></svg></div></div><figcaption>Synthetic corporate debt (L18 s.5): safe bond + short put with strike equal to the face value. Flat + up = up below 100 (default: lenders get the firm's assets); flat + flat = flat above.</figcaption></figure>
<!--/FIG-->

- **Start with a safe bond**, face \(D\): flat at \(D\).
- **Sell a put** on the firm's assets with strike \(K = D\): to the left of \(D\) it slopes *up* from \(-D\) to 0 (you must buy assets worth \(V_T\) for \(D\)).
- **Flat + up = up** below \(D\); **flat + flat = flat** above \(D\). That is exactly the risky-debt payoff.

::: formula Risky debt
\[ \min(V_T, D) = D - \max(D - V_T,\ 0) \]
Risky debt = safe bond (face \(D\)) **minus** a put on the firm's assets with strike \(D\). The put is the lenders' exposure to default, given to the shareholders. That is why risky debt is cheaper (higher yield) than safe debt.
:::

## Equity is a call on the firm's assets

What do shareholders get? Everything left after repaying the debt, and, thanks to **limited liability**, never less than zero:

\[ \text{Equity payoff} = \max(V_T - D,\ 0) \]

That is a **call** on the firm's assets with strike equal to the face value of the debt (L20 s.43). Debt and equity together always add up to the firm: \(\min(V_T, D) + \max(V_T - D, 0) = V_T\).

<!--FIG oe-debt-equity-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Splitting the firm between lenders (face value 100) and shareholders. Equity is a call on the firm's assets with strike = face value of debt; debt is a safe bond minus a put. Together they always add up to V_T."><clipPath id="clip-oe-debt-equity-0"><rect x="46" y="10" width="504" height="208"/></clipPath><text x="41" y="220" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="165" y2="165"/><text x="41" y="169" text-anchor="end">50</text><line class="grid" x1="46" x2="548" y1="114" y2="114"/><text x="41" y="118" text-anchor="end">100</text><line class="grid" x1="46" x2="548" y1="63" y2="63"/><text x="41" y="67" text-anchor="end">150</text><line class="grid" x1="46" x2="548" y1="12" y2="12"/><text x="41" y="16" text-anchor="end">200</text><line class="axis" x1="46" x2="548" y1="216" y2="216"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="213" y2="219"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="171.5" x2="171.5" y1="213" y2="219"/><text x="171.5" y="231" text-anchor="middle">50</text><line class="axis" x1="297" x2="297" y1="213" y2="219"/><text x="297" y="231" text-anchor="middle">D = 100</text><line class="axis" x1="422.5" x2="422.5" y1="213" y2="219"/><text x="422.5" y="231" text-anchor="middle">150</text><line class="axis" x1="548" x2="548" y1="213" y2="219"/><text x="548" y="231" text-anchor="middle">200</text><text x="548" y="246" text-anchor="end" font-size="11">firm value at debt maturity V<tspan baseline-shift="sub" font-size="9">T</tspan></text><path clip-path="url(#clip-oe-debt-equity-0)" class="muted" d="M46 216 L548 12"/><path clip-path="url(#clip-oe-debt-equity-0)" class="s3" d="M46 216 L297 114 L548 114"/><path clip-path="url(#clip-oe-debt-equity-0)" class="s1" d="M46 216 L297 216 L548 114"/><line class="muted" x1="56" x2="78" y1="18" y2="18"/><text x="83" y="22" font-size="11">Firm assets V<tspan baseline-shift="sub" font-size="9">T</tspan></text><line class="s3" x1="56" x2="78" y1="34" y2="34"/><text x="83" y="38" font-size="11">Debt: min(V<tspan baseline-shift="sub" font-size="9">T</tspan>, 100) = bond − put</text><line class="s1" x1="56" x2="78" y1="50" y2="50"/><text x="83" y="54" font-size="11">Equity: max(V<tspan baseline-shift="sub" font-size="9">T</tspan> − 100, 0) = call</text></svg><figcaption>Splitting the firm between lenders (face value 100) and shareholders. Equity is a call on the firm's assets with strike = face value of debt; debt is a safe bond minus a put. Together they always add up to \(V_T\).</figcaption></figure>
<!--/FIG-->

:::: example Who gets what?
A firm has zero-coupon debt with face value \$100M due next year. Its assets next year will be worth \$60M, \$100M or \$170M. Compute the payoff to debt and equity in each state and verify the call/put decomposition.

::: solution
| \(V_T\) | Debt \(\min(V_T, 100)\) | Equity \(\max(V_T - 100, 0)\) | Safe bond | Short put \(-\max(100 - V_T, 0)\) | Bond + short put |
|---:|---:|---:|---:|---:|---:|
| 60 | 60 | 0 | 100 | −40 | 60 |
| 100 | 100 | 0 | 100 | 0 | 100 |
| 170 | 100 | 70 | 100 | 0 | 100 |

Debt + equity = 60, 100, 170 = \(V_T\) in every state. In the \$60M state the put is exercised: the lenders "buy" assets worth 60 for 100, losing 40 relative to a safe bond. The shareholders walk away with 0 instead of owing 40. Limited liability **is** the put.
::::

::: intuition Why shareholders of a distressed firm may love risk
A call is worth more when the underlying is more volatile: the upside is unlimited and the downside is floored at zero (see [Black–Scholes inputs](/ch/option-pricing/black-scholes/)). So equity holders of a firm near default gain from riskier projects, even negative-NPV ones, at the lenders' expense. This is the "gambling for resurrection" problem from [costs of financial distress](/ch/capital-structure/distress-tradeoff/).
:::

**Convertible debt** carries an embedded option: the holder may swap the bond for shares. It is a bond plus a call on the firm's equity (L20 s.43). Start-up term sheets are full of these features (conversion rights, liquidation preferences; see [Convertibles and covenants](/ch/startups/convertibles-covenants/)). So are the "penny warrants" in the [Buffett case](/ch/cases/buffett/): calls with a strike of \$0.01.

<div data-q="options-options-everywhere-01"></div>

## Everyday options (L18 s.6–7)

The lecture fills a table for two familiar decisions. Use it as a template: for any option-like situation, identify the six items.

| | Prepayable mortgage | Summer internship |
|---|---|---|
| **Underlying** | interest rates (equivalently, the value of the loan) | value of the full-time job (quality, fit, earnings) |
| **Payoff shape** | gain from refinancing when rates fall below your rate; 0 above | career benefit when the offer beats your next-best job; 0 below |
| **Maturity** | length of the mortgage | end of the summer (early fall) |
| **Option price** | a higher mortgage rate than on a loan you cannot prepay | your summer: the other internships you give up and what you would have learned |
| **Option type** | **American put on interest rates** (the homeowner holds a callable loan, like a firm with callable bonds) | **European call**: the right to accept a full-time offer (if one comes) |
| **Strike price** | initial interest rate (net of refinancing costs) | next-best job prospect |

<!--FIG oe-mortgage-->
<figure class="fig"><svg viewBox="0 0 560 250" width="100%" style="max-width:560px" role="img" aria-label="Prepayable mortgage = American put on interest rates (L18 s.6–7). If rates fall below your loan rate you refinance (exercise); if they rise you keep the cheap loan (let the option lapse). Gain shown in percentage points of rate saved per year (stylized)."><clipPath id="clip-oe-mortgage-0"><rect x="46" y="10" width="504" height="208"/></clipPath><text x="41" y="208" text-anchor="end">0</text><line class="grid" x1="46" x2="548" y1="156" y2="156"/><text x="41" y="160" text-anchor="end">2</text><line class="grid" x1="46" x2="548" y1="108" y2="108"/><text x="41" y="112" text-anchor="end">4</text><line class="grid" x1="46" x2="548" y1="60" y2="60"/><text x="41" y="64" text-anchor="end">6</text><line class="axis" x1="46" x2="548" y1="204" y2="204"/><line class="axis" x1="46" x2="46" y1="12" y2="216"/><line class="axis" x1="46" x2="46" y1="201" y2="207"/><text x="46" y="231" text-anchor="middle">0</text><line class="axis" x1="129.7" x2="129.7" y1="201" y2="207"/><text x="129.7" y="231" text-anchor="middle">2</text><line class="axis" x1="213.3" x2="213.3" y1="201" y2="207"/><text x="213.3" y="231" text-anchor="middle">4</text><line class="axis" x1="297" x2="297" y1="201" y2="207"/><text x="297" y="231" text-anchor="middle">6%</text><line class="axis" x1="380.7" x2="380.7" y1="201" y2="207"/><text x="380.7" y="231" text-anchor="middle">8</text><line class="axis" x1="464.3" x2="464.3" y1="201" y2="207"/><text x="464.3" y="231" text-anchor="middle">10</text><line class="axis" x1="548" x2="548" y1="201" y2="207"/><text x="548" y="231" text-anchor="middle">12</text><text x="548" y="246" text-anchor="end" font-size="11">mortgage rate at the time you can refinance (%)</text><text x="50" y="20" font-size="11">gain from prepaying</text><path clip-path="url(#clip-oe-mortgage-0)" class="s1" d="M46 60 L297 204 L548 204"/><text x="309.6" y="175.2" text-anchor="start" font-size="11">strike: your rate (net of refinancing costs)</text></svg><figcaption>Prepayable mortgage = American put on interest rates (L18 s.6–7). If rates fall below your loan rate you refinance (exercise); if they rise you keep the cheap loan (let the option lapse). Gain shown in percentage points of rate saved per year (stylized).</figcaption></figure>
<!--/FIG-->

Why a *put* for the mortgage? The payoff rises as **rates fall**, just as a put pays more as the underlying falls. Why *American*? You can refinance at any time. Equivalently, in terms of the loan's value, the borrower can buy the loan back at par whenever it is worth more than par: a call on the loan. The lender knows this and charges a higher rate: the option premium.

<!--FIG oe-internship-->
<figure class="fig"><svg viewBox="0 0 560 200" width="100%" style="max-width:560px" role="img" aria-label="A summer internship = European call: at the end of the summer you may accept a full-time offer (if one comes). You exercise only if it beats your next-best prospect (the strike)."><clipPath id="clip-oe-internship-0"><rect x="46" y="10" width="504" height="158"/></clipPath><text x="41" y="159" text-anchor="end">0</text><line class="axis" x1="46" x2="548" y1="155" y2="155"/><line class="axis" x1="46" x2="46" y1="12" y2="166"/><line class="axis" x1="246.8" x2="246.8" y1="152" y2="158"/><text x="246.8" y="181" text-anchor="middle">next best job</text><text x="548" y="196" text-anchor="end" font-size="11">value of the full-time offer</text><text x="50" y="20" font-size="11">career benefit</text><path clip-path="url(#clip-oe-internship-0)" class="s1" d="M46 155 L246.8 155 L548 23"/></svg><figcaption>A summer internship = European call: at the end of the summer you may accept a full-time offer (if one comes). You exercise only if it beats your next-best prospect (the strike).</figcaption></figure>
<!--/FIG-->

Why a *European call* for the internship? At one date, the end of the summer, you can accept the offer. You exercise only if the job is worth more than your next-best alternative (the strike). The premium is what you give up to be there.

<div data-q="options-options-everywhere-02"></div>

## Real options: flexibility has value

"A firm's ability to make strategic decisions after learning more information is like holding an option, a **real option**" (L20 s.43). The four classic ones:

| Real option | Option type (intuition) | Underlying | Strike |
|---|---|---|---|
| **Option to wait** before investing | call (invest later only if it still looks good) | value of the project | investment cost |
| **Option to make follow-on investments** (expand) | call | value of the follow-on project | its investment cost |
| **Option to abandon** a project | put (sell / stop and recover salvage value) | value of continuing | salvage / liquidation value |
| **Option to vary output or production methods** | portfolio of calls/puts (switch when it pays) | relative value of the alternatives | cost of switching |

Mapping: **value of the (new or continuing) project → underlying price; investment or opportunity cost → strike** (L20 s.43).

:::: example A pilot plant with a follow-on option (an illustration of asymmetry, not a valuation method)
A biotech firm can build a pilot plant for \$10M. On its own the pilot has NPV −\$2M. If the product succeeds (probability 40%), the firm can then build a full plant: investment \$50M for a project worth \$80M at that time. If it fails, the firm simply does not build. Ignoring discounting (all values in the same-date dollars, for illustration), compare the pilot's static NPV with the expected payoff of the follow-on option. Does the option matter for the decision?

::: solution
A static NPV that ignores the follow-on decision gives −\$2M: reject.

But the pilot buys a **call**: the right, not the obligation, to invest \$50M (strike) in a project worth \(V\) (underlying).
- Success (40%): exercise, payoff \(\max(80 - 50, 0) = 30\).
- Failure (60%): the full project would be worth less than \$50M, so do not exercise: payoff 0.

**Expected payoff** of the option \(= 0.4 \times 30 = \$12\)M. This is an expected payoff, **not the option's value**: the course values options by replication, without probabilities (L18 s.21, s.38). Still, the comparison makes the point: a call whose expected payoff (\$12M) dwarfs the pilot's static NPV (−\$2M) can easily turn the decision into **build the pilot**. The flexibility to walk away after learning is what creates the value. With an *obligation* to build the full plant, the bad state would be a loss, not 0.

To put a proper **value** on the option you would replicate it with the [binomial model](/ch/option-pricing/real-options/) of the next chapter. That is how a numerical real-option question is solved on the exam, never by averaging payoffs with probabilities.
::::

::: intuition Two lessons from real options
1. **Flexibility has value**: an NPV that assumes you must follow a fixed plan undervalues projects with options to wait, expand or abandon. This matters most for young firms whose value is mostly growth opportunities.
2. **Uncertainty can raise value.** Options are worth more when the underlying is more volatile, because you keep the upside and walk away from the downside. For a project with real options, more uncertainty can make it *more* valuable, which is the opposite of the usual "risk is bad" intuition. Valuation methods are covered in [Real options](/ch/option-pricing/real-options/).
:::

::: case Options inside start-up financing
Staging venture capital gives the VC the **right to abandon** as information arrives (an option to abandon), and gives the entrepreneur the **option to add new investors** later at higher valuations. See [Term sheets and staging](/ch/startups/term-sheet-staging/).
:::

<div data-q="options-options-everywhere-03"></div>

::: pitfall Common mistakes
- Saying "debt = bond + put". The lenders have **written** the put: risky debt = safe bond **−** put.
- Calling the prepayable mortgage a call on interest rates. The gain comes when rates **fall**, so it is a put on rates (equivalently, a call on the loan's value).
- Forgetting who holds the option: in a mortgage, the **borrower**; in callable bonds, the **issuing firm**; in risky debt, the **shareholders** (limited liability).
- Treating flexibility as free: the option is paid for (a higher mortgage rate, a pilot plant's negative NPV, an internship summer).
:::

::: exam How this shows up
Expect identification questions: "what type of option is…, what is the underlying, the strike, the maturity, who holds it?"; "risky debt can be replicated by…"; "equity is like a … on …"; T/F such as "higher volatility of firm assets benefits bondholders" (false: it raises the value of the shareholders' call and of the put the lenders wrote). Numerical real-option questions use the binomial logic of the next chapter.
:::

::: recap
- **Risky debt = safe bond − put** on firm assets with strike = face value: \(\min(V_T, D) = D - \max(D - V_T, 0)\).
- **Equity = call** on firm assets with strike = face value of debt: \(\max(V_T - D, 0)\). Limited liability is a put held by shareholders.
- Convertible debt = bond + call. Callable bonds and prepayable mortgages give the **issuer/borrower** an option.
- Prepayable mortgage = **American put on interest rates** (strike: your rate net of refinancing costs). Internship = **European call** on the full-time offer (strike: next-best job).
- **Real options** (wait, expand, abandon, vary output): project value ↔ underlying, investment ↔ strike. Flexibility has value, and more uncertainty raises option value.
:::
