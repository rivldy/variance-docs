---
title: Privacy Policy
description: What Variance stores, and why.
sidebar:
  order: 1
---

:::caution[Draft — not a finished policy]
The data descriptions below were checked against the bot's database schema and
its logging and caching code, so they describe what the current code actually
does. The parts only the bot's owner can decide — how long records are kept,
how you ask for deletion, and how to make contact — are still marked **TODO**.
Until those are filled in, this page isn't a finished policy, and it shouldn't
be linked from the bot's application page or submitted for Discord
verification as one.
:::

Variance is a Discord bot that does moderation and anime lookups. It keeps what
it needs to make those features work in its own SQLite database, and it writes
operational logs while it runs. There's no analytics, advertising, or tracking
service anywhere in it, and nothing here is sold or shared for marketing.

One distinction matters throughout this page. The bot **sees** more than it
**stores**: auto-mod can't check a message without reading it, but reading a
message and keeping a copy of it are different things. This page covers both,
and says which is which.

## What the bot stores

### Server configuration

Settings a server's admins chose, stored per server:

- **Moderation setup** — the server's ID, the channel ID of its moderation
  log, and the role IDs allowed to run moderation commands.
- **Auto-mod rules** — whether auto-mod is on, its spam, mention, and profanity
  thresholds, whether it deletes offending messages, its repeat-offender
  escalation settings, any channels and roles exempt from it, and the server's
  custom profanity word list if admins set one. That word list is stored as
  typed, because it's the rule itself.
- **Scheduled anime posts** — the announcement channel, the timezone an admin
  picked for the server, which of the follow alerts, season digests, and daily
  picks are switched on, and what time the daily pick goes out. The bot also
  remembers which posts it has already sent — the title, the date or season it
  was for, and the ID of the Discord message it posted — so a restart doesn't
  post the same thing twice. Daily picks stay as a history of what was picked,
  which is how the bot avoids repeating a title.

### Moderation history

Every moderation action gets a record, tied to the server it happened in:
warnings, kicks, bans and unbans, timeouts and their removal, purges, auto-mod
violations, and the automatic timeouts repeat violations lead to.

A record holds the action, the server ID, when it happened, and **both the
Discord user IDs and the usernames at the time** of the person who acted and
the person acted on. Usernames are kept alongside IDs so history still reads
sensibly after someone leaves the server or changes their name. The record also
holds the details that belong to that kind of action — a timeout's length, how
many messages a purge removed and from which channel (its name and ID), how
many days of messages a ban deleted, or which auto-mod rules a message tripped
and whether the bot deleted it.

Two fields deserve plain words, because they're free text:

- **The reason a moderator typed** is stored as typed. Whatever a moderator
  writes in a reason is what's in the database, and it's also what the person
  acted on usually receives by direct message.
- **An auto-mod record's reason describes the rule, not the message.** It names
  the violation and its specifics — for profanity, which words from the
  server's configured list matched; for a suspicious link, the domain that
  made it suspicious; for mentions or spam, the counts. The message itself
  isn't in the record. The next section covers the one place its text does go.

Moderation history is per server. Staff of one server can't use the bot to see
what happened in another, and the `/history` command answers privately to
people with moderation permission.

### Anime features

These exist because you used the feature, and they're keyed by Discord user ID:

- **Watchlist** — per user, not per server, so your list follows you. Each
  entry holds the MyAnimeList ID, title, and link of the anime, when you added
  it, and whether the title is flagged as explicit. That last flag exists so
  the bot can keep explicit titles out of channels where they don't belong; it
  does mean the database records that a title you saved carries that flag.
- **Follows** — per server and per user, since alerts go to a server's
  announcement channel and mention the people following a title. Same fields
  as a watchlist entry, including the explicit flag. Because alerts mention
  you in that channel, following a title isn't private from the server.
- **Quiz scores** — per server and per user: total points, how many answers
  were correct, how many you gave, and when the score last changed. Individual
  answers aren't kept; a round folds into these totals when it closes. Scores
  feed the server leaderboard, which anyone in the server can look at.
- **Versus polls** — the channel and message the poll lives in, who created
  it, the two titles with their MyAnimeList IDs and scores, and when it closes.
  Votes are stored as user ID plus which side you picked, because the bot has
  to stop double voting and let you change your mind. Tallies are public in the
  channel; the bot doesn't publish who voted which way, but the individual
  votes are in the database, and closed polls aren't deleted when they end.

### A cache of anime and manga data

Lookups are cached so repeat questions don't hit the upstream API every time.
A cache entry is the API request itself plus the response, and that has a
consequence worth stating plainly: **for a search, the words you searched for
are part of the stored request.** The entry carries no user ID, no server ID,
and nothing linking it to whoever asked — a search for a title looks the same
whoever ran it, and the cache is shared across every server the bot is in. But
the search terms themselves sit in the database until the entry expires.

The responses are public catalogue data from MyAnimeList: titles, synopses,
scores, episodes, characters, staff, and also things like reviews, news, and
forum listings where a command shows them. That's information about anime and
about public MyAnimeList accounts, not about Discord users.

