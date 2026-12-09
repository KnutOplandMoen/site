---
title: 'Who Uses Finance, and for What'
summary: 'Households, businesses, and financial markets and institutions: the problems each one solves with finance, what the course means by crowdsourcing and incentives, and a map of the whole course.'
slides: 'Syllabus "Introduction" bullets; L1 s.21; L8 s.8, s.38; L20 s.6–7'
minutes: 12
---

::: motivation
Finance is not only about Wall Street. A 30-year-old deciding how much to save for retirement, a founder deciding
whether to accept a VC's term sheet, and a manufacturer deciding whether to build a plant all use the same tools. The
syllabus opens the course with "the big picture: finance from the user's perspective (households, businesses,
financial markets and institutions)". This page gives that big picture. It is a map of the problems the rest of the
course solves.
:::

::: note What this page is based on
The lecture slides for this part of the 9/9 introduction were not distributed (the L1 deck jumps from slide 4 to
slide 15). This page is a concise overview built on the syllabus bullets, on remarks made elsewhere in the lectures,
and on the final review's look back at the introduction (L20 s.6–7). It introduces no new formulas: the only
calculations are plain present values and NPVs from the next chapter. Some descriptions (how banks or insurers work,
for example) are general background rather than course material. Anything that goes beyond the course is labelled
**Beyond the course** and is never tested.
:::

## What finance does: moving value across time and across risk

Every user of finance is trying to do one or both of two things:

1. **Move money across time.** Spend now and pay later (borrowing), or give up spending now to spend later (saving and
   investing). The price of moving money through time is the **interest rate / discount rate**, which is principle 2,
   today > tomorrow.
2. **Move risk to whoever is most willing to bear it.** Insurance, diversification and hedging let someone who
   dislikes a risk pay someone else to carry it. The price of risk is the **risk premium**, which is principle 3,
   safe > risky.

Markets make both possible at fair, consistent prices because competition removes arbitrage (principle 4).

<figure class="fig">
<svg viewBox="0 0 340 430" width="100%" style="max-width:420px" role="img" aria-label="Flows between households, financial markets and institutions, and businesses">
  <rect x="30" y="8" width="280" height="66" rx="10" class="soft1"/>
  <rect x="30" y="148" width="280" height="86" rx="10" class="soft2"/>
  <rect x="30" y="308" width="280" height="66" rx="10" class="soft1"/>
  <text x="170" y="37" text-anchor="middle" font-weight="700" style="font-size:17px">Households</text>
  <text x="170" y="60" text-anchor="middle" style="font-size:15px">save, borrow, insure</text>
  <text x="170" y="174" text-anchor="middle" font-weight="700" style="font-size:17px">Financial markets</text>
  <text x="170" y="195" text-anchor="middle" font-weight="700" style="font-size:17px">and institutions</text>
  <text x="170" y="219" text-anchor="middle" style="font-size:15px">banks, exchanges, funds</text>
  <text x="170" y="337" text-anchor="middle" font-weight="700" style="font-size:17px">Businesses</text>
  <text x="170" y="360" text-anchor="middle" style="font-size:15px">invest, finance, hedge</text>
  <line x1="150" y1="74" x2="150" y2="140" class="s1"/><polygon points="144,139 150,148 156,139" class="f1"/>
  <line x1="190" y1="148" x2="190" y2="83" class="s2"/><polygon points="184,83 190,74 196,83" class="f2"/>
  <text x="140" y="116" text-anchor="end" style="font-size:15px">savings</text>
  <text x="200" y="107" text-anchor="start" style="font-size:15px">returns,</text>
  <text x="200" y="126" text-anchor="start" style="font-size:15px">loans</text>
  <line x1="150" y1="234" x2="150" y2="300" class="s1"/><polygon points="144,299 150,308 156,299" class="f1"/>
  <line x1="190" y1="308" x2="190" y2="243" class="s2"/><polygon points="184,243 190,234 196,243" class="f2"/>
  <text x="140" y="267" text-anchor="end" style="font-size:15px">capital</text>
  <text x="140" y="286" text-anchor="end" style="font-size:15px">(debt, equity)</text>
  <text x="200" y="267" text-anchor="start" style="font-size:15px">interest,</text>
  <text x="200" y="286" text-anchor="start" style="font-size:15px">dividends</text>
  <text x="170" y="400" text-anchor="middle" style="font-size:14px">Market interest rates reflect a “consensus”</text>
  <text x="170" y="419" text-anchor="middle" style="font-size:14px">discount rate of individuals (L1 s.21)</text>
