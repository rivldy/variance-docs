---
title: First setup
description: The shortest path from a fresh invite to a bot that's doing something useful.
sidebar:
  order: 3
---

Settings are per server, so configuring Variance in one place doesn't change how
it behaves anywhere else. You need to be the server owner or an Administrator
for everything on this page, and the whole thing takes a few minutes.

Remember that automod is already running with its defaults. That's exactly why
the modlog comes first: it's the difference between a bot you can audit and one
that deletes messages into the void.

## 1. Give it a modlog channel

Make a staff-only text channel, then point the bot at it:

```
/modlog set channel:#modlog
```

Variance checks View Channel, Send Messages, and Embed Links while you're still
standing there, and names any that are missing rather than accepting the channel
and failing later. If it refuses, fix the channel overrides for the bot's role
and run the command again — nothing changed in the meantime.

Until this is done, manual moderation won't run at all. `/warn`, `/kick`,
`/ban`, `/timeout`, `/purge`, and the rest all reply that no log channel is
configured and that no action was taken. There's no fallback to your system
channel, on purpose: a bot that guesses where ban reports belong will eventually
guess somewhere public.

`/modlog show` tells you where reports currently go, and `/modlog clear` removes
the saved channel, which puts manual moderation back to refusing. See
[the modlog](../../moderation/modlog/) for what an entry looks like.

## 2. Decide who counts as a moderator

If your moderators already hold Discord's own permissions — Kick Members, Ban
Members, Timeout Members, Manage Messages — there's nothing to do here. Each
command asks for the permission that matches it, so you can give somebody
timeouts and warns without giving them bans.

If your Moderator role is the default kind with no moderation permissions on it,
whitelist the role instead:

```
/modconfig add role:@Moderator
```

`/modconfig list` shows the current whitelist, `/modconfig remove role:@Moderator`
takes one role back off, and `/modconfig clear` empties it. Do read the warning
on the [permissions page](../../getting-started/permissions/#who-can-run-what) first,
though: a whitelisted role passes every moderation command, bans included.
Discord's own permissions are the only way to split that up.

While you're here, check where the bot's own role sits. Discord won't let
Variance kick, ban, or time out anybody whose highest role is at or above the
bot's, and automod escalation skips those people too.

## 3. Look at automod before it surprises anyone

Start by seeing what's actually in force in your server:

```
/modconfig automod show
```

That shows the effective settings, defaults included, and marks which values
your server has overridden. Out of the box, automod deletes and reports:

- **Phishing and suspicious links** — shorteners, defanged links, lookalike brand
  domains, and lure keywords on suspicious domains. An ordinary `discord.gg`
  invite is fine, and so is a legitimate URL that happens to contain "free".
- **Profanity**, from a built-in English list, matching whole words and seeing
  through spacing and lookalike characters.
- **Mention spam**, when a message mentions more than three targets.
- **Message spam**, when somebody sends more than five messages in five seconds.

Edited messages get scanned too, so editing an old message into a phishing link
doesn't get around it. Three violations inside 24 hours escalates to a 60-minute
timeout, with a modlog entry and a DM to the person explaining why. People who
can moderate are exempt from all of it.

Those defaults suit a small server that wants the obvious stuff gone. The things
most servers change first are the word list and the mention limit.

**Your own language.** The built-in list is English only, because a default list
trying to cover every language mostly produces false positives in the ones it
gets wrong. Add words and phrases one at a time; they apply only to your server,
on top of the default list:

```
/modconfig automod words action:add word:kata kasar
/modconfig automod words action:remove word:goddamn
/modconfig automod words action:reset
```

Reset goes back to the English default and throws your additions away, so it's
the one to be careful with.

**Thresholds.** Pass only the values you want to move:

```
/modconfig automod thresholds max_mentions:5 escalation_timeout_minutes:15
```

The other options are `max_messages`, `spam_window_ms`, `profanity_threshold`,
`escalation_threshold`, `escalation_window_hours`, and `delete_offending`. That
last one is worth knowing about: `delete_offending:false` turns automod into a
reporter rather than an enforcer, which is a good way to spend your first week if
you want to see what it would have caught before it starts deleting anything.

**Exemptions.** A venting channel or a trusted role can sit outside automod
entirely:

```
/modconfig automod allow action:add channel:#vent
/modconfig automod allow action:add role:@Regulars
```

Threads inherit their parent channel's exemption. `/modconfig automod toggle
enabled:false` switches the whole thing off for the server, and
`/modconfig automod reset` clears every per-server override you've made.

To test it, don't use your own admin account — you're exempt, so nothing will
happen and you'll conclude the filter is broken. Use an ordinary account in a
throwaway channel, post something with four mentions in it, and watch the modlog.
[Automod](../../moderation/automod/) covers what each filter deliberately doesn't do.

## 4. Optional: an anime channel

Nothing here is on by default, and setting a channel on its own doesn't start any
posts. Lookup, watchlists, the quiz, and versus polls work whether or not you do
this step.

```
/animeconfig channel channel:#anime
/animeconfig timezone timezone:Asia/Jakarta
/animeconfig toggle feature:Follow notifications enabled:true
```

The channel has to be a text or announcement channel where the bot can view, send,
and embed. Whether it's marked age-restricted matters too, and the bot says so when
you set it: explicit titles stay out of a regular channel and may appear in an
age-restricted one, and only there.

Timezones are IANA names — `Asia/Jakarta`, `Europe/London`, `America/New_York`, or
`UTC`. Abbreviations like WIB or EST get refused, because they don't say which
daylight-saving rules you mean.

Then turn on the features you actually want, one at a time:

- **Follow notifications** — one post per followed title when its weekly Japanese
  broadcast slot comes round, mentioning the people who follow it. Members follow
  shows themselves with `/anime follow`, and nobody gets DM'd.
- **Season digest** — the new season's most-watched titles on 1 January, 1 April,
  1 July, and 1 October, or within the following week if the bot was down.
  `/season digest` previews it before you commit.
- **Anime of the day** — one well-scored pick a day, without repeating recent ones.
  `/animeconfig daily-time hour:18 minute:30` moves when it lands; if today's pick
  already posted, the new time starts tomorrow.

The digest and the daily post follow your server timezone. Follow notifications
follow each show's broadcast slot instead, which is the only clock that makes sense
for them.

`/animeconfig show` prints the whole configuration, including a warning if the bot
recently couldn't post to the channel. `/animeconfig disable` stops every scheduled
post and forgets the channel in one go. See
[watchlists and alerts](../../anime-manga/watchlist-and-alerts/).

## What your members get without any setup

Anime and manga lookup, discovery, seasons and schedule, personal watchlists, the
quiz, and versus polls all work from the moment the bot joins. Browsing answers
privately by default, so a channel doesn't fill up with other people's searches;
adding `share:true` to a lookup is how somebody posts a result for everyone.
Things that need an audience — a quiz round, a versus poll — are public because
they'd be pointless otherwise.

If you want one command to try before announcing anything, `/quiz character` in a
quiet channel shows the shape of it better than a description will.