Cache entries expire on their own — an hour for schedules and news, a day for
most lookups, a week for genre lists. An expired entry can still be served for
up to seven more days if the upstream API is down, and then it's pruned. Random
picks aren't cached at all.

### Operational logs

While it runs, the bot logs to its own console, and whoever hosts it can read
those logs. This is the broadest record the bot makes, so it gets its own
section rather than a footnote:

- **Every slash command**, with the command's name, your user ID and username,
  and the server's ID and name (or the fact that it was a direct message). The
  options you typed aren't in this line.
- **Auto-mod activity** — that a violation was handled or an escalation applied
  or skipped, with the server, the user, the violation codes, and whether the
  message was deleted. Message text isn't logged.
- **Failed or retried anime lookups**, with the API request that failed. As
  with the cache, a failed search puts its search terms in the log line, though
  not who searched.
- **Quiz pictures**, by MyAnimeList ID and image address, and general health
  information: gateway reconnects, slow interactions, scheduler runs, and
  error messages with stack traces.

## Message content

Auto-mod reads the text of messages in servers it's in, including edited
messages, and checks it against that server's rules. Messages that pass leave
no record. The bot doesn't store message content in its database, and it
doesn't write message text to its logs.

There's one exception, and it's deliberate. When auto-mod acts on a message,
the report it posts to **that server's own moderation log channel** quotes up
to the first 400 characters of the message, escaped so links and mentions in it
can't do anything. Moderators can't judge a deletion they can't see. That quote
lives in Discord, in a channel the server's admins chose and control — they can
delete it, and the bot keeps no copy of its own. If a server hasn't set up a
moderation log, there's nowhere to post it, and it isn't kept anywhere else.

A few related points:

- The anti-spam counter holds message timestamps per user per server, in memory
  only, for the length of the spam window. A restart wipes it.
- A purge fetches recent messages to delete them. It records how many went and
  from which channel, never what they said.
- The bot doesn't receive direct message events at all. It can send you a
  moderation notice by DM, but your DMs aren't something it reads.

## What the bot doesn't collect

Nothing beyond the above. In particular: no email addresses, passwords, or
payment details; no IP addresses or device information; no location, beyond
the timezone an admin picked for a server's scheduled posts; no voice activity
or presence; no attachments, images, or other files people post; and no
avatars or profile data in storage — where a card shows an avatar, Discord
serves it live. The bot also doesn't build a profile of you across servers.
Your watchlist follows you because it's yours; moderation history, follows,
and quiz scores stay in the server they happened in.

## Services the bot talks to

- **Discord**, obviously — it's where the bot lives, and everything the bot
  receives or posts goes through Discord under
  [Discord's own privacy policy](https://discord.com/privacy).
- **Tenrai**, an API that serves MyAnimeList data, for anime and manga lookups.
  A request contains the lookup itself — a title you searched for, a
  MyAnimeList ID, a season, a genre filter — and nothing identifying you: no
  user ID, no username, no server. Tenrai sees the bot's requests, not yours.
  Cached lookups don't go out at all.
- **MyAnimeList's image servers**, when a quiz round downloads a picture to
  post. The request is for a public image address the API returned.

That's the whole list. The bot doesn't send your data to any other service, and
it doesn't contact MyAnimeList with anything about you.

## Retention and deletion

What the code does today, stated as fact rather than promise:

- The anime cache and old follow-alert markers are pruned automatically, as
  described above. **Nothing else is.** Moderation history, quiz scores,
  closed versus polls and their votes, watchlists, follows, and server
  settings stay until someone removes them.
- **Removing the bot from a server doesn't delete that server's data.** The
  code has no handler for the bot leaving, so settings and history remain in
  the database, and they'd still be there if the bot came back.
- You can remove some of your own data yourself: watchlist entries and follows
  have removal commands, and a server's admins can change or clear its
  settings. There's no self-service command for quiz scores, votes, or
  moderation history.
- Backups, if the operator takes them, are copies of the same database, so a
  deletion isn't complete until it has aged out of them too.

:::danger[TODO — owner decisions needed before this is a real policy]
The following aren't facts about the code, so they haven't been decided here:

- **Retention periods.** How long moderation history, quiz scores, closed
  polls, and operational logs are kept, and whether the bot should delete a
  server's data when it's removed (it currently doesn't — changing that is a
  code change as well as a policy line).
- **How someone asks for their data to be deleted or exported**, how their
  identity is checked, how long it takes, and what happens to moderation
  records a server's staff may have a legitimate reason to keep.
- **Who can access the database and logs**, and how backups are handled.
- **Contact method** for privacy questions, an effective date, and how changes
  to this policy get announced.
- **Age and jurisdiction language**, if the owner wants it — Discord's own
  minimum age already applies to everyone using the bot.
:::

## Changes

**TODO:** how updates to this policy will be announced, and where the current
version's date will live. The data descriptions above should be re-checked
against the schema whenever a feature adds storage, because a policy that's
accurate today goes stale the moment the database grows a table.
