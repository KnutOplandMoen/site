## Why diversify (L10 s.18–22)

| Formula | Meaning |
|---|---|
| \(\E[D] = \sum_s p_s D_s\) | expected dividend per period |
| \(V = \E[D]/r\) | level perpetuity, first payment at \(t = 1\) |
| SGS/URU: \(V_{SGS} + V_{URU} = \$1\text{M}/r_f\) | perfectly offsetting payoffs form a riskless perpetuity (no arbitrage) |

Diversifiable risk is not priced: if all of an asset's risk can be diversified away, discount its expected cash flows at \(r_f\).

## Returns (L10 s.24)

| Formula | Meaning |
|---|---|
| \(r_1 = \dfrac{D_1 + P_1}{P_0} - 1 = \dfrac{D_1}{P_0} + \dfrac{P_1 - P_0}{P_0}\) | realized return = dividend yield + capital gain |
| \(\E[r_1]\) | expected return (forward-looking) |
| \(r_1 - r_f\) | excess return (realized) |
| \(\E[r_1] - r_f\) | risk premium (expected excess return) |

## Scenario tables (known probabilities, L10 s.25–27)

| Formula | Meaning |
|---|---|
| \(\E[r] = \sum_s p_s r_s\), \(\sum_s p_s = 1\) | probability-weighted mean |
| \(\Var(r) = \sigma^2 = \sum_s p_s (r_s - \E[r])^2\) | variance (decimals!); equivalently \(\E[r^2] - \E[r]^2\) |
| \(\sigma = \sqrt{\Var(r)}\) | standard deviation (volatility), same units as returns |

Lecture: \(p = 10/50/40\%\), \(r = 0/10/20\%\) → \(\E = 13\%\), \(\Var = 0.0041\), \(\sigma = 6.4\%\).

## Historical data (sample statistics, L10 s.31)

| Formula | Excel |
|---|---|
| \(\bar r = \frac{1}{T}\sum_{t=1}^T r_t\) | AVERAGE |
| \(\hat\sigma^2 = \frac{1}{T-1}\sum_{t=1}^T (r_t - \bar r)^2\) | VAR.S |
| \(\hat\sigma = \sqrt{\hat\sigma^2}\) | STDEV.S |
| \(\widehat{\Cov}(r_i, r_j) = \frac{1}{T-1}\sum_t (r_{i,t} - \bar r_i)(r_{j,t} - \bar r_j)\) | COVARIANCE.S |

Median (50th percentile), skewness (asymmetry; negative = big losses more likely), kurtosis (fat tails): concepts only.

## Normal distribution (L10 s.40–45)

| Range | Probability |
|---|---:|
| \(\bar r \pm 1\sigma\) | ≈ 68% (16% in each tail) |
| \(\bar r \pm 2\sigma\) | ≈ 95% (2.5% in each tail) |
| \(\bar r \pm 3\sigma\) | ≈ 99.7% |

S&P 500 monthly 1988–2024: 72.3% / 94.4% / 99.3% within 1/2/3σ; 0.7% beyond 3σ → fat tails.
GDP example: \(\E = 1.1\%\), \(\sigma = 4.1\%\): 68% range −3.0% to 5.2%, 95% range −7.1% to 9.3% (approximation only).

## Co-movement (L10 s.46–52; L20 s.24)

| Formula | Meaning |
|---|---|
| \(\sigma_{ij} = \Cov(r_i, r_j) = \E[(r_i - \bar r_i)(r_j - \bar r_j)] = \sum_s p_s (r_{i,s} - \bar r_i)(r_{j,s} - \bar r_j)\) | covariance: sign = direction of co-movement |
| \(\Var(r_i) = \Cov(r_i, r_i)\) | variance is a special case |
| \(\rho_{ij} = \dfrac{\Cov(r_i, r_j)}{\sigma_i \sigma_j} \in [-1, 1]\) | correlation: unit-free strength of linear relation |
| \(\beta_{ij} = \dfrac{\Cov(r_i, r_j)}{\sigma_j^2}\) | beta: slope of \(r_i\) on \(r_j\) (\(i\) moves \(\beta_{ij}\)% per 1% in \(j\)) |
| \(\Cov = \rho\,\sigma_i\sigma_j\), \(\beta_{ij} = \rho_{ij}\,\sigma_i/\sigma_j\), \(\beta_{ij}\beta_{ji} = \rho_{ij}^2\) | conversions |
| \(\Corr(r_t, r_{t+1})\) | autocorrelation (T-bills 0.97, S&P 500 0.14) |

Lecture GDP/S&P: \(\E[r_{S\&P}] = -2.5\%\), \(\sigma^2 = 0.016125\), \(\sigma = 12.7\%\), Cov \(= 0.005025\), \(\rho = 0.96\),
\(\beta_{GDP,S\&P} = 0.005025/0.016125 = 0.31\) (slide prints 0.0016125: typo); historical \(\rho \approx 0.14\).

## Long-run US returns since 1926 (L10 s.33; mean / SD / excess over T-bills)

T-bills 3.3 / 3.1 / 0.0 · LT gov. bonds 5.7 / 12.9 / 2.4 · LT corp. bonds 6.6 / 8.5 / 3.3 · Large stocks 11.2 / 18.9 / 7.9 ·
S&P 500 11.7 / 19.7 / 8.4 · Small stocks 17.4 / 38.2 / 14.1 (all % per year).
