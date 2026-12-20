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

## Deployment

The intended home is <https://variance-docs.pages.dev> on Cloudflare Pages.
That URL isn't live until the Cloudflare project is connected to this
repository; the project name is what decides the `pages.dev` subdomain, so it
has to be created as `variance-docs`. There's deliberately no GitHub Pages
workflow and no Wrangler configuration here — Pages builds from Git, and the
build settings live in the dashboard.

Use these values when connecting the repository:

| Cloudflare setting | Value |
| --- | --- |
| Project name | `variance-docs` |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `pnpm install --frozen-lockfile && pnpm build` |
| Build output directory | `dist` |
| Root directory | leave empty |
| Build variable `PNPM_VERSION` | `12.30.1` |

Two of those deserve a warning. The Astro preset fills in `npm run build`, so
replace it with the pnpm command above rather than accepting the preset as-is.
And `PNPM_VERSION` isn't optional: Cloudflare's Pages build image defaults to
pnpm 10.11.1 and doesn't read the pinned `packageManager` field, so without
the variable it would build with a different pnpm than the one that produced
`pnpm-lock.yaml`. Node needs no dashboard variable, because `.nvmrc` in this
repository pins 24.22.1, comfortably above Astro's 22.23.4 floor.

`site` in `astro.config.ts` is the `pages.dev` address and there's no `base`,
because Pages serves the project from the root of its subdomain. If a custom
domain arrives later, only `site` changes.

## Not set up yet

- **The invite link.** The bot isn't public yet.
- **Legal text.** Both pages need a real pass before Discord verification.

## The design, and where it lives

The site borrows its language from kilo.ai — warm neutrals instead of
Starlight's blue-grey, monospace for display type and labels, hairline
borders, one accent used sparingly — but the colours are the bot's own, taken
from its `theme.ts`: violet `#8b5cf6`, with indigo for anime, teal for manga,
sky for schedules, fuchsia for the quiz. Kilo splits its homepage from its
docs, and so does this site: the homepage is near-black in both themes, while
the documentation follows the reader's theme and keeps its body text in a
readable sans.

- `src/styles/custom.css` holds the tokens and the documentation chrome.
  Text doesn't use the brand violet directly, because `#8b5cf6` fails WCAG AA
  for body text on both backgrounds; the file explains the variants.
- `src/styles/landing.css` is the homepage only. It re-points tokens under
  `:root:has(.v-landing)`, which is why the header and search come along
  instead of needing their own dark versions.
- `src/components/` has three Starlight overrides — `Header` (chrome plus
  section tabs, reusing Starlight's search and theme picker), `PageTitle`
  (section eyebrow and the frontmatter description as a lead), and `Hero`
  (the homepage opening, plus the 404, which Starlight also gives a hero).
  The Discord illustration is HTML and CSS rather than a screenshot, and its
  embed fields follow what the bot actually posts.
- `src/sections.ts` lists the top-level sections for the tabs and eyebrows.
  Adding a section means touching it as well as the sidebar in
  `astro.config.ts`.

Fonts are Inter and JetBrains Mono through Fontsource, so a page makes no
third-party requests.

One trap worth knowing: changing `expressiveCode` in `astro.config.ts` while
`node_modules/.astro` holds a content cache produces HTML that points at a
code-block stylesheet the build didn't emit, and every code block renders
unstyled. A clean install doesn't have the cache, so Cloudflare is fine.
Locally, delete `node_modules/.astro` and build again.
