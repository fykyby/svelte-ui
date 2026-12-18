import type { Component } from 'svelte';

export type DocEntry = {
	slug: string;
	title: string;
	description: string;
	/** Render the demo edge-to-edge (for full-width marketing sections). */
	bleed?: boolean;
	demo: Component;
	code: string;
	/** Variants shown in one entry with a switcher. The first is the default. */
	variants?: DocVariant[];
};

export type DocVariant = { id: string; title: string; demo: Component; code: string };

/** A set of related entries, shown under a small heading in the sidebar and on the page. */
export type DocGroup = { id: string; title?: string; entries: DocEntry[] };

/** A top-level part of the docs: Components or Sections. */
export type DocPart = { id: string; title: string; description: string; groups: DocGroup[] };

const components = import.meta.glob<Component>('./demos/*.svelte', {
	eager: true,
	import: 'default'
});
const sources = import.meta.glob<string>('./demos/*.svelte', {
	eager: true,
	query: '?raw',
	import: 'default'
});

function demo(slug: string) {
	const path = `./demos/${slug}.svelte`;
	return {
		demo: components[path],
		// Show consumer-facing imports in the code panel.
		code: (sources[path] ?? '').replaceAll("'#lib'", "'svelte-ui'").trim()
	};
}

/**
 * One docs entry. With `variants` ([demo slug, label] pairs), the entry shows a switcher
 * and its first variant is the default demo.
 */
function entry(
	slug: string,
	title: string,
	description: string,
	bleed = false,
	variants?: [string, string][]
): DocEntry {
	return {
		slug,
		title,
		description,
		bleed,
		...demo(variants?.[0][0] ?? slug),
		variants: variants?.map(([id, label]) => ({ id, title: label, ...demo(id) }))
	};
}

