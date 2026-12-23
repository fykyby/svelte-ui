import api from 'virtual:docs-api';

/** The props of these package exports. Only for server loads: pages get just what they show. */
export function loadApi(names: string[]) {
	return names.map((name) => {
		if (!api[name]) throw new Error(`Docs: the package has no components under "${name}"`);
		return api[name];
	});
}
