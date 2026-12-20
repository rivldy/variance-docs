import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	// Project site on GitHub Pages, so every URL lives under the repository
	// name. If a custom domain arrives, `site` becomes that domain and `base`
	// goes away.
	site: 'https://rivldy.github.io',
	base: '/variance-docs',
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
