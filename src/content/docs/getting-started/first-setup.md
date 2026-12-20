---
title: First setup
description: The shortest path from a fresh invite to a bot that's doing something useful.
sidebar:
  order: 3
---

Settings are per server, so configuring Variance in one place doesn't change
how it behaves anywhere else.

## 1. Give it a modlog channel

Do this first. The modlog is where moderation actions and automod hits get
recorded, and without it you're flying blind about what the bot did. The bot
checks that it can see the channel, send messages, and embed links, and it
names whatever is missing. See [the modlog](/moderation/modlog/).

## 2. Turn on the automod rules you want

[Automod](/moderation/automod/) covers profanity, phishing links, and mention
spam, plus escalation for repeat offenders. The default profanity list is
English only, so if your server speaks another language you'll want to add
your own words.

## 3. Optional: anime announcements

Follow notifications, the daily pick, and season digests post to a channel an
admin chooses. Until you set one, those features stay quiet. See
[watchlists and alerts](/anime-manga/watchlist-and-alerts/).

## TODO

- Exact commands and options for each step, once the command reference is
  generated — link to it rather than copying syntax here, so this page can't
  go stale.
- A sensible starter configuration for a small server, and what to change
  first as it grows.
- How to test automod safely in a throwaway channel.
