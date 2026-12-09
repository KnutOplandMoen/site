---
title: 'Equity Markets: What a Share Is and Where It Trades'
summary: 'Common stock is a residual, limited-liability, voting claim on a firm. It is issued in the primary market, traded in the secondary market, and its returns swing a lot.'
slides: 'L4 s.15–25; L8 s.18–19'
minutes: 15
---

::: motivation Why start with definitions?
Your firm has found positive-NPV projects and needs cash to fund them. It can borrow (bonds) or sell ownership
(stocks). Before we can put a price on a share, we need to know **exactly what the buyer gets**. That means: which
payments, in what order relative to other claimants, and with what control over the firm. In April 2024, Alphabet
(Google's parent) paid its **first dividend ever**, after two decades as a public company. Its shareholders had owned
a valuable claim all along, but the claim did not promise them any particular payment at any particular time.
That uncertainty is what makes a stock a stock.
:::

## Common stock: an ownership claim

::: definition Common stock
A **common stock** (share) is a unit of **equity**: an ownership stake in a corporation. Owning it gives you the
right to receive the firm's payouts to shareholders, in three forms:

- **cash dividends**: the firm pays cash per share;
- **stock dividends**: the firm pays in additional shares;
- **share repurchases**: the firm buys back its own shares. This is cash paid to the shareholders who sell, and it
  typically shows up as a higher price per share for those who keep their shares.

These payments are **uncertain in both timing and size**. They depend on how well the firm does and on the payout
policy chosen by the board.
:::

Compare this with a bond. A bond promises fixed coupons and principal on fixed dates. A stock promises nothing
specific. A stock is valuable because the firm is *expected* to pay something to shareholders at some point. That is
why valuing a stock (the next four sections) means **forecasting** payouts and discounting them for their risk.

### Three legal characteristics

::: definition Legal characteristics of common stock (L4 s.19)
1. **Residual claim.** Shareholders are paid **after** all creditors (lenders, bondholders). Debt is a **senior**
   claim and common stock is a **junior (residual)** claim. Shareholders own whatever is left over.
2. **Limited liability.** Shareholders can lose **at most the amount they invested**. If the firm's debts exceed its
   assets, creditors cannot come after shareholders' personal wealth.
3. **Voting rights.** Shareholders elect the **board of directors (BOD)** and vote on major decisions, either at
   shareholders' meetings or **by proxy** (authorizing someone else to vote their shares). The board makes key
   decisions, such as hiring and firing the CEO, on shareholders' behalf. Firms listed on the NYSE or NASDAQ must have
   a **majority of independent directors**.
:::

Being the residual claimant works both ways. In bad times the shareholders absorb losses first. In good times they
keep **all** of the upside beyond what is owed to creditors. Limited liability puts a floor on the downside: the
worst outcome is that the shares are worth zero.

::: definition Preferred stock: the in-between claim
**Preferred stock** generally has **no voting rights** but has a **priority claim** over common stock on assets and
cash flows: it is paid before common stock in default or bankruptcy. It often carries a **pre-set dividend**, which
is less uncertain than a common dividend. Preferred is **senior to common stock but still junior (subordinate) to
bonds**.
:::

<figure class="fig">
<svg viewBox="0 0 560 230" width="100%" role="img" aria-label="Seniority of claims">
  <rect x="150" y="20" width="260" height="50" class="soft1"/>
  <text x="280" y="42" text-anchor="middle">Debt (bonds, loans)</text>
  <text x="280" y="60" text-anchor="middle" style="opacity:.7">senior · promised payments · no vote</text>
  <rect x="150" y="80" width="260" height="50" class="soft2"/>
  <text x="280" y="102" text-anchor="middle">Preferred stock</text>
  <text x="280" y="120" text-anchor="middle" style="opacity:.7">pre-set dividend · usually no vote</text>
  <rect x="150" y="140" width="260" height="60" class="soft1"/>
  <text x="280" y="164" text-anchor="middle">Common stock</text>
  <text x="280" y="184" text-anchor="middle" style="opacity:.7">residual claim · votes · limited liability</text>
  <line x1="460" y1="30" x2="460" y2="195" class="s1"/>
  <polygon points="452,40 468,40 460,22" class="f1"/>
  <text x="472" y="70">paid</text>
  <text x="472" y="88">first</text>
  <text x="472" y="180">paid</text>
  <text x="472" y="198">last</text>
  <text x="20" y="110" style="opacity:.7">Who is paid</text>
  <text x="20" y="128" style="opacity:.7">from the firm's</text>
  <text x="20" y="146" style="opacity:.7">assets and CFs?</text>
</svg>
<figcaption>The seniority ladder. When the firm is liquidated, each class is paid in full before the class below it
receives anything. Common stockholders get whatever is left.</figcaption>
</figure>

:::: example Who gets what in a liquidation (new example)
A firm is liquidated and its assets are sold for $130 million. It owes $90 million to bondholders. Its preferred
stock has a $25 million liquidation claim. There are 10 million common shares. How much does each class receive?
What if the assets fetch only $100 million?

::: solution
Pay the claims **from the top of the ladder down**:

| Claimant | Claim ($M) | Paid if assets = $130M | Paid if assets = $100M |
|---|---:|---:|---:|
| Bondholders | 90 | 90 | 90 |
| Preferred | 25 | 25 | 10 |
| Common (residual) | whatever is left | 15 | 0 |

With $130M, common shareholders receive $15M, or **$1.50 per share**. With $100M, the bondholders are paid in full
($90M), the preferred holders get the remaining $10M (less than their $25M claim), and common shareholders get
**nothing**. Because of **limited liability**, they lose only what they paid for their shares. Nobody can ask
them to pay in more.
:::
::::

<div data-q="stocks-equity-markets-01"></div>

## Where shares are issued and traded

::: definition Stock market vocabulary (L4 s.20)
The **stock market** is the organized trading of securities through physical and electronic **exchanges** and
**over-the-counter (OTC)**.

**Primary market**: the firm itself sells newly created shares and receives the money (with underwriting by
investment banks):

- **Venture capital (VC):** a private company issues shares to investment partnerships, institutions and wealthy
  individuals.
- **Initial public offering (IPO):** a company sells shares to the general public **for the first time** ("going
  public").
- **Seasoned (secondary) offering, SEO:** a company that is **already public** issues **additional** shares.

**Secondary market**: investors trade existing shares among themselves. The firm receives nothing.

- **Exchanges**, e.g. NYSE, NASDAQ;
- **OTC**: trades arranged directly with a broker.
:::

::: pitfall "Secondary offering" vs. "secondary market"
The names are confusing. A **secondary (seasoned) offering** is a **primary-market** transaction: the firm sells new
shares and raises money. The **secondary market** is where investors trade existing shares with each other. Test
yourself: *does the firm receive cash?* If yes, it is the primary market. The same test sorts out IPOs in which
founders or early investors also sell some of their **existing** shares: the firm receives the money only for the
newly issued shares, and the rest goes to the selling shareholders.
:::

The primary market is where the firm raises capital. That is the issuer's perspective this part of the course
takes. The secondary market still matters a great deal to the firm. The price there tells managers what investors
think their plans are worth, and in the [dividend discount section](/ch/stocks/dividend-discount/) we will use that
price to back out the return investors require.

<div data-q="stocks-equity-markets-02"></div>

## How risky are stocks? Some facts

Shareholders sit at the bottom of the seniority ladder, so stock returns are volatile. The lecture shows the
distribution of annual returns (dividends included) on all U.S. stocks (NYSE/AMEX/NASDAQ, CRSP data), 1926–2024:

| Statistic / year | Annual return |
|---|---:|
| **Average, 1926–2024** | **11.7%** |
| **Standard deviation** | **20%** |
| 1931 | −44% |
| 1933 | +57% |
| 2008 | −38% |
| 2009 | +32% |
| 2022 | −19% |
| 2023 | +25% |

A return "including dividends" in a given year counts both the price change and the dividends received (the
realized-return formula of the risk-and-return lectures, L10–11):

\[ R = \frac{P_1 - P_0 + D_1}{P_0} \]

You will meet this decomposition again in the Gordon model, where the expected return splits into a dividend yield
plus a growth (capital-gain) rate.

:::: example Big swings do not cancel out (lecture data, L4 s.24)
U.S. stocks returned −38% in 2008 and +32% in 2009. A naive reading is that "the market roughly recovered." Did it?
Start with $100 invested at the beginning of 2008.

::: solution
\[ \$100 \times (1 - 0.38) \times (1 + 0.32) = \$100 \times 0.62 \times 1.32 = \$81.84 \]
After two years the investor is still **down 18.2%**, even though the average of the two annual returns is
\((-38\% + 32\%)/2 = -3\%\). A large loss needs an even larger gain to recover: after a 38% loss you need
\(1/0.62 - 1 = 61.3\%\) just to break even. Wealth compounds, so averages of returns can be misleading about outcomes. (The lecture shows the returns; the
compounding point is plain chapter-1 arithmetic.)
:::
::::

### Are stocks safe in the long run?

The lecture's second chart (L4 s.25) plots the **average S&P 500 return over the previous 10 years**, in nominal and
in real terms, from 1940 to 2024. Real return here means nominal return minus realized CPI inflation (the
approximation \(r_{real} \approx r_{nom} - i\), see [real vs. nominal](/ch/npv/real-nominal/)). Two facts stand out:

- 10-year average **real** returns were **negative** from the mid-1970s to the early 1980s (high inflation) and
  again around 2009, falling as low as about −8% per year.
- They peaked around +13% per year (around 1959 and 1999).

So even a **10-year** holding period does not guarantee a positive real return. Stocks are risky at long horizons
too. The course returns to how investors are compensated for this risk in [Risk and return](/ch/risk-statistics/)
and the [CAPM](/ch/capm/).

<div data-q="stocks-equity-markets-03"></div>

::: pitfall Common mistakes
- **"Shareholders own the firm, so they are paid first."** No. Ownership means a **residual** claim: shareholders are
  paid **last**.
- **"Preferred stock is like a bond, so it ranks with bonds."** No. Preferred is junior to all debt and senior only
  to common.
- **"Dividends are promised."** No. Coupons are promised. Dividends are decided by the board and can be cut or
  never paid (Alphabet paid none until 2024).
- **"Limited liability means shareholders can't lose money."** They can lose **everything they invested**, but no
  more.
:::

::: exam How this shows up on the exam
Definitions come up mainly as **True/False with a one-line explanation**: seniority (bonds > preferred > common),
limited liability, primary vs. secondary market, and whether dividends are guaranteed. The return statistics (11.7%
average, 20% SD, negative 10-year real returns) are context. Know the message ("stocks are risky, even over
long horizons"), not the exact numbers.
:::

::: recap Key takeaways
- Common stock = ownership with a **residual claim**, **limited liability** and **voting rights** (board of
  directors, proxy voting).
- Payouts (cash dividends, stock dividends, repurchases) are **uncertain** in timing and size. Nothing is promised.
- Seniority: **debt > preferred stock > common stock**. Preferred usually has a pre-set dividend and no vote.
- **Primary market** (VC, IPO, SEO): the firm raises money. **Secondary market** (exchanges, OTC): investors trade
  with each other.
- U.S. stocks: about 11.7% average annual return, 20% SD, large swings. Even 10-year average real returns can be
  negative.
:::
