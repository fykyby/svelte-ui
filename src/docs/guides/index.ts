/**
 * The guides, in reading order. Each one's text is `<slug>.md` in this folder, except the design
 * rules, which are `src/lib/DESIGN.md`. The same text goes into the USAGE.md that ships with the
 * package (see usage/build.ts), except for `siteOnly` guides, so write it to work in both places.
 * `{{package}}` becomes the package's name.
 */
export type Guide = {
	slug: string;
	title: string;
	description: string;
	/** Package exports whose props the page lists under the text. */
	api?: string[];
	/** Left out of the USAGE.md that ships with the package. */
	siteOnly?: boolean;
};

export const guides: Guide[] = [
	{
		slug: 'getting-started',
		title: 'Getting started',
		description: 'Install the kit, import the theme and set up the root layout.'
	},
	{
		slug: 'ai-agents',
		title: 'AI agents',
		description: 'What to give an AI agent so it builds with the kit correctly.',
		siteOnly: true
	},
	{
		slug: 'components',
		title: 'How the components work',
		description: 'The conventions every component follows.'
	},
	{
		slug: 'customization',
		title: 'Customization',
		description: 'Make the kit your own: colors, dark mode, corners, fonts, sizes and shadows.'
	},
	{
		slug: 'forms',
		title: 'Forms',
		description: 'Labels, hints, errors and submitting.'
	},
	{
		slug: 'sections',
		title: 'Sections',
		description: 'Full-width page blocks, and how they take content.',
		api: ['Section']
	},
	{
		slug: 'translation',
		title: 'Translation',
		description: 'The text the kit writes itself, in another language.'
	},
	{
		slug: 'design',
		title: 'Design rules',
		description: 'How to keep your own UI consistent with the kit.',
		siteOnly: true
	}
];
