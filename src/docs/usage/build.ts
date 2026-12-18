/**
 * Builds the usage guide that ships with the package, for people and agents building apps
 * with the kit. Runs after svelte-package (see `prepack`) and writes into dist/:
 *
 * - USAGE.md: `./USAGE.md` with the package name filled in and an index of every docs entry,
 *   read from `../registry.ts`, so the index always matches the docs.
 * - examples/<slug>.svelte: every demo, with `'#lib'` imports rewritten to the package name.
 *
 * DESIGN.md ships on its own: svelte-package copies it from src/lib.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';

const root = new URL('../../../', import.meta.url);
const here = new URL('./', import.meta.url);
const demos = new URL('src/docs/demos/', root);
const dist = new URL('dist/', root);

const pkg = (JSON.parse(readFileSync(new URL('package.json', root), 'utf8')) as { name: string })
	.name;

type Entry = { slug: string; title: string; description: string; variants: string[][] };
type Group = { title: string; entries: Entry[] };
type Part = { title: string; groups: Group[] };

/** Reads the `parts` array in registry.ts without running it (it uses import.meta.glob). */
function readRegistry(): Part[] {
	const file = new URL('src/docs/registry.ts', root);
	const source = ts.createSourceFile(
		'registry.ts',
		readFileSync(file, 'utf8'),
		ts.ScriptTarget.Latest
	);

	const text = (node: ts.Node | undefined) =>
		node && ts.isStringLiteralLike(node) ? node.text : undefined;
	const prop = (object: ts.ObjectLiteralExpression, name: string) =>
		object.properties.find(
			(p): p is ts.PropertyAssignment =>
				ts.isPropertyAssignment(p) && ts.isIdentifier(p.name) && p.name.text === name
		)?.initializer;
	const objects = (node: ts.Expression | undefined) =>
		node && ts.isArrayLiteralExpression(node)
			? node.elements.filter(ts.isObjectLiteralExpression)
			: [];

	function readEntry(node: ts.Expression): Entry {
		if (
			!ts.isCallExpression(node) ||
			!ts.isIdentifier(node.expression) ||
			node.expression.text !== 'entry'
		) {
			throw new Error(`registry.ts: expected entry(…), found ${node.getText(source)}`);
		}
		const [slug, title, description, , variants] = node.arguments;
		const pairs =
			variants && ts.isArrayLiteralExpression(variants)
				? variants.elements.map((pair) =>
						ts.isArrayLiteralExpression(pair) ? pair.elements.map((e) => text(e) ?? '') : []
					)
				: [];
		return {
			slug: text(slug) ?? '',
			title: text(title) ?? '',
			description: text(description) ?? '',
			variants: pairs
		};
	}

	let parts: Part[] | undefined;
	source.forEachChild(function visit(node) {
		if (
			ts.isVariableDeclaration(node) &&
			ts.isIdentifier(node.name) &&
			node.name.text === 'parts'
		) {
			parts = objects(node.initializer).map((part) => ({
				title: text(prop(part, 'title')) ?? '',
				groups: objects(prop(part, 'groups')).map((group) => {
					const entries = prop(group, 'entries');
					return {
						title: text(prop(group, 'title')) ?? '',
						entries:
							entries && ts.isArrayLiteralExpression(entries) ? entries.elements.map(readEntry) : []
					};
				})
			}));
		}
		node.forEachChild(visit);
	});
	if (!parts) throw new Error('registry.ts: `parts` not found');
	return parts;
}

/** A demo as an app would write it: imports from the package, not `#lib`. */
function example(slug: string) {
	const code = readFileSync(new URL(`${slug}.svelte`, demos), 'utf8');
	return code.replaceAll("'#lib'", `'${pkg}'`);
}

const parts = readRegistry();
mkdirSync(new URL('examples/', dist), { recursive: true });

const index: string[] = [];
for (const part of parts) {
	index.push(`### ${part.title}`, '');
	for (const group of part.groups) {
		if (group.title && group.title !== part.title) index.push(`#### ${group.title}`, '');
		for (const entry of group.entries) {
			const files = entry.variants.length
				? entry.variants.map(([slug, label]) => [slug, label])
				: [[entry.slug, '']];
			for (const [slug] of files) {
				writeFileSync(new URL(`examples/${slug}.svelte`, dist), example(slug));
			}
			const links = files
				.map(([slug, label]) => `[${label || 'example'}](examples/${slug}.svelte)`)
				.join(', ');
			index.push(`- **${entry.title}**: ${entry.description} ${links}`);
		}
		index.push('');
	}
}

const guide = readFileSync(new URL('USAGE.md', here), 'utf8')
	.replaceAll('{{package}}', pkg)
	.replace('{{index}}', index.join('\n').trim());
writeFileSync(new URL('USAGE.md', dist), guide);

const count = parts.flatMap((p) => p.groups.flatMap((g) => g.entries)).length;
console.log(`Usage guide: dist/USAGE.md, ${count} entries with examples`);
