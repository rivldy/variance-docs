---
title: Lookup and search
description: Find anime, manga, characters, people, and studios.
sidebar:
  order: 1
---

Lookup is the core of the anime side: search for a title, then drill into its
episodes, characters, staff, related entries, and discussion threads. Manga
gets the same treatment, and characters, people, and studios have their own
searches. Data comes from MyAnimeList via Tenrai.

A few behaviours are worth knowing about up front:

- **Ambiguous titles ask instead of guessing.** If a search could reasonably
  mean several things, you get a menu to pick from rather than whichever result
  happened to come first. That applies to manga as well as anime.
- **Long lists page properly.** A show with over a thousand episodes doesn't
  stop at the first page and pretend that's all of them.
- **Results are cached.** Repeat lookups are fast, and the bot isn't hammering
  the upstream API for the same title all day.

Results are private by default, and explicit genres are filtered by channel.
Both of those get their own page:
[explicit content and sharing](/anime-manga/explicit-content/).

## TODO

- What each lookup command covers, linked to the generated reference.
- How search ranking works, and tips for titles that don't come up first.
- Cache behaviour in user terms: how stale a score or episode count can be.
