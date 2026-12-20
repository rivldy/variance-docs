---
title: Permissions
description: What Variance asks for, and why each permission is needed.
sidebar:
  order: 2
---

A moderation bot needs permissions that are worth being suspicious of, so this
page explains each one rather than asking you to take it on faith. There are
nine, they add up to the integer `1374389627910` in the invite link, and every
row below names the feature that stops working without it.

Administrator isn't among them, and neither are Manage Roles, Manage Channels,
Mention Everyone, Manage Server, or anything voice-related. Nothing in the bot
creates channels, edits roles, joins voice, or pings a whole server.

## What the bot asks for

| Permission | What it runs |
| --- | --- |
| **View Channel** | The baseline. A channel the bot can't see is a channel it can't moderate, log to, or post a poll in. |
| **Send Messages** | Ordinary channel messages: modlog reports, versus polls, and the scheduled anime posts. Slash command replies don't need it, because Discord delivers those differently, but a poll everyone can vote on has to be a real message. |
| **Send Messages in Threads** | The same thing inside a thread. Discord splits this out, so without it versus polls work in text channels and refuse in threads. |
| **Embed Links** | Reports and cards are embeds. Without this Discord accepts the message and strips the card, which looks exactly like the bot posting nothing at all. |
| **Read Message History** | `/purge` has to fetch the messages it's about to delete, a versus poll that closes after a restart has to find its own message again, and an edited message that isn't in cache has to be re-fetched before automod can scan it. |
| **Manage Messages** | Deleting what automod catches, and the bulk deletion behind `/purge`. |
| **Kick Members** | `/kick`, and only `/kick`. |
| **Ban Members** | `/ban` and `/unban`. Unbanning also means looking the ban up first, so the bot can tell you honestly when somebody wasn't banned in the first place. |
| **Timeout Members** | `/timeout` and `/untimeout`, plus automod escalation when somebody keeps tripping the same rule. Discord calls this Moderate Members in some places and Timeout Members in others; it's one permission. |

Attach Files is deliberately missing. The quiz does re-upload its picture
rather than hotlinking it, but that upload rides on the command reply itself,
so Discord doesn't ask for the channel permission. Asking for it anyway would
be one more thing for you to grant and nothing for the bot to do with it.

## The bot also reads message text

Permissions aren't the whole story, and this part matters more than most of the
table. Variance requests three gateway intents: server basics, server messages,
and **message content**. That last one is privileged, and it's what lets automod
read the actual text of a message instead of just knowing that one arrived.
There's no way to catch a phishing link or a profanity without reading it.

What that doesn't include is worth saying plainly. The bot doesn't request the
direct message intent, so it isn't listening to your DMs, and it doesn't request
the server members intent either — it looks a person up when a command names
them, rather than keeping a live roster of everyone. Messages automod catches
do get quoted into your modlog, with links defanged so a tired moderator can't
click one at 2am. The [privacy policy](../../legal/privacy/) covers what's stored,
though it's still a draft.

## Channel overrides still win

Granting the nine permissions server-wide doesn't force the bot into every
corner. If you deny Variance access to a channel or a whole category, it won't
moderate or post there, and it won't complain about it either.

Where a command genuinely needs to post, it checks first and names what's
missing instead of failing quietly:

- `/modlog set` refuses a channel unless the bot can view it, send messages,
  and embed links there, and it tells you which of the three is absent.
- `/animeconfig channel` makes the same check, and the scheduled posts check
  again before posting, because permissions move after setup.
- A versus poll checks before it looks anything up, so you don't pick two anime
  through two menus only to be handed a permission error at the end.

Slash commands keep answering in channels where the bot can't post, because
command replies don't need Send Messages. That's why a locked-down channel can
still do anime lookups while refusing polls.

## If you grant only part of the set

That's a reasonable thing to do, and the bot degrades along feature lines rather
than breaking wholesale.

- **Anime and manga only:** View Channel, Send Messages, Send Messages in
  Threads, Embed Links, and Read Message History cover lookup, discovery,
  watchlists, the quiz, versus polls, and scheduled posts. Drop the four
  moderation permissions and Variance can't kick, ban, time out, or delete
  anything. Automod will still scan and report to the modlog, so turn it off
  with `/modconfig automod toggle enabled:false` if you don't want the reports.
- **Automod without manual moderation:** Manage Messages and Timeout Members
  are enough for the filters and escalation. Kick and Ban can stay off.
- **Reports but no deletion:** leave Manage Messages granted for `/purge` and
  set `delete_offending:false` in the automod thresholds instead. The modlog
  entry then says the message was left in place because of that setting, which
  is a different fact from the deletion failing.

## Who can run what

The bot's permissions and yours are separate questions. Variance checks the
person running a command every time, and it never hides commands from the
picker, so a refusal always comes back privately with a reason.

**Configuration is admin-only.** `/modlog`, `/modconfig`, and `/animeconfig`
need the server owner or an Administrator. Moderators can use the moderation
commands themselves; changing who counts as a moderator, where reports go, or
what posts on a schedule stays with admins.

**Moderation commands ask for the matching Discord permission.** `/kick` wants
Kick Members, `/ban` and `/unban` want Ban Members, `/warn`, `/history`,
`/timeout`, and `/untimeout` want Timeout Members, and `/purge` wants Manage
Messages. The owner and Administrators pass all of them.

There's one shortcut, and it's worth understanding before you use it. A default
Discord Moderator role often has no moderation permissions at all, so an admin
can whitelist a role with `/modconfig add role:@Moderator` instead of editing
Discord permissions. **A whitelisted role passes every moderation command, not a
subset** — there's no way to whitelist somebody for warns but not bans. If you
need that split, use Discord's own permissions and leave the whitelist empty.

Two guards apply no matter how somebody got in. A moderator's highest role has
to sit strictly above the target's, so nobody moderates sideways or upwards,
and the server owner and the bot itself are never valid targets.

Everyone else gets the rest of the bot: anime and manga lookup, discovery,
seasons and schedule, their own watchlist and follows, the quiz, and versus
polls. Those answers are private by default, so ordinary use doesn't fill a
channel with bot messages.
