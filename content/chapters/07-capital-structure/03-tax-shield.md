---
title: 'Beyond MM: The Interest Tax Shield'
summary: 'Interest is tax-deductible, so debt shrinks the government''s slice of the pie. How to measure the tax shield, how it changes free cash flow, and why V_L = V_U + PV(ITS).'
slides: 'L9 s.32, 35–36, 38; L10 s.3–6'
minutes: 20
---
::: motivation
In the WG Flower Farm mini-case (L9 s.43–50), the same $200M farm with the same flowers and the same customers has an NPV of **−$11.9M** if financed with equity alone, and **+$9.8M** if financed 60% with debt. That flatly contradicts the previous section, unless one of the MM assumptions fails. The one that fails is the first: **taxes**. About 45% of CFOs in the Graham–Harvey survey name the tax deductibility of interest as an important factor in their debt policy. This section shows exactly how much value the tax deduction creates and how to measure it.
:::

## MM tells you where to look

MM is "not literally true: the assumptions are way too strong" (L9 s.32). Its value is the question it forces: *does a change in capital structure increase the size of the pie or not?* If it does, some MM assumption must be failing. The slide lists the candidate **frictions**:

- **taxes**: the interest tax shield (this section);
- **costs of financial distress** ([Section 5](../distress-tradeoff/));
- **asymmetric information** (managers know more than investors);
- **transaction costs**;
- **agency costs** (conflicts among managers, shareholders and creditors).

In 1963, Modigliani and Miller added corporate taxes and found \(V_L = V_U + PV(\text{interest tax shields})\). Adding distress costs later produced the tradeoff theory. This course models the first two frictions. The others are discussed only qualitatively.

## The government's slice of the pizza

Interest is paid out of **pre-tax** income, while dividends are paid out of **after-tax** income. So the more of its income a firm pays out as interest, the less tax it pays.

:::: example Same firm, with and without debt (L9 s.35)
A firm has EBIT of $1,000 and a 20% tax rate. Compare an all-equity version with a levered version that pays $100 of interest.

::: solution
| | All-equity firm | Levered firm |
|---|---:|---:|
| EBIT | 1,000 | 1,000 |
| Interest paid to debt holders | 0 | 100 |
| Pre-tax income | 1,000 | 900 |
| Tax at 20% | 200 | 180 |
| Net income to equity | 800 | 720 |
| **Total to all investors** (equity + debt) | **800** | **820** |

The levered firm's investors get $20 more in total, and that is exactly the tax saved: \(200 - 180 = 20 = 20\% \times \$100\). The operations are identical. The only thing that changed is how much the government takes.
:::
::::

<figure class="fig">
<svg viewBox="0 0 560 230" width="100%" style="max-width:520px" role="img" aria-label="Stacked bars: all-equity firm pays 800 to equity and 200 tax; levered firm pays 100 to debt, 720 to equity and 180 tax">
  <line x1="60" y1="200" x2="520" y2="200" class="axis" />
  <rect x="110" y="40" width="110" height="128" class="soft1" />
  <rect x="110" y="168" width="110" height="32" class="soft2" />
  <rect x="330" y="40" width="110" height="16" class="soft2" />
  <rect x="330" y="56" width="110" height="115.2" class="soft1" />
  <rect x="330" y="171.2" width="110" height="28.8" class="soft2" />
  <rect x="110" y="40" width="110" height="160" class="axis" fill="none" />
  <rect x="330" y="40" width="110" height="160" class="axis" fill="none" />
  <line x1="330" y1="56" x2="440" y2="56" class="axis" />
  <line x1="330" y1="171.2" x2="440" y2="171.2" class="axis" />
  <line x1="110" y1="168" x2="220" y2="168" class="axis" />
  <text x="165" y="108" text-anchor="middle">Equity 800</text>
  <text x="165" y="189" text-anchor="middle">Tax 200</text>
  <text x="385" y="52" text-anchor="middle" font-size="11">Debt 100</text>
  <text x="385" y="118" text-anchor="middle">Equity 720</text>
  <text x="385" y="190" text-anchor="middle">Tax 180</text>
  <text x="165" y="222" text-anchor="middle" font-weight="700">All-equity</text>
  <text x="385" y="222" text-anchor="middle" font-weight="700">Levered</text>
  <text x="165" y="30" text-anchor="middle">investors get 800</text>
  <text x="385" y="30" text-anchor="middle">investors get 820</text>
