/**
 * While a modal menu (dropdown, select) is open, Bits UI sets `pointer-events: none` on <body>,
 * so clicks outside the menu land on <html>. A double-click there makes the browser select the
 * nearest word on the page, e.g. after double-clicking a menu trigger. This cancels that.
 *
 * Shared by every component that calls it; the listener is installed once.
 */
let users = 0;

function onMouseDown(event: MouseEvent) {
	if (event.target === document.documentElement && document.body.style.pointerEvents === 'none') {
		event.preventDefault();
	}
}

export function preventStraySelection(): () => void {
	if (users++ === 0) document.addEventListener('mousedown', onMouseDown, true);
	return () => {
		if (--users === 0) document.removeEventListener('mousedown', onMouseDown, true);
	};
}
