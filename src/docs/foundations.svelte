<script lang="ts">
	import { Button, Code, Heading, Text } from '#lib';

	const colors = [
		['primary', 'primary-foreground'],
		['success', 'primary-foreground'],
		['warning', 'foreground'],
		['destructive', 'primary-foreground'],
		['card', 'card-foreground'],
		['popover', 'popover-foreground'],
		['secondary', 'secondary-foreground'],
		['accent', 'accent-foreground'],
		['background', 'foreground'],
		['fill', 'foreground'],
		['fill-strong', 'foreground'],
		['qr', 'qr-foreground'],
		['border', 'foreground']
	] as const;
	const charts = [1, 2, 3, 4, 5];
	const surfaces = [
		['glass', 'Cards, alerts, tables, headers'],
		['glass-thick', 'Menus, popovers, dialogs, toasts'],
		['glass-thin', 'Inputs, selects, tab tracks']
	];
	const modifiers = [['glass-docked', 'No floating edge or shadow. A docked Header or Sidebar.']];
	// The type scale (theme.css). Specs are measured from the page, so they stay accurate,
	// including the fluid styles at the current window width.
	const type = [
		['text-display', 'Display', 'Ship it', 'Hero titles (fluid 48–72px)'],
		['text-title-1', 'Title 1', 'Features', 'Section titles (fluid 36–48px)'],
		['text-title-2', 'Title 2', 'Billing settings', 'Page titles, large figures'],
		['text-title-3', 'Title 3', 'Team plan', 'Card and dialog titles'],
		['text-headline', 'Headline', 'Notifications', 'Emphasized labels, small card titles'],
		['text-lead', 'Lead', 'A short introduction to the page.', 'Intro paragraphs (fluid 18–20px)'],
		['text-body', 'Body', 'Paragraphs and long-form text.', 'Paragraphs, Prose'],
		['text-callout', 'Callout', 'Get started', 'Large buttons'],
		['text-subhead', 'Subhead', 'Inputs, menus and descriptions', 'Default UI text'],
		['text-footnote', 'Footnote', 'Updated 2 minutes ago', 'Small buttons, secondary UI'],
		['text-caption', 'Caption', 'Last 30 days', 'Badges, table headings, tooltips']
	];
	let samples: HTMLElement[] = $state([]);
	let specs: string[][] = $state([]);
	function measure() {
		specs = samples.map((el) => {
			const cs = getComputedStyle(el);
			const size = parseFloat(cs.fontSize);
			const lh = parseFloat(cs.lineHeight);
			const ls = parseFloat(cs.letterSpacing) || 0;
			return [
				`${Math.round(size)}px`,
				`${Math.round(lh)}px`,
				ls ? `${(ls / size).toFixed(3).replace(/0+$/, '')}em` : '0',
				cs.fontWeight
			];
		});
	}
	$effect(measure);

	// Tailwind spacing steps the kit actually uses (1 step = 4px).
	const scale = [1, 1.5, 2, 3, 4, 5, 6, 8, 12, 16, 24];
	const conventions = [
		['gap-1.5 / gap-2', '6–8px', 'Tight pairs: title ↔ description, label ↔ control, icon ↔ text'],
		['gap-3', '12px', 'Controls in a row: button groups, dialog and card footers'],
		['gap-4', '16px', 'Stacked content: card content, form fields'],
		['px-4 / px-5', '16–20px', 'Control padding: inputs and selects / buttons'],
		['p-2 + px-3 py-2', '8px + 12×8px', 'Menus: panel inset + item padding'],
		[
			'POPOVER_GAP',
			'4px',
			'A popover from what it opens off: its trigger, or the bar or menu the trigger sits in'
		],
		['gap-20', '80px', 'Between blocks on a page (docs examples)']
	];
	const tokens = [
		['--card-padding', '28px', 'Large surfaces: cards, dialogs, feature cards'],
		['--panel-padding', '16 × 20px', 'Compact surfaces: alerts, toasts'],
		['--section-y', '48–96px', 'Vertical padding of page sections (scales with width)'],
		['--section-y-compact', '24–48px', 'The same with spacing="compact"'],
		['--container-max', '1216px', 'Width of wide layouts: grids, splits, rows of cards'],
		['--page-inset', '24px', 'From the window to a section’s content (page-container sets both)'],
		[
			'--reading-width',
			'688px',
			'Width of a single centered column: section headers, Article, FAQ, a lone card, Prose'
		],
		['--sheet-width', '384px', 'Width of a Sheet that slides in from the left or right']
	];
	const radii = [
		['rounded-check', 'Checkbox'],
		['rounded-item', 'Menu item'],
		['rounded-field', 'Textarea'],
		['rounded-panel', 'Popover'],
		['rounded-inset', 'Sidebar item'],
		['rounded-card', 'Card'],
		['rounded-chrome', 'Sidebar panel'],
		['rounded-dialog', 'Dialog'],
		['rounded-control', 'Control']
	];
	const elevations = [
		['shadow-xs', 'Inputs, buttons, checkbox'],
		['shadow-sm', 'Tab indicator, switch thumb'],
		['shadow-md', 'Cards, alerts, tables'],
		['shadow-lg', 'Menus, tooltips, dialogs, toasts']
	];
	const easings = [
		['ease-glass', 'Default. Fast start, long soft landing.'],
		['ease-spring', 'Slight overshoot. Indicators and entrances.']
	];
	const entrances = [
		['intro', 'When the page opens.'],
		['reveal', 'When it scrolls into view.']
	];
	let moved = $state(false);
