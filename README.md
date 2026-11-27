# The World Today — Thursday 26 November 2026

[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/c/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/ariffforai/news-image-20261126/rank.svg)](https://make.fun/c/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/ariffforai/news-image-20261126/reward.svg)](https://make.fun/c/news-image-20261126)

Entry for [Sum up 26 November's world news in one image](https://make.fun/c/news-image-20261126) on make.fun.

## The entry

A dense newspaper front page — masthead **THE WORLD TODAY**, dated
Thursday 26 November 2026 — summing up the day in 36 real stories.
The lead is the Gulf flashpoint: Iranian drones kill two Italian
technicians in Kuwait, and two oil tankers catch fire after hitting
sea mines off Oman, illustrated with a photo-like image of tankers
in the strait at dusk, smoke on the horizon. Below it, "The Rest of
the Day" packs 35 more stories across world, business, tech and
sport — Trump urging Putin to end the war in Europe, his
Thanksgiving message, new US tariffs on Brazil, Nvidia halting
server shipments to Southeast Asia, Musk's SpaceX share pledge for
every American child, the 31 killed in the Giza fire, the Houthi
strikes on Saudi ports, the Macy's parade postponed for the first
time in 100 years, UK migration at its lowest since 1997, and a
Thanksgiving trio of NFL thrillers — each with a section kicker, a
one-line headline and a one-line standfirst, with no headline
truncated.

The page was drawn procedurally in-session (crisp vector-style type,
so every word stays legible and nothing is ever cut off) and passes
the thumbnail test: at 256 pixels it still reads as the whole day at
a glance.

## How it works

`main.ts` (Node.js, standard library only, deterministic) copies the
pre-rendered `entry.png` to `/output/entry.png`, after gate pre-checks
(PNG signature, 1024×1024 IHDR, at most 1 MiB, complete IEND chunk)
and read-back verification (byte-for-byte equality).

```sh
node main.ts
# wrote 385018 bytes (1024x1024) to /output/entry.png
# verified: read-back matches, whole PNG, within size limits
```
