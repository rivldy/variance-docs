---
title: Explicit content and sharing
description: Why some genres only appear in age-restricted channels, and how sharing works.
sidebar:
  order: 6
---

Two rules run through every anime command, and they're worth knowing before
one of them surprises you. Explicit titles follow the channel, and replies
are private unless you ask to share them.

## What counts as explicit

A title is explicit when MyAnimeList rates it **Rx**, or when its genres or
themes include **Hentai** or **Erotica**. That's the whole definition — the
bot doesn't maintain a list of its own, and it doesn't judge titles by their
synopsis or cover art. If MyAnimeList hasn't tagged something, the bot treats
it as regular, so this filter is only as good as the catalogue behind it.

Characters and people carry no rating of their own, so for those the bot relies
on the data source's safe-for-work flag, which keeps out entries that only
appear in explicit titles. Recommendations and relations work the same way,
for the same reason: the entries don't include a rating to check locally.

## Explicit titles follow the channel

Variance reads Discord's own age-restricted flag on the channel you ran the
command in. In a regular channel, explicit genres aren't listed, explicit
titles are filtered out of results, and asking for one directly — by title or
by MyAnimeList id — gets a refusal instead of a card. In an age-restricted
channel, none of that filtering happens. Threads inherit the flag from their
parent channel, and DMs count as regular, since they don't have a flag at all.

The bot checks locally on top of asking the data source to filter, because
the upstream flag has let explicit titles through before. A random pick that
slips through anyway gets re-rolled a few times, and if the catalogue keeps
handing back explicit titles the bot says so plainly rather than showing one.

A few places are worth calling out:

- **Saved titles stay saved, but hidden.** An explicit title on your watchlist
  or in your follows shows as a hidden line with its MyAnimeList id in a
  regular channel — no title, no link. The id is there on purpose: removing
  or unfollowing by id works from anywhere, so you're never stuck with
  something you can only delete from a particular channel.
- **Scheduled posts follow the announcement channel.** Running `/anime follow`
  in an age-restricted channel isn't enough if the announcement channel is
  regular, because that's where the post would land. The bot refuses the
  follow and says which flag counts. The daily pick and the season digest
  filter the same way, and an admin previewing the digest from a regular
  channel sees explicit titles hidden even when the real post may include
  them — the preview says so when that applies.
- **Title refusals and failures stay private.** When an anime or manga lookup
  refuses an explicit title or finds no match for what you typed, and when any
  lookup fails upstream, the answer goes to you alone even if you passed
  `share:true`. Asking to post a result isn't asking to post what you went
  looking for, and a public placeholder gets deleted before the private answer
  so nothing is left hanging in the channel either.

:::note[If an age-restricted channel still looks regular]
This has actually happened, and the bot wasn't the problem: Discord's
interface showed the age-restricted switch as on while its API still reported
the channel as regular. Toggling Age-Restricted Server in Server Settings,
then turning the channel's age restriction on again, resynced it. A brand-new
age-restricted channel worked immediately, which is a quick way to tell
whether you're looking at a channel problem or a bot problem.
:::

## Replies are private unless you share them

The rule is short: browsing is private, performances are public. Looking
something up shouldn't fill the channel with embeds nobody asked for, so
browsing commands answer only to you, and `share:true` posts the whole thing —
menu, pages, and all — when you actually want the channel to see it.

**These accept `share`:** the browsing side of `/anime` (search, info,
characters, staff, episodes, news, forum, countdown, random, recommend,
reviews, trailer, related), everything under `/manga`, `/character`,
`/person`, `/studio`, `/top`, and `/schedule`, the three `/season` lists, and
`/quiz leaderboard`.

**These are always private, with no `share` option at all:** your watchlist,
follows and the commands that change them, `/anime daily` (the scheduled post
already puts the pick in the channel once a day, so asking again shouldn't
repost it), `/genre list`, `/animeconfig`, the `/season digest` preview, and
versus setup. There's nothing there to fat-finger into public.

**These are always public:** quiz rounds and their reveals, versus polls, and
the scheduled posts an admin opted a channel into. They need an audience, and
a private message's buttons wouldn't outlive the interaction anyway. Your own
quiz answer and result still stay private — see
[quiz and versus](../../anime-manga/quiz-versus/).

Discord decides a reply's visibility before the bot knows whether a search
will turn out ambiguous, so there's no honest "private menu, public result"
without posting a second message and cleaning up the first. Sharing means
sharing the menu too. The one exception is an ambiguity menu nobody touches:
it expires after a minute, and the bot removes the whole message rather than
leaving a candidate list sitting in the channel with an explanation under it.
A search menu that expires keeps its results, since those were worth sharing
in the first place.

## Shared lists belong to everyone, menus don't

A shared list stays usable for people other than whoever ran the command, and
it does that without anyone fighting over one page.

If you press a page button on somebody else's shared list, you get **your own
private copy**, opened where the button you pressed would have taken you —
Next on page three opens page four, because you asked to keep reading rather
than to start over. The shared message stays under its owner's control and
doesn't move under you. Your copy has its own buttons and its own two minutes,
so it keeps working even if the shared list expires first. One live copy per
person per list is plenty, so a second press on the shared buttons points you
at the copy you already have instead of stacking private messages.

Page buttons live for two minutes either way. When they expire, the bot removes
them and says so; the page you stopped on stays exactly as it is.

Selection menus are the opposite, on purpose. A menu belongs to whoever ran
the command, because somebody else's pick would overwrite the answer to a
question they didn't ask. Trying one gets you a polite private note saying so,
rather than a click Discord reports as the bot not responding — and the menu
stays alive for its owner. Run the command yourself if you want your own
results; you'll get a menu nobody else can spend.
