---
title: Permissions
description: What Variance asks for, and why each permission is needed.
sidebar:
  order: 2
---

A moderation bot needs permissions that are worth being suspicious of, so this
page exists to explain each one rather than asking you to take it on faith.

:::note[TODO]
List the exact permissions from the invite link, one row each, with the
feature that breaks without it. Don't write this from memory — read it off the
bot's actual invite scopes and permission integer, then check each claim
against the code that uses it.
:::

## The general shape

- **Reading and deleting messages** is what automod and bulk deletion run on.
- **Timing members out** covers both the manual command and automod escalation.
- **Sending messages and embeds** covers command replies, the modlog, and
  scheduled posts such as follow notifications and season digests.

Channel-level overrides still win. If you deny the bot access to a channel, it
won't moderate or post there, and commands that need to post publicly — a
versus poll, for example — will tell you which permission is missing instead
of failing quietly.

## TODO

- Exact permission table, verified against the invite link.
- Role position: why the bot's role has to sit above the roles it moderates.
- Which features still work if you grant only part of the set.
