---
title: Invite the bot
description: Add Variance to your Discord server.
sidebar:
  order: 1
---

Variance is one bot doing both jobs — server moderation, plus anime and manga
lookup, tracking, and games — so there's a single invite and a single set of
per-server settings. Everything runs through slash commands; there are no
prefix commands to remember or collide with another bot's.

:::note[TODO — the invite link goes here]
The bot isn't public yet, so there's no link to paste and this page won't
invent one. To fill this in, Akbar needs to add the OAuth2 invite URL from the
Discord Developer Portal, built with the `bot` and `applications.commands`
scopes and the permissions integer `1374389627910`. That integer is the exact
set listed on the [permissions page](../../getting-started/permissions/), nothing
more — if the portal generates a different number, the two have drifted and
one of them is wrong.
:::

## Who can add it

You need **Manage Server** in the server you're adding Variance to. That's
Discord's rule, not the bot's, and it's why the server doesn't show up in the
invite picker if you're only a moderator there.

When Discord shows you the permission list, it should match the
[permissions page](../../getting-started/permissions/) line for line. Administrator
isn't on it. Variance never asks for Administrator, Manage Roles, Manage
Channels, or Mention Everyone, because no feature in the bot needs them.

## One thing to know before you click

**Automod is on by default.** The moment Variance joins, it starts scanning
new and edited messages for phishing links, profanity, mention spam, and raw
message spam, and by default it deletes what it catches. People who can
moderate the server are exempt, but regular members aren't.

That's a deliberate default rather than an oversight, and it does mean setup
isn't something to put off until the weekend. Without a modlog channel the
reports have nowhere to go, so messages would disappear without a record
anyone can read. Either set the modlog up straight away — it takes one command,
and [first setup](../../getting-started/first-setup/) walks through it — or, if
you'd rather look around first, run `/modconfig automod toggle enabled:false`
as your very first command and turn it back on when you're ready.

Manual moderation works the other way round: those commands refuse to run at
all until a modlog exists, because the bot won't kick or ban anyone without
somewhere to record it. The scheduled anime posts are off until an admin
chooses a channel and switches each feature on.

## Position the bot's role

Discord only lets a bot act on people whose highest role sits **below** the
bot's own role. If you leave Variance's role at the bottom of the list, kicks,
bans, timeouts, and automod escalation will fail against anyone with a role
above it, while everything looks fine in the settings.

Drag the bot's role above the roles you expect it to moderate, and below the
ones you don't. It doesn't need to be at the top, and putting it above your
admins buys you nothing — Variance won't act on the server owner or on itself
no matter who asks.

## If commands don't show up

- **Give it a minute, then restart your client.** Discord caches the command
  list, and a fresh invite doesn't always land in an open client straight away.
- **Check the channel.** A channel where members can't use application commands
  won't offer Variance's either, even though the bot is in the server.
- **Check that the bot can see the channel.** Channel overrides win over
  server-wide permissions, so a private category the bot was never added to
  stays invisible to it.
- **Run `/ping`.** It answers privately with the gateway latency, which tells
  you whether the bot is up and how far behind Discord it is.

You'll see every command in the picker regardless of your own permissions,
including the moderation ones. Variance checks who you are when a command runs
rather than hiding commands per person, so running one you aren't allowed to
use gets you a private refusal that says what's missing — it doesn't do
anything, and nobody else sees it.

## After it's in

Go to [first setup](../../getting-started/first-setup/). The order matters a little:
modlog first, then automod, then the anime channel if you want one.
