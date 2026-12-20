---
title: Manual moderation
description: Warns and history, timeouts, and bulk deletion.
sidebar:
  order: 2
---

The manual commands are the ones a moderator runs deliberately — warn,
timeout, kick, ban, their reversals, bulk deletion, and the history that ties
them together. They write to the same per-server history [automod](../../moderation/automod/)
does, so a member's record doesn't split into "things the bot caught" and
"things people decided" depending on who's asking.

Every command on this page is server-only, and every one of them refuses to
run until the server has a [modlog](../../moderation/modlog/) it can resolve. That
includes `/history`, which only reads. Moderation won't act without somewhere
to record what it did, and a fresh server gets told to run `/modlog set`
rather than having the bot guess at a channel.

## Who can run what

There are two gates, and a moderator has to pass both.

The first is general: the server owner, Administrators, anyone with Kick
Members, Ban Members, Moderate Members, or Manage Messages, the bot's
configured admin role, and any role on the server's moderator whitelist. The
second is specific to the command, and it's where the Discord permission
actually matters:

- `/warn`, `/timeout`, `/untimeout`, and `/history` want **Moderate Members**.
- `/kick` wants **Kick Members**. `/ban` and `/unban` want **Ban Members**.
- `/purge` wants **Manage Messages**.

The owner, Administrators, and the configured admin role pass all of these,
and so does anyone holding a whitelisted role. That last part deserves a moment's attention, because the
whitelist is all-or-nothing: there's no way to whitelist a role for warnings
but not bans. `/modconfig add role:<role>` gives that role every moderation
command the bot can perform, without touching Discord permissions at all,
which is exactly what makes it handy for a default Discord Moderator role —
and exactly why you shouldn't hand it to a trial-helper role you only trust
with warnings. `/modconfig list`, `/modconfig remove role:<role>`, and
`/modconfig clear` manage the list. Only the owner, Administrators, and the
configured admin role can change it.

Role rank is the other limit, and no whitelist overrides it. For commands
that target a member — warn, timeout, untimeout, kick, ban — your highest
role has to sit strictly above the target's highest role. Equal isn't enough,
so moderators can't act on each other, and nobody can moderate themselves.
The server owner outranks everyone whatever their roles say, while the bot
itself and the owner can never be targets. `/unban`, `/history`, and `/purge`
don't do a rank check, since two of them act on people who may not be in the
server and the third acts on messages.

The bot's own position matters too. Variance doesn't pre-check whether
Discord will let it kick, ban, or time someone out, so if the bot's role sits
below the target's, or it's missing the permission in that server, Discord
refuses and the moderator gets a generic private error rather than a
diagnosis. Keep the bot's role above the roles you expect it to moderate and
this mostly won't come up.

## What everyone sees

Moderation is quiet by design. Confirmations, refusals, and errors are all
ephemeral — only the moderator who ran the command sees them. There's no
public "X was warned" post, because the modlog already records it where staff
can review it, and the channel didn't ask for a shaming announcement.

The member gets a DM instead, for every action that changes something
except `/purge`. It says what
happened, in which server, the reason if you gave one, and what it means in
practice — when they can talk again, that a kick isn't a ban, that they can
rejoin with an invite. It deliberately doesn't name the moderator. The log
knows; the member doesn't need a person to argue with, and replies to the bot
aren't read.

DMs are best-effort, and this is the part to be honest about. If the member
has DMs closed, or they've just been banned and no longer share a server with
the bot, the notice doesn't arrive — and the moderator isn't told. The action
still stands, the record still lands, but "they've been told why" is something
you can't assume from a success message. If an explanation really matters,
send it before you act, or through a channel you know reaches them.

Reasons are optional everywhere. Leave one out and the log says *No reason
given* rather than inventing something. Your future self, reading a history
three months later, would still prefer the sentence.

## Warns and history

`/warn member:<member> [reason:<text>]` records a warning, reports it to the
modlog with the running total, and DMs the member. A warn is recorded rather
than just sent, so the history is still there when a different moderator deals
with them next month.

That's all a warn does, though. There's no "three warnings means a timeout"
rule anywhere in the bot, warnings don't feed automod escalation, and they
never expire. The total the bot reports is every warning that member has ever
had in your server. What a given number should mean is your policy to decide
and yours to enforce by hand.

`/history member:<user> [limit:1–25]` shows the most recent cases, ten by
default, newest first: case number, action, date, who did it, and the reason.
It looks the person up as a user rather than a member, so it still works for
people who've left or been banned, and it's private to whoever ran it.

