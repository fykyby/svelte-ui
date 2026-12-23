import { error } from '@sveltejs/kit';
import { loadApi } from '../../../../docs/api/load.js';
import { parts } from '../../../../docs/registry.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	parts.flatMap((part) => part.entries.map(({ slug }) => ({ part: part.id, slug })));

export const load: PageServerLoad = ({ params }) => {
	const entry = parts
		.find((part) => part.id === params.part)
		?.entries.find(({ slug }) => slug === params.slug);
	if (!entry) error(404, 'Page not found');
	return { entry, api: loadApi(entry.api) };
};
