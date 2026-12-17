import { getContext, setContext } from 'svelte';

const KEY = Symbol('svelte-ui-header');

/** Shared by the header parts: whether the small-screen menu is open. */
export class HeaderState {
	menuOpen = $state(false);
	readonly menuId: string;

	constructor(id: string) {
		this.menuId = `${id}-menu`;
	}
}

export function setHeader(state: HeaderState) {
	return setContext(KEY, state);
}

export function useHeader(): HeaderState {
	const state = getContext<HeaderState | undefined>(KEY);
	if (!state) throw new Error('Header parts must be inside <Header.Root>.');
	return state;
}
