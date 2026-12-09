---
title: 'Stocks: Equity Markets and Valuation'
short: 'Stocks'
lectures: 'L4, Recitation W5'
bmae: 'Ch. 4'
instructor: 'Prof. Choukhmane'
summary: 'What is a share of stock worth? Value it as the present value of what shareholders will receive: free cash flows to the whole firm (then subtract debt), or the dividend stream directly. Then see when growth actually creates value.'
objectives:
  - 'Describe what common stock gives its owner (residual claim, limited liability, voting rights), contrast it with preferred stock and bonds, and use the market vocabulary (primary vs. secondary market, VC, IPO, SEO, exchanges, OTC).'
  - 'Value equity with a DCF: enterprise value = PV of free cash flows (with a terminal value), then equity value = EV + non-operating assets (excess cash) − debt, then price per share.'
  - 'Explain the Tesla DCF mini-case: how operating assumptions become free cash flows, why the DCF value can differ wildly from market cap, and which issues (competition, scale, source of positive NPV) a valuation must address.'
  - 'Price a stock with the discounted dividend model and the Gordon growth model \(P_0 = D_1/(r-g)\), and back out the market-implied cost of capital \(r = D_1/P_0 + g\).'
  - 'Use the accounting links between earnings, payout, plowback, book value and ROE: \(p + b = 1\), \(EPS_t = ROE \times BV_{t-1}\), \(g = b \times ROE\).'
  - 'Show with \(P_0 = \frac{ROE - g}{r - g} \times BV_0\) that faster growth raises the price if and only if \(ROE > r\).'
  - 'Value multi-stage growth plans year by year (World Granary) and explain why all three of World Granary''s plans are worth $150 per share.'
---
Firms need money to fund the projects you learned to evaluate in the NPV and capital-budgeting chapters. They raise it
by selling two main kinds of securities: **stocks** (equity) and **bonds** (debt). This chapter covers stocks. It looks
at them mostly from the **issuer's** side: what claim does the firm sell, and what is that claim worth? Investors'
risk and return come later in the course (portfolios, CAPM).

The central question is easy to ask and hard to answer: **what is one share worth?** The lecture uses two
companies to sharpen it:

- **Tesla.** A careful DCF built on the lecture's assumptions gives an equity value of roughly $150 billion in a
  "Tesla becomes a typical car company" scenario, and under $400 billion in an optimistic one. Yet the market valued
  Tesla at about **$1.14 trillion** (September 2026). Either the market is wrong or the forecast is missing value drivers.
  To tell which, you must know exactly how a DCF becomes a price per share.
- **World Granary.** A farmland company that earns an 18% return on equity weighs three growth plans: no growth, 12%
  growth for five years and then 6%, or 12% forever. Surprisingly, all three give the **same** share price. Once you
  see why, you understand the most important idea in the chapter: **growth creates value only if the firm reinvests
  at a return above its cost of capital.**

### How this chapter fits

- It **uses** the tools of the [NPV chapter](/ch/npv/) (growing perpetuities and annuities, terminal values) and the
  [capital-budgeting chapter](/ch/capital-budgeting/) (free cash flow = \((1-\tau)EBITDA + \tau \cdot Dep - CapEx -
  \Delta WC\)).
- It **leads to** [Bonds](/ch/bonds/), the other way to raise capital, and later to
  [Capital Structure](/ch/capital-structure/), which asks how the mix of debt and equity matters. The discount rate
  \(r\) is taken as given here. Where it comes from is answered in the [CAPM chapter](/ch/capm/).
- Valuation by **multiples** (P/E, EV/EBITDA) is only named in this lecture. It is taught in
  [Financing a Start-Up](/ch/startups/multiples/).

### Roadmap

1. **[Equity markets](/ch/stocks/equity-markets/).** What a share is, who gets paid first, and how shares are issued
   and traded. Some facts about how volatile stock returns are.
2. **[DCF valuation of equity](/ch/stocks/dcf-valuation/).** Enterprise value → equity value → price per share, worked
   through the Tesla mini-case.
3. **[Dividend discount model](/ch/stocks/dividend-discount/).** \(P_0 = \sum D_t/(1+r)^t\), the Gordon growth
   model, and the implied cost of capital (McDonald's).
4. **[Growth, payout and ROE](/ch/stocks/growth-and-payout/).** Where dividend growth comes from: \(g = b \times
   ROE\), and \(P_0 = \frac{ROE-g}{r-g}BV_0\).
5. **[Multi-stage growth](/ch/stocks/multi-stage/).** Valuing growth plans that change over time (World Granary).

::: exam What the exam asks about stocks
- **True/False with a one-line reason:** seniority (bonds > preferred > common), "more plowback always raises the
  price" (false: only if ROE > r), Gordon requires \(g < r\), EV vs. equity value.
- **A 15-point numerical problem** like Midterm S25 Q5: ROE from earnings and book value, the plowback needed for a
  target growth rate, and "will raising plowback raise the price?" (compare ROE with \(r\)).
- **Gordon / implied \(r\)** calculations, the **EV → equity → price per share** bridge, and multi-stage dividend
  valuation. Watch the timing: \(D_1\) versus \(D_0\), and the terminal value at date \(N\) uses \(D_{N+1}\).
:::
