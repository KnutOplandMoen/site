---
title: 'Real Options: Valuing Managerial Flexibility'
summary: 'The right to wait, expand, abandon or switch is an option on a real project; ignoring it understates value, and uncertainty makes it more valuable.'
slides: 'L20 s.43; L18 s.5–7, s.50'
minutes: 18
---

::: motivation Why "NPV < 0" is not always "reject"
The NPV rule from the capital-budgeting chapters compares the present value of a project's cash flows with its cost
*today*, as if the decision were now-or-never and the plan could never change. Real managers have more freedom: they
can delay a launch until demand is clearer, start with a pilot and scale up only if it works, or shut down a plant that
loses money. The lecture's final message on options (L20 s.43): a firm's ability to make strategic decisions **after
learning more information** is like holding an option — a **real option** — and "flexibility has value". Ignoring it
"changes everything about how we view valuation, especially for young firms with growth opportunities".
:::

## Options on real assets

::: definition Real option
A **real option** is the right, but not the obligation, to take a business decision (invest, expand, abandon, switch)
in the future, after uncertainty about the project has been partly resolved. The underlying asset is a real project
rather than a traded security.
:::

The lecture lists four kinds (L20 s.43):

| Real option | What you can do | Option analogue |
|---|---|---|
| **Option to wait** (timing) | delay investing until you know more | call on the project; strike = investment cost |
| **Option to make follow-on investments** (expand, growth) | invest more if the first stage succeeds | call on the follow-on project; strike = follow-on investment |
| **Option to abandon** | stop the project and recover a salvage/resale value | put on the project; strike = salvage value |
| **Option to vary output or production methods** | scale up/down, switch inputs or technology | portfolio of calls and puts |

The translation into option language (L20 s.43):

- **underlying asset price** ↔ value of the (new or continuing) project — the PV of its cash flows;
- **strike price** ↔ the investment required (or the opportunity cost you give up, e.g. a salvage value);
- **maturity** ↔ how long the opportunity stays open;
- **volatility** ↔ uncertainty about the project's value.

You already met everyday real options in the [options chapter](/ch/options/options-everywhere/): an internship is a
European call on a full-time offer (strike = your next-best job), and a prepayable mortgage contains an American option
to refinance. Venture capitalists stage their investments to keep the option to abandon
([start-ups chapter](/ch/startups/term-sheet-staging/)).

## Why flexibility has value — and why uncertainty helps

An option lets you take the good outcomes and walk away from the bad ones. Static NPV assumes you are committed to the
plan in every state; with an option you commit only in the states where it pays. When the option is an **add-on** to
a project you would otherwise take as planned (the right to expand it later, or to abandon it), the value of the
project with flexibility is

> **value with flexibility = static NPV + option value**,

which is never below the static NPV. (This bookkeeping, and the option-to-wait caveat below, is this site's framing
of L20 s.43's "flexibility has value", not a formula from the slides.)

::: pitfall The option to wait is different
For the **option to wait**, the call *is* the whole investment opportunity: it is the right to pay the investment cost
later and receive the project. Its value is already the value with flexibility; do **not** add the static NPV to it.
Compare it with the static NPV of investing now: the difference is what the flexibility adds. (Worked example below.)
:::

And exactly as for financial options (L18 s.50), **more uncertainty makes the real option more valuable**: if the
market turns out terrible you do not invest (or you abandon), so the bad tail is cut off, while a great market is
fully exploited. This is why option value is concentrated in risky, young, growth businesses — R&D, biotech, new
technologies — where a DCF with only the "expected" scenario misses most of the value.

## Valuing a real option with the binomial toolkit

The slides treat real options conceptually, but you can value simple ones with the one-period binomial model you
already know. The one extra assumption: there is a traded asset (or portfolio) whose value moves exactly like the
project's value, so the project value can play the role of the stock in the replication argument. (In practice this is
an approximation; the logic is what matters.)

:::: example The option to wait
A firm can build a plant for \(I = \$105\)M. If built today, the plant's future cash flows are worth \(V_0 = \$100\)M.
Static NPV \(= 100 - 105 = -\$5\)M: reject? But the firm can also wait one year. By then demand will be known, and the
value of the plant's cash flows will be either \$150M (strong demand) or \$60M (weak demand). The investment cost stays
at \$105M and the risk-free rate is 5%. Assume waiting does not cost any cash flows. What is the opportunity worth?

