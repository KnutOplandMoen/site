---
title: 'Default Risk and Credit Ratings'
summary: 'Outside safe government bonds, promised payments may not be made: a defaultable bond is priced off its expected payoff, so its promised yield exceeds the return you should expect; ratings summarise default likelihood.'
slides: 'L6 s.43–47, s.49'
minutes: 15
---

::: motivation
A corporate bond "yielding 9%" next to a Treasury yielding 4% looks like free money. It is not. The 9% is what you
get **if the company pays as promised**. Fixed-income securities promise fixed payments at fixed times, but "aside from
U.S. (or other safe) government bonds, most other fixed-income securities (like corporate bonds) carry the risk of
failing to pay off as promised" (L6 s.44). Default rates on junk bonds reached about **11%** a year in the 1991
recession and about **10%** in 2009. This section shows how default risk enters bond prices and yields.
:::

::: definition Default (credit) risk
**Default risk** (or **credit risk**) is the risk that a debt issuer fails to make the promised payments of interest
or principal.
:::

## Pricing a bond that might not pay

The lecture uses a deliberately simple ("a bit extreme…") model. A 1-year zero-coupon bond promises $1. With
probability \(p\) the issuer pays the full $1; with probability \(1-p\) it defaults and you get **nothing**.

::: formula Price of a defaultable 1-year zero (L6 s.44)
\[ P = \frac{p \times \$1 + (1-p) \times \$0}{1+r} = \frac{p}{1+r}. \]
- \(p\): probability of being paid in full; \(1-p\): probability of default (zero recovery in this model).
- \(r\): the discount rate applied to the **expected** payoff. The slide does not pin it down; exam questions give it
  (in the simple version, the risk-free rate).
- Logic: price = PV of the **expected** cash flow, not of the promised one.
:::

### Promised yield vs. expected return

*Derived (not on the slides):* L6 s.44 gives only the pricing formula. The promised yield, the spread and the
implied default probability below each follow in one algebra step from that formula and the YTM of a zero
(\(y = 1/P - 1\)).

Bond markets quote the **yield to maturity** computed from the **promised** payments. For our bond:
\[ \text{promised yield} = \frac{\$1}{P} - 1 = \frac{1+r}{p} - 1 \;>\; r \quad (\text{if } p < 1). \]
The difference between the promised yield and the Treasury rate is the **yield spread** (or credit spread). In this
simple model it is entirely compensation for **expected default losses**. If you buy many such bonds, your
**expected** return is only \(r\): sometimes you get the promised yield, sometimes nothing.

:::: example From default probability to price, yield and spread (new)
The risk-free rate is 5%. A firm's 1-year zero-coupon bond promises $1,000. You estimate a 95% chance that it pays
in full and a 5% chance that it pays nothing. Price the bond and find its promised yield and spread.

::: solution
1. Expected payoff: \(0.95 \times 1{,}000 + 0.05 \times 0 = \$950\).
2. Price: \(P = 950/1.05 = \$904.76\).
3. Promised yield: \(1{,}000/904.76 - 1 = 10.53\%\).
4. Spread over Treasuries: \(10.53\% - 5\% = 5.53\) percentage points.
5. Expected return: \(950/904.76 - 1 = 5\%\), the same as the Treasury.

The headline 10.53% yield is **not** what you should expect to earn. It is what you earn in the good state. The
spread pays for the 5% chance of losing everything.
:::
::::

<div data-q="bond-risk-default-risk-02"></div>

<div data-q="bond-risk-default-risk-20"></div>

You can also run the formula backwards (again derived, not on the slides). If the market price is known, the
**implied** default probability is
\(1 - p = 1 - P(1+r)\). For example, a 1-year zero promising $1,000 that trades at $900 when \(r = 5\%\) implies
\(p = 900 \times 1.05/1{,}000 = 0.945\), so the market prices in a 5.5% default probability.

::: note Beyond the course
Real-world credit models add partial **recovery** (bondholders often recover part of the face value), multi-year
default probabilities and risk premia for bearing credit risk, which tends to be high exactly in recessions. The course
uses only the stylized \(p/(1+r)\) model and ratings. You will not be asked about recovery rates or hazard rates.
:::

