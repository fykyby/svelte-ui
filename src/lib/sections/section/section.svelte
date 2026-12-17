<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	type Props = HTMLAttributes<HTMLElement> & {
		/** Background treatment. */
		tone?: 'default' | 'muted' | 'inverted';
		/** Remove the container max-width (full-bleed content). */
		bleed?: boolean;
		children?: Snippet;
	};

	let { tone = 'default', bleed = false, class: className, children, ...rest }: Props = $props();
</script>

<!-- Base layout primitive for all marketing sections: vertical rhythm + centered container. -->
<section
	data-slot="section"
	class={cn(
		'py-(--section-y)',
		tone === 'muted' && 'bg-fill',
		tone === 'inverted' && 'dark bg-background text-foreground',
		className
	)}
	{...rest}
>
	<div class={cn('mx-auto w-full px-6', !bleed && 'max-w-(--container-max)')}>
		{@render children?.()}
	</div>
</section>
