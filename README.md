# Variance docs

Documentation site for **Variance**, a Discord bot for server moderation and
anime & manga. The bot's own repository is private; this one is public because
the docs are for the people who use the bot.

Built with [Astro Starlight](https://starlight.astro.build/) and pnpm.

> **Status: scaffold.** The structure, navigation, and introductions are real.
> Most detail is still marked `TODO` on the page where it belongs, and the
> command reference isn't generated yet. The Privacy Policy and Terms are
> outlines with the facts filled in, not finished legal text.

## Running it locally

You need Node 22.23.4 or newer (that's Astro's floor, not ours) and pnpm. The
pnpm version is pinned in `package.json`, so `corepack enable` is enough to get
the right one.

```sh
pnpm install
pnpm dev      # dev server with live reload
pnpm build    # static site into dist/, search index included
pnpm preview  # serve the built site
```

## How the content is organised

Pages live in `src/content/docs/`, one folder per sidebar section. The sidebar
in `astro.config.ts` is generated from those folders, so adding a page means
adding a file — set `sidebar.order` in its frontmatter to place it.

```text
src/content/docs/
├── index.mdx             landing page
├── getting-started/      invite, permissions, first setup
├── moderation/           automod, manual moderation, modlog
├── anime-manga/          lookup, seasons, discovery, watchlists, quiz, explicit content
├── reference/            command reference (generated later, see below)
└── legal/                privacy policy and terms, both still drafts
```

Docs are in English, since that's who the bot is made for.

## The command reference, and why it isn't here yet

The reference will be generated from the bot's slash command definitions rather
than typed out by hand, because a hand-written list is only accurate on the day
someone writes it. That pipeline is **deliberately postponed**, and nothing in
this repository pretends otherwise — `reference/commands.md` is a placeholder
that explains the plan.

When it gets built, the shape is:

1. A script in the bot's repository exports `commands.json` — name, description,
   options, required permissions, category.
2. A GitHub Action there pushes that file here whenever the bot's `main` changes.
   It holds command metadata only, so nothing private crosses into this public
   repository. The token it uses should be fine-grained and scoped to this
   repository alone.
3. This site builds the reference pages and their sidebar from that JSON.

The part worth getting right from the start: Discord limits command
descriptions to a short line, while docs need examples and caveats. So the
longer explanations will live here, keyed by command name, and get merged with
the generated data at build time. Regenerating the data must never be able to
overwrite something a person wrote.

## Not set up yet

- **Hosting.** No GitHub Pages, Cloudflare Pages, or Vercel project exists, and
  `site` in `astro.config.ts` is left as a TODO on purpose. Starlight uses it
  for canonical URLs and the sitemap, so a guessed domain is worse than none.
  The build warns about the skipped sitemap until it's set.
- **The invite link.** The bot isn't public yet.
- **Legal text.** Both pages need a real pass before Discord verification.
