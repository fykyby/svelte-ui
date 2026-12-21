<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	import type { SectionSpacing } from './types.js';

	type Props = HTMLAttributes<HTMLElement> & {
		/** `inverted` is always dark, for one section that should stand out. */
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half, e.g. for logos right under a hero. */
		spacing?: SectionSpacing;
		/** Remove the container max-width (full-bleed content). */
		bleed?: boolean;
		children?: Snippet;
	};

	let {
		tone = 'default',
		spacing = 'default',
		bleed = false,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<!-- Base layout primitive for all marketing sections: vertical rhythm + centered container. -->
<section
	data-slot="section"
	class={cn(
		spacing === 'default' && 'py-(--section-y)',
		spacing === 'compact' && 'py-(--section-y-compact)',
		tone === 'inverted' && 'dark bg-background text-foreground',
		className
	)}
	{...rest}
>
	<div class={cn('page-container', bleed && 'max-w-none')}>
		{@render children?.()}
	</div>
</section>
