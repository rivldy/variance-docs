---
title: Quiz and versus
description: A multiple-choice quiz with a server leaderboard, and head-to-head polls.
sidebar:
  order: 5
---

## Quiz

The quiz asks you to identify a title or a character from multiple choices, and
it keeps score per person with a leaderboard for the server. Character images
are fetched and re-uploaded by the bot rather than hotlinked, which sounds like
an implementation detail until you've seen a quiz where half the pictures
don't load.

Your own answer and result stay private. The reveal updates your private
message into your result instead of leaving a stale "locked in" sitting there.

## Versus

Versus puts two titles head to head and lets the server vote. Polls are stored
in the database, so restarting the bot in the middle of one doesn't lose the
votes or orphan the message.

Because a poll is a normal channel message rather than a private reply, versus
needs permission to post in that channel. In a channel where the bot is muted,
it says which permission is missing instead of half-working.

## TODO

- Quiz categories, difficulty, and how scoring works.
- How long a versus poll runs and how ties resolve.
- Cooldowns, if any, so one person can't farm the leaderboard.
