import { guides } from './guides/index.js';
import { parts } from './registry.js';

/** Blocks of the Foundations page, by their id. */
export const foundations = [
	['colors', 'Color'],
	['glass', 'Glass'],
	['motion', 'Motion'],
	['radius', 'Radius'],
	['shadows', 'Shadows'],
	['spacing', 'Spacing'],
	['typography', 'Typography']
] as const;

type Path = '/docs/getting-started' | '/docs/foundations' | `/docs/${string}/${string}`;
export type NavItem = { title: string; path: Path; hash?: string };
export type NavSection = { id: string; title: string; items: NavItem[] };

export const guidePath = (slug: string): Path =>
	slug === 'getting-started' ? '/docs/getting-started' : `/docs/guides/${slug}`;

/** The docs sidebar. */
export const nav: NavSection[] = [
	{
		id: 'guides',
		title: 'Guides',
		items: guides.map((guide) => ({ title: guide.title, path: guidePath(guide.slug) }))
	},
	{
		id: 'foundations',
		title: 'Foundations',
		items: foundations.map(([hash, title]) => ({ title, path: '/docs/foundations', hash }))
	},
	...parts.map((part) => ({
		id: part.id,
		title: part.title,
		items: part.entries.map((entry) => ({
			title: entry.title,
			path: `/docs/${part.id}/${entry.slug}` as const
		}))
	}))
];