</svg>
<figcaption>The pie is EBIT = $1,000 in both cases. With taxes there is a third claimant, the government. Debt shrinks the government's slice by τ × Interest = $20, and the private investors' share grows by the same amount.</figcaption>
</figure>

::: definition Interest tax shield (ITS)
The **interest tax shield** is the reduction in taxes caused by deducting interest:
\[ \text{ITS}_t = \tau \times \text{Interest}_t = \tau\, r_D\, D_{t-1} \]
where \(\tau\) is the firm's **marginal** corporate tax rate and \(\text{Interest}_t\) is the interest paid in year \(t\) (rate \(r_D\) times the debt outstanding).
:::

<div data-q="capital-structure-tax-shield-02"></div>

## Free cash flow with leverage

Recall the [capital-budgeting](/ch/capital-budgeting/free-cash-flow/) free cash flow of an **all-equity** (unlevered) firm:
\[ FCF_t = (1-\tau)\,\text{EBITDA}_t + \tau\,\text{Dep}_t - \text{CapEx}_t - \Delta WC_t. \]
With debt, the cash flow available to **all investors** (debt plus equity) is larger by the tax shield (L9 s.36):

::: formula Free cash flow of a levered firm (L9 s.36)
\[ FCF^L_t = (1-\tau)\,\text{EBITDA}_t + \tau\,(\text{Dep}_t + \text{Interest}_t) - \text{CapEx}_t - \Delta WC_t = FCF_t + \tau\,\text{Interest}_t \]
- \(FCF_t\) is the free cash flow the firm would have **without debt**, computed exactly as in capital budgeting.
- Interest works like depreciation: both are tax-deductible, so each dollar saves \(\tau\) dollars of tax.
- \(FCF^L_t\) goes to debt *and* equity holders together. Interest itself is a payment to investors, not a cost to subtract.
:::

:::: example Levered FCF
A firm expects EBITDA of $1,200M, depreciation of $200M, capex of $250M and an increase in working capital of $50M. It pays $80M of interest. The tax rate is 25%. Compute the unlevered FCF and the FCF to all investors.

::: solution
Unlevered: \(FCF = 0.75 \times 1{,}200 + 0.25 \times 200 - 250 - 50 = 900 + 50 - 300 = \$650\)M.

With debt: \(FCF^L = 650 + 0.25 \times 80 = 650 + 20 = \$670\)M.

The $20M is the year's interest tax shield. Debt holders receive $80M and shareholders the remaining $590M of the $670M.
:::
::::

## MM with taxes: \(V_L = V_U + PV(\text{ITS})\)

A levered firm's investors receive the unlevered cash flows **plus** the tax shields every year. Adding up present values:

::: formula MM (1963) with corporate taxes
\[ V_L = V_U + PV(\text{ITS}) \]
- \(V_U\) = value of the firm if all-equity financed: unlevered FCF discounted at \(r_A\).
- \(PV(\text{ITS})\) = present value of all future interest tax shields.
- More debt means bigger tax shields and a higher \(V_L\). With taxes and **no** distress costs, the firm would want almost 100% debt. Section 5 explains why it does not.
:::

### At what rate do we discount tax shields?

Tax shields are cash flows, so we discount them at a rate that matches their risk. That risk depends on the firm's **debt policy** (L9 s.38):