</svg>
<figcaption>Savings flow from households through markets and institutions to businesses, which invest them. Cash
flows from the investments come back as interest and dividends. The interest rate at which savers and borrowers
meet reflects a "consensus" discount rate of all of them (L1 s.21).</figcaption>
</figure>

## Households

Households face finance problems throughout their lives. Most of them are NPV problems in disguise:

| Household question | Tool | Where in the course |
|---|---|---|
| How much should I save each year to retire with $2M? | Growing annuity | [Annuities](/ch/npv/annuities/) |
| Which mortgage, and should I refinance? | Annuity, amortization | [Mortgages](/ch/npv/mortgages/) |
| Is an MBA worth it? | NPV of two salary streams | [Annuities](/ch/npv/annuities/) |
| Will inflation eat my savings? | Real vs nominal rates | [Real vs nominal](/ch/npv/real-nominal/) |
| How should I invest: stocks, bonds, T-bills? | Diversification, efficient portfolios | [Portfolios](/ch/portfolios/), [CAPM](/ch/capm/) |
| Should I insure or hedge a risk? | Forwards, options | [Risk management](/ch/risk-management/), [Options](/ch/options/) |

The key point: borrowing and lending let a household **separate when it earns from when it spends**. At the market
rate, the present value of its income is what it can afford to spend today.

:::: example Borrowing against next year's income
Maya earns $30,000 this year and $52,500 next year, with certainty. She can borrow or lend at 5%.
(a) What is the most she could spend today? (b) She decides to spend $45,000 this year. How much does she borrow,
and how much is left to spend next year?

::: solution
(a) Borrowing against next year's income, the most she can spend today is the PV of her income:
\[ \PV = 30{,}000 + \frac{52{,}500}{1.05} = 30{,}000 + 50{,}000 = \$80{,}000. \]
(b) Spending $45,000 while earning $30,000 means she **borrows $15,000**. Next year she repays
\(15{,}000 \times 1.05 = \$15{,}750\), which leaves \(52{,}500 - 15{,}750 = \$36{,}750\) to spend.

Check with PVs: \(45{,}000 + 36{,}750/1.05 = 45{,}000 + 35{,}000 = \$80{,}000\). Any plan that spends all of her
income has the same PV as that income. The market lets her move money between the two years at the 5% exchange rate.
:::
::::

<div data-q="introduction-users-of-finance-04"></div>

## Businesses

