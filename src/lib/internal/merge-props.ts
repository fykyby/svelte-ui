import { cn } from '#lib/utils.js';

type Props = Record<string, unknown>;

/** Merge element props: event handlers both run (in order), classes merge, the rest: last wins. */
export function mergeProps(...all: Props[]): Props {
	const out: Props = {};
	for (const props of all) {
		for (const [key, value] of Object.entries(props)) {
			const prev = out[key];
			if (key === 'class') {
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
