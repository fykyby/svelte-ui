<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		label: labelProp,
		class: className,
		...restProps
	}: SVGAttributes<SVGSVGElement> & {
		ref?: SVGSVGElement | null;
		/** Read by screen readers. Pass an empty string when text beside it already says it. */
		label?: string;
	} = $props();

	const strings = useStrings();
	const label = $derived(labelProp ?? strings.loading);

	// Eight spokes, fading behind the leading one.
	const spokes = Array.from({ length: 8 }, (_, i) => ({ angle: i * 45, opacity: 1 - i * 0.1 }));
</script>

<!-- An activity indicator: eight spokes that turn one step at a time, in the current text color.
     Sized like an icon (16px); set a size class for others. It keeps turning with reduced
     motion, since it's the only sign something is happening, but steps half as fast (important, to
     win over theme.css, which stops every other animation). -->
<svg
	bind:this={ref}
	data-slot="spinner"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2.5"
	stroke-linecap="round"
	role={label ? 'status' : undefined}
	aria-label={label || undefined}
	aria-hidden={label ? undefined : 'true'}
	class={cn(
		'size-4 shrink-0 animate-spin [animation-duration:0.8s] [animation-timing-function:steps(8)] motion-reduce:[animation-duration:1.6s]! motion-reduce:[animation-iteration-count:infinite]!',
		className
	)}
	{...restProps}
>
	{#each spokes as spoke (spoke.angle)}
		<line
			x1="12"
			y1="3"
			x2="12"
			y2="7"
			opacity={spoke.opacity}
			transform="rotate({-spoke.angle} 12 12)"
		/>
	{/each}
</svg>
