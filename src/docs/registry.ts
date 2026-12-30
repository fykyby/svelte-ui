/**
 * What the docs list: every component and section, with its title, description and demos. Plain
 * data, so the package build (usage/build.ts) reads it too. Demos load in demos.ts.
 */

/** A demo: `demos/<slug>.svelte`. The label names it in the variant switcher. */
export type DocDemo = { slug: string; label: string };

export type DocEntry = {
	slug: string;
	title: string;
	description: string;
	/** Render the demo edge-to-edge (for full-width marketing sections). */
	bleed: boolean;
	/** One demo, or one per variant, shown with a switcher. The first is the default. */
	demos: DocDemo[];
	/** The package exports whose props the page lists, e.g. Card. */
	api: string[];
};

/** A top-level part of the docs: Components or Sections. */
export type DocPart = {
	id: 'components' | 'sections';
	title: string;
	description: string;
	entries: DocEntry[];
};

/** Entries whose exports aren't just their slug in PascalCase. */
const api: Record<string, string[]> = {
	field: ['Field', 'Label']
};

/**
 * One docs entry. With `variants` ([demo slug, label] pairs), the entry shows a switcher
 * and its first variant is the default demo.
 */
function entry(
	slug: string,
	title: string,
	description: string,
	bleed = false,
	variants: [string, string][] = [[slug, title]]
): DocEntry {
	return {
		slug,
		title,
		description,
		bleed,
		demos: variants.map(([slug, label]) => ({ slug, label })),
		api: api[slug] ?? [slug.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase())]
	};
}

