/**
 * Reads the props of every component from its types, for the docs' prop tables.
 *
 * Type declarations are generated from src/lib with svelte2tsx (as svelte-package does), then read
 * with the TypeScript checker. Defaults come from each component's `$props()`. Only the kit's own
 * props and Bits UI's are listed: HTML attributes, `class`, `ref` and `children` are left out.
 */
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { emitDts } from 'svelte2tsx';
import ts from 'typescript';
import type { ApiNamespace, ApiPart, ApiProp, ApiType } from './types.ts';

const root = process.cwd();
const lib = path.join(root, 'src/lib');
// Inside node_modules, so the declarations find their packages. One per process: a build can run
// while the dev server does.
const out = path.join(root, `node_modules/.cache/svelte-ui-docs-${process.pid}`);

const slash = (file: string) => file.replaceAll('\\', '/');
const inside = (file: string, dir: string) => slash(file).startsWith(`${slash(dir)}/`);

/** Props every component takes, described once in the guides. */
const COMMON = new Set(['class', 'ref', 'children', 'style']);
/** The same for parts built on Bits UI. Listed only where the kit declares them itself. */
const COMMON_BITS = new Set(['id', 'child']);

/** Type text as a reader would write it. */
const tidyType = (type: string) =>
	type
		.replace(/\s+/g, ' ')
		.replaceAll('"', "'")
		.replace(/import\('[^']*'\)\./g, '')
		.replace(/ \| undefined$/, '')
		.replace(/\bOnChangeFn<([^<>]*)>/g, '(value: $1) => void');

/** Adds the type a prop has in another member of a union, without repeating anything. */
function mergeTypes(a: string, b: string) {
	if (a === b) return a;
	const split = (type: string) =>
		/[<({]/.test(type) ? [type.includes('=>') ? `(${type})` : type] : type.split(' | ');
	return [...new Set([...split(a), ...split(b)])].join(' | ');
}

/** A default worth showing: not the name of a variable inside the component. */
function tidyDefault(value: string | undefined) {
	const text = value
		?.trim()
		.replace(/^`(.*)`$/, '$1')
		.replace(/^"(.*)"$/, "'$1'");
	return !text || (/^[a-z]\w*$/i.test(text) && !/^(true|false|null)$/.test(text))
		? undefined
		: text;
}

type Default = { value?: string; bindable: boolean };

/** Defaults and bindable props, from `let { … } = $props()` in a component's source. */
function readDefaults(file: string): Map<string, Default> {
	const defaults = new Map<string, Default>();
	for (const [, script] of readFileSync(file, 'utf8').matchAll(
		/<script\b[^>]*>([\s\S]*?)<\/script>/g
	)) {
		const source = ts.createSourceFile('x.ts', script, ts.ScriptTarget.Latest, true);
		for (const statement of source.statements) {
			if (!ts.isVariableStatement(statement)) continue;
			for (const { name, initializer } of statement.declarationList.declarations) {
				if (!ts.isObjectBindingPattern(name) || initializer?.getText() !== '$props()') continue;
				for (const element of name.elements) {
					const prop = (element.propertyName ?? element.name).getText();
					let value = element.initializer;
					const bindable =
						!!value && ts.isCallExpression(value) && value.expression.getText() === '$bindable';
					if (bindable) value = (value as ts.CallExpression).arguments[0];
					const text = value?.getText().replace(/\s+/g, ' ');
					defaults.set(prop, { value: text === 'undefined' ? undefined : text, bindable });
				}
			}
		}
	}
	return defaults;
}

export async function extractApi(): Promise<Record<string, ApiNamespace>> {
	mkdirSync(out, { recursive: true });
	try {
		return await readApi();
	} finally {
		rmSync(out, { recursive: true, force: true });
	}
}

async function readApi() {
	await emitDts({
		libRoot: lib,
		declarationDir: out,
		svelteShimsPath: createRequire(import.meta.url).resolve('svelte2tsx/svelte-shims-v4.d.ts')
	});

	const entry = path.join(out, 'index.d.ts');
	const program = ts.createProgram([entry], {
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		target: ts.ScriptTarget.ESNext,
		lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
		customConditions: ['svelte'],
		strict: true,
		skipLibCheck: true,
		types: [],
		paths: { '#lib': [slash(entry)], '#lib/*': [`${slash(out)}/*`] }
	});
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(entry);
	const module = source && checker.getSymbolAtLocation(source);
	if (!module) throw new Error('Docs API: could not read the types of src/lib');

	const unalias = (symbol: ts.Symbol) =>
		symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
	const fileOf = (node: ts.Node | undefined) => slash(node?.getSourceFile().fileName ?? '');
	/** Where the kit itself declares a symbol. A prop can also come from the HTML attributes. */
	const kitDeclaration = (symbol: ts.Symbol) =>
		symbol.declarations?.find((d) => inside(fileOf(d), out) && !fileOf(d).endsWith('/utils.d.ts'));
	const isKit = (symbol: ts.Symbol) => !!kitDeclaration(symbol);
	const isBits = (symbol: ts.Symbol) =>
		!COMMON_BITS.has(symbol.name) &&
		fileOf(symbol.declarations?.[0]).includes('/node_modules/bits-ui/');

	/** Named object types a prop refers to (Feature, Plan…), listed under the props. */
	function collectTypes(node: ts.Node | undefined, found: Map<string, ApiType>) {
		if (!node) return;
		if (ts.isTypeReferenceNode(node)) {
			const named = checker.getSymbolAtLocation(node.typeName);
			const symbol = named && unalias(named);
			const declaration = symbol && kitDeclaration(symbol);
			if (symbol && declaration && !found.has(symbol.name)) {
				const type = checker.getDeclaredTypeOfSymbol(symbol);
				const isObject =
					ts.isInterfaceDeclaration(declaration) ||
					(ts.isTypeAliasDeclaration(declaration) && !declaration.typeParameters?.length);
				if (isObject && !type.getCallSignatures().length) {
					const members = (type.isUnion() ? type.types : [type]).filter(
						(t) => t.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection)
					);
					const symbols = members.flatMap((t) => checker.getPropertiesOfType(t)).filter(isKit);
					if (symbols.length) {
						const result: ApiType = { name: symbol.name, props: [] };
						found.set(symbol.name, result);
						result.props = describe(symbols, new Map(), found, declaration);
					}
				}
			}
		}
		node.forEachChild((child) => collectTypes(child, found));
	}

	/** Type as text: unions of literals spelled out, everything else as it was written. */
	function typeText(symbol: ts.Symbol, at: ts.Node, optional: boolean) {
		let type = checker.getTypeOfSymbolAtLocation(symbol, at);
		if (optional) type = checker.getNonNullableType(type);
		const literals =
			type.isUnion() &&
			type.types.every((t) => t.flags & (ts.TypeFlags.Literal | ts.TypeFlags.Null));
		const flags =
			ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType;
		const declaration = kitDeclaration(symbol);
		if (
			!literals &&
			declaration &&
			(ts.isPropertySignature(declaration) || ts.isPropertyDeclaration(declaration)) &&
			declaration.type
		) {
			return tidyType(declaration.type.getText());
		}
		return tidyType(
			checker.typeToString(type, at, flags | (literals ? ts.TypeFormatFlags.InTypeAlias : 0))
		);
	}

	function describe(
		symbols: ts.Symbol[],
		defaults: Map<string, Default>,
		types: Map<string, ApiType>,
		at: ts.Node
	): ApiProp[] {
		const props = new Map<string, ApiProp>();
		for (const symbol of symbols) {
			const optional = !!(symbol.flags & ts.SymbolFlags.Optional);
			const type = typeText(symbol, at, optional);
			const existing = props.get(symbol.name);
			if (existing) {
				// The same prop from another member of a union: `string` in one, `string[]` in the other.
				existing.type = mergeTypes(existing.type, type);
				existing.required &&= !optional;
				continue;
			}
			const known = defaults.get(symbol.name);
			const tag = symbol
				.getJsDocTags(checker)
				.find((t) => t.name === 'default' || t.name === 'defaultValue');
			props.set(symbol.name, {
				name: symbol.name,
				bits: !isKit(symbol),
				type,
				required: !optional,
				bindable: known?.bindable ?? false,
				default: tidyDefault(known?.value ?? ts.displayPartsToString(tag?.text)),
				description: ts
					.displayPartsToString(symbol.getDocumentationComment(checker))
					.replace(/\s+/g, ' ')
					.trim()
			});
			if (isKit(symbol)) symbol.declarations?.forEach((d) => collectTypes(d, types));
		}
		// Required first, then the kit's own, then Bits UI's.
		const rank = (p: ApiProp) => (p.required ? 0 : p.bits ? 2 : 1);
		return [...props.values()].sort((a, b) => rank(a) - rank(b));
	}

	function readPart(name: string, symbol: ts.Symbol, types: Map<string, ApiType>) {
		const type = checker.getTypeOfSymbol(symbol);
		const call = type.getCallSignatures().find((s) => s.parameters.length === 2);
		const declaration = symbol.declarations?.[0];
		if (!call || !declaration || !/\.svelte\.d\.ts$|bits-ui/.test(fileOf(declaration))) return;
		const props = checker.getTypeOfSymbolAtLocation(call.parameters[1], declaration);
		const members = props.isUnion() ? props.types : [props];
		const symbols = members
			.flatMap((t) => checker.getPropertiesOfType(t))
			.filter((s) => !COMMON.has(s.name) && (isKit(s) || isBits(s)));

		const file = path.join(lib, path.relative(out, fileOf(declaration)).replace(/\.d\.ts$/, ''));
		const defaults = existsSync(file) ? readDefaults(file) : new Map<string, Default>();
		return { name, props: describe(symbols, defaults, types, declaration) } satisfies ApiPart;
	}

	const api: Record<string, ApiNamespace> = {};
	for (const exported of checker.getExportsOfModule(module)) {
		const namespace = unalias(exported);
		if (!(namespace.flags & ts.SymbolFlags.ValueModule)) continue;
		// Each part is exported twice (Root and Card): keep the name used after the dot.
		const names = new Map<ts.Symbol, string>();
		for (const { name, symbol } of checker
			.getExportsOfModule(namespace)
			.map((member) => ({ name: member.name, symbol: unalias(member) }))) {
			const known = names.get(symbol);
			if (!known || known.startsWith(exported.name)) names.set(symbol, name);
		}
		const types = new Map<string, ApiType>();
		const parts = [...names]
			.map(([symbol, name]) => readPart(name, symbol, types))
			.filter((part) => part !== undefined)
			.sort((a, b) => Number(b.name === 'Root') - Number(a.name === 'Root'));
		if (parts.length) {
			api[exported.name] = { name: exported.name, parts, types: [...types.values()] };
		}
	}
	return api;
}
