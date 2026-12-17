import { cn } from '#lib/utils.js';

type Props = Record<string | symbol, unknown>;

/** Merge element props: event handlers both run (in order), classes merge, the rest: last wins.
 *  Symbol keys are kept: they're Svelte attachments, which Bits UI uses to find its trigger
 *  element. Each has its own symbol, so a tooltip and a menu on one element both attach. */
export function mergeProps(...all: Props[]): Props {
	const out: Props = {};
	for (const props of all) {
		for (const key of Reflect.ownKeys(props)) {
			const value = props[key];
			const prev = out[key];
			if (typeof key === 'symbol') {
				out[key] = value;
			} else if (key === 'class') {
				out[key] = cn(prev as string, value as string);
			} else if (
				/^on[a-z]/.test(key) &&
				typeof prev === 'function' &&
				typeof value === 'function'
			) {
				const a = prev as (...args: unknown[]) => void;
				const b = value as (...args: unknown[]) => void;
				out[key] = (...args: unknown[]) => {
					a(...args);
					b(...args);
				};
			} else if (value !== undefined) {
				out[key] = value;
			}
		}
	}
	return out;
}