export const parts: DocPart[] = [
	{
		id: 'components',
		title: 'Components',
		description: 'Reusable pieces for apps and websites alike, built on shadcn-svelte and Bits UI.',
		entries: [
			entry('accordion', 'Accordion', 'Collapsible sections, great for FAQs.'),
			entry('alert', 'Alert', 'An inline message that needs attention.'),
			entry(
				'alert-dialog',
				'Alert dialog',
				'A confirmation that needs an answer. It doesn’t close on a click outside, and focus starts on Cancel.'
			),
			entry('avatar', 'Avatar', 'A user image or initials, in three sizes and as a group.'),
			entry('badge', 'Badge', 'Small status labels.'),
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
			entry('breadcrumb', 'Breadcrumb', 'Where the current page sits, with links to each step up.'),
			entry(
				'button',
				'Button',
				'Variants for every level of emphasis, plus sizes and icon buttons.'
			),
			entry('card', 'Card', 'A container with header, content and footer slots.'),
			entry(
				'carousel',
				'Carousel',
				'A row of slides that moves by swipe, drag, arrow keys or buttons. Set a basis on Item to show several at once.'
			),
			entry(
				'chart',
				'Chart',
				'Area, line and bar charts in the theme chart colors, with an optional y axis. Container and Tooltip style your own LayerChart charts the same way.'
			),
			entry('checkbox', 'Checkbox', 'Toggle an option on or off in a form.'),
			entry('code', 'Code', 'Inline code in a sentence. It scales with the text around it.'),
			entry(
				'code-block',
				'Code block',
				'Code or text in a dark panel with a copy button. An optional title shows a file name.'
			),
			entry('collapsible', 'Collapsible', 'One section that shows and hides with any trigger.'),
			entry(
				'combobox',
				'Combobox',
				'Pick from a list by typing to narrow it. You filter the items from what is typed.'
			),
			entry(
				'command',
				'Command',
				'A search field over a list of actions and pages, in a dialog or inline. It filters as you type. Dialog opens with a shortcut you set, like ⌘K.',
				false,
				[
					['command', 'Dialog'],
					['command-inline', 'Inline']
				]
			),
			entry(
				'context-menu',
				'Context menu',
				'A menu that opens where you right-click or long-press. Uses Dropdown menu items. Offer its actions somewhere visible too.'
			),
			entry(
				'copy-button',
				'Copy button',
				'Copies text to the clipboard and shows a check. An icon, or an icon with a label.'
			),
			entry(
				'data-table',
				'Data table',
				'Search, sorting, row selection and pagination on TanStack Table. Columns can render any component. Set loading while the data is on its way.'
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
				'description-list',
				'Description list',
				'Labels with their values, for the details of an order or a project. In rows, or in a grid.',
				false,
				[
					['description-list', 'Rows'],
					['description-list-grid', 'Grid']
				]
			),
			entry('dialog', 'Dialog', 'A modal window for focused tasks.'),
			entry(
				'drag-drop',
				'Drag and drop',
				'Items to reorder in a list or a grid, or to move between lists, like a board. Works with a mouse, touch and the keyboard. Add a Handle to drag items only by it, and canDrop to choose what each list takes.',
				false,
				[
					['drag-drop', 'List'],
					['drag-drop-board', 'Board'],
					['drag-drop-grid', 'Grid']
				]
			),
			entry(
				'dropdown-menu',
				'Dropdown menu',
				'A menu of actions, with shortcuts and checkable items.'
			),
			entry(
				'empty-state',
				'Empty state',
				'What to show where there is nothing yet, with a way forward. Fits in a card, a table or on the page.'
			),
			entry(
				'field',
				'Field',
				'Label, hint and error messages for any control. Errors mark the control invalid.'
			),
			entry(
				'file-upload',
				'File upload',
				'A drop area that opens the file picker on click, with the chosen files listed under it.'
			),
			entry(
				'header',
				'Header',
				'A glass bar with brand, links and actions. Docked or floating. NavMenu groups links into menus that open below the bar. On small screens everything moves into one panel, where menus fold open.',
				true,
				[
					['header', 'Docked'],
					['header-floating', 'Floating']
				]
			),
			entry('heading', 'Heading', 'A heading whose level and look are set separately.'),
			entry(
				'icon-swap',
				'Icon swap',
				'Two icons in one spot that turn into each other, for a button whose icon changes: menu and close, copy and copied. Theme toggle and Header use it.'
			),
			entry('input', 'Input', 'Single-line text field, with label, disabled and invalid states.'),
			entry(
				'input-group',
				'Input group',
				'An input with an icon, a prefix, a unit or a button inside it.'
			),
			entry(
				'item-list',
				'Item list',
				'Rows with a picture or icon, a title, a description and controls: members, files, settings. Add card to put the list on a glass card, and an href on Title to link the whole row.',
				false,
				[
					['item-list', 'Members'],
					['item-list-links', 'Links'],
					['item-list-settings', 'In a card']
				]
			),
			entry('kbd', 'Kbd', 'A keyboard key. Use one for each key in a shortcut.'),
			entry(
				'link',
				'Link',
				'An underlined text link, in the accent color or, with the subtle variant, the text color.'
			),
			entry(
				'menubar',
				'Menu bar',
				'A row of menus, like File, Edit and View. Uses Dropdown menu items.'
			),
			entry(
				'navigation-menu',
				'Navigation menu',
				'Site links with menus that open in one shared panel. It resizes as you move between menus. In a site header, use Header.NavMenu, which also works on small screens.'
			),
			entry(
				'otp-input',
				'OTP input',
				'A one-time code in separate boxes. Pasting and autofill work like any input.'
			),
			entry(
				'pagination',
				'Pagination',
				'Move through pages of results. Long runs of pages collapse to an ellipsis. Pass href to make the pages links.',
				false,
				[
					['pagination', 'Buttons'],
					['pagination-links', 'Links']
				]
			),
			entry(
				'popover',
				'Popover',
				'A panel that opens from a button, for a short form, details or settings. Add Header, Title and Description for a heading.'
			),
			entry(
				'progress',
				'Progress',
				'How far along a task is. Pass null as the value when you can’t tell.'
			),
			entry('prose', 'Prose', 'Styles plain HTML such as rendered Markdown, posts and docs.'),
			entry(
				'qr-code',
				'QR code',
				'A link or text to scan with a phone, with an optional logo in the middle. Always dark on white, so it scans in dark mode too.'
			),
			entry('radio-group', 'Radio group', 'Pick one of a few options, all visible at once.'),
			entry('select', 'Select', 'Pick one option from a list.'),
			entry(
				'sheet',
				'Sheet',
				'A panel that slides in from an edge of the window, for filters, settings or details. Docked or floating.',
				false,
				[
					['sheet', 'Right'],
					['sheet-left', 'Left'],
					['sheet-bottom', 'Bottom'],
					['sheet-floating', 'Floating']
				]
			),
			entry(
				'sidebar',
				'Sidebar',
				'App navigation that collapses to icons on desktop and slides in on mobile. Left or right side. Groups and rows can fold, MenuSub nests rows, MenuSkeleton stands in while items load, and Input adds a search field.',
				true,
				[
					['sidebar', 'Docked'],
					['sidebar-floating', 'Floating'],
					['sidebar-right', 'Right']
				]
			),
			entry('skeleton', 'Skeleton', 'A shimmering placeholder while content loads.'),
			entry(
				'slider',
				'Slider',
				'Pick a value, or a range with two thumbs, by dragging along a track.'
			),
			entry(
				'spinner',
				'Spinner',
				'Shows something is happening when there is no layout to hold, like in a button.'
			),
			entry(
				'stat-card',
				'Stat card',
				'A KPI with label, value, change and optional icon. Set lowerIsBetter for numbers that should go down.'
			),
			entry(
				'strings',
				'Strings',
				'Translates the text the kit writes itself, like button labels and screen reader text. Anything you leave out stays in English.'
			),
			entry('switch', 'Switch', 'An instant on/off setting, in two sizes.'),
			entry('table', 'Table', 'Plain, styled table markup for simple lists.'),
			entry('tabs', 'Tabs', 'Switch between related views.'),
			entry(
				'tags-input',
				'Tags input',
				'Type several values, like emails or labels. Paste a list to add them all.'
			),
			entry('text', 'Text', 'Paragraphs and smaller text in the named styles.'),
			entry('textarea', 'Textarea', 'Multi-line text field.'),
			entry(
				'theme-toggle',
				'Theme toggle',
				'Switches light and dark with a cross-fade of the page. Takes the same variant and size props as Button.'
			),
			entry('time-input', 'Time input', 'Type a time part by part, in 12 or 24 hours.'),
			entry('toast', 'Toast', 'Brief notifications that stack in the corner.'),
			entry(
				'toggle-group',
				'Toggle group',
				'Options side by side, for a view, an alignment or a filter. Pick one or several. To switch between panels, use Tabs.'
			),
			entry('tooltip', 'Tooltip', 'A short hint on hover or focus.'),
			entry(
				'tree',
				'Tree',
				'A hierarchy of items that open and close, like files in folders. Fully keyboard operable.'
			)
		]
	},
	{
		id: 'sections',
		title: 'Sections',
		description: 'Full-width page sections composed from the components above.',
		entries: [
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
				'comparison-table',
				'Comparison table',
				'Products, plans or versions against features, with checks, dashes or short values. A column needs only a name; add a price and a button to compare plans. Features can be grouped under headings.',
				true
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
				'footer',
				'Footer',
				'Brand, columns of links and a legal line, at the bottom of a site.',
				true
			),
			entry(
				'gallery',
				'Gallery',
				'A grid of thumbnails. Clicking one opens the images in a viewer, where the arrows move between them.',
				true
			),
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
				'logo-cloud',
				'Logo cloud',
				'Logos of customers or partners, usually under the hero. They are drawn in one muted color that follows the theme; turn off monochrome to keep their own colors.',
				true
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
				'pricing',
				'Pricing',
				'Plans side by side, each with a price, features and a button. The featured plan gets the primary button and a badge, not a bigger card.',
				true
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
				'steps',
				'Steps',
				'Numbered steps in a row, for how something works. Each can have an image. Add card to put each one on a glass card.',
				true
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
				'timeline',
				'Timeline',
				'Dated entries on a line: a changelog, a history or a roadmap. Each can have a badge, like a version, and a link.',
				true
			)
		]
	}
];

export const entryCount = parts.reduce((n, part) => n + part.entries.length, 0);