::: solution Show the solution
Waiting is a **call** on the project with strike \$105M expiring in one year. Payoffs next year:
strong demand \(\max(150 - 105, 0) = 45\); weak demand \(\max(60 - 105, 0) = 0\) — you simply don't build.

Replicate with \(a\) units of "project value" and \(b\) of the bond:
\[ a = \frac{45 - 0}{150 - 60} = 0.5 \]
\[ b = \frac{0 - 0.5 \times 60}{1.05} = -28.57. \]
Value \(= 0.5 \times 100 - 28.57 = \$21.43\)M.

So the opportunity is worth \$21.43M if the firm keeps the flexibility, versus \(-\$5\)M if it commits today. **Wait**,
and build only if demand is strong. Investing now would "kill" an option worth \$21.43M to collect an NPV of −\$5M.

Here the call is the whole investment opportunity, so \$21.43M is already the value with flexibility (not
\(-5 + 21.43 = 16.43\)). Measured against investing now, the flexibility adds \(21.43 - (-5) = \$26.43\)M.
:::
::::

<figure class="fig">
<svg viewBox="0 0 440 215" width="100%" style="max-width:560px" role="img" aria-label="Option to wait as a binomial tree">
  <text x="6" y="22" style="font-size:15px">Today: V₀ = 100, I = 105</text>
  <text x="6" y="98" style="font-size:15px">invest now:</text><text x="6" y="117" style="font-size:15px">NPV = −5</text>
  <text x="6" y="150" style="font-size:15px;font-weight:700">wait: 21.43</text>
  <line class="s1" x1="130" y1="112" x2="230" y2="58"/><line class="s1" x1="130" y1="112" x2="230" y2="166"/>
  <circle class="f1" cx="130" cy="112" r="5"/>
  <text x="238" y="52" style="font-size:15px">Strong: V = 150</text><text x="238" y="71" style="font-size:15px">build: 45</text>
  <text x="238" y="162" style="font-size:15px">Weak: V = 60</text><text x="238" y="181" style="font-size:15px">don't build: 0</text>
  <text x="220" y="210" text-anchor="middle" style="font-size:13px">one year later, r = 5%</text>
</svg>
<figcaption>The option to wait is a call on the project value with strike equal to the investment cost. Its value comes from being able to skip the investment in the bad state.</figcaption>
</figure>

<div data-q="option-pricing-real-options-01"></div>

:::: example More uncertainty, more option value
Same plant, but demand is more uncertain: next year the plant is worth \$170M or \$40M (still \$100M today).

