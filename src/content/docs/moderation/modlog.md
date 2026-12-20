---
title: The modlog
description: Where moderation actions get recorded.
sidebar:
  order: 3
---

The modlog is a channel you choose, and it's where Variance records moderation
actions and automod hits. It's the first thing worth setting up, because every
other moderation feature is much harder to trust without a record. In fact the
bot insists on it: until a server has a log channel the bot can resolve, the
[manual moderation commands](../../moderation/manual-moderation/) refuse to run at
all, `/history` included. There's no fallback to the system channel or
wherever the command happened to be typed, because a log that quietly lands in
public is worse than being made to choose.

[Automod](../../moderation/automod/) is the exception, and not a comfortable one.
Without a modlog it still deletes messages, records violations, and times
people out on escalation; the reports just have nowhere to go. Set the channel
before you tune anything else.

## Setting it up

`/modlog set channel:<channel>` points the log at a regular text channel in
your server. `/modlog show` says where reports currently go, and `/modlog
clear` removes the saved channel. Only the server owner, Administrators, and
the bot's configured admin role can use any of them, and the replies are
private to whoever ran the command.

When you set the channel, the bot checks View Channel, Send Messages, and
Embed Links up front and names any that are missing. That check exists because
a modlog that silently can't post is worse than no modlog at all. Embed Links
is on the list for a specific reason: without it Discord accepts the message
and strips the card, which looks exactly like the bot posting nothing. If the
bot can't resolve its own permissions in the channel, it treats everything as
missing rather than assuming access it couldn't confirm, and nothing changes
until you fix the permissions and run the command again.

Make the channel staff-only. Entries name members, quote reasons, and — for
automod — quote up to 400 characters of the message that got caught. That's
material your moderators need and your members didn't agree to have on
display. The bot won't enforce that choice for you; it'll happily log to a
public channel if an admin points it at one.

If you clear the saved channel, the reply tells you what happens next. Either
a fallback channel configured by whoever operates the bot takes over, or
there's no log at all and moderation commands stop running until somebody
runs `/modlog set` again. Clearing the channel doesn't delete the channel,
its old entries, or any member's history.

## What gets logged

Every action the bot takes or a moderator takes through it:

- Warnings, kicks, bans, and unbans.
- Timeouts, whether a moderator set one or automod escalation did. An
  escalation produces its own entry beside the violation report that triggered
  it, so you can see both the last straw and the timeout it caused.
- Timeout removals — including the ones that found no active timeout to
  remove. The entry says which it was.
- Purges that deleted something, with the count and the channel.
- Automod violations, one entry per message however many rules it tripped.

What doesn't get logged matters just as much when you're reading the channel
as a record of what happened:

- **Anything done directly in Discord.** The bot doesn't watch the audit log,
  so a right-click ban or a timeout from the member list leaves no entry and
  no history. This is the biggest hole in the record, and only your team's
  habits can close it.
- **Server activity in general.** Joins, leaves, role and nickname changes,
  channel edits, and ordinary message deletions and edits aren't logged.
  Variance's modlog is a moderation log, not an activity feed.
- **Configuration changes.** Nobody's `/modconfig` or `/modlog` commands
  appear, so the log won't tell you who whitelisted a role or loosened a
  threshold last Tuesday.
- **Refusals and no-ops.** Permission denials, rank-guard refusals, history
  lookups, purges that found nothing or failed, and escalations the bot
  skipped because a longer timeout was running or Discord wouldn't let it act
  — none of these produce an entry. The log shows what happened, not what was
  attempted.

## What an entry contains

Entries share one layout, because a log gets read two ways: scanned for "what
happened tonight", and searched for one person's name. The action and its icon
lead. Target and moderator sit in fields you can compare down the channel,
each with a mention where one makes sense, the username that survives a
rename, and the ID. The reason gets a quote of its own, or says *No reason
given*. A timestamp and a footer carrying both IDs finish it, since the IDs
are usually the thing you're copying out of a log.

The details section carries whatever's specific to the action: the running
warning total, how many days of messages went with a ban, a timeout's length
and expiry in the reader's own timezone, the number of messages a purge sent
for deletion and from where. A channel-wide purge names its target as
"Channel-wide", because it didn't have one.

Automod entries have Auto-Mod as the moderator, then the rule codes, the
channel, and what happened to the message — deleted, left because auto-delete
is off, or left because the deletion failed. A catch on an edited message says
so. The message itself is quoted, truncated at 400 characters.

Log entries don't turn dangerous content into clickable links. A phishing URL
that automod caught is shown as text, not as something a tired moderator can
click at 2am, and mentions and masked links inside quoted text are escaped so
they can't ping anyone or disguise an address. Reasons and usernames get the
same treatment; a member called something with `@everyone` in it doesn't get to
format their own ban entry. Reasons are truncated at 700 characters in the
log, so a very long one won't be there in full.

## The log and the history aren't the same thing

It's worth keeping these apart, because they fail differently. The modlog is a
channel full of messages. The history behind `/history` is the bot's own
stored record, written for every action whether or not the report reached the
channel. Deleting log entries, or the whole channel, doesn't erase anyone's
history. Equally, the history is a thinner record than the log: it has the
action, date, actor, and reason, but not the quoted automod message. If the
exact wording of a caught message matters, the modlog entry is the only copy,
and only its first 400 characters.

There's no command to edit or delete a case, export the log, or backfill
entries that didn't land.

## When the channel breaks

The up-front permission check only happens when you set the channel. After
that, the bot checks that the channel still exists and is still a text
channel, and that's all.

- **If the channel is deleted**, the bot can't resolve it any more. Unless an
  operator-configured fallback exists, the server is back to having no log:
  manual moderation commands refuse to run, while automod keeps deleting,
  recording, and escalating with its reports going nowhere. Running `/modlog
  set` on a new channel fixes it. Old entries don't come back.
- **If the bot loses access** — someone removes Send Messages, or a category
  permission change takes the channel away — the channel still resolves, so
  moderation commands keep running and actions keep landing in members'
  histories. The reports fail where nobody in Discord can see them fail. The
  bot doesn't warn the moderator, retry later, or queue anything. A modlog
  that's gone quiet is worth checking before you conclude your server has
  gone quiet; `/modlog show` confirms where reports should be going, though it
  won't tell you whether the bot can still post there. Re-running `/modlog set`
  on the same channel will, because that runs the permission check again.

That second case is the one to remember. The setup check was built to stop a
log from being broken on day one, but nothing re-checks it on day ninety.
