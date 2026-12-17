import { getContext, setContext } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';

const KEY = Symbol('svelte-ui-tree');
const LEVEL_KEY = Symbol('svelte-ui-tree-level');

/** What the tree's keyboard handling can do to an item. */
export interface TreeItemApi {
	readonly branch: boolean;
	readonly open: boolean;
	setOpen(open: boolean): void;
}

/** Shared by a Tree and its items: the selected item and the one that takes Tab focus. */
export class TreeState {
	/** The item Tab lands on: the selected one, else the first. Arrow keys move it. */
	active = $state<string | undefined>();
	readonly items = new SvelteMap<string, TreeItemApi>();
	#getSelected: () => string | undefined;
	#setSelected: (value: string) => void;

	constructor(getSelected: () => string | undefined, setSelected: (value: string) => void) {
		this.#getSelected = getSelected;
		this.#setSelected = setSelected;
		this.active = getSelected();
	}

	get selected() {
		return this.#getSelected();
	}

	select(value: string) {
		this.#setSelected(value);
		this.active = value;
	}
}

export function setTree(state: TreeState) {
	return setContext(KEY, state);
}

export function useTree(): TreeState {
	const state = getContext<TreeState | undefined>(KEY);
	if (!state) throw new Error('Tree.Item must be inside <Tree.Root>.');
	return state;
}

/** How deep an item is: 1 at the top. */
export function setTreeLevel(level: number) {
	setContext(LEVEL_KEY, level);
}

export function useTreeLevel(): number {
	return getContext<number | undefined>(LEVEL_KEY) ?? 1;
}