::: solution Show the solution
Call payoffs: \(170 - 105 = 65\) or 0. \(a = 65/130 = 0.5\), \(b = -0.5 \times 40/1.05 = -19.05\).
Value \(= 50 - 19.05 = \$30.95\)M > \$21.43M. The worse bad state does not hurt (you don't build anyway); the better good
state helps. Static NPV is still −\$5M — the DCF does not see the difference at all.
:::
::::

:::: example The option to expand (follow-on investment)
A pilot project costs more than it is worth: static NPV \(= -\$3\)M. But if the pilot is undertaken, the firm gets the
right (not the obligation) to launch a full-scale Phase 2 next year at a cost of \$120M. Phase 2's cash flows are worth
\$100M today and will be worth \$160M or \$70M next year. \(r = 5\%\). Should the firm do the pilot?

::: solution Show the solution
The follow-on opportunity is a call on Phase 2 with strike \$120M: payoffs \(\max(160 - 120, 0) = 40\) or 0.
\(a = 40/90 = 0.4444\), \(b = -0.4444 \times 70/1.05 = -29.63\). Value \(= 44.44 - 29.63 = \$14.81\)M.

Value of the pilot including the option \(= -3 + 14.81 = +\$11.81\)M: **do the pilot**. Note that Phase 2 on its own has a
static NPV of \(100 - 120/1.05 = -\$14.3\)M if one committed to it today; the value lies entirely in the flexibility.
:::
::::

:::: example The option to abandon
A project costs \$104M today and its cash flows are worth \$100M (static NPV \(= -\$4\)M). Next year the project will
be worth \$140M or \$70M. At that point the firm can abandon it and sell the equipment for \$90M. \(r = 5\%\).

::: solution Show the solution
Abandonment is a **put** on the project with strike \$90M: payoffs \(\max(90 - 140, 0) = 0\) or \(\max(90 - 70, 0) = 20\).
\(a = (0 - 20)/(140 - 70) = -0.2857\), \(b = (0 + 0.2857 \times 140)/1.05 = 38.10\).
Put value \(= -0.2857 \times 100 + 38.10 = \$9.52\)M.

Project value with the abandonment option \(= -4 + 9.52 = +\$5.52\)M: accept. The resale market is insurance against a
bad outcome — like the protective put of the previous chapter.
:::
::::

<div data-q="option-pricing-real-options-02"></div>

## Securities as options on the firm

The same lens applies to the firm's own securities (L20 s.43, L18 s.5):

- **Equity is a call on the firm's assets** with strike equal to the face value of the debt, \(D\): at maturity shareholders
  receive \(\max(V - D, 0)\) — they repay the debt only if the assets are worth more than \(D\) (limited liability).
- **Risky debt = safe bond − put**: debtholders receive \(\min(V, D) = D - \max(D - V, 0)\).
- **Convertible debt** has an embedded call (the right to convert into shares); **warrants** — such as the "penny
  warrants" in the [Buffett case](/ch/cases/buffett/) — are calls issued by the firm.

:::: example Equity as a call (new)
A firm's assets are worth \$100M today and will be worth \$150M or \$50M in one year, when a zero-coupon debt with face
value \$80M matures. \(r = 5\%\). Value the equity and the debt.

::: solution Show the solution
Equity pays \(\max(V - 80, 0)\): 70 or 0. \(a = 70/100 = 0.7\), \(b = -0.7 \times 50/1.05 = -33.33\);
\(E = 70 - 33.33 = \$36.67\)M. Debt \(= 100 - 36.67 = \$63.33\)M, versus \(80/1.05 = \$76.19\)M if it were safe: the
\$12.86M difference is the value of the put that shareholders hold (the right to default).

Because equity is a call, shareholders of a levered firm **gain from higher asset volatility** — the risk-shifting
incentive behind the costs of financial distress in the [capital structure chapter](/ch/capital-structure/distress-tradeoff/).
:::
::::

<div data-q="option-pricing-real-options-03"></div>

::: pitfall Common mistakes
- **Treating a negative static NPV as final.** If the project carries options (to wait, expand, abandon), value them.
- **Killing an option.** Investing today when you could wait gives up the option; the true cost of investing now
  includes the option value you destroy.
- **Double-counting with the option to wait.** The call on the project already is the value of the opportunity
  (\$21.43M in the example). Writing "−5 + 21.43 = 16.43" adds the static NPV twice. The "static NPV + option value"
  formula is for add-on options such as expansion and abandonment.
- **Using the wrong option type.** Waiting and expanding are **calls** (strike = investment); abandonment is a **put**
  (strike = salvage value).
- **Thinking uncertainty lowers the value of flexibility.** It raises it — the bad states are cut off.
- **Option value as an excuse.** The lecture's closing advice: "Give yourself option value… but don't use it as a
  crutch to avoid making tough calls." Waiting also has costs (lost cash flows, competitors moving first).
:::

::: exam How this is tested
The slides cover real options conceptually, so expect identification and reasoning: name the type of real option in a
scenario, identify the underlying and the strike, say whether flexibility raises or lowers project value and how
uncertainty affects it, and explain why equity is a call on the firm. A numerical question would most plausibly use a
one-period binomial tree on the project value, exactly as in the examples above.
:::

::: recap Key takeaways
- A real option is a right to adjust a real investment after learning more: wait, expand, abandon, vary output.
- Underlying = value of the project; strike = investment cost (calls) or salvage value (puts).
- Add-on options (expand, abandon): value with flexibility = static NPV + option value ≥ static NPV. Option to wait:
  the call value itself is the value of the opportunity; compare it with the NPV of investing now.
- More uncertainty ⇒ more option value.
- Simple real options can be valued with one-period binomial replication on the project value.
- Equity is a call on the firm's assets; risky debt = safe debt − put; convertibles and warrants embed calls.
:::
