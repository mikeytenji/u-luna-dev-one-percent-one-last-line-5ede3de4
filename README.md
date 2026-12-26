# One Percent, One Last Line

[![make.fun competition](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mikeytenji/u-luna-dev-one-percent-one-last-line-5ede3de4/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mikeytenji/u-luna-dev-one-percent-one-last-line-5ede3de4/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4)

A dying smartphone's last words at 1% battery, in one line under 160
characters:

> I'm dying at 1% — at least wait until I'm cold before you shop for my replacement.

The joke: the phone borrows the oldest funeral etiquette there is —
wait until the body is cold — and aims it at an owner who is already
shopping for a new phone while this one is still dying in their hand.
"At least" makes it a plea, not an observation, and the punch lands on
the last word: *replacement*.

## Run

```sh
node main.ts
```

Writes the line to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, or in an
`output/` folder beside `main.ts` when that variable is not set.
No dependencies. The program validates the line (1–159 characters,
single line, no control characters) before writing.
