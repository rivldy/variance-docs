---
title: Discovery
description: Top lists, random picks, recommendations, reviews, and trailers.
sidebar:
  order: 3
---

Discovery is for when you don't have a title in mind yet: top lists, a random
pick, recommendations based on something you liked, reviews, and trailers.
The rankings and votes are MyAnimeList's, served via Tenrai — the bot filters
and presents them, but it doesn't have opinions of its own about what belongs
where.

## Top lists

`/top` has four rankings, and each one fetches the top hundred entries in a
single cached request. Paging through a ranking afterwards costs nothing.

- **`/top anime`** and **`/top manga`** rank by score unless you say
  otherwise. The `filter` option switches anime to airing now, upcoming, by
  popularity, or by favorites; manga gets publishing now in place of airing.
  `type` narrows to one format (TV, movie, OVA, and so on, or manga, light
  novel, manhwa, and their siblings), and `genre` takes any genre, theme, or
  demographic as text.
- **`/top characters`** ranks by favorites. `role` limits it to main or
  supporting characters, and `airing:true` keeps only characters in something
  airing right now.
- **`/top people`** ranks seiyuu, staff, and manga authors together by
  favorites, or one kind at a time through `credit`.

The position in a list is the ranking you asked for, not MyAnimeList's overall
score rank. Third by popularity among movies is a real third place, just not
the same one the title's own card reports.

### The people ranking has floors, and the card admits it

Asking MyAnimeList for "manga authors" naively means anyone with at least one
manga credit, sorted by favorites — which puts a famous voice actor with a
single story credit on top of the authors. That's technically defensible and
completely useless, so a credited ranking requires more than a cameo:

- **Manga authors** need at least **3 manga credits**.
- **Voice actors** need at least **10 voice roles**, so a director's cameo
  doesn't count as a seiyuu.
- **Anime staff** need at least **5 anime credits and no more than 5 voice
  roles**. The second half exists because the data source counts voice work
  toward anime credits, so a floor on its own still lets famous seiyuu
  through. Mangaka still appear here, correctly: MyAnimeList credits an
  original creator as staff on every adaptation.

A floor is a choice, and it has a cost. A one-work genius or a seiyuu famous
for two roles won't appear in the credited list. The unfiltered `/top people`
still has everyone, and `/person search` doesn't apply floors at all.

### Genre names are forgiving

Anywhere a `genre` option appears, you type it as text: `Action`, `Isekai`,
`slice of life`. Matching ignores case, spaces, and hyphens, and a unique
partial match is accepted. An ambiguous one isn't guessed — the bot names the
candidates and asks you to be more specific. `/genre list` shows everything
you can type, with counts.

## Random picks

`/anime random` and `/manga random` roll one title, with a **7.0 score floor
by default**, so "surprise me" doesn't mostly return things nobody finished.
`min_score` moves the floor anywhere from 0 to 10, and `min_score:0` removes
it entirely if you'd rather have the full chaos. One exception: if you ask for
upcoming titles without setting a score, the default floor steps aside,
because unaired titles don't have scores and a default shouldn't make a plain
command always fail. A floor you set yourself is always honoured.

The other filters are `genre`, `type`, `status` (airing, finished, upcoming
for anime; publishing, finished, upcoming, on hiatus, discontinued for manga),
and `year_from` / `year_to` for the start year, between 1900 and 2100. If
nothing matches, the bot says so and suggests loosening the score or the
years, since those two are usually the culprits. Filters multiply faster than
they look like they should.

`/character random` works the same way with a different floor: at least
**1,000 favorites** by default, adjustable through `min_favorites` (0 means
anyone), plus an optional `role`. Characters without a real picture are always
excluded. There's no good reason to ask for a question-mark placeholder.

## Recommendations, reviews, and trailers

- **`/anime recommend title:<text>`** lists what fans of a title recommend
  next, most-voted first, with the vote count and a link to why people pair
  the two. These are MyAnimeList user recommendations, so read the votes as
  the confidence: a pairing with hundreds of votes is a consensus, and one
  with two votes is two people.
- **`/anime reviews title:<text>`** shows up to ten reviews, one per page,
  most helpful first unless `sort` says newest or oldest. Spoiler and
  preliminary reviews are hidden by default. `spoilers:true` includes both,
  but spoiler text still sits behind Discord spoiler marks, because you
  opting in once shouldn't spoil everyone else reading the channel. Long
  reviews are trimmed with the full text one link away.
- **`/anime trailer title:<text>`** collects the official trailers and promos
  MyAnimeList lists, deduplicated, with the main trailer first. Episode and
  music videos stay out — the command promises trailers. Older and obscure
  titles often have none, and an empty answer there is a real answer rather
  than a lookup failure.

If a title has no recommendations yet, `/anime related` still has its sequels
and spin-offs, and a genre-filtered random pick is a decent substitute.
