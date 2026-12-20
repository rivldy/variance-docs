---
title: Terms of Service
description: The terms for using Variance.
sidebar:
  order: 2
---

:::caution[Draft — not finished terms]
These are draft terms written in plain language for a free bot, not reviewed
legal text. The decisions only the bot's owner can make — contact, jurisdiction,
what happens when access is withdrawn — are still marked **TODO**. Until those
are settled, this page shouldn't be linked from the bot's application page or
submitted for Discord verification as finished terms.
:::

Variance is a free Discord bot that helps with moderation and anime lookups.
By adding it to a server or using its commands, you agree to these terms. If
you don't agree with them, the remedy is simple: don't use the bot, and remove
it from servers you run.

## Discord's rules come first

Variance runs on Discord, so [Discord's Terms of Service](https://discord.com/terms)
and [Community Guidelines](https://discord.com/guidelines) apply to everything
you do with it. Nothing here gives you permission to break them, and where
these terms and Discord's disagree, Discord's win. You also need to meet
Discord's own minimum age to have an account in the first place.

## Acceptable use

The bot is a tool for running a server and looking up anime. Don't use it to:

- **Harass people.** Moderation commands, auto-mod rules, quiz rounds, and
  polls aren't a way to target, intimidate, or humiliate someone, and writing
  abuse into a moderation reason doesn't make it moderation.
- **Evade Discord's rules or a server's.** That includes using the bot to
  spread scams or phishing links, to raid or spam a server, or to get around a
  ban, a timeout, or a filter someone else set.
- **Abuse the bot or the services behind it.** No hammering commands to exhaust
  the anime API's rate limits for everyone else, no automating interactions
  with the bot, no probing it for a way to read another server's data, and no
  trying to break, overload, or gain unauthorised access to the bot or its
  database.
- **Surface explicit content where it doesn't belong.** The bot filters explicit
  anime and manga out of channels that aren't age-restricted, and it refuses to
  share explicit titles into them. Don't work around those filters, and don't
  treat a filter miss as permission — if something explicit slips through,
  delete it and report it.
- **Break the law**, or use the bot to help anyone else do so.

## Your server, your calls

Auto-mod acts on rules a server's admins configured, and moderation commands do
what the person running them told them to do. Responsibility for those rules
and those decisions stays with the server's staff. The bot's owner doesn't
moderate your server, can't overturn your staff's decisions, and isn't the
place to appeal a ban — that's between you and the server that banned you.

If you run a server with Variance in it, a few things are yours to get right:

- **Tell your members the bot is there and what it does**, especially that
  auto-mod reads messages to check them against your rules, and that a message
  it acts on gets quoted in your moderation log. The
  [Privacy Policy](../../legal/privacy/) describes exactly what's kept.
- **Keep the moderation log private.** It contains quoted messages and
  moderation reasons. Who can see that channel is your choice and your
  responsibility.
- **Grant only the permissions the features you use need**, and give moderator
  roles to people you trust with them. Anyone you whitelist can act with the
  bot's permissions, within the limits Discord and the bot enforce.
- **Check your auto-mod settings against your own community.** A profanity list
  or a spam threshold that fits one server can be wrong for another, and the
  bot will faithfully enforce a bad rule.

## Anime and manga data belongs to its source

Titles, synopses, scores, artwork, reviews, and everything else in a lookup
card come from MyAnimeList, served through the Tenrai API. That content belongs
to MyAnimeList and to the people and companies who created it; using Variance
doesn't give you any rights in it beyond looking at it in Discord. Don't use
the bot as a way to scrape or redistribute that catalogue in bulk.

The data can also be wrong, incomplete, or out of date. Schedules describe a
weekly slot rather than a guaranteed release, scores move, and synopses are
written by people. Variance shows what the source says and caches it for a
while, so a correction upstream may take time to appear. Don't rely on it for
anything that matters more than picking what to watch.

## Availability, and what isn't promised

Variance is provided as-is and free of charge, by a small project, with no
guarantee of uptime, response time, or continued existence. Features can change
or disappear, commands can be renamed, and the bot can be offline for
maintenance or for no announced reason. Anime features depend on a service this
project doesn't control; when it's down or rate-limiting, cached titles may
still work and the rest won't.

That also means the bot isn't a substitute for your own records. Moderation
history, watchlists, and scores live in one database, and no promise is made
that they'll never be lost, corrupted, or reset. If a server needs an audit
trail it can stake something on, it should keep its own.

To the extent the law allows, the bot's owner isn't liable for losses arising
from using Variance or from it being unavailable — including moderation actions
taken by a server's staff or by auto-mod rules they configured, messages deleted
by a purge or a filter, and data that turns out to be wrong or gone. Nothing
here limits liability that can't be limited by law.

**TODO:** whether the owner wants fuller warranty and liability language than
the plain version above, and a look from someone qualified if the bot grows
past a hobby project.

## Data

What the bot stores, what it only reads, and what it never collects are in the
[Privacy Policy](../../legal/privacy/). That page is part of these terms, and it's
the one to read before you add the bot to a server with other people in it.

## Ending access

You can stop using Variance at any time by removing it from your server. Note
that removal alone doesn't delete the server's stored data; the Privacy Policy
says what remains and, once its TODOs are settled, how to ask for deletion.

The bot's owner may restrict or withdraw the bot's availability — to a server,
to a user, or entirely — where these terms are being broken, where Discord or
an upstream service requires it, or where running the bot stops being practical.

**TODO:** the grounds the owner actually wants to commit to, whether notice is
given first where that's reasonable, and whether there's any appeal. As written
above there's no promised process, which is honest for a free bot but should be
a decision rather than a default.

## The bot's own code

Variance's source carries the ISC License, which covers copying and
running the code yourself. These terms are about the hosted bot, not the code:
if you run your own instance, you're its operator, and its data, its users, and
its compliance with Discord's rules are yours. Don't present your instance as
the official bot.

:::danger[TODO — owner decisions needed before these are real terms]
- **Contact method** for questions, abuse reports, and explicit-content misses.
- **Jurisdiction and governing law**, if the owner wants a clause at all.
- **Effective date**, and how changes to these terms get announced — and
  whether continuing to use the bot after a change counts as accepting it.
- **Withdrawal and appeal**, as noted above.
- Whether there's a **support expectation** worth stating, even if it's "best
  effort, no timeline".
:::

## Changes

**TODO:** how updates will be announced and where the current version's date
will live. Material changes shouldn't be silent, particularly any that widen
what the bot stores.
