---
title: Manual moderation
description: Warns and history, timeouts, and bulk deletion.
sidebar:
  order: 2
---

The manual commands are the ones a moderator runs deliberately, and they write
to the same history automod does.

## Warns and history

A warn is recorded rather than just sent, so a member's history is still there
when a different moderator deals with them next month.

## Timeouts

Removing a timeout that has already expired gets an honest answer saying so,
rather than a success message and a confusing DM to the member.

## Bulk deletion

Purge deletes a bounded number of messages, and that bound applies whether or
not you target a specific member. The report says how many messages were
actually sent for deletion, and it admits it when that's fewer than you asked
for — Discord won't bulk-delete messages that are too old, so a smaller number
isn't always a bug.

## TODO

- Command-by-command detail, linked to the generated reference.
- Who can run what, in terms of Discord permissions.
- Whether the member gets a DM for each action, and what happens when their
  DMs are closed.
