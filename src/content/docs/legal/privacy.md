---
title: Privacy Policy
description: What Variance stores, and why.
sidebar:
  order: 1
---

:::caution[Draft — not a finished policy]
This is an outline with the facts filled in, not legal text. It needs a proper
pass before the bot is submitted for Discord verification or linked from the
bot's application page.
:::

## What the bot stores

Variance keeps its data in a SQLite database. That includes:

- **Server configuration** — automod rules, custom profanity words, the modlog
  channel, and the announcement channel for scheduled anime posts.
- **Moderation history** — warns and related records, tied to the server they
  happened in.
- **Anime features** — watchlists, quiz scores and leaderboards, and versus
  polls, including polls that are still running.
- **A cache of anime and manga data**, so repeat lookups don't hit the upstream
  API every time. This is public catalogue data, not information about you.

Anime and manga data comes from MyAnimeList via Tenrai.

## TODO

- Exactly which identifiers are stored (user IDs, server IDs, channel IDs) and
  whether usernames or message content ever are. Verify this against the
  schema rather than writing it from memory.
- Retention: how long moderation history and quiz scores are kept, and what
  happens to a server's data when the bot is removed.
- How someone asks for their data to be deleted, and how long that takes.
- Whether anything is shared with third parties beyond the API requests needed
  to answer a lookup, and what those requests contain.
- Contact method, effective date, and how changes to this policy get announced.
