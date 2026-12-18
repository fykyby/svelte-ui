import { mode, setMode, toggleMode } from 'mode-watcher';

/**
 * Apply a theme change as one cross-fade of the whole page (View Transitions API): the theme
 * switches at once, with element transitions paused by theme.css, and the browser fades
 * between snapshots of the old and new page. The page doesn't take input during the fade.
 * Where View Transitions aren't supported, or with reduced motion, it switches instantly.
 *
 * Requires `<ModeWatcher synchronousModeChanges disableTransitions={false} />`: the switch must happen inside the callback, and
 * mode-watcher's own transition pause would stop the toggle's icons (theme.css pauses the rest).
 *
 * `animate`: an element that should keep animating during the fade instead of fading, like the
 * clicked toggle's icons. It gets its own view-transition-name for the length of the transition
 * (only one element may carry a name, so it's set on the clicked one alone), and theme.css
 * shows it live, without the cross-fade.
 */
function withThemeTransition(change: () => void, animate?: HTMLElement | null) {
	const apply = () => {
		change();
		// mode-watcher applies the class lazily when the mode is read; read it now.
		void mode.current;
	};
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!document.startViewTransition || reduceMotion) {
		apply();
		return;
	}
	if (animate) animate.style.viewTransitionName = 'theme-toggle-icons';
	const transition = document.startViewTransition(apply);
	if (animate) {
		void transition.finished.finally(() => {
			animate.style.viewTransitionName = '';
		});
	}
}

/**
 * Toggle light/dark with a page cross-fade. Pass an element to keep it animating during the fade
 * (ThemeToggle passes its icons).
 */
export function toggleTheme(animate?: HTMLElement | null) {
	withThemeTransition(toggleMode, animate);
}

/** Set the theme ('light' | 'dark' | 'system') with a page cross-fade. */
export function setTheme(value: 'light' | 'dark' | 'system') {
	withThemeTransition(() => setMode(value));
}
