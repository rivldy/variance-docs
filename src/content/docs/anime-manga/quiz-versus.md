---
title: Quiz and versus
description: A multiple-choice quiz with a server leaderboard, and head-to-head polls.
sidebar:
  order: 5
---

These two are the social half of the anime features. Browsing is private by
default, but a quiz nobody can see isn't a quiz and a poll needs voters, so
rounds, reveals, and polls are public on purpose. The questions and titles
come from MyAnimeList via Tenrai; the scores and votes are the bot's own.

## Quiz

`/quiz character` shows a character's picture and asks who it is.
`/quiz anime` asks you to name an anime, either from its poster or from a
synopsis with the giveaways redacted — `mode` picks which, and leaving it out
flips a coin, so a channel that just spams the command gets both kinds. There
are no difficulty settings and no hints. Four options already are the hint.

A round runs for **60 seconds**, which is long enough to read a synopsis and
short enough to keep moving. Everyone in the channel may answer once, and the
**first tap locks** — later taps change nothing, and the bot tells you that
rather than silently swallowing them. A tap after the buzzer doesn't count
even if the reveal hasn't landed yet.

### Scoring

A correct answer is worth **100 points the instant the round opens, falling in
a straight line to 50 at the buzzer**. Half the value is for knowing it and
half is for knowing it quickly, which is also why waiting for the chat to agree
on an answer is a losing strategy: consensus costs about half the points. A
wrong answer scores 0 and still counts as an answer, because accuracy breaks
ties and it has to be honest.

Your tap gets a private confirmation that doesn't say whether you were right.
Telling the first fast player "correct!" would let them hand the answer to the
whole channel, and even a per-option counter would turn the round into
following the crowd. At the reveal, that same private message becomes your
own result — including a plain "you picked the wrong one" where that's true,
since the public reveal only counts the misses.

`/quiz leaderboard` shows the server's standings. Points decide the rank, tied
points share a rank, and accuracy only orders people inside a tie. Scores are
per server, not global: someone who farms points in a quiet server of two
shouldn't carry them into a busy one. The leaderboard is private unless you
pass `share:true`, because standings are fun to show off occasionally and
noise the rest of the time.

### Where questions come from

Questions are drawn from cached MyAnimeList rankings rather than rolled at
random, so the four options are about as well known as each other by
construction. Anime rounds use TV series, movies, and web series with at least
**100,000 members** — below that, questions stop being recognisable — and the
wrong options are picked for genre overlap, type, and era, so they're
plausible rather than filler. Character rounds need at least **1,000
favorites** and a real picture.

Pictures are downloaded and re-uploaded by the bot instead of hotlinked. That
sounds like an implementation detail until you've seen a quiz where half the
pictures don't load: a hotlink means Discord fetches the image at render time,
and when that flakes the bot never learns it happened. A picture that won't
download here gets the round a different question instead.

Explicit titles follow the usual channel rule, so a regular channel gets
regular questions. See
[explicit content and sharing](../../anime-manga/explicit-content/).

### Limits, and what a restart does

One round runs per channel at a time, and one person can start a round at most
every **30 seconds**. The channel limit is the real one; the cooldown only
stops somebody opening a quiz in every channel at once, and thirty seconds
never gets in the way of a normal "again!" after a reveal. A round the bot
couldn't build doesn't put you on cooldown. The quiz needs a server channel —
scores belong to a server, and there's no honest DM version.

A round lives in memory for its sixty seconds, and scores reach the database
only when it closes, all of them at once. A restart mid-round therefore loses
that round cleanly: nobody is scored, including the people who had already
answered, which is fairer than paying out half a round whose reveal nobody
saw. Buttons left over from before a restart aren't dead spinners either —
tapping one gets you a plain explanation and takes the buttons away. Scores
from rounds that finished aren't affected at all.

## Versus

`/anime versus a:<title> b:<title>` puts two anime head to head and lets the
server vote. `duration` picks how long voting stays open: **1 hour, 6 hours,
24 hours (the default), or 3 days**.

Setup happens privately — the ambiguity menus for each side, a refusal, "both
sides resolved to the same anime" — and then the poll goes to the channel as
its own message. One vote each, and tapping the other side before the poll
closes changes yours; the bars update for everyone as votes land. While voting
is open both buttons look identical, because a blue button beside a grey one
isn't a poll, it's a recommendation with extra steps.

When time runs out, the message becomes the final result and the buttons stop
working. A tie is announced as a tie — the bot doesn't break it for you, so
settle it in the chat. A poll nobody voted in gets no winner at all, since
0–0 isn't a tie anyone earned.

### Polls survive restarts

Polls and votes live in the database, titles and scores are snapshotted when
the poll is created, and closing is a scheduled job that asks what's due. A
poll whose closing time passed while the bot was down closes on the first
check after startup, exactly like one that came due a second ago, and an API
outage can't stop a poll from closing with its result. Old buttons keep
working across restarts for the same reason. If a poll message was deleted in
the meantime, the poll still closes in the database; there's just nothing left
to edit.

This is the opposite choice from the quiz, and the difference is duration. A
poll runs for days, so a restart killing it would be a real loss. A quiz round
runs for a minute, and the bot is usually down longer than that.

### Permissions and caps

Because a poll is a normal channel message rather than a command reply, the
bot needs View Channel, Send Messages, and Embed Links where you start it —
threads swap in Send Messages in Threads. Slash commands still answer in a
channel without those, which makes this easy to trip over, so the bot checks
first and names what's missing instead of letting you pick through two menus
and then handing you a permission error. An admin can grant them, or you can
start the poll somewhere the bot can post.

One person may run at most **3 open polls in one channel**. The cap counts rows
in the database, so a restart doesn't hand anyone a fresh allowance, and a poll
that failed to post doesn't count against it. Polls need a server channel;
there's nobody to vote in a DM.
