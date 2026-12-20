---
title: Automod
description: Profanity, phishing links, mention spam, and escalation.
sidebar:
  order: 1
---

Automod watches messages as they arrive and as they're edited, so editing an
old message into a phishing link doesn't get around it. Every rule is
configured per server.

## Profanity

The built-in list is English only, on purpose. Variance is made for an
international audience, and a default list that tried to cover every language
would mostly produce false positives in the ones it got wrong. Servers add
their own words on top, and those custom words apply only to that server.

Matching works on whole words and sees through common obfuscation, such as
spacing letters out or swapping in lookalike characters.

## Phishing links

Link checking is based on the host rather than on whether a URL merely looks
suspicious, because plenty of legitimate sites have a `/login` path. URL
shorteners do get flagged, since hiding the destination is the whole point of
one.

## Mention spam

Messages that mention far more people than a normal message would get caught,
including attempts to spread the mentions around to stay under a naive count.

## Escalation

Repeat offences don't just produce the same warning forever. Escalation
raises the response as someone keeps tripping rules.

## TODO

- The configurable thresholds and actions for each rule, taken from the code.
- Exemptions: which roles or channels automod ignores, and how to set them.
- What the person who tripped a rule sees, and what lands in the modlog.
- Known limits, stated plainly. Automod catches patterns, not intent.