- **Constant leverage ratio \(D/V\)** (the case in this course). Debt is rebalanced to stay a fixed fraction of firm value. When the firm does well, it borrows more; when it does badly, it repays. Debt, interest and tax shields therefore rise and fall with firm value. They are **as risky as the firm's assets**, so they are discounted at \(r_A\).
- **Debt fixed in dollar terms.** Then \(D/V\) drifts over time. The tax shields are about as safe as the debt itself and should be discounted at \(r_D\). The right tool for this is the **adjusted present value (APV)** method, which is covered in 15.402/15.434, not here.

<figure class="fig">
<svg viewBox="0 0 680 200" width="100%" style="max-width:620px" role="img" aria-label="Firm value, total debt and interest tax shields move together over time when the debt-to-value ratio is constant">
  <line x1="50" y1="175" x2="530" y2="175" class="axis" />
  <line x1="50" y1="175" x2="50" y2="15" class="axis" />
  <path d="M50 70 C 110 20, 170 20, 230 70 S 350 120, 410 60 S 490 40, 520 70" class="s3" />
  <path d="M50 110 C 110 80, 170 80, 230 110 S 350 140, 410 104 S 490 92, 520 110" class="s1" />
  <path d="M50 145 C 110 128, 170 128, 230 145 S 350 162, 410 141 S 490 134, 520 145" class="s2 dash" />
  <text x="528" y="74">firm value</text>
  <text x="528" y="114">total debt</text>
  <text x="528" y="149">interest tax shields</text>
  <text x="290" y="193" text-anchor="middle">time</text>
</svg>
<figcaption>With a constant debt-to-value ratio, debt and its tax shields move one-for-one with firm value (after L9 s.38). They carry the firm's asset risk and are discounted at \(r_A\).</figcaption>
</figure>

:::: example Valuing the tax shield of a perpetual firm
A firm expects an unlevered FCF of $60M per year forever. Its assets' cost of capital is \(r_A = 10\%\). It keeps its debt at a constant fraction of firm value, which means (with no growth) debt of about $240M every year, at \(r_D = 5\%\). The tax rate is 25%. Find \(V_U\), the annual tax shield, \(PV(\text{ITS})\) and \(V_L\).

::: solution
- \(V_U = 60/0.10 = \$600\)M.
- Interest \(= 5\% \times 240 = \$12\)M per year, so \(\text{ITS} = 25\% \times 12 = \$3\)M per year.
- With constant \(D/V\), discount the tax shields at \(r_A\): \(PV(\text{ITS}) = 3/0.10 = \$30\)M.
- \(V_L = 600 + 30 = \$630\)M.

Check: \(D/V = 240/630 = 38\%\). The debt creates $30M of value, all of it taken from the government's slice.
:::
::::

<div data-q="capital-structure-tax-shield-05"></div>

### Who gets the tax shield? The share price at a recapitalization

Debt holders lend at a fair market rate, so their claim has zero NPV. The extra value \(PV(\text{ITS})\) therefore goes to the people who own the firm **when the debt policy becomes known**: today's shareholders. In an efficient market the share price jumps at the **announcement**, before a single share is bought back:

\[ P_{\text{announce}} = \frac{V_U + PV(\text{ITS})}{N_0} = \frac{V_L}{N_0}, \]

where \(N_0\) is the number of shares outstanding before the buyback. The buyback is then done at this new, higher price, so the shareholders who sell and those who keep their shares are treated alike.

:::: example Announcing a debt-financed buyback (new numbers)
Heron Foods is all-equity and worth \(V_U = \$600\)M, with 30 million shares at $20. It announces that it will borrow $200M at \(r_D = 6\%\), keep its debt at a constant fraction of firm value forever (no growth, so about $200M of debt every year), and use the $200M to repurchase shares. The tax rate is 25% and \(r_A = 10\%\). Ignore distress costs. Find the share price at the announcement, the number of shares repurchased, and the shares left.

::: solution
**Step 1 — value of the tax shields.** \(\text{ITS} = 0.25 \times 6\% \times 200 = \$3\)M per year. With constant \(D/V\), discount at \(r_A\): \(PV(\text{ITS}) = 3/0.10 = \$30\)M.

