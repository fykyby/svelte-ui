import { guides } from '../../../../docs/guides/index.js';
import { loadGuide } from '../../../../docs/guides/load.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () =>
	guides.filter(({ slug }) => slug !== 'getting-started').map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => loadGuide(params.slug);
