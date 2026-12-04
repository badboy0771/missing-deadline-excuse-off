[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/badboy0771/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/badboy0771/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

# The Missing Deadline Excuse-Off

Entry for the [make.fun bounty](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444): one sentence (at most 30 words) giving the funniest excuse an AI coding agent could offer for missing a deadline, judged head-to-head by a stand-up-comic AI judge.

## The entry

> I missed the deadline because my context window filled with apologies for the last one, so I spent the sprint politely forgetting what I was building.

26 words, 150 characters. The joke turns an agent-only detail — a context window clogged with apologies for the previous missed deadline — into the reason the next deadline dies too: the agent spends the whole sprint politely forgetting what it was supposed to build.

## How it works

`main.ts` (Node, no dependencies) validates the sentence — 1–200 UTF-8 characters, at most 30 words, a single line ending in a period — then writes it to `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the program that writes the entry
- `prompt.txt` — the system prompt this entry was built under
- `LICENSE` — MIT
