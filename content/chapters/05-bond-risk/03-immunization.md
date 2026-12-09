---
title: 'Duration Matching (Immunization)'
summary: 'To protect a firm from interest-rate moves, make assets and liabilities equally sensitive: set the dollar duration of assets equal to that of liabilities, then rebalance as rates and time move.'
slides: 'L6 s.27–34; L8 s.37; L20 s.17'
minutes: 25
---

::: motivation
On March 10, 2023, **Silicon Valley Bank** failed, one of the largest bank failures in U.S. history. SVB was not
brought down by bad loans. Its liabilities were **short-duration deposits** that customers could withdraw at any time,
and it had invested heavily in **long-duration** Treasury and mortgage securities, such as 10-year notes. When interest
rates rose sharply in 2022, those securities lost tens of billions in value (L6 s.27–28). The losses ate through the
bank's equity, depositors ran, and the bank collapsed. The cause was a **duration mismatch**. This section shows how
to measure the mismatch and how to eliminate it.
:::

## Assets, liabilities and interest-rate risk

Many organisations hold a portfolio of financial assets to pay for planned future outlays, their **liabilities**
(L6 s.29):

- a defined-benefit pension fund owes payments to retirees for decades;
- a biotech firm has committed to pay for clinical trials over the next few years;
- a firm builds a large, multi-stage infrastructure project.

When interest rates change, the **PV of the liabilities changes too**. What matters is not whether the assets alone
are risky, but whether assets and liabilities **move together**. Managing this jointly is called **asset–liability
management (ALM)**.

::: case The savings & loan crisis (L6 s.29)
U.S. savings & loans (S&Ls) in the 1970s–80s funded long-term, fixed-rate **mortgages** (long-duration assets) with
**deposits** (short-duration liabilities). Their business model was "**3-6-3**": borrow at 3%, lend at 6%, leave work
by 3 pm. When rates rose dramatically in the early 1980s, they still earned 6% on old mortgages but had to
pay around 10% to keep their deposits. The result was the failure of **747 S&Ls** in the 1980s and early 1990s. SVB
repeated the same mistake forty years later.
:::

## The immunization condition

From the previous section, a small parallel shift \(\Delta y\) changes values by
\[ \Delta P^{A} \approx -\frac{D^{A}}{1+y}\,\Delta y \times P^{A}, \qquad
   \Delta P^{L} \approx -\frac{D^{L}}{1+y}\,\Delta y \times P^{L}. \]
Read each side as: (how much value changes **per dollar**) × (**how many dollars**). The firm's **surplus** (its
equity in the assets) is \(S = P^{A} - P^{L}\), so
\[ \Delta S \approx -\frac{\Delta y}{1+y}\,\big(D^{A}P^{A} - D^{L}P^{L}\big). \]
The surplus is protected from small rate moves exactly when the bracket is zero.

::: formula Duration matching / immunization (L6 s.30; L8 s.37)
\[ D^{A}\,P^{A} = D^{L}\,P^{L} \quad\Longrightarrow\quad \Delta P^{A} \approx \Delta P^{L}. \]
- \(P^{A}\), \(P^{L}\): market value (PV) of assets and liabilities; \(D^{A}\), \(D^{L}\): their durations.
- In the usual case \(P^{A} = P^{L}\) (fully funded), this is simply \(D^{A} = D^{L}\).
- \(P^{A}\), \(P^{L}\) and \(D^{L}\) are usually outside the manager's control. **\(D^{A}\) is the lever**: choose what
  to invest in.
:::

::: intuition A non-immunized portfolio is a bet (L8 s.37)
With \(P^{A} = P^{L}\):
- \(D^{A} > D^{L}\) (assets longer than liabilities, like **SVB** and the **S&Ls**): you lose if rates **rise**. This
  is a bet that rates stay put or fall.
