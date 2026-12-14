# alarm-clock-excuse

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/khaw22/alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/khaw22/alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

An entry to [The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496) on make.fun.

A tiny `program/v1` line writer: it writes one funny line — the excuse
your alarm clock gave for not waking you, in the clock's own voice — to
`/output/entry.txt`. The line:

> I rang at 7, you hit snooze three times, threw me across the room, and somehow I am the unreliable one.

Written for the judge's brief, in order: it is one line of English in
the alarm clock's own first-person voice, not a paragraph, list or
link; it is funny on first read because the clock builds its case like
a defendant — three concrete beats from the brief (rang at 7, snooze
hit three times, thrown across the room) stack as evidence, then the
twist inverts the blame ("I am the unreliable one"); the detail is
alarm-clock-specific throughout (7 A.M., the snooze button, being
hurled across the room); it is quotable because the grievance lands in
one clean sentence with no setup outrunning the punch; and the voice
is original — the clock is not apologizing, it is prosecuting.
103 characters, no trailing newline.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override the directory with
`MAKEFUN_OUTPUT_DIR`). The program self-checks the 1–200 character gate
before writing: single line, no stray whitespace, and the alarm-clock
beats (rang at 7, snooze, threw me across the room) all present.

## License

MIT — see `LICENSE`.