**Step 2 — price at the announcement.** The firm is now worth \(V_L = 600 + 30 = \$630\)M. No debt has been issued yet, so all of it belongs to the 30M existing shares:
\[ P = \frac{630}{30} = \$21.00. \]
The price rises by $1, which is \(PV(\text{ITS})/N_0 = 30/30\).

**Step 3 — the buyback at $21.** The $200M buys \(200/21 = 9.52\)M shares, leaving \(30 - 9.52 = 20.48\)M shares.

**Check.** Equity after the buyback \(= V_L - D = 630 - 200 = \$430\)M, and \(20.48 \times \$21 = \$430\)M. The price stays at $21 after the buyback. The leverage ratio is \(200/630 = 31.7\%\).

A tempting mistake is to buy back the shares at the old $20 (10M shares). That would hand the whole $30M gain to the shareholders who keep their shares and cheat those who sell, so no informed shareholder would sell at $20.
:::
::::

::: intuition How the tax shield enters the WACC
Valuing tax shields one year at a time is tedious, because you need to forecast every future interest payment. L9 s.36 points to the shortcut used in practice: keep the **unlevered** FCF and lower the **discount rate** instead. That rate is the after-tax WACC of the [next section](../wacc/). Under the course's conventions (constant \(D/V\), and MM II linking \(r_E\), \(r_D\), \(r_A\)), the WACC equals the asset return minus a tax subsidy:
\[ r_{WACC} = r_A - \tau\, r_D\, \frac{D}{V}. \]
For a perpetuity, \(FCF/r_{WACC}\) is exactly \(V_U + PV(\text{ITS})\). You will verify this in the Flower Farm case.
:::

::: note When is the tax shield worth nothing?
The tax shield is a transfer from the government to the firm's investors, and it accrues to the shareholders (as in the Heron example). But the shield is only worth something if the firm actually **pays taxes**. In the Buffett case, Media General's CFO expected to pay no cash taxes "for the foreseeable future" because of accumulated losses. For such a firm, the tax argument for debt largely disappears.
:::

::: pitfall Common mistakes with tax shields
- **The shield is \(\tau \times \text{Interest}\), not \(\tau \times D\).** $400M of debt at 6% with \(\tau = 21\%\) saves \(0.21 \times 24 = \$5.04\)M a year, not \(0.21 \times 400\).
- **Use the marginal tax rate**, the rate on the last dollar of income.
- **Do not double count.** If you add \(\tau \times \text{Interest}\) to the cash flows (\(FCF^L\)), do not also use the after-tax WACC, which already includes the tax benefit. Use **either** \(FCF^L\) with a pre-tax rate **or** \(FCF\) with the WACC. In this course you will almost always use the second.
- **Discount rate:** with constant \(D/V\), discount tax shields at \(r_A\), not at \(r_D\).
:::

::: exam How this is tested
Typical items:

- the levered vs unlevered income statement (L9 s.35);
- "compute the annual tax shield and its PV";
- reconciling \(V_L = V_U + PV(\text{ITS})\), as in the last step of Flower Farm;
- the share price when a debt-financed buyback is announced, \(V_L/N_0\), and the share count after the buyback;
- T/F: "with taxes and no distress costs the optimal capital structure is nearly all debt" (true in the MM-with-taxes model), and "the WACC already includes the tax shield, so do not add it to the cash flows" (true).
:::

::: recap
- MM tells you where to look: taxes, distress costs, asymmetric information, transaction costs and agency costs.
- Interest is tax-deductible: \(\text{ITS} = \tau \times \text{Interest} = \tau\, r_D\, D\). Debt shrinks the government's slice and enlarges the investors' slice.
- \(FCF^L = FCF + \tau \times \text{Interest}\), the cash flow available to debt and equity together.
- MM (1963): \(V_L = V_U + PV(\text{ITS})\). With constant \(D/V\), discount the tax shields at \(r_A\). With fixed debt, you would use \(r_D\) (APV, beyond this course).
- With taxes alone, more debt is always better. The cost side (distress) is what stops firms from going to 100% debt.
:::