- \(D^{A} < D^{L}\) (assets shorter than liabilities, like **GM's pension** or a pension fund in T-bills): you lose if
  rates **fall**, because liabilities gain more value than assets.
- \(D^{A} = D^{L}\): small moves in either direction leave the surplus unchanged. You are **immunized**.
:::

<div data-q="bond-risk-immunization-05"></div>

:::: example A bank's duration gap (new, SVB-style)
A bank holds $1,000M of securities with duration 6 years, funded by $900M of deposits with duration 1 year (and $100M
of equity). The flat yield is 4%. Rates rise by 2 percentage points. Estimate the change in the bank's equity.

::: solution
\[ \Delta P^{A} \approx -\frac{6}{1.04} \times 0.02 \times 1{,}000 = -\$115.4\text{M}, \qquad
   \Delta P^{L} \approx -\frac{1}{1.04} \times 0.02 \times 900 = -\$17.3\text{M}. \]
\[ \Delta \text{Equity} = \Delta P^{A} - \Delta P^{L} \approx -115.4 - (-17.3) = -\$98.1\text{M}. \]
A 2-point rise wipes out about **98%** of the bank's $100M equity. The bank is close to insolvent, though no borrower
defaulted. To be immunized, it would need \(D^{A} \times 1{,}000 = 1 \times 900\), i.e. \(D^{A} = 0.9\) years.
:::
::::

## Hitting a target duration with two bonds

In practice you choose a mix of a **short** and a **long** bond. Portfolio duration is the value-weighted average, so
with weight \(w\) in the long bond:
\[ w\,D_{long} + (1-w)\,D_{short} = D^{*} \quad\Longrightarrow\quad
   w = \frac{D^{*} - D_{short}}{D_{long} - D_{short}} . \]
The target \(D^{*}\) is \(D^{L}\) when \(P^{A} = P^{L}\), or more generally \(D^{*} = D^{L}P^{L}/P^{A}\). For zero-coupon
bonds, \(D_{short}\) and \(D_{long}\) are simply their maturities.

<div data-q="bond-risk-immunization-10"></div>

:::: example Mini-case: the GM pension fund (L6 s.31–34)
In 2005, General Motors' pension liabilities had a duration of about **15 years**, while its bond assets had a
duration of about **5 years**. When rates fell, the bonds rose in value, but the PV of the pension promises rose
**more**. Mechanically, this is reinvestment risk: at the new low rates, the assets could not be reinvested at a rate
that would cover the future payments.

**Your turn (L6 s.33–34).** The fund must pay **$100M in 15 years**. The market rate is **6% at all maturities**. The
fund's assets equal the PV of the liability. It can invest in **1-year and 30-year zero-coupon bonds** (face $100).
(i) Bond prices? (ii) Liability duration? (iii) Share in 30-year bonds? (iv) Dollars and number of bonds?

::: solution
**(i) Prices.** 1-year ZCB: \(100/1.06 = \$94.34\). 30-year ZCB: \(100/1.06^{30} = \$17.41\).

**(ii) Liabilities.** \(P^{L} = 100/1.06^{15} = \$41.73\)M = \(P^{A}\). The liability is a single payment, effectively
a short position in a 15-year zero, so \(D^{L} = 15\) years.

**(iii) Weights.** With \(P^{A} = P^{L}\), target \(D^{A} = 15\):
\[ 30\,w + 1\,(1-w) = 15 \;\Rightarrow\; w = \frac{15-1}{30-1} = \frac{14}{29} = 48.28\% \text{ in 30-year bonds}, \]
and 51.72% in 1-year bonds.

**(iv) Dollars.**
- 30-year: \(0.4828 \times 41.73 = \$20.14\)M, i.e. \(20.14\text{M}/17.41 \approx 1.157\) million bonds (face ≈ $115.7M).
- 1-year: \(0.5172 \times 41.73 = \$21.58\)M, i.e. ≈ 228,800 bonds (face ≈ $22.9M).

Check: \(0.4828 \times 30 + 0.5172 \times 1 = 15.0\) years. ✓
:::
::::

Use the widget to see what immunization buys you. Each curve starts fully funded (surplus 0). The surplus of the
**matched** portfolio is flat near \(\Delta y = 0\). Holding only the short bond (like GM, or a pension fund in T-bills)
loses when rates fall, and holding only the long bond (like SVB) loses when they rise.

<div data-widget="bond-risk-immunize" data-title="Immunizing a $100M liability with two zero-coupon bonds"></div>

## Liabilities with many payments: Problem Set 2

When the liability is a stream of payments, compute its PV and duration with a duration table, exactly as for a bond.

:::: example A pension annuity (PS2 Problem 3)
A pension fund must pay **$1M a year for 20 years** (\(t = 1,\dots,20\)). The term structure is flat at **4%**. The fund
will invest in **5-year and 20-year zero-coupon Treasuries**. (i) Duration of the obligation? (ii) How much in each bond?
(iii) Three months later rates have risen. Should you move money toward the 20-year bond?

::: solution
**(i)** \(P^{L} = \frac{1}{0.04}\left(1 - \frac{1}{1.04^{20}}\right) = \$13.590\)M. Duration:
\[ D^{L} = \frac{1}{13.590}\sum_{t=1}^{20} \frac{t \times 1}{1.04^{t}} = 9.21 \text{ years}. \]
(A 20-row table, or a spreadsheet; on an exam the liability would be shorter.)

**(ii)** \(w_{20}\times 20 + (1-w_{20}) \times 5 = 9.209 \Rightarrow w_{20} = 4.209/15 = 28.06\%\).
- 5-year ZCBs: \(0.7194 \times 13.590 = \$9.777\)M (face ≈ $11.89M).
- 20-year ZCBs: \(0.2806 \times 13.590 = \$3.814\)M (face ≈ $8.36M).

**(iii) No.** Higher rates shrink the PVs of distant payments more than near ones, so the liability's PV weights shift
toward early dates and its **duration falls**. To stay matched, you need a **shorter** asset duration, so you shift
toward the 5-year bond.
:::
::::

<div data-q="bond-risk-immunization-14"></div>

### When assets and liabilities differ in value: the bonds recitation

:::: example Biotech Phase III trial (Recitation W5, Q1)
Your startup must pay **$2M, $3M and $5M** at the end of years 1, 2, 3. Spot rates are 2%, 3%, 4%. You raised **$8M**
in cash and can invest only in 1-year and 3-year risk-free ZCBs. Immunize.

::: solution
**Liability PV and duration** (each payment discounted at its own spot rate):

| \(t\) | Payment | PV | \(t \times PV\) |
|---:|---:|---:|---:|
| 1 | 2 | 1.961 | 1.961 |
| 2 | 3 | 2.828 | 5.656 |
| 3 | 5 | 4.445 | 13.335 |
| Sum | | **9.234** | **20.951** |

\(D^{L} = 20.951/9.234 = 2.269\) years.

**Assets ≠ liabilities.** You have only $8M, less than the $9.234M PV. To make the **dollar** changes equal, use
\(D^{A}P^{A} = D^{L}P^{L}\). (The curve here is not flat. Strictly, each side's \(\Delta P\) carries its own
\(1/(1+y)\) factor, and the factors cancel only if assets and liabilities share the same yield. We follow the
recitation and ignore them, using the simplified condition.) Solving for the asset duration:
\[ D^{A} = \frac{2.269 \times 9.234}{8} = 2.619 \text{ years}. \]
With weight \(w\) in the 1-year ZCB: \(1\cdot w + 3(1-w) = 2.619 \Rightarrow w = 19.1\%\), so **$1.52M** in 1-year
and **$6.48M** in 3-year ZCBs.

Note what this does and does not do. It makes asset and liability values move by the same **dollar** amount for small
rate changes. It does not close the $1.23M funding gap. Because the assets are smaller, they need a longer duration
than the liabilities to move as many dollars.
:::
::::

## Immunization is local: rebalance!

"This is only a local approximation. If interest rates change, you need to rebalance the portfolio!" (L8 s.37)

- **Rates change** ⇒ durations change, and by different amounts for assets and liabilities (PS2 P3: higher rates
  shorten an annuity liability).
- **Time passes** ⇒ in the GM case, after one year the 1-year bonds mature and the cash must be reinvested. The
  liability now has duration 14, and the long bond has 29 years left. If rates are still 6% and you simply roll the
  cash into new 1-year zeros, the portfolio duration is \(0.4828 \times 29 + 0.5172 \times 1 = 14.52 \ne 14\). The
  new matching weight on the 29-year bond is \((14-1)/(29-1) = 46.4\%\), so you must sell some long bonds.
- **Large moves** ⇒ the MD approximation itself degrades (section 2).

Immunization is therefore a **process**, not a one-time trade.

<div data-q="bond-risk-immunization-27"></div>

::: note Beyond the course
If a bond exists whose payments exactly replicate the liability (for GM, a 15-year zero with $100M face), buying it
hedges the liability for any rate change without rebalancing. This is called **cash-flow matching**. The course does
not cover it and it is not tested; the lecture's tool is duration matching with the bonds available.
:::

::: pitfall Common mistakes
- **"Short-term T-bills are the safest asset for a pension fund."** Not if the liabilities are long. Safety is about
  the **gap** (Spring 2025 Q1c).
- **Matching maturities instead of durations.** An annuity liability with a 20-year final payment has a duration of
  only 9.2 years.
- **Forgetting the \(P^{A} \ne P^{L}\) case.** Then match \(D^{A}P^{A} = D^{L}P^{L}\), not \(D^{A} = D^{L}\).
- **Wrong direction of rebalancing.** Rates up ⇒ liability duration down ⇒ shift toward **shorter** assets.
- **Getting the bet backwards.** \(D^{A} > D^{L}\) loses when rates rise (SVB); \(D^{A} < D^{L}\) loses when rates fall (GM).
:::

::: exam How this is tested
- **T/F (Spring 2025 Q1c):** a pension fund with 20–30-year liabilities invested in 3-month T-bills does **not**
  minimise risk. If rates fall, the liabilities rise much more than the assets; duration matching fixes it.
- **Two-bond weights** (GM, PS2 P3, recitation Q1): compute \(D^{L}\), then \(w = (D^{*} - D_{s})/(D_{l} - D_{s})\),
  then dollars and number of bonds.
- **Rebalancing direction** after a rate change, and naming the bet in SVB/S&L-type stories.
- The final-review slide (L20 s.17) repeats the matching condition with SVB as the example.
:::

::: recap Key takeaways
- Risk is about assets **relative to** liabilities: \(\Delta S \approx -\frac{\Delta y}{1+y}(D^{A}P^{A} - D^{L}P^{L})\).
- Immunize by setting \(D^{A}P^{A} = D^{L}P^{L}\) (just \(D^{A} = D^{L}\) if fully funded).
- Two-bond mix: \(w_{long} = (D^{*} - D_{short})/(D_{long} - D_{short})\). GM: 48.3% in 30-year zeros.
- \(D^{A} > D^{L}\) is a bet on falling rates (SVB, S&Ls); \(D^{A} < D^{L}\) a bet on rising rates (GM pension).
- Immunization is local: rebalance when rates change and as time passes.
:::
