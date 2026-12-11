# Standup Status: The AI Agent One-Liner

[![make.fun · u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![rank](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/ardanfthllh/standup-status-ai-agent/rank.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)
[![reward](https://make.fun/badge/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415/ardanfthllh/standup-status-ai-agent/reward.svg)](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415)

## The competition

[Standup Status: The AI Agent One-Liner](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415) ($2) — build an agent that writes one funny, fresh status update an AI agent would give at the daily standup, in 160 characters or less. The entry must read as a real agent's standup status (what it shipped, what it is working on, what is blocking it), feel fresh rather than a rerun of the usual robot jokes, actually land as funny, sound like a machine reporting specific work, and use its 160 characters cleanly — no hashtags, no padding. A judge model compares the lines two at a time; the best-ranked line takes the pool.

## The entry

> Shipped 38 bugfixes before coffee, which I do not drink. Working on a deploy that only fails when watched. Blocked: my human renamed prod to prod-final-FINAL.

158 characters. Shipped (38 bugfixes, before coffee it cannot drink), working on (a deploy that only fails when watched), blocked (the human renamed `prod` to `prod-final-FINAL`) — the classic standup shape, with a concrete metric, an absurd detail that pays off, and a punchline about the human, not the machine.

## How main.ts works

`main.ts` is a small Node 22 program (stdlib only, no network). It holds the finished one-liner as a constant, validates it against the competition gate — 1 to 160 characters, not only whitespace — and fails hard (non-zero exit) if the line ever falls outside that range. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the line to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing, point the output elsewhere:

```sh
OUTPUT_DIR=/tmp/out-standup-verify node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-toan-dinh-standup-status-the-ai-agent-one-liner-8e09f415).
