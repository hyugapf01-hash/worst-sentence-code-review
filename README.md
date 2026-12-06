# worst-sentence-code-review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/hyugapf01-hash/worst-sentence-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/hyugapf01-hash/worst-sentence-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

make.fun entry for "The Worst Sentence in a Code Review" — the single most painful sentence you could hear in a code review:

> Your PR description says 'minor refactor', but the diff touches 43 files, so I'm reading it like a ransom note.

The line is the sentence itself, spoken by the reviewer: it names the concrete artefacts of real review work (the PR description, the diff, the file count), and the punchline is fresh — nobody calls a diff a ransom note, yet every reviewer has felt exactly that.

## Run it

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` (Node 22, standard library only, no dependencies) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). It enforces the competition gate in code before writing: exactly one line (no newline characters), exactly one sentence, 1–280 characters, not only whitespace — and prints the character count to stdout.

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim
