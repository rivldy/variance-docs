import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// TODO: set `site` once the docs have a real home (GitHub Pages, Cloudflare
// Pages, or a custom domain). Don't guess a domain here — Starlight uses it
// for canonical URLs and the sitemap, so a wrong value is worse than none.
//   site: 'https://example.com',
export default defineConfig({
	integrations: [
		starlight({
			title: 'Variance',
			description:
				'Documentation for Variance, a Discord bot for server moderation and anime & manga.',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/rivldy/variance-docs',
				},
			],
			// The sidebar is generated from the folders under
			// src/content/docs/. To reorder a page within its section, change
			// `sidebar.order` in that page's frontmatter.
			sidebar: [
				{
					label: 'Getting Started',
					items: [{ autogenerate: { directory: 'getting-started' } }],
				},
				{
					label: 'Moderation',
					items: [{ autogenerate: { directory: 'moderation' } }],
				},
				{
					label: 'Anime & Manga',
					items: [{ autogenerate: { directory: 'anime-manga' } }],
				},
				{
					label: 'Command Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Legal',
					items: [{ autogenerate: { directory: 'legal' } }],
				},
			],
		}),
	],
});
