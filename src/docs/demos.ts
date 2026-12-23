import type { Component } from 'svelte';
import { name } from '../../package.json';
import type { DocEntry } from './registry.js';

/** A demo ready to show: its component and its code. */
export type Demo = { slug: string; label: string; component: Component; code: string };

// Loaded one by one, so a page only downloads its own demos.
const components = import.meta.glob<Component>('./demos/*.svelte', { import: 'default' });
const sources = import.meta.glob<string>('./demos/*.svelte', { query: '?raw', import: 'default' });

export function loadDemos(entry: DocEntry): Promise<Demo[]> {
	return Promise.all(
		entry.demos.map(async ({ slug, label }) => {
			const path = `./demos/${slug}.svelte`;
			const [component, code] = await Promise.all([components[path](), sources[path]()]);
			// Show consumer-facing imports in the code panel.
			return { slug, label, component, code: code.replaceAll("'#lib'", `'${name}'`).trim() };
		})
	);
}
