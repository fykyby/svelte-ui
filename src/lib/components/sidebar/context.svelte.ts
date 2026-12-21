import { getContext, setContext } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';

const KEY = Symbol('svelte-ui-sidebar');

/** Shared by the sidebar parts: desktop open state, the mobile sheet and the breakpoint. */
export class SidebarState {
	openMobile = $state(false);
	/** Set by Sidebar.Root: collapsed to its icon rail, where groups can't fold. */
	iconRail = $state(false);
	/** Set by Sidebar.Root: the window edge it sits on. Tooltips and the trigger's icon follow it. */
	side = $state<'left' | 'right'>('left');
	/** CSS for the width variables, for parts rendered outside the provider (the mobile sheet). */
	vars = $state('');
	#mobile = new MediaQuery('max-width: 767px');
	#getOpen: () => boolean;
	#setOpen: (open: boolean) => void;

	constructor(getOpen: () => boolean, setOpen: (open: boolean) => void) {
		this.#getOpen = getOpen;
		this.#setOpen = setOpen;
	}

	/** Below 768px the sidebar is a sheet that slides in over the page. */
	get isMobile() {
		return this.#mobile.current;
	}
	get open() {
		return this.#getOpen();
	}
	set open(value: boolean) {
		this.#setOpen(value);
	}
	/** `expanded` or `collapsed` (desktop). */
	get state() {
		return this.open ? 'expanded' : 'collapsed';
	}

	/** A link picked in the mobile sheet, followed once the sheet has closed. */
	#pending: { href: string; from: HTMLElement } | null = null;

	/**
	 * Close the mobile sheet, then follow `href`. Following it right away doesn't work: closing
	 * the sheet restores the scroll position it saved, which would undo the jump to the link.
	 */
	closeAndNavigate(href: string, from: HTMLElement) {
		this.#pending = { href, from };
		this.openMobile = false;
	}

	/** Called when the sheet has finished closing. */
	followPending() {
		const pending = this.#pending;
		this.#pending = null;
		if (!pending) return;
		// A real click, so client-side routers (SvelteKit's included) handle it like any link.
		const a = document.createElement('a');
		a.href = pending.href;
		// Keep the link's own SvelteKit options (reload, noscroll…).
		for (const { name, value } of pending.from.attributes) {
			if (name.startsWith('data-sveltekit-')) a.setAttribute(name, value);
		}
		a.hidden = true;
		document.body.append(a);
		a.click();
		a.remove();
	}

	toggle = () => {
		if (this.isMobile) this.openMobile = !this.openMobile;
		else this.open = !this.open;
	};
}

/** Shared by a Sidebar.Group and its label and content. */
export interface SidebarGroupState {
	readonly collapsible: boolean;
	open: boolean;
	readonly contentId: string;
}

const GROUP_KEY = Symbol('svelte-ui-sidebar-group');

export function setSidebarGroup(state: SidebarGroupState) {
	return setContext(GROUP_KEY, state);
}

export function useSidebarGroup(): SidebarGroupState | undefined {
	return getContext<SidebarGroupState | undefined>(GROUP_KEY);
}

export function setSidebar(state: SidebarState) {
	return setContext(KEY, state);
}

export function useSidebar(): SidebarState {
	const state = getContext<SidebarState | undefined>(KEY);
	if (!state) throw new Error('Sidebar parts must be inside <Sidebar.Provider>.');
	return state;
}