A business faces three families of decisions. The split between investment and financing is on L8 s.18 ("previous
units covered how to value projects … now turn to how to finance these projects"), and the three units of the course
are on L8 s.38:

1. **Investment (capital budgeting): which projects should we undertake?** Build the plant, launch the product, buy
   the competitor? The answer is the **NPV rule**: take projects whose cash flows are worth more than they cost
   (Part A: [NPV](/ch/npv/), [Capital budgeting](/ch/capital-budgeting/)).
2. **Financing: how do we pay for them?** Issue stock, borrow, raise venture capital, and in what mix? (Part B:
   [Stocks](/ch/stocks/), [Bonds](/ch/bonds/), [Startups](/ch/startups/), [Capital structure](/ch/capital-structure/)).
3. **Risk management: which risks do we keep, and which do we hedge?** Fuel prices, exchange rates, interest rates
   (Part C: [Risk management](/ch/risk-management/), [Forwards and futures](/ch/forwards-futures/),
   [Options](/ch/options/)). The discount rate for each project also comes from Part C ([CAPM](/ch/capm/)).

:::: example An investment decision and a financing decision
A firm can build a plant for $5 million today. It will generate $600,000 a year forever, starting next year. The
appropriate discount rate is 10%. Should it build? Does it matter whether the plant is paid for with new shares or
with a bank loan?

::: solution
The plant's cash flows are a perpetuity (see [Perpetuities](/ch/npv/perpetuities/)):
\[ \PV = \frac{600{,}000}{0.10} = \$6{,}000{,}000, \qquad \NPV = -5{,}000{,}000 + 6{,}000{,}000 = +\$1{,}000{,}000. \]
Build: the owners' wealth rises by $1 million today. This is the **investment** decision.

How to pay for it is the **financing** decision. In Part B you will see a striking result (Modigliani–Miller). In a
world without taxes or other frictions, the financing mix does **not** change the value created by the project.
Value comes from the plant's cash flows, not from how they are split among investors. Taxes and the costs of
financial distress are what make financing matter in practice.
:::
::::

<div data-q="introduction-users-of-finance-08"></div>

## Financial markets and institutions

Between savers and businesses sit **financial markets** (stock exchanges, bond markets, derivatives markets) and
**financial institutions** (banks, pension funds, insurers, mutual funds, venture capital funds). The syllabus names
them as the third user of finance but no slide lists what they do; the course studies them through the markets and
contracts of later chapters: [equity markets](/ch/stocks/equity-markets/) (primary and secondary markets),
[fixed-income markets](/ch/bonds/fixed-income-markets/), [portfolios](/ch/portfolios/),
[risk management](/ch/risk-management/) and [venture capital](/ch/startups/).

::: note Beyond the course: a textbook list of what markets and institutions do
This list is general background, not slide content, and it is not tested.

- **Intermediation across time.** Bond and stock markets let firms raise money directly from investors (primary
  market), and let investors trade with each other later (secondary market)
  ([Equity markets](/ch/stocks/equity-markets/), [Fixed-income markets](/ch/bonds/fixed-income-markets/)).
- **Pooling and sharing risk.** A fund diversifies across hundreds of stocks ([Portfolios](/ch/portfolios/)).
  Futures and options let a farmer and a food company trade price risk ([Risk management](/ch/risk-management/)).
- **Price discovery.** Market prices summarize what many participants know and want.
- **Screening, monitoring and incentives.** A VC fund evaluates hundreds of startups, funds a few, sits on their
  boards and releases money in stages ([Startups](/ch/startups/)).
:::

## Crowdsourcing and incentives: why markets work

The syllabus's list of principles ("money today vs. tomorrow, risk aversion, absence of arbitrage, incentives for
crowdsourcing and collaboration") differs from the slides' list in one item: instead of "more > less" it names
"**incentives for crowdsourcing and collaboration**".

::: example The course's example: DARPA's red balloons (L20 s.6)
When the final review looks back at "the big picture" of the introduction (L20 s.6), it recalls one challenge:
**find 10 red balloons placed at fixed locations across the U.S.** DARPA planned to display the balloons for **two
days**, and a **$40,000 prize** went to the first team to find all 10.

Think about what that takes. No single team, however well funded, can search a whole country in two days. The
information already exists: thousands of people walk or drive past each balloon. But it is scattered across
strangers who have no reason to look up, let alone to tell anyone. Winning is a problem of **incentives**: getting
many people to search (crowdsourcing) and to pass on what they know to one team (collaboration).
:::

::: note Beyond the course: how the challenge was won
The slide gives only the three facts above. For the curious: the challenge ran in December 2009, and a team from
MIT found all ten balloons in under nine hours. It promised a share of the prize not only to whoever spotted a
balloon but also to the person who had recruited that finder, to that person's recruiter, and so on, so people had a
reason to recruit others as well as to search. The details of this scheme are not part of the course and are not
tested.
:::

<div data-q="introduction-users-of-finance-14"></div>

Financial markets face the same problem all the time, and two ideas explain how they solve it.

**1. Market rates are a consensus.** The lecture's statement is about interest rates: they "should reflect
'consensus' average discount rate of individuals" (L1 s.21). Patient savers lend, impatient borrowers and investing
firms borrow, and the rate settles where the two sides balance, so it pools the time preferences of many people.
(Reading this more broadly, as "market prices aggregate everyone's information", is our interpretation; the slides
make the point only for interest rates.) Competition among many traders is also what makes arbitrage "close to
nonexistent in the data" (L8 s.8). Whoever spots a mispricing has an incentive to trade on it, and trading on it corrects it. That
is why, for most decisions in this course, we can take market rates and prices as given and use them to discount.
The same slide adds that *your* own time value of money may differ from the market rate, a subtlety that "we'll
often ignore" (L1 s.21). The market rate is what you can actually borrow or lend at, so it is the opportunity
cost of money.

::: note Beyond the course: why owners with different patience agree on NPV
Textbooks show that, because owners can borrow and lend at the market rate, an impatient and a patient shareholder
both want the firm to maximize NPV at the market rate (the "Fisher separation" result). The course does not develop
this argument and it is not tested; just use the market rate.
:::

**2. Collaboration needs aligned incentives.** Finance lets people who have money work with people who have ideas,
but the two sides do not share the same information or the same interests. A founder knows more about the startup
than the VC does. A manager spends shareholders' money. A borrower may take risks that hurt the lender. Financial
contracts are built to align these incentives:

| Collaboration | Incentive problem | Contractual answer | Course chapter |
|---|---|---|---|
| Founder and VC | Founder knows more; may waste money | Staged financing, convertible preferred stock, covenants | [Term sheets and staging](/ch/startups/term-sheet-staging/), [Convertibles and covenants](/ch/startups/convertibles-covenants/) |
| Shareholders and lenders | Risk shifting near default | Covenants, conservative leverage | [Distress and the trade-off theory](/ch/capital-structure/distress-tradeoff/) |
| Many small investors and one firm | No single investor can run the firm | Equity shares, voting rights, listed markets | [Equity markets](/ch/stocks/equity-markets/) |

::: pitfall Two tempting oversimplifications
- **"Finance is about making money from trading."** Most of finance is about *allocating* resources. It decides which
  projects get funded and who bears which risk. Trading profits from mispricing are rare in competitive markets.
- **"A project should only be done if the firm has the cash."** A positive-NPV project can be financed in the market:
  investors will fund it because it is worth more than it costs. The investment decision (NPV) comes first, and the
  financing decision is separate.
:::

## The course from the user's point of view

| Part | Big question | Main users | Chapters |
|---|---|---|---|
| Part A: Valuing an asset, a project or a company | What is it worth, and should we do it? | Households, firms | [NPV](/ch/npv/), [Capital budgeting](/ch/capital-budgeting/) |
| Part B: Raising capital | How do we pay for it, and what are the securities worth? | Firms, investors | [Stocks](/ch/stocks/), [Bonds](/ch/bonds/), [Bond risk](/ch/bond-risk/), [Startups](/ch/startups/), [Capital structure](/ch/capital-structure/) |
| Part C: Managing risk | How is risk priced, diversified and hedged? | Investors, firms | [Risk statistics](/ch/risk-statistics/), [Portfolios](/ch/portfolios/), [CAPM](/ch/capm/), [CAPM in the data](/ch/capm-evidence/), [Risk management](/ch/risk-management/), [Forwards and futures](/ch/forwards-futures/), [Options](/ch/options/), [Option pricing](/ch/option-pricing/) |
| Cases | Apply everything to a real decision | Firms, investors | [Tottenham, Strava, Buffett](/ch/cases/) |

::: exam
This page is context, not computation. Expect at most a T/F whose explanation uses one of these ideas: "the project
should be taken if NPV > 0, regardless of whether the firm has cash on hand", "market rates reflect a consensus
discount rate", "staging gives the VC the option to abandon and keeps the founder's incentives aligned". The
calculations behind each user's problem are tested in the linked chapters.
:::

::: recap
- Finance moves value **across time** (borrowing, saving, investing) and **across risk** (insurance, diversification,
  hedging).
- **Households** save, borrow, invest and insure. Their problems are annuities, mortgages, inflation and portfolios.
- **Businesses** make investment (NPV), financing (debt and equity) and risk-management decisions.
- **Financial markets and institutions** connect savers with businesses. The course studies them through stocks,
  bonds, portfolios, derivatives and venture capital.
- Market interest rates reflect a **"consensus" discount rate** of many savers and borrowers (L1 s.21), and
  competition makes arbitrage close to nonexistent (L8 s.8). Contracts (equity, staging, covenants) align the
  **incentives** of people who collaborate through finance. The course's emblem of this is DARPA's red-balloon
  challenge (L20 s.6): scattered information is only gathered when people have a reason to search and share.
:::