## Credit ratings

Rating agencies (**Moody's, S&P and Fitch**) "provide indications of the statistical likelihood of default by each
issuer" (L6 s.45).

| Description | Moody's | S&P | Fitch | Category |
|---|---|---|---|---|
| Highest grade | Aaa | AAA | AAA | Investment grade |
| Very high grade | Aa1, Aa2, Aa3 | AA+, AA, AA− | AA+, AA, AA− | Investment grade |
| High grade | A | A | A | Investment grade |
| Good credit grade | Baa | BBB | BBB | Investment grade |
| Speculative | Ba | BB | BB | Speculative ("junk") |
| Very speculative | B | B | B | Speculative ("junk") |
| Substantial risk | Caa | CCC | CCC | Speculative ("junk") |

::: definition Investment grade vs. junk
- **Investment grade:** Aaa to **Baa** (Moody's), AAA to **BBB** (S&P, Fitch). The slide draws the line at the
  category level. Notches (+/− or 1–3, like the slide's Aa1–Aa3) belong to their category, so BBB− (Baa3) is still
  investment grade and BB+ (Ba1) is junk.
- **Speculative grade ("junk", high-yield):** **Ba and below** (Moody's), **BB and below** (S&P, Fitch).
:::

Lower ratings mean higher default probabilities, so lower prices and higher promised yields for the same promised
payments.

**Default rates over time (L6 s.47).** S&P's one-year global default rates, 1981–2023:
- **investment grade:** essentially zero every year (at most about 0.4%);
- **speculative grade:** spikes in recessions: about 11% (1991), 9.7% (2001), 9.9% (2009), 5.5% (2020), and about
  3.7% in 2023.

Default risk is **cyclical**. Junk bonds default exactly when the economy (and the rest of your portfolio) is doing
badly.

<div data-q="bond-risk-default-risk-06"></div>

## Putting the three risks together (L6 s.49)

| Risk | What can go wrong | Measured/managed by |
|---|---|---|
| Interest-rate risk | Rates rise ⇒ price falls before maturity | Duration; immunization |
| Inflation risk | Inflation erodes the real value of nominal payoffs | Real returns; TIPS; breakeven |
| Default risk | Issuer does not pay as promised | Ratings; yield spreads |

"Long-term bonds are subject to additional risks that are thought to increase the yields (and returns) investors
demand over and above short-term risk-free rates. This explains why the **expectations hypothesis** is only a starting
point, and doesn't always work empirically" (L6 s.49). In the previous chapter, the EH said long rates are averages
of expected future short rates. These risks add **premia** on top.

::: pitfall Common mistakes
- **Treating the promised yield as the expected return.** For a defaultable bond, YTM is computed from promised cash
  flows; the expected return is lower.
- **Discounting the promised $1 instead of the expected payoff** in \(P = p/(1+r)\).
- **Mixing up the rating cutoff.** Every BBB/Baa notch is investment grade; every BB/Ba notch is junk.
- **"Government bonds have no risk."** U.S. Treasuries are treated as default-free, but they still carry
  interest-rate and inflation risk.
:::

::: exam How this is tested
Default risk has not yet appeared as a computation on the past midterms, but it is listed among the bond
risks on the review slides (L8 s.26, s.31). Expect T/F or short questions: price with \(p/(1+r)\), promised yield vs.
expected return, investment-grade vs. junk cutoffs, and the "three risks" explanation of why long yields exceed
short ones.
:::

::: recap Key takeaways
- Default (credit) risk: the issuer may fail to pay interest or principal.
- Stylized pricing: \(P = [p\cdot \$1 + (1-p)\cdot 0]/(1+r)\), the PV of the **expected** payoff.
- Promised yield \(= 1/P - 1 > r\); the spread compensates for expected default. Expected return is lower than the
  promised yield.
- Investment grade: Aaa–Baa / AAA–BBB. Junk: Ba/BB and below. Junk default rates spike in recessions.
- Interest-rate, inflation and default risk explain why long yields exceed short rates (the EH is a starting point).
:::
