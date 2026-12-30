<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { encode } from 'uqr';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	/** The empty border scanners need, in modules (the small squares). */
	const QUIET = 4;

	let {
		ref = $bindable(null),
		value,
		label,
		level,
		logo,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'children'>> & {
		/**
		 * What the code holds: a link or any text. Shorter text gives a simpler code that scans
		 * more easily. Nothing shows when it's empty or too long (from about 1,200 characters at
		 * level `H` to 2,900 at `L`).
		 */
		value: string;
		/** What it is for, for screen readers, e.g. "QR code to download the app". */
		label?: string;
		/**
		 * How much of the code can be damaged or covered and still scan: about 7, 15, 25 or 30%.
		 * Higher levels need more modules. Defaults to `M`, or to `H` with a logo.
		 */
		level?: 'L' | 'M' | 'Q' | 'H';
		/** An image or icon in the middle, at about a fifth of the width. */
		logo?: Snippet;
	} = $props();

	const strings = useStrings();

	const modules = $derived.by(() => {
		if (!value) return;
		try {
			// Border 0: the quiet zone is in the viewBox. boostEcc takes a higher level when it fits
			// in the same size.
			return encode(value, { ecc: level ?? (logo ? 'H' : 'M'), boostEcc: true, border: 0 }).data;
		} catch {
			// Too long for the largest code.
			return;
		}
	});
	const count = $derived(modules?.length ?? 0);
	// The clear square behind the logo: odd like the code itself, so it is centered on the modules.
	const hole = $derived(logo ? Math.floor((count * 0.22) / 2) * 2 + 1 : 0);

	// One path of horizontal runs, so no hairlines show between neighboring modules.
	const path = $derived.by(() => {
		const start = (count - hole) / 2;
		const inHole = (n: number) => n >= start && n < start + hole;
		let d = '';
		modules?.forEach((row, y) => {
			let run = 0;
			for (let x = 0; x <= count; x++) {
				if (x < count && row[x] && !(inHole(x) && inHole(y))) {
					run++;
				} else if (run) {
					d += `M${x - run} ${y}h${run}v1h-${run}z`;
					run = 0;
				}
			}
		});
		return d;
	});
</script>

<!-- A QR code that sharpens at any size: set its width with a class. Dark on white in both modes,
     since many scanners can't read a light code on a dark background. -->
{#if modules}
	<div
		bind:this={ref}
		data-slot="qr-code"
		role="img"
		aria-label={label ?? strings.qrCode}
		class={cn(
			'relative aspect-square w-48 max-w-full shrink-0 overflow-hidden rounded-card bg-qr text-qr-foreground',
			className
		)}
		{...restProps}
	>
		<svg
			viewBox="{-QUIET} {-QUIET} {count + QUIET * 2} {count + QUIET * 2}"
			shape-rendering="crispEdges"
			aria-hidden="true"
			class="block size-full"
		>
			<path d={path} fill="currentColor" />
		</svg>
		{#if logo}
			<!-- One module smaller than the clear square, so the logo doesn't touch the code. -->
			<div
				data-slot="qr-code-logo"
				class="absolute top-1/2 left-1/2 flex aspect-square -translate-1/2 items-center justify-center [&>img]:size-full [&>img]:object-contain [&>svg]:size-full"
				style:width="{((hole - 1) / (count + QUIET * 2)) * 100}%"
			>
				{@render logo()}
			</div>
		{/if}
	</div>
{/if}
