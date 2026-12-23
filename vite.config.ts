import { enhancedImages } from '@sveltejs/enhanced-img';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { docsApi } from './src/docs/api/plugin.ts';

// Where the docs are served from, e.g. /svelte-ui on GitHub Pages. Empty at the root of a domain.
const base = (process.env.BASE_PATH ?? '') as '' | `/${string}`;

export default defineConfig({
	plugins: [
		enhancedImages(),
		tailwindcss(),
		docsApi(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// The docs are plain files, prerendered. 404.html is what GitHub Pages shows for unknown URLs.
			adapter: adapter({ fallback: '404.html' }),
			paths: { base },
			prerender: {
				// Demos link to made-up places like #posts/tokens. Anywhere else, a missing id is a mistake.
				handleMissingId: ({ path, message }) => {
					if (!/\/docs\/(components|sections)\//.test(path)) throw new Error(message);
				}
			},

			// Demos use plain image URLs (/demo/…), so their code can be copied as it is.
			// Add the base path only to what runs.
			preprocess: {
				markup: ({ content, filename }) =>
					base && filename?.replaceAll('\\', '/').includes('/src/docs/demos/')
						? { code: content.replace(/(["'])\/demo\//g, `$1${base}/demo/`) }
						: undefined
			}
		})
	]
});
