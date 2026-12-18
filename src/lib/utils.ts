import type { Snippet } from 'svelte';
import { createCn } from 'cn/config';
import { createTV } from 'tailwind-variants';

/** The kit's named text styles (see the type scale in theme.css). */
export const textStyles = [
	'display',
	'title-1',
	'title-2',
	'title-3',
	'headline',
	'lead',
	'body',
	'callout',
	'subhead',
	'footnote',
	'caption'
] as const;
export type TextStyle = (typeof textStyles)[number];

// Both class mergers must know the text styles are font sizes. Otherwise they read
// `text-caption` as a color and drop it next to a real color like `text-foreground`.
const typeScale = { extend: { classGroups: { 'font-size': [{ text: [...textStyles] }] } } };

/** Merge classes. Knows the type scale, so `text-title-2` and `text-muted-foreground` don't clash. */
export const cn = createCn(typeScale);

/**
 * tailwind-variants, configured for the type scale. Always import `tv` from here, never from
 * 'tailwind-variants': it has its own class merger, which would drop the text styles.
 */
export const tv = createTV({ twMergeConfig: typeScale });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, 'children'> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };

/** Heading level for title parts (`level={2}` renders an <h2>). */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Text a section shows: a plain string, or a snippet for anything richer (a badge, a link,
 * emphasis). Every section's eyebrow, title and description take this.
 */
export type Content = string | Snippet;
