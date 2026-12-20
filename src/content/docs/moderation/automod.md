---
title: Automod
description: Profanity, phishing links, mention spam, and escalation.
sidebar:
  order: 1
---

Automod watches messages as they arrive and as they're edited, so editing an
old message into a phishing link doesn't get around it. Every rule is
configured per server, and it's on by default — but "on by default" is not
the same as "tuned for your server", so it's worth reading what the defaults
actually do before your members find out for you.

There are four rules: phishing links, excessive mentions, profanity, and raw
message spam. That's the whole list. Automod doesn't look at attachments or
images, doesn't care about caps, duplicate messages, emoji, invites in
general, or how new an account is, and it never tries to judge intent. It
catches patterns in text, and the rest of this page is about exactly which
patterns.

When a message trips a rule, three things happen. The message is deleted, if
auto-delete is on (it is by default). A report goes to your
[modlog](../../moderation/modlog/), with the rule codes, the channel, whether the
deletion worked, and the message quoted in defanged form. And the violation
is recorded against the member, which is what [escalation](#escalation)
counts later. One message can trip several rules at once; it still produces
one report and one record, with all the codes listed.

One thing automod does *not* do is tell the member. There's no DM and no
public warning for an ordinary violation — their message simply disappears,
if it disappears at all. They only hear from the bot if escalation eventually
times them out. If you'd rather people learn the rules than guess at them,
put the rules somewhere they'll see them.

## The defaults, and changing them

| Setting | Built-in default | What you can set |
| --- | --- | --- |
| Enabled | On | On or off, per server |
| Messages per spam window (`max_messages`) | 5 | 1–100 |
| Spam window (`spam_window_ms`) | 5,000 ms | 1–3,600,000 ms (an hour) |
| Mentions per message (`max_mentions`) | 3 | 1–100 |
| Profanity hits needed (`profanity_threshold`) | 1 | 1–100 |
| Delete the offending message (`delete_offending`) | On | On or off |
| Violations before a timeout (`escalation_threshold`) | 3 | 1–1,000 |
| Escalation counting window (`escalation_window_hours`) | 24 hours | 1–8,760 hours (a year) |
| Escalation timeout (`escalation_timeout_minutes`) | 60 minutes | 1–40,320 minutes (Discord's 28-day maximum) |

Those are the built-in values. `/modconfig automod show` prints the settings
actually in effect for your server and marks each one you haven't overridden
with "(default)", so when the two disagree, trust `show`.

Configuration lives under `/modconfig automod`, and only the server owner,
Administrators, and the bot's configured admin role can use it — including
`show`. Moderators can moderate; changing what the filter does stays with
admins.

- `/modconfig automod toggle enabled:true|false` turns the whole thing on or
  off for this server. There's no per-rule switch.
- `/modconfig automod thresholds` takes any of the options in the table
  above. You only pass the ones you want to move; the rest keep their values.
  Passing nothing changes nothing, and the bot says so.
- `/modconfig automod words` edits the profanity list, described below.
- `/modconfig automod allow` exempts a channel or role.
- `/modconfig automod reset` clears every override for the server, the
  allowlist and the custom word list included, and puts the defaults back.

Note that `delete_offending:false` turns automod into a reporter. Messages
stay where they are, reports and records still accumulate, and escalation
still times people out. That can be a sensible way to watch what the filter
*would* catch before you let it delete anything — just remember the timeouts
are real even while the deletions aren't.

## Who automod ignores

Automod only runs in servers, never in DMs, and it skips several groups
entirely. Skipped messages don't count toward the spam window either.

- **Bots.** Any bot, not just Variance.
- **Anyone who can moderate.** That's the server owner, Administrators,
  members with Kick Members, Ban Members, Moderate Members, or Manage
  Messages, the bot's configured admin role, and every role on the
  `/modconfig` moderator whitelist. This is broader than people usually
  expect: whitelisting a helper role so it can use `/warn` also exempts that
  role from the phishing and profanity filters. Whitelist accordingly.
- **Allowlisted channels and roles.** `/modconfig automod allow
  action:add|remove` takes a `channel`, a `role`, or both at once. The
  channel can be a text, announcement, forum, voice, or stage channel, or a
  thread. Allowlisting a channel also covers its threads, so you don't have
  to exempt every thread under a venting forum one at a time.

There's no exemption for a single member, and no way to exempt someone from
one rule but not the others. If one person needs a pass, give them a role and
allowlist the role.

## Phishing links

Link checking is based on the host rather than on whether a URL merely looks
suspicious, because plenty of legitimate sites have a `/login` path. The
scanner looks at `http://` and `https://` URLs, `www.` addresses, and bare
domain-shaped text with no scheme at all — dropping the `https://` isn't a
way around it, and a bare `bit.ly/evil` gets caught just as a full URL would.
What decides the outcome is what the host is doing:

- **URL shorteners with a path.** Eleven of them: `bit.ly`, `tinyurl.com`,
  `t.co`, `is.gd`, `shorturl.at`, `rb.gy`, `cutt.ly`, `rebrand.ly`,
  `tiny.cc`, `ow.ly`, and `buff.ly`. Hiding the destination is the whole
  point of one, so the destination doesn't get the benefit of the doubt. The
  bare homepage with nothing after the slash isn't flagged.
- **Brand lookalikes.** A non-official host with Discord, Steam, Roblox,
  Epic Games, Riot Games, Minecraft, PayPal, Apple, Microsoft, Google,
  Amazon, Netflix, Binance, or Coinbase in its name — `discord-nitro…` and
  friends. The brands' real domains and their subdomains aren't treated as
  lookalikes.
- **Typosquats.** Domain labels within a couple of edits of a brand name,
  after folding the usual digit substitutions back into letters, so
  `steamcommunlty.com` and `disc0rd.com` don't pass.
- **Defanged Discord invites.** A plain `discord.gg` invite is normal and
  stays allowed. `discord[.]gg`, `hxxps://…`, and the other spellings people
  use to slip a link past a filter are treated as what they are.
- **Lure hostnames.** A bait word — free, gift, claim, prize, reward, promo,
  nitro, airdrop, giveaway, login, verify, win — in the hostname or path of
  a suspicious top-level domain (`.xyz`, `.top`, `.click`, `.pw`, `.tk`,
  `.cf`, `.gq`, `.ru`, `.kz`, `.zip`), or two or more of those words packed
  into the hostname itself on any domain, the way `free-gift…` and
  `claim-reward…` are built.

The flip side is the limit worth knowing. A generic hostile domain that
doesn't impersonate a brand, shorten anything, or bait anyone in its hostname
— a plain `evil.com/login`, with or without a scheme — is deliberately not
flagged, because login paths are ordinary and a filter that deleted them
would be deleting your members' legitimate links all day. The same goes for a
single lure word in a path on a normal domain, or a `.xyz` site that's just a
site. Automod is a narrow heuristic, not a reputation service: it doesn't
follow links, doesn't consult a blocklist, and won't catch a fresh phishing
domain that doesn't resemble anything. There's also no command to add your own
blocked domains or allow a domain that keeps tripping the filter; if a
legitimate shortener link matters to your server, an allowlisted channel or
role is the only lever.

## Mention spam

A message is flagged when its mentions go *over* `max_mentions`, so with the
default of 3, four mentions trip it and three don't.

The count is of mention occurrences in the message text, not of distinct
people. Repeating the same person twenty times counts twenty, because that's
twenty pings; user mentions, role mentions, `@everyone`, and `@here` all add
to the same total. Two consequences are worth knowing. `@everyone` counts as
one, however many people it actually reaches, so this rule is no substitute
for taking the Mention Everyone permission away from roles that shouldn't
have it. And the count reads the syntax, so mention-shaped text counts even
when it didn't ping anyone real.

## Profanity

The built-in list is small — fourteen entries, common English swear words and
slurs — and it's English only, on purpose. Variance is made for an
international audience, and a default list that tried to cover every language
would mostly produce false positives in the ones it got wrong. Servers add
their own words on top, and those words apply only to that server.

Matching works on whole words, with common suffixes allowed, so a listed root
still counts when someone tacks an ending onto it. Whole-word matching is also
what keeps innocent words that merely contain a listed substring out of
trouble — the classic Scunthorpe problem. Before matching, the text is folded
through the usual dodges: accents and zero-width characters come off,
separators between single letters and letters spaced out one by one are joined
back into words, repeated letters collapse, and the familiar lookalike
substitutions are undone. Digits and asterisks act as single-letter wildcards,
which is what catches leetspeak and censored spellings — and, occasionally,
an innocent token of the same length with a digit in the wrong place.

The threshold counts *distinct* listed entries, not occurrences. With the
default of 1 that distinction doesn't matter. Raise it to 2 and a message
repeating one word ten times won't trip the rule, while a message with two
different listed words will. If what you want is "one swear is fine, a tirade
isn't", distinct hits are a rough approximation of that, not an exact one.

### Your server's word list

`/modconfig automod words action:add|remove|reset` manages the list, with a
`word` option for add and remove.

- Entries can be phrases, not just single words, and a phrase matches when
  its words appear consecutively. Phrases are the right tool for things that
  are only a problem in combination.
- The bot stores the canonical form the matcher uses — stray punctuation
  stripped, separator tricks folded — so an entry it accepts is an entry that
  can actually match. It rejects anything with fewer than two letters, since
  a one-letter entry would flag every message using it, and entries are
  capped at 100 characters.
- The first time you add or remove a word, your server gets its own copy of
  the list, starting from the default. You can remove default entries your
  server doesn't want, and `action:reset` throws the copy away and goes back
  to the default. `/modconfig automod show` tells you how many words you have
  and whether the list is the default or yours, though it won't print the
  list itself.

The honest limit here is the alphabet. Matching works on Latin letters, with
accents folded away, so words in Japanese, Arabic, Cyrillic, and other
non-Latin scripts can't be added and won't be matched. For a server that
needs those, this filter simply isn't the tool.

## Message spam

The spam rule keeps a sliding window per member, per server: with the
defaults, the sixth message inside any five seconds trips it. The window is
shared across channels, so spreading messages around the server doesn't help,
and it's per server, so someone's behaviour elsewhere never counts against
them in yours.

A few details decide how this feels in practice:

- **Only the message that trips the rule is deleted.** The five before it
  stay. Automod doesn't go back and clean up the burst; that's what
  [`/purge`](../../moderation/manual-moderation/) is for.
- **After raw spam trips, that member's counter resets**, so they can talk
  again instead of tripping the rule on every message until the window
  drains. Content violations don't reset the counter — otherwise interleaving
  clean messages with profanity would keep it at zero forever.
- **Edits don't count.** Edited messages get rescanned for phishing,
  profanity, and mentions, but editing quickly isn't spam.
- **Counters live in memory.** If the bot restarts, every window starts
  empty. The violation records behind escalation are stored properly, so a
  restart forgives five seconds of enthusiasm, not a day of offences.

## Escalation

Repeat offences don't just produce the same deletion forever. When a member's
automod records inside the counting window reach `escalation_threshold` —
three within 24 hours, by default — the bot times them out for
`escalation_timeout_minutes`, posts a separate timeout report to the modlog,
records it in their history, and DMs them saying how many violations it
counted and when they can talk again. If their DMs are closed, the timeout
still applies; the bot just can't explain itself.

Counting restarts after each automatic timeout, so violations from before it
don't immediately retrigger one, while a fresh run escalates again. Only
automod records count. Manual warnings don't feed escalation, and a manual
timeout doesn't reset the count — the bot doesn't know whether your timeout
was about the same behaviour or something else entirely.

Escalation also knows when to keep its hands off, and in both cases it does so
quietly, with nothing in the modlog to say it considered acting:

- If the member already has a longer timeout running, escalation skips
  rather than shorten a punishment a human chose. An equal or shorter
  remaining timeout gets extended to the escalation length.
- If Discord won't let the bot time the member out at all — their highest
  role sits at or above the bot's — escalation is skipped. The violations
  still get deleted, reported, and recorded; only the timeout doesn't happen.

There's no switch that turns escalation off while leaving the filters on. If
you don't want automatic timeouts, set `escalation_threshold` higher than
anyone will realistically reach, and know that you've made it unlikely rather
than impossible.

## Reading the reports

Automod reports carry one of three codes: `phishing`, `mentions`, and `spam`.
That last one does double duty — both profanity and raw message spam report
as `spam`, and the reason line is what tells them apart, naming either the
profanity hits or the message count. The report also says what happened to the
message, and it distinguishes the three possibilities rather than blaming the
wrong setting: auto-deleted, left in place because auto-delete is disabled, or
left in place because the deletion failed, which usually means the bot is
missing Manage Messages in that channel. A violation caught on an edit says
so, since "sent at 2pm, caught at 9pm" is confusing without the explanation.

The quoted message is truncated at 400 characters and escaped, so a caught
phishing link shows up as text rather than as something a tired moderator can
click. The full message isn't stored anywhere else. If the report's 400
characters aren't enough to judge a case, they're all you're going to get —
especially since the original has usually been deleted.

Finally, automod doesn't need a modlog to run. Without one it still deletes,
records, and escalates; the reports simply have nowhere to go. That's a bad
way to operate a filter, because you'll have no idea what it's been catching.
[Set the modlog up first](../../moderation/modlog/).
