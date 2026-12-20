---
title: Lookup and search
description: Find anime, manga, characters, people, and studios.
sidebar:
  order: 1
---

Lookup is the core of the anime side: search for a title, then drill into its
episodes, characters, staff, related entries, and discussion threads. Manga
gets the same treatment where the data exists, and characters, people, and
studios have their own searches. All of it is data from MyAnimeList via
Tenrai, and the cards say so in their footer.

## Searching, and what happens when a title is ambiguous

`/anime search query:<text>` and `/manga search query:<text>` return up to ten
results with a menu underneath. Pick one and the list becomes that title's
full card. The menu lives for a minute and only answers to you; if it expires,
the results stay readable and the bot says the menu is gone rather than
leaving dead buttons behind.

Commands that take a `title` directly — `/anime info title:<text>`,
`/anime episodes`, `/manga info`, and their siblings — resolve the text for
you, in this order:

1. A number is treated as a MyAnimeList id (the number in a MyAnimeList URL)
   and skips searching entirely. This is the reliable way to name a remake.
2. A single search hit, or a single exact title match, is taken as-is.
   Matching ignores case, spacing, and hyphens, and checks both the default
   and the English title.
3. Anything genuinely ambiguous gets a menu instead of a guess. Several exact
   matches narrow the menu to those; otherwise the whole result list is in
   play. If nobody picks within the minute, the bot doesn't guess — it removes
   the menu and tells you privately.

That applies to manga exactly as it does to anime. A manga menu tells
same-titled entries apart by type, status, and length, since manga don't carry
a year the way anime do.

If a title doesn't come up, try the other title. MyAnimeList indexes Japanese
and English names, but not always the one you'd expect, and the bot doesn't
re-rank what the search returns — beyond the exact-match rule above, the order
you see is the order MyAnimeList gave.

## What you can ask about an anime

- **`/anime info`** — score, rank, synopsis, genres, studio, and the rest of
  the headline facts, with a link to MyAnimeList.
- **`/anime characters`** and **`/anime staff`** — the first fifteen of each.
  Characters come with their role and Japanese voice actor where one is
  listed.
- **`/anime episodes`** — the episode list, paged ten at a time, with air
  dates, scores, and filler/recap marks. The bot walks up to fifteen pages of
  the upstream list, which covers very long shows; if a show is longer still,
  the card says it stopped and points at the full list instead of quietly
  ending early.
- **`/anime news`** — up to ten related news items.
- **`/anime forum`** — episode discussion threads, because that's what the
  data source serves; general topics aren't in it. `order` picks most comments
  (the default), episode number, or latest activity. Very busy forums stop
  after five upstream pages, and the card admits that too.
- **`/anime related`** — sequels, prequels, spin-offs, adaptations, and the
  rest, grouped in reading order rather than the order they arrived in.
- **`/anime countdown`** — when the next episode airs. This one belongs with
  [seasons and schedule](../../anime-manga/seasons-schedule/), which explains the
  time zone rules behind it.

Recommendations, reviews, and trailers live on the
[discovery](../../anime-manga/discovery/) page.

## Manga, characters, people, and studios

Manga has `search`, `info`, `characters`, and `random`. There's no episode
list or forum to show, so the command doesn't pretend otherwise. Characters
are capped at fifteen, as with anime.

- **`/character search name:<text>`** ranks by favorites and names the work
  each character is known from, because ten characters called Yui with a
  favorites count each isn't a list anyone can choose from. A first-time
  search takes a moment while the bot checks where each result is from;
  repeats come from cache. MyAnimeList often lists family name first, so try
  swapping the order if nothing turns up.
- **`/person search name:<text>`** covers seiyuu, anime staff, and manga
  authors in one catalogue, which is why it isn't called `/seiyuu`. The
  optional `credit` option narrows it to voice actors, anime staff, or manga
  authors. Here, anyone with a credit of that kind counts — the
  `/top people` ranking is stricter, and [discovery](../../anime-manga/discovery/)
  explains why.
- **`/studio search name:<text>`** finds studios and producers, then shows the
  one you pick alongside its best-scored work. Studios are listed under their
  production name, which isn't always the brand on the poster.
- **`/genre list`** lists the genres, themes, and demographics other commands
  accept, with how many titles each one has. `type:manga` switches catalogues.
  It's always private, since it's reference material for whatever you're
  about to filter.

## How fresh the data is

Results are cached, so repeat lookups are fast and the bot isn't asking
MyAnimeList about the same title all day. In practice that means:

- Searches, title details, and discovery lists can be up to **24 hours** old.
  A score or episode count that changed this morning may not show until
  tomorrow.
- Season lists refresh every **12 hours**; news, forum threads, and the daily
  schedule every **hour**.
- The genre list keeps for **7 days**, because it barely moves.
- Random picks are never cached. Serving yesterday's "random" title during an
  outage would be a lie, so a failed roll is reported as a failure.

When the upstream API is unavailable, the bot may serve a recently expired
cached copy rather than an error. That's deliberate, and it's also why a card
can occasionally look slightly behind MyAnimeList itself.

Results are private by default, and explicit genres are filtered by channel.
Both of those get their own page:
[explicit content and sharing](../../anime-manga/explicit-content/).
