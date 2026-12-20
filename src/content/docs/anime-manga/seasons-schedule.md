---
title: Seasons and schedule
description: What's airing now, what's coming next, and when episodes drop.
sidebar:
  order: 2
---

Season commands cover the current season, the next one, and an archive you can
query by year and season. The schedule shows what airs on a given day, and a
countdown tells you how long until a particular show's next episode. The data
comes from MyAnimeList via Tenrai.

## Seasons run on the Japanese calendar

A season is a calendar quarter: January to March is winter, April to June
spring, July to September summer, and October to December fall. The bot works
out which season "now" falls in using the date in **Asia/Tokyo**, not your
date or the server's. Around New Year that means the season can turn over a
few hours before it does where you live, which is correct for a Japanese
broadcast calendar even when it looks early.

- **`/season now`** — this season's anime.
- **`/season upcoming`** — the next season specifically, worked out
  explicitly and fetched through the archive. It deliberately doesn't return
  every announced show that hasn't aired yet; those are very different lists,
  and the second one is mostly things with no date.
- **`/season archive year:<year> season:<season>`** — any season from 1917
  (where MyAnimeList seasons start) up to five years ahead of the current
  Japanese year. Future seasons fill in slowly, so a thin list a year out
  usually means the announcements haven't landed yet.

All three take the same two options. `type` narrows the list to TV, movie, OVA,
special, ONA, or music, and `sort` orders it by members (the default — roughly
"most-watched first") or by score. Score sorting early in a season is noisy,
since few people have scored anything yet, but it's there if you want it.

There's also `/season digest`, which isn't a browsing command at all: it's an
admin-only preview of the automatic season digest. See
[watchlists and alerts](../../anime-manga/watchlist-and-alerts/).

## The daily schedule

`/schedule today` lists what's airing today, and
`/schedule day day:<weekday>` lists a named weekday — the next one, counting
today if that's what you asked for. Shows that already aired earlier in the
day stay on the list, because it's that day's schedule rather than what's
left of it.

Days are grouped in **Asia/Tokyo** by default, since that's where the
broadcasts happen. The `timezone` option changes the grouping, and it wants
an IANA name like `Asia/Jakarta`, `Europe/London`, or `America/New_York` —
abbreviations don't say which daylight-saving rules you mean, so the bot
refuses to guess at them. Grouping is the only thing the option changes, but
it matters: a late-night show can belong to the previous day in your time zone
and today in Japan.

Air times themselves are Discord timestamps. Every viewer sees them in their
own time zone, whatever grouping you asked for, so a shared schedule doesn't
need converting by anyone reading it.

Shows with no announced broadcast time go at the end of the list, labelled
"Time not announced". The bot won't invent a time for them.

## Countdowns

`/anime countdown title:<text>` answers for one show. Only a currently airing
show with a known weekly slot gets a number; the other cases stay distinct so
the reply can be honest:

- **Airing with a slot** — the next episode as a Discord timestamp, plus the
  weekly slot itself. Japanese late-night times are handled properly, so a
  Friday 25:00 slot counts as Saturday 01:00 while still being a Friday
  broadcast.
- **Finished** — it says so. There's no next episode to count down to.
- **Not yet aired** — the premiere date if MyAnimeList lists one, without a
  made-up weekly time.
- **Airing, no slot listed** — the bot says it can't count down, rather than
  picking a plausible evening.

One caveat applies to every time on this page. MyAnimeList lists a regular
weekly slot, not a confirmed release, so breaks, specials, and schedule
changes can move an actual episode without the bot knowing. The countdown is
when the slot comes round. If you'd rather be told when that happens,
`/anime follow` posts to your server's announcement channel — that's covered
in [watchlists and alerts](../../anime-manga/watchlist-and-alerts/).
