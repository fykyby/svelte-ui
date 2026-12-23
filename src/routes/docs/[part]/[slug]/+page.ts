import { loadDemos } from '../../../../docs/demos.js';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ data }) => ({
	...data,
	demos: await loadDemos(data.entry)
});
