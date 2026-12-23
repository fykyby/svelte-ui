/**
 * Builds the usage guide that ships with the package, for people and agents building apps
 * with the kit. Runs after svelte-package (see `prepack`) and writes into dist/:
 *
 * - USAGE.md: `./USAGE.md` with the docs' guides (`../guides/`) and an index of every docs entry
 *   (`../registry.ts`) filled in, so it always matches the docs.
 * - examples/<slug>.svelte: every demo, with `'#lib'` imports rewritten to the package name.
 *
 * DESIGN.md ships on its own: svelte-package copies it from src/lib.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { guides } from '../guides/index.ts';
import { entryCount, parts } from '../registry.ts';

const root = new URL('../../../', import.meta.url);
const docs = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
const read = (path: string, base: URL) =>
	readFileSync(new URL(path, base), 'utf8').replaceAll('\r\n', '\n');

const pkg = (JSON.parse(read('package.json', root)) as { name: string }).name;

mkdirSync(new URL('examples/', dist), { recursive: true });

const index: string[] = [];
for (const part of parts) {
	index.push(`### ${part.title}`, '');
	for (const entry of part.entries) {
		for (const { slug } of entry.demos) {
			// As an app would write it: imports from the package, not `#lib`.
			const code = read(`demos/${slug}.svelte`, docs).replaceAll("'#lib'", `'${pkg}'`);
			writeFileSync(new URL(`examples/${slug}.svelte`, dist), code);
		}
		const links = entry.demos
			.map(({ slug, label }) => {
				return `[${entry.demos.length > 1 ? label : 'example'}](examples/${slug}.svelte)`;
			})
			.join(', ');
		index.push(`- **${entry.title}**: ${entry.description} ${links}`);
	}
	index.push('');
}

// Each guide becomes a section, with its own headings one level down.
const text = guides
	.filter((guide) => guide.slug !== 'design')
	.map((guide) => {
		const body = read(`guides/${guide.slug}.md`, docs).trim();
		return `## ${guide.title}\n\n${body.replace(/^(?=##+ )/gm, '#')}`;
	})
	.join('\n\n');

const usage = read('usage/USAGE.md', docs)
	.replace('{{guides}}', () => text)
	.replace('{{index}}', () => index.join('\n').trim())
	.replaceAll('{{package}}', pkg);
writeFileSync(new URL('USAGE.md', dist), usage);

console.log(`Usage guide: dist/USAGE.md, ${entryCount} entries with examples`);
