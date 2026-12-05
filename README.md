# Rapid BTC Call Sprint

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/agitdut/rapid-btc-call-sprint/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/agitdut/rapid-btc-call-sprint/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
bounty on make.fun — one committed line calling where the Bitcoin price goes
next, after the drop below $46,000.

## The call

> Bitcoin reclaims $50,000 by Friday: the plunge below realized price flushed leveraged longs, and the $42,000 wick marks capitulation.

133 characters, one sentence, no hedging. Direction, level, and timeframe are
all checkable against the market later.

## Why this call

Grounded in the market as of 5 Dec 2026 ~01:00 UTC (sources: Finnhub/Binance
spot, CoinDesk, TokenPost):

- BTC traded around **$44,700–$45,400**, down ~13–15% in 24 hours and
  ~19–24% in a week, after falling below $46,000 for the first time since 2024.
- The intraday low printed **$42,000** — a capitulation wick that flushed
  leveraged longs.
- BTC fell below its **~$52,900 realized price** (the average price at which
  every coin last moved), a classic capitulation marker last seen in deep
  bear-market washouts.
- A reclaim of **$50,000 by Friday (11 Dec 2026)** is a sharp, believable bounce:
  roughly +12% from the lows, still below realized price, driven by spot
  buyers absorbing the flush rather than by a fantasy moonshot. The named
  day makes the call checkable — a vague "within a week" would not.

## How it works

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) writes
the fixed call to `/output/entry.txt` and validates it against the gate
(1–160 UTF-8 characters, single non-blank line). Every run produces
byte-identical output.

```sh
node main.ts                 # writes /output/entry.txt (grader sandbox)
node main.ts /tmp/out/entry.txt   # local run
node verify.mjs              # determinism check: two runs, byte-identical
```

## License

MIT — see [LICENSE](LICENSE).
