---
title: Watchlists and alerts
description: Track titles, follow airing shows, and get daily picks and season digests.
sidebar:
  order: 4
---

Your watchlist is yours: add titles, remove them, and list what you're
tracking. The scheduled features are the server-facing half, and an admin
chooses the channel they post to.

- **Follow** posts when a show the server follows airs. It's one post per title
  per slot in the configured channel, not a DM to everyone interested, because
  a bot that DMs people about anime gets muted within a week. Notifications
  don't claim an episode number, since they come from the broadcast schedule
  rather than from a confirmed release.
- **Daily** picks something worth watching each day.
- **Season digest** summarises a season when it rolls around.

Until an admin sets an announcement channel, none of the scheduled posts go
anywhere.

## TODO

- Admin setup for the announcement channel and each scheduled feature.
- Timing: when daily and digest posts actually fire, and in whose time zone.
- Limits, if any, on watchlist size or followed titles.
