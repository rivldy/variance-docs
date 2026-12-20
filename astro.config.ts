import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	// Cloudflare Pages serves the project from the root of its own subdomain,
	// so there is deliberately no `base` here. The project name decides that
	// subdomain; if a custom domain arrives later, only `site` changes.
	site: 'https://variance-docs.pages.dev',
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
			// Fonts are self-hosted through Fontsource rather than fetched
			// from Google at runtime, so a docs page makes no third-party
			// requests. Both are variable fonts with unicode-range subsets,
			// which means a reader downloads the Latin file and not the rest.
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/custom.css',
				'./src/styles/landing.css',
			],
			components: {
				// Two header rows: chrome, then section tabs.
				Header: './src/components/Header.astro',
				// Section eyebrow plus the frontmatter description as a lead.
				PageTitle: './src/components/PageTitle.astro',
				// Only the homepage sets `hero`, so this is its opening.
				Hero: './src/components/Hero.astro',
			},
			// Code blocks stay dark in both themes, the way Kilo's terminal
			// does. Every block in these docs is a slash command someone is
			// about to type into Discord, and Discord is where they're
			// headed, so a light-mode inversion would only make the command
			// look less like the place it belongs. One theme also means the
			// dark-mode switch has nothing to switch.
			expressiveCode: {
				themes: ['vitesse-dark'],
				useStarlightDarkModeSwitch: false,
				useStarlightUiThemeColors: false,
				styleOverrides: {
					borderRadius: '0.5rem',
					borderWidth: '1px',
					borderColor: '#2e2925',
					codeBackground: '#141110',
					codeFontFamily:
						"'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
					codeFontSize: '0.875rem',
					codeLineHeight: '1.7',
					uiFontFamily:
						"'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
					frames: {
						shadowColor: 'transparent',
						editorTabBarBackground: '#1d1a17',
						editorActiveTabBackground: '#141110',
						editorActiveTabForeground: '#f0e9de',
						terminalBackground: '#141110',
						terminalTitlebarBackground: '#1d1a17',
						inlineButtonBackground: '#24201c',
						inlineButtonBorder: '#3a342e',
						inlineButtonForeground: '#d8d0c4',
						tooltipSuccessBackground: '#7c3aed',
						tooltipSuccessForeground: '#ffffff',
					},
				},
			},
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
