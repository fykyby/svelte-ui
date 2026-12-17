import { mode, setMode, toggleMode } from 'mode-watcher';

/** How long the light/dark color fade lasts. Keep in sync with `.theme-transition` in theme.css. */
const FADE_MS = 250;
let fadeTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Apply a theme change with a short color fade that keeps the page fully interactive.
 *
 * While the `theme-transition` class is on <html>, the theme's color tokens (registered as
 * animatable colors in theme.css) transition on <html> only, and every element reads their
 * current values. That is ~30 transitions instead of several per element, which is what made
 * per-element color fades lag. View Transitions are avoided on purpose: they freeze the page,
 * so the cursor changes and clicks are ignored until the fade ends.
 *
 * Requires `<ModeWatcher disableTransitions={false} synchronousModeChanges />`.
 */
function withThemeTransition(change: () => void) {
	const root = document.documentElement;
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!reduceMotion) {
		root.classList.add('theme-transition');
		clearTimeout(fadeTimer);
		fadeTimer = setTimeout(() => root.classList.remove('theme-transition'), FADE_MS + 50);
	}
	change();
	// mode-watcher applies the class lazily when the mode is read; read it now.
	void mode.current;
}

/** Toggle light/dark with a short color fade. */
export function toggleTheme() {
	withThemeTransition(toggleMode);
}

/** Set the theme ('light' | 'dark' | 'system') with a short color fade. */
export function setTheme(value: 'light' | 'dark' | 'system') {
	withThemeTransition(() => setMode(value));
}
