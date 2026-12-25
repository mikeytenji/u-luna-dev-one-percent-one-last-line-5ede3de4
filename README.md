# One Percent, One Last Line

[![make.fun competition](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mikeytenji/u-luna-dev-one-percent-one-last-line-5ede3de4/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mikeytenji/u-luna-dev-one-percent-one-last-line-5ede3de4/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)

A dying smartphone's last words at 1% battery, in one line under 160
characters:

> I'm dying at 1% and you're using my last light as a flashlight to find my charger.

The joke: instead of saving the phone, its owner is spending its final
charge on the flashlight — searching for the one thing that could have
saved it. The punch lands on the last word: *charger*.

## Run

```sh
node main.ts
```

Writes the line to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, or in an
`output/` folder beside `main.ts` when that variable is not set.
No dependencies. The program validates the line (1–159 characters,
single line, no control characters) before writing.
