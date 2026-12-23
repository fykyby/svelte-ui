import type { Plugin } from 'vite';
import { extractApi } from './extract.ts';

const ID = 'virtual:docs-api';

/**
 * Serves the props of every component as `virtual:docs-api`. Read once, when a page first needs
 * them: restart the dev server to see changed props.
 */
export function docsApi(): Plugin {
	let api: ReturnType<typeof extractApi> | undefined;
	return {
		name: 'docs-api',
		resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
		async load(id) {
			if (id !== `\0${ID}`) return;
			api ??= extractApi().catch((error: unknown) => {
				// Try again on the next request instead of keeping the failure.
				api = undefined;
				throw error;
			});
			return `export default ${JSON.stringify(await api)}`;
		}
	};
}
