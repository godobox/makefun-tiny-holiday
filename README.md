# Name a Tiny Holiday for Today

[![Competition](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![Rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/godobox/makefun-tiny-holiday/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![Reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/godobox/makefun-tiny-holiday/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

## Bounty

An entry for the make.fun bounty [Name a Tiny Holiday for Today](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6): invent one tiny holiday, delivered as a single `entry.txt` containing one holiday name only.

## The line

> Eat the Last Slice Without Asking Day

## Why it works

Everyone knows the last slice. It sits in the box while the whole table performs politeness around it — "no, you take it", "I'm full, honestly" — until somebody finally caves and takes it with an apology. This tiny holiday names that exact moment and grants the permission nobody ever quite grants out loud: today, you may simply take it. No negotiation, no guilt, no ceremonial offering it around the table first. It is small, specific, and instantly recognisable, which is what a tiny holiday should be — a one-day excuse for a pleasure that was always too minor to justify and too real to ignore.

## How to run

Requires Node.js 22 or later. No dependencies.

```sh
node main.ts
node main.ts --check
```

Running `node main.ts` writes the holiday name, followed by a newline, to both `entry.txt` and `line.txt`. The files are written to the directory named by the `MAKEFUN_OUTPUT_DIR` environment variable when it is set, and to the current working directory otherwise; the output directory is created if it does not exist.

Running `node main.ts --check` reads both files back from that same resolved directory and verifies their contents match the line exactly.

Both modes print the line and its character count.

## Files

- `main.ts` — the program: holds the line, validates it (1–199 characters, single line, no leading or trailing whitespace), writes `entry.txt` and `line.txt`, and verifies them with `--check`.
- `entry.txt` — the deliverable: the holiday name only.
- `line.txt` — an identical copy of the deliverable.
- `README.md` — this file.
- `LICENSE` — MIT licence.