Two reading notes. The summary line at the top counts only the cases on
screen, so "3 warn · 1 kick" under a limit of ten is a summary of those ten,
not of the member's whole record — raise `limit` before you draw conclusions,
and know that 25 is as far back as the command goes in one look. Case numbers
come from the bot's overall record sequence, so gaps between them don't mean
cases are missing from your server.

Channel-wide purges don't appear in anyone's history, since they don't target
anyone. A purge aimed at a member does appear in theirs.

## Timeouts

`/timeout member:<member> duration:<choice> [reason:<text>]` offers presets
rather than a free-form duration: `1m`, `5m`, `15m`, `1h`, `6h`, `1d`, or
`1w`. If you need three days, you won't get it from this command — use
Discord's own timeout, and accept that the bot won't have a record of it.
(Automod escalation is separate, and its timeout length is configurable in
minutes.)

Running `/timeout` on someone who's already timed out simply replaces the
timeout with the new one. Unlike escalation, the manual command won't stop
you from shortening a longer timeout a colleague set, so check `/history`
first if you're not sure what's already running.

`/untimeout member:<member> [reason:<text>]` lifts an active timeout.
Removing a timeout that has already expired gets an honest answer saying so,
rather than a success message and a confusing DM to the member: the bot
compares the expiry against now, skips the Discord call when there's nothing
to lift, and doesn't message them. It does still log the attempt to the modlog
and the history, marked as having found no active timeout. That means a
history can contain untimeouts that changed nothing, which is worth knowing
before you read one as "staff let them off early".

## Kicks and bans

`/kick member:<member> [reason:<text>]` does what it says. The DM points out
that a kick isn't a ban and they can rejoin with an invite, which saves you
the follow-up question when the DM does land.

`/ban member:<member> [reason:<text>] [days:0–7]` bans a current member and,
if you ask, deletes up to seven days of their messages with the ban. `days`
defaults to 0, so messages stay unless you say otherwise. The limits here are
real ones:

- The target has to be in the server right now. There's no ban-by-ID for
  someone who already left, and no hackban.
- Bans are permanent until a human lifts them. There's no temporary ban and
  nothing schedules an unban for later.
- The DM goes out after the ban, so for a member who doesn't share another
  server with the bot, it may well not arrive.

`/unban user:<user> [reason:<text>]` checks the server's ban list first and
tells you plainly if the person isn't on it, rather than claiming credit for
lifting a ban that wasn't there. When it works, the member gets a DM saying
they can rejoin with an invite — again, if it can reach them.

## Bulk deletion

`/purge amount:1–100 [member:<user>] [reason:<text>]` deletes recent messages
in the channel you run it in. Purge deletes a bounded number of messages, and
that bound applies whether or not you target a specific member:
`amount:5 member:@someone` removes at most five of their messages, not every
message of theirs the bot can find.

What the bot actually looks at is the last hundred messages in the channel.
It filters those down to the member you named, if you named one, and to
messages from the last seven days, then takes the most recent matches up to
your amount. So a purge in a busy channel can't reach a message that's more
than a hundred messages back, however recent it is, and it won't touch
anything older than a week even though Discord itself allows bulk deletion up
to two. Older messages have to go one at a time, in Discord.

Purge only works in a regular text channel. Threads, forum posts, and voice
channel chats get a refusal, which is worth knowing before you go looking for
the command in a thread that's gone sideways.

The count in the reply and the modlog comes from what the delete call returned,
not from what you asked for, and the bot admits it when that's fewer than your
amount. Be clear on what that number can and can't prove, though. Discord's
bulk-delete endpoint answers with no body, so the count is the number of
messages sent for deletion after anything too old was filtered out. A message
somebody else deleted a moment earlier can't be told apart from one the bot
deleted. It's the most honest count available; it isn't a receipt.

If there's nothing eligible, or Discord refuses the batch — usually because
the bot is missing Manage Messages in that channel — the moderator gets a
private explanation and nothing goes to the modlog. Only purges that deleted
something are logged and recorded, and nobody gets a DM about one.

## What's not here

It's easier to plan a moderation setup when the gaps are stated. Variance has
no temporary bans, no ban by ID, no mute role, no notes or comments on
members, no way to edit or delete a case once it's recorded, no appeal flow,
and no slowmode or lockdown command. It also doesn't watch Discord's audit
log, so anything your staff do directly in the Discord client — a right-click
ban, a timeout from the member list — won't appear in the modlog or anyone's
history. If the history is going to be your source of truth, the team has to
actually use the bot.
