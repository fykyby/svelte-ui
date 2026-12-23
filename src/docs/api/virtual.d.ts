declare module 'virtual:docs-api' {
	const api: Record<string, import('./types.js').ApiNamespace>;
	export default api;
}
