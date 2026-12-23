import type { ApiNamespace } from './types.js';

/** A heading in a page's "On this page" list. Nested ones are indented. */
export type PageHeading = { id: string; title: string; nested?: boolean };

export const partId = (namespace: string, part: string) => `${namespace}-${part}`.toLowerCase();

/** The headings ApiReference draws: Props, then every part and type that has props. */
export function apiHeadings(api: ApiNamespace[]): PageHeading[] {
	if (!api.length) return [];
	return [
		{ id: 'props', title: 'Props' },
		...api.flatMap(({ name, parts, types }) => [
			...parts
				.filter((part) => part.props.length)
				.map((part) => ({
					id: partId(name, part.name),
					// The page's title already says Card, unless it covers several.
					title: api.length > 1 ? `${name}.${part.name}` : part.name,
					nested: true
				})),
			...types.map((type) => ({ id: partId(name, type.name), title: type.name, nested: true }))
		])
	];
}
