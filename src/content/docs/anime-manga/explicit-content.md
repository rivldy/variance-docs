---
title: Explicit content and sharing
description: Why some genres only appear in age-restricted channels, and how sharing works.
sidebar:
  order: 6
---

## Explicit genres follow the channel

Variance reads Discord's own age-restricted flag on the channel you ran the
command in. In a regular channel, explicit genres aren't listed and explicit
titles are filtered out of results. In an age-restricted channel, they aren't.
Threads inherit from their parent channel.

A refusal stays private no matter what else you asked for. Asking to share a
result that the filter won't show doesn't broadcast the refusal, or the title,
to the channel.

:::note[If an age-restricted channel still looks regular]
This has actually happened, and the bot wasn't the problem: Discord's
interface showed the age-restricted switch as on while its API still reported
the channel as regular. Toggling Age-Restricted Server in Server Settings,
then turning the channel's age restriction on again, resynced it. A brand-new
age-restricted channel worked immediately, which is a quick way to tell
whether you're looking at a channel problem or a bot problem.
:::

## Replies are private unless you share them

Exploratory commands answer privately by default, so looking something up
doesn't fill the channel with embeds nobody asked for. Passing `share:true`
posts the result publicly instead.

Shared lists stay usable for everyone else, too. If someone other than the
person who ran the command presses a page button, they get their own private
copy of the list, opened at the page they asked for, while the shared message
stays under its owner's control. Selection menus belong to whoever ran the
command, and they say so politely rather than ignoring the click.

## TODO

- Exactly which genres and ratings count as explicit.
- Which commands accept `share`, and which are always private or always public.
