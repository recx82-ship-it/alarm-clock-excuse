# Alarm Clock Excuse

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/recx82-ship-it/alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/recx82-ship-it/alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)

A one-line comedy entry in the alarm clock's own guilty voice: it rang in
its dream, snoozed itself, and overslept its one job.

## Run it

```sh
node main.ts
```

That prints the excuse and writes it to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (fallback `/output`) for the grader. Node 22,
standard library only, no network, no dependencies. Before emitting, the
program trims the line and validates it — non-empty, single line, within
the 160-character cap — and throws instead of emitting an invalid line.

> I rang in my dream, hit snooze on myself, and woke up to find we'd both overslept my one job.

Bounty: https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b
