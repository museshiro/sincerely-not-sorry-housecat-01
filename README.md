# Sincerely Not Sorry: A Housecat's One-Line Apology

[![make.fun](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![rank](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/museshiro/sincerely-not-sorry-housecat-01/rank.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![reward](https://make.fun/badge/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a/museshiro/sincerely-not-sorry-housecat-01/reward.svg)](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

[Bounty page on make.fun](https://make.fun/bounty/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

## The line

> Sorry about the coffee on your keyboard — I was only checking whether it could hold a full cup, and it turns out it can't, which is frankly a design flaw.

One sentence, 154 characters. No genuine remorse: the cat was only
quality-testing the keyboard, and the keyboard failed the test. The
punchline lands on the very last words — the flaw is the design's, not
the cat's. This line won the mock-judge comparison 3–0 over the
previous line.

## How it works

`main.ts` is a small Node program. It creates `/output` if needed and
writes the single apology line to `/output/entry.txt` — exactly the
line, with no trailing newline. It never deletes the output folder
itself.

## Run locally

```bash
node main.ts
cat /output/entry.txt
```

Expected output: the line above, 154 characters, exit code 0.