</script>

<svelte:window onresize={measure} />

<div class="grid grid-cols-1 gap-20">
	<div id="colors" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Color</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			Semantic tokens in <Code.Root>theme.css</Code.Root>. Override them to use your own colors.
			Fills are translucent, so they adapt to whatever surface they sit on. For colored text use
			<Code.Root>text-primary-text</Code.Root>, <Code.Root>text-success-text</Code.Root>,
			<Code.Root>text-warning-text</Code.Root> or <Code.Root>text-destructive-text</Code.Root>: the
			same colors, adjusted so they stay readable.
		</Text.Root>
		<div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
			{#each colors as [bg, fg] (bg)}
				<div class="overflow-hidden rounded-card glass p-1.5">
					<div
						class="flex h-20 items-end rounded-[calc(var(--radius)*1.5-0.375rem)] p-3 text-subhead font-medium"
						style="background: var(--{bg}); color: var(--{fg})"
					>
						Aa
					</div>
					<Text.Root as="div" size="caption" muted class="px-2.5 pt-2 pb-1 font-mono">
						--{bg}
					</Text.Root>
				</div>
			{/each}
		</div>
		<div class="mt-4 flex gap-4">
			{#each charts as n (n)}
				<div class="flex-1 overflow-hidden rounded-card glass p-1.5">
					<div
						class="h-10 rounded-[calc(var(--radius)*1.5-0.375rem)]"
						style="background: var(--chart-{n})"
					></div>
					<Text.Root as="div" size="caption" muted class="px-2.5 pt-2 pb-1 font-mono">
						--chart-{n}
					</Text.Root>
				</div>
			{/each}
		</div>
	</div>

	<div id="glass" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Glass</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			Three materials, each a solid tint with a light top edge and a soft shadow.
		</Text.Root>
		<div class="grid gap-4 sm:grid-cols-3">
			{#each surfaces as [cls, use] (cls)}
				<div class="{cls} flex flex-col gap-1 rounded-card p-6">
					<Text.Root as="span" size="subhead" class="font-mono font-medium">.{cls}</Text.Root>
					<Text.Root as="span" size="subhead" muted>{use}</Text.Root>
				</div>
			{/each}
		</div>
		<Heading.Root level={3} size="headline" class="mt-10 mb-1 px-2">Docked</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			A modifier for <Code.Root>glass</Code.Root>, for chrome attached to the window's edge. Docked
			chrome adds a <Code.Root>border-glass-edge</Code.Root> hairline on the side facing the page.
		</Text.Root>
		<div class="grid gap-4 sm:grid-cols-3">
			{#each modifiers as [cls, use] (cls)}
				<div class="glass {cls} flex flex-col gap-1 rounded-card p-6">
					<Text.Root as="span" size="subhead" class="font-mono font-medium">.glass.{cls}</Text.Root>
					<Text.Root as="span" size="subhead" muted>{use}</Text.Root>
				</div>
			{/each}
		</div>
	</div>

	<div id="motion" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Motion</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			Two curves cover everything. Entrances take 300–500ms, exits 150–200ms. For page content, <Code.Root>
				intro
			</Code.Root>
			plays when the page opens and <Code.Root>reveal</Code.Root> when it scrolls into view. Motion is
			turned off for <Code.Root>prefers-reduced-motion</Code.Root>.
		</Text.Root>
		<div class="grid gap-5 rounded-card glass p-(--card-padding)">
			{#each easings as [ease, use] (ease)}
				<div class="grid gap-2">
					<div class="flex items-baseline justify-between gap-4">
						<Text.Root as="span" size="subhead" class="font-mono">{ease}</Text.Root>
						<Text.Root as="span" size="subhead" muted>{use}</Text.Root>
					</div>
					<div class="relative h-10 rounded-control bg-fill">
						<div
							class="absolute top-1 left-1 size-8 rounded-control bg-primary shadow-sm transition-[left] duration-700 {ease}"
							style="left: {moved ? 'calc(100% - 2.25rem)' : '0.25rem'}"
						></div>
					</div>
				</div>
			{/each}
			<!-- Drawn again on each play, so the entrance runs again. -->
			<div class="grid gap-5 sm:grid-cols-2">
				{#each entrances as [cls, use] (cls)}
					<div class="grid gap-2">
						<div class="flex items-baseline justify-between gap-4">
							<Text.Root as="span" size="subhead" class="font-mono">{cls}</Text.Root>
							<Text.Root as="span" size="subhead" muted>{use}</Text.Root>
						</div>
						{#key moved}
							<div class="h-20 rounded-item bg-primary {cls}"></div>
						{/key}
					</div>
				{/each}
			</div>
			<Button.Root variant="secondary" class="justify-self-start" onclick={() => (moved = !moved)}>
				Play
			</Button.Root>
		</div>
	</div>

	<div id="radius" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Radius</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			Semantic radii derived from one <Code.Root>--radius</Code.Root>
			token. Nested surfaces follow <em>inner = outer − padding</em>, and rows inside a container
			(menu items, sidebar rows, tabs) are pills.
		</Text.Root>
		<!-- Smallest to largest, in an even grid so no tile ends up alone on a row. -->
		<div class="grid grid-cols-3 justify-items-center gap-6 sm:grid-cols-5">
			{#each radii as [r, use] (r)}
				<div class="flex flex-col items-center gap-2">
					<div class="size-20 glass {r}"></div>
					<Text.Root as="span" size="caption" class="font-mono">{r}</Text.Root>
					<Text.Root as="span" size="caption" muted>{use}</Text.Root>
				</div>
			{/each}
		</div>
	</div>

	<div id="shadows" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Shadows</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			One elevation scale. Each step pairs a tight contact shadow with a soft ambient one, and both
			get stronger in dark mode. Filled and outline buttons use <Code.Root>raised</Code.Root>: a
			light top edge, a hairline outline and <Code.Root>shadow-xs</Code.Root>, the same depth as an
			input.
		</Text.Root>
		<div class="flex flex-wrap gap-8">
			{#each elevations as [cls, use] (cls)}
				<div class="flex flex-col items-center gap-2">
					<div class="size-20 rounded-card bg-background {cls}"></div>
					<Text.Root as="span" size="caption" class="font-mono">{cls}</Text.Root>
					<Text.Root as="span" size="caption" muted class="max-w-28 text-center">{use}</Text.Root>
				</div>
			{/each}
		</div>
	</div>

	<div id="spacing" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Spacing</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			Components use Tailwind's 4px scale directly and stick to a few steps of it. Surface padding
			and page layout have named tokens in <Code.Root>theme.css</Code.Root>.
		</Text.Root>
		<div class="grid gap-8">
			<div class="flex flex-wrap items-end gap-4">
				{#each scale as step (step)}
					<div class="flex flex-col items-center gap-2">
						<div class="w-6 rounded-check bg-primary/70" style="height: {step * 4}px"></div>
						<Text.Root as="span" size="caption" class="font-mono">{step}</Text.Root>
						<Text.Root as="span" size="caption" muted>{step * 4}px</Text.Root>
					</div>
				{/each}
			</div>

			<div class="divide-y overflow-hidden rounded-card glass text-subhead">
				{#each conventions as [cls, size, use] (cls)}
					<div class="grid gap-1 px-6 py-3 sm:grid-cols-[11rem_6rem_1fr] sm:gap-4">
						<Text.Root as="span" size="caption" class="font-mono leading-5">{cls}</Text.Root>
						<span class="text-muted-foreground tabular-nums">{size}</span>
						<span class="text-muted-foreground">{use}</span>
					</div>
				{/each}
			</div>

			<div class="grid gap-4 sm:grid-cols-2">
				{#each tokens as [name, size, use] (name)}
					<div class="flex flex-col gap-1 rounded-card glass p-(--panel-padding)">
						<div class="flex items-baseline justify-between gap-3">
							<Text.Root as="span" size="subhead" class="font-mono font-medium">{name}</Text.Root>
							<Text.Root as="span" size="subhead" muted class="tabular-nums">{size}</Text.Root>
						</div>
						<Text.Root as="span" size="subhead" muted>{use}</Text.Root>
					</div>
				{/each}
			</div>

			<div class="flex flex-wrap gap-6">
				{#each [['--card-padding', 'Card'], ['--panel-padding', 'Alert / toast']] as [token, label] (token)}
					<div class="flex flex-col items-center gap-2">
						<div
							class="rounded-card bg-[repeating-linear-gradient(-45deg,var(--fill-strong)_0_6px,transparent_6px_12px)] shadow-[inset_0_0_0_1px_var(--glass-edge)]"
							style="padding: var({token})"
						>
							<div
								class="flex h-12 w-40 items-center justify-center rounded-item bg-background text-caption text-muted-foreground"
							>
								content
							</div>
						</div>
						<Text.Root as="span" size="caption" class="font-mono">{token}</Text.Root>
						<Text.Root as="span" size="caption" muted>{label}</Text.Root>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<div id="typography" class="scroll-mt-24">
		<Heading.Root level={2} size="title-3" class="mb-1 px-2">Typography</Heading.Root>
		<Text.Root muted class="mb-6 px-2">
			The device’s own interface font where there is a good one, Inter everywhere else. Each named
			style sets size, line height and letter spacing (and weight for headings), so one class is
			enough: <Code.Root>text-title-2</Code.Root>. Letter spacing tightens as text gets bigger.
			Headings balance their lines and paragraphs avoid a lone last word.
		</Text.Root>
		<div class="divide-y overflow-hidden rounded-card glass">
			{#each type as [cls, label, sample, use], i (cls)}
				<div class="grid gap-x-6 gap-y-2 px-6 py-5 md:grid-cols-[10rem_1fr_9rem] md:items-center">
					<div class="flex flex-col gap-0.5">
						<Text.Root as="span" size="subhead" class="font-medium">{label}</Text.Root>
						<Text.Root as="span" size="caption" muted class="font-mono">.{cls}</Text.Root>
					</div>
					<div class="flex min-w-0 flex-col gap-1">
						<span bind:this={samples[i]} class="{cls} break-words">{sample}</span>
						<Text.Root as="span" size="footnote" muted>{use}</Text.Root>
					</div>
					<dl
						class="grid grid-cols-[auto_1fr] gap-x-3 font-mono text-caption text-muted-foreground tabular-nums"
					>
						{#each ['Size', 'Line', 'Track', 'Weight'] as name, j (name)}
							<dt>{name}</dt>
							<dd class="text-foreground">{specs[i]?.[j] ?? '–'}</dd>
						{/each}
					</dl>
				</div>
			{/each}
		</div>
	</div>
</div>
