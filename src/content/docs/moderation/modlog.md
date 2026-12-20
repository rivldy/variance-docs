---
title: The modlog
description: Where moderation actions get recorded.
sidebar:
  order: 3
---

The modlog is a channel you choose, and it's where Variance records moderation
actions and automod hits. It's the first thing worth setting up, because every
other moderation feature is much harder to trust without a record.

When you set the channel, the bot checks View Channel, Send Messages, and
Embed Links up front and names any that are missing. That check exists because
a modlog that silently can't post is worse than no modlog at all.

Log entries don't turn dangerous content into clickable links. A phishing URL
that automod caught is shown as text, not as something a tired moderator can
click at 2am.

## TODO

- Which events get logged, and which don't.
- What a typical entry contains.
- What happens if the channel is deleted or the bot loses access later.