export const parts: DocPart[] = [
	{
		id: 'components',
		title: 'Components',
		description:
			'Reusable pieces for apps and websites alike, grouped by what they do. Built on shadcn-svelte and Bits UI.',
		groups: [
			{
				id: 'typography-components',
				title: 'Typography',
				entries: [
					entry('heading', 'Heading', 'A heading whose level and look are set separately.'),
					entry('text', 'Text', 'Paragraphs and smaller text in the named styles.'),
					entry('inline-text', 'Code, Kbd & Link', 'Inline code, keyboard keys and links.'),
					entry('prose', 'Prose', 'Styles plain HTML such as rendered Markdown, posts and docs.'),
					entry(
						'code-block',
						'Code block',
						'Code or text in a dark panel with a copy button. An optional title shows a file name.'
					)
				]
			},
			{
				id: 'actions',
				title: 'Actions',
				entries: [
					entry(
						'button',
						'Button',
						'Variants for every level of emphasis, plus sizes and icon buttons.'
					),
					entry(
						'theme-toggle',
						'Theme toggle',
						'Switches light and dark with a cross-fade of the page. Takes the same variant and size props as Button.'
					),
					entry(
						'icon-swap',
						'Icon swap',
						'Two icons in one spot that turn into each other, for a button whose icon changes: menu and close, copy and copied. Theme toggle and Header use it.'
					)
				]
			},
			{
				id: 'forms',
				title: 'Forms',
				entries: [
					entry(
						'input',
						'Input',
						'Single-line text field, with label, disabled and invalid states.'
					),
					entry('textarea', 'Textarea', 'Multi-line text field.'),
					entry('select', 'Select', 'Pick one option from a list.'),
					entry(
						'combobox',
						'Combobox',
						'Pick from a list by typing to narrow it. You filter the items from what is typed.'
					),
					entry(
						'date-input',
						'Date input',
						'Type a date part by part, or pick it from a calendar. One date or a range.',
						false,
						[
							['date-input', 'Single'],
							['date-input-range', 'Range']
						]
					),
					entry(
						'otp-input',
						'OTP input',
						'A one-time code in separate boxes. Pasting and autofill work like any input.'
					),
					entry('checkbox', 'Checkbox', 'Toggle an option on or off in a form.'),
					entry('switch', 'Switch', 'An instant on/off setting, in two sizes.'),
					entry(
						'field',
						'Field',
						'Label, hint and error messages for any control. Errors mark the control invalid.'
					)
				]
			},
			{
				id: 'layout',
				title: 'Layout',
				entries: [
					entry('card', 'Card', 'A container with header, content and footer slots.'),
					entry('tabs', 'Tabs', 'Switch between related views.'),
					entry('accordion', 'Accordion', 'Collapsible sections, great for FAQs.'),
					entry('collapsible', 'Collapsible', 'One section that shows and hides with any trigger.')
				]
			},
			{
				id: 'navigation',
				title: 'Navigation',
				entries: [
					entry(
						'sidebar',
						'Sidebar',
						'App navigation that collapses to icons on desktop and slides in on mobile. Left or right side. Groups and rows can fold, MenuSub nests rows, MenuSkeleton stands in while items load, and Input adds a search field.',
						true,
						[
							['sidebar', 'Floating'],
							['sidebar-docked', 'Docked'],
							['sidebar-right', 'Right']
						]
					),
					entry(
						'header',
						'Header',
						'A glass bar with brand, links and actions. Floating or docked. NavMenu groups links into menus that open below the bar. On small screens everything moves into one panel, where menus fold open.',
						true,
						[
							['header', 'Floating'],
							['header-docked', 'Docked']
						]
					),
					entry(
						'navigation-menu',
						'Navigation menu',
						'Site links with menus that open in one shared panel. It resizes as you move between menus. In a site header, use Header.NavMenu, which also works on small screens.'
					),
					entry(
						'breadcrumb',
						'Breadcrumb',
						'Where the current page sits, with links to each step up.'
					),
					entry(
						'pagination',
						'Pagination',
						'Move through pages of results. Long runs of pages collapse to an ellipsis.'
					),
					entry(
						'tree',
						'Tree',
						'A hierarchy of items that open and close, like files in folders. Fully keyboard operable.'
					)
				]
			},
			{
				id: 'overlays',
				title: 'Overlays',
				entries: [
					entry('dialog', 'Dialog', 'A modal window for focused tasks.'),
					entry(
						'dropdown-menu',
						'Dropdown menu',
						'A menu of actions, with shortcuts and checkable items.'
					),
					entry(
						'menubar',
						'Menu bar',
						'A row of menus, like File, Edit and View. Uses Dropdown menu items.'
					),
					entry(
						'popover',
						'Popover',
						'A panel that opens from a button, for a short form, details or settings. Add Header, Title and Description for a heading.'
					),
					entry('tooltip', 'Tooltip', 'A short hint on hover or focus.')
				]
			},
			{
				id: 'feedback',
				title: 'Feedback',
				entries: [
					entry('alert', 'Alert', 'An inline message that needs attention.'),
					entry(
						'banner',
						'Banner',
						'An announcement or notice across the page, as a bar docked to the top or a floating panel. Place a floating one yourself, e.g. fixed at the bottom of the window.',
						true,
						[
							['banner', 'Bar'],
							['banner-floating', 'Floating']
						]
					),
					entry('toast', 'Toast', 'Brief notifications that stack in the corner.'),
					entry('progress', 'Progress', 'How far along a task is.'),
					entry('skeleton', 'Skeleton', 'A shimmering placeholder while content loads.')
				]
			},
			{
				id: 'data',
				title: 'Data',
				entries: [
					entry('badge', 'Badge', 'Small status labels.'),
					entry('avatar', 'Avatar', 'A user image or initials, in three sizes and as a group.'),
					entry('table', 'Table', 'Plain, styled table markup for simple lists.'),
					entry(
						'data-table',
						'Data table',
						'Search, sorting and pagination on TanStack Table. Columns can render any component.'
					),
					entry('stat-card', 'Stat card', 'A KPI with label, value, change and optional icon.'),
					entry(
						'trend-chart',
						'Trend chart',
						'Area, line and bar charts using the theme chart colors (LayerChart).'
					)
				]
			}
		]
	},
	{
		id: 'sections',
		title: 'Sections',
		description: 'Full-width page sections composed from the components above.',
		groups: [
			{
				id: 'sections-all',
				entries: [
					entry(
						'hero',
						'Hero',
						'Eyebrow, title, description, actions and media. Every slot accepts a string or snippet.',
						true,
						[
							['hero', 'Default'],
							['hero-split', 'Split']
						]
					),
					entry(
						'features',
						'Features',
						'Features with an icon, title and description. Pick a layout, then add card to put each feature on a glass card, and icon="inline" to move icons beside the titles.',
						true,
						[
							['features', 'Grid'],
							['features-media', 'Media'],
							['features-side', 'Side']
						]
					),
					entry(
						'stats',
						'Stats',
						'Key figures with short labels, in a row or beside media. Add card to put each one on a glass card.',
						true,
						[
							['stats', 'Default'],
							['stats-split', 'Split']
						]
					),
					entry(
						'testimonials',
						'Testimonials',
						'Quotes from customers with their name, role and photo, and an optional star rating. Add card to put each one on a glass card.',
						true,
						[
							['testimonials', 'Grid'],
							['testimonials-single', 'Single']
						]
					),
					entry(
						'pricing',
						'Pricing',
						'Plans side by side, each with a price, features and a button. The featured plan gets the primary button and a badge, not a bigger card.',
						true
					),
					entry(
						'posts',
						'Posts',
						'Linked posts: articles, case studies, job openings or releases. The whole post is clickable. Add card to put each one on a glass card.',
						true,
						[
							['posts', 'Grid'],
							['posts-cover', 'Cover'],
							['posts-list', 'List']
						]
					),
					entry(
						'article',
						'Article',
						'Long-form text with an optional header, actions and media. Write the body as plain HTML; Prose styles it. Add reverse to put the media on the left in Split.',
						true,
						[
							['article', 'Default'],
							['article-split', 'Split'],
							['article-columns', 'Columns']
						]
					),
					entry(
						'faq',
						'FAQ',
						'Questions and answers in an accordion. Add expanded to show every answer at once, for a few short ones.',
						true,
						[
							['faq', 'Default'],
							['faq-split', 'Split']
						]
					),
					entry(
						'cta',
						'CTA',
						'A call to action, centered or beside media. Add card to put it in a glass panel.',
						true,
						[
							['cta', 'Default'],
							['cta-split', 'Split']
						]
					),
					entry(
						'newsletter',
						'Newsletter',
						'An email sign-up, centered or beside its text. Add card to put it in a glass panel.',
						true,
						[
							['newsletter', 'Default'],
							['newsletter-split', 'Split']
						]
					),
					entry(
						'footer',
						'Footer',
						'Brand, columns of links and a legal line, at the bottom of a site.',
						true
					)
				]
			}
		]
	}
];

export const entryCount = parts.reduce(
	(n, p) => n + p.groups.reduce((m, g) => m + g.entries.length, 0),
	0
);
