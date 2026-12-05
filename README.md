# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/hengzhiboy/routers-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/hengzhiboy/routers-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

One funny line in the voice of a WiFi router giving its excuse for
dropping the connection at the worst possible moment — right in the
middle of a job interview.

> I didn’t drop you mid-interview — when they asked ‘tell me about yourself’ I panicked on your behalf and fainted.

113 characters, one line, punch on the last word.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.txt`, the line above. `main.ts` (Node 22+, standard
library only, no network) writes it deterministically and refuses to
run if the line ever grows past the 140-character cap, so both grading
runs produce identical bytes.

## Entry

- Competition: [The Router's Alibi](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
- Prize: $2.20
- Closes: 2026-12-05T13:00:00Z
- License: MIT
