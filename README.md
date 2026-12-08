# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/nandorp28/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/nandorp28/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A program that writes one two-sentence BTC call for tomorrow (Wednesday 9 December 2026) to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## The call

> BTC closes 9 Dec at $46,200: rejected at the $48,767 high on fading volume, Friday's $535.7M ETF outflow keeps sellers in control, and traders de-risk into Wednesday's 19:00 UTC Fed decision with the 25bp hike already 95% priced, so no dovish surprise can land before the close. Wrong on an hourly close above $48,767, reclaiming the 7 Dec high.

One direction, one price path, one named catalyst (the Fed decision, with the priced-in hike as the mechanism), and one exact, checkable invalidation level.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Self-contained and deterministic: no network, no file reads, no clocks. The program verifies the 1–400 character, 1–2 sentence gate before writing.
