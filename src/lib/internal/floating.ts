/**
 * How close a popover (menu, select, tooltip, navigation menu panel) may come to the window's
 * edge before it shifts or flips: 12px, the inset of floating chrome.
 */
export const COLLISION_PADDING = 12;

/**
 * The gap between a popover and what it opens from, measured from the visible edge: the trigger,
 * or the surface the trigger sits in (a menu bar, Header's bar, the menu a submenu opens beside).
 * Every menu, select, picker, popover, tooltip and navigation menu panel uses it.
 */
export const POPOVER_GAP = 4;

/** A menu panel's padding: its rows sit this far inside its edge. */
export const MENU_PADDING = 8;
