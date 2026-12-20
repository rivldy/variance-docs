---
title: Command reference
description: Every command, generated from the bot's own definitions.
sidebar:
  order: 1
---

:::caution[Not generated yet]
This page is a placeholder. The reference will be generated from the bot's
slash command definitions, and that pipeline hasn't been built yet, so there is
deliberately no hand-written command list here to go stale in the meantime.
:::

## Why generate it

A command reference written by hand is accurate on the day it's written.
Options get renamed, commands get removed, and the docs quietly become a
description of a bot that no longer exists. The bot already knows its own
commands, so the reference should come from there.

## How it will work

1. A script in the bot's repository exports `commands.json`: name, description,
   options, required permissions, and category for every command.
2. A GitHub Action pushes that file here whenever the bot's `main` branch
   changes. The file holds command metadata only, so nothing private crosses
   into this public repository.
3. This site builds the reference pages and their sidebar from that JSON.

## Keeping the human parts human

Discord limits command descriptions to a short line, and good documentation
needs more than that: examples, caveats, and the reason a command behaves the
way it does. So the longer explanations live in this repository, keyed by
command name, and get merged with the generated data at build time.

That split is the whole point. A new command appears in the reference on its
own, and regenerating the data can never overwrite an example someone wrote by
hand.

## TODO

- Build the export script and the Action. This is intentionally postponed.
- Decide the shape of `commands.json` and where the manual supplements live.
- One page per command or one page per category, once the real command count
  is in front of us.
