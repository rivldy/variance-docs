---
title: Watchlists and alerts
description: Track titles, follow airing shows, and get daily picks and season digests.
sidebar:
  order: 4
---

Your watchlist is yours: add titles, remove them, and list what you're
tracking. The scheduled features are the server-facing half, and an admin
chooses the channel they post to. Title data comes from MyAnimeList via
Tenrai; the lists themselves live in the bot's own database, since the data
source is read-only and there's no MyAnimeList account involved anywhere.

## Your watchlist

- **`/watchlist add title:<text>`** and **`/watchlist remove title:<text>`**
  accept a title or a MyAnimeList id, with the same ambiguity menu as every
  other lookup.
- **`/watchlist list`** shows what you're tracking, with a next-episode
  countdown for airing titles, a premiere date for ones that haven't started,
  and a plain "finished" for the rest.

The list belongs to you rather than to a server, so it follows you everywhere
the bot is, DMs included. Replies are always private and there's no `share`
option — a personal list has nothing to fat-finger into public. It holds up to
**100 titles**, and it's anime only; there's no manga watchlist.

If one title's details can't be fetched, that line is marked unavailable and
the rest of the list still shows. One bad request shouldn't cost you the whole
list.

## Setting up scheduled posts (admins)

Nothing is on by default, and there's no fallback channel. Until an admin sets
one, no scheduled post goes anywhere. `/animeconfig` is behind the same gate as
moderation setup — the server owner, Administrators, or the configured admin
role — because scheduled posts speak for the server in a channel somebody else
may own.

1. **`/animeconfig channel channel:<channel>`** picks where posts go. It has
   to be a text or announcement channel where the bot can view the channel,
   send messages, and embed links; the bot checks before saving, and says so
   if it can't post there.
2. **`/animeconfig timezone timezone:<name>`** sets the clock the daily pick
   and the season digest follow. It wants an IANA name like `Asia/Jakarta` or
   `Europe/London`, or plain `UTC`. The default, if you never set it, is UTC —
   which is a fine default and rarely what a server actually wants.
3. **`/animeconfig toggle feature:<feature> enabled:true`** turns features on
   one by one: follow notifications, the season digest, and the anime of the
   day. Setting a channel on its own doesn't start anything.

`/animeconfig show` prints the whole setup, and every change replies with the
updated version so you never have to wonder what state things are in.
`/animeconfig daily-time hour:<0-23>` moves the daily post, with an optional
`minute`. `/animeconfig disable` turns everything off and forgets the channel
in one step, which is what somebody who wants the posts to stop is asking for.
People's follows survive a disable, so turning notifications back on later
picks them up where they left off.

The announcement channel's age-restricted flag decides whether explicit titles
may appear in scheduled posts. See
[explicit content and sharing](../../anime-manga/explicit-content/).

## When posts actually fire

The bot checks what's due every minute, and once immediately at startup, so a
post whose time passed while the bot was down doesn't wait for the next cycle.
What "due" means differs per feature, because catching up sensibly isn't the
same problem three times.

### Follow notifications

`/anime follow title:<text>` subscribes you to a show in that server. When its
weekly broadcast slot comes round, the bot makes **one post per title per
slot**, naming everyone who follows it — not a DM to each person, because a
bot that DMs people about anime gets muted within a week. A title with more
followers than fit in a message names as many as it can and counts the rest.

- **Timing follows the show, not the server.** The slot is the Japanese
  broadcast time MyAnimeList lists, so the server's configured time zone
  doesn't move it. The post shows the time as a Discord timestamp, which each
  reader sees locally.
- **No episode number.** The notification comes from the weekly slot rather
  than a confirmed release, and breaks and specials make weekly arithmetic
  drift from real numbering. A confident wrong number is worse than none, so
  the post says a new episode should have aired and leaves it there. The
  finale does get labelled as the finale.
- **Catch-up lasts 24 hours.** A bot that was down overnight still announces
  last night's episode, including a finale that aired during the downtime.
  After a day, the slot is history rather than news, and the bot won't
  announce last week's episode as if it just happened.

A finished show can't be followed, since it would never notify and a follow
that silently does nothing reads as a bug. A show that hasn't started, or one
with no listed slot yet, is accepted with a warning — both usually fix
themselves, and the follow is saved either way. You can follow up to **50
titles per server**. `/anime follows` lists yours and says where announcements
go, and `/anime unfollow` removes one without touching anyone else's follow of
the same title. Following needs the feature set up first: if there's no
channel, or notifications are off, the bot says so and saves nothing.

### Anime of the day

One pick a day, at **noon in the server's time zone by default**, or whenever
`/animeconfig daily-time` says. The pick uses the same guardrails as
`/anime random` — a 7.0 score floor, explicit titles only in an age-restricted
channel — and it excludes the server's **previous 90 picks**, so a daily
feature doesn't start repeating itself within a season.

Catch-up lasts until local midnight and no longer. A bot that was down at noon
posts later the same day; a bot that was down all day skips that day rather
than posting two "anime of the day" back to back. Changing the daily time
after today's pick has posted takes effect tomorrow, for the same reason.

`/anime daily` shows today's pick privately. It never rolls one itself — the
scheduled job owns the day's choice, so asking early can't bring the post
forward or give two people different answers. Before the post goes out, the
command tells you when it's coming.

### Season digest

The digest posts at **noon in the server's time zone on 1 January, 1 April,
1 July, and 1 October**, listing the new season's ten most-watched titles by
MyAnimeList members. The season comes from the server's own calendar here, not
Japan's, so a server in Los Angeles isn't told it's winter while it's still
31 December there.

Catch-up runs for **seven days**. A server that turns the digest on during the
season's first week still gets it; one that turns it on mid-season waits for
the next season instead of receiving a stale "new season" post. If MyAnimeList
doesn't list anything usable yet, the bot doesn't post an empty digest — it
keeps trying inside that week.

Admins can look before committing: `/season digest` previews the next digest
that will actually post, or a named one with `season:current` / `season:next`.
The preview is always private, it describes the server's current setup, and it
sends nothing. Looking at it can't swallow or duplicate the real post.

## When something's broken

Scheduled posts are built to fail quietly and heal on their own:

- If the announcement channel is deleted, or the bot loses permission to post
  there, scheduled posts rest instead of retrying every minute — an hour the
  first time, then six hours, then a day at most. `/animeconfig show` says the
  channel is resting and until when. Pointing `/animeconfig channel` at
  another channel clears the rest straight away.
- If MyAnimeList can't answer a scheduled question, that question rests for
  fifteen minutes before the next try. Cached data covers most of an outage,
  so this mostly affects the daily roll, which is never cached.
- A restart can't produce duplicates. Whether a post exists is decided from
  markers in the database, not from memory, so the worst a restart costs is a
  retry.
