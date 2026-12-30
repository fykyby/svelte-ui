<script lang="ts">
	import { DateRangePicker as DateRangePickerPrimitive, Portal } from 'bits-ui';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { cn } from '#lib/utils.js';
	import * as v from './variants.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		value = $bindable(),
		placeholder = $bindable(),
		open = $bindable(false),
		startName,
		endName,
		'aria-label': ariaLabel,
		id,
		class: className,
		...restProps
	}: Omit<DateRangePickerPrimitive.RootProps, 'children'> & {
		/** Form field name for the start date, submitted as YYYY-MM-DD. */
		startName?: string;
		/** Form field name for the end date. */
		endName?: string;
		/** Accessible name, outside a Field. */
		'aria-label'?: string;
		/** Id for the field. Inside a Field, it replaces the generated one. */
		id?: string;
		/** Classes for the field. */
		class?: string;
	} = $props();

	const strings = useStrings();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
	let content = $state<HTMLElement | null>(null);
	// The calendar lines up with the whole field, not just its button.
	let fieldEl = $state<HTMLElement | null>(null);
</script>

<!-- A range of dates: type the start and end, or pick both in the calendar. The value is
     { start, end }, each a DateValue from @internationalized/date. -->
<DateRangePickerPrimitive.Root
	bind:value
	bind:placeholder
	bind:open
	weekdayFormat="short"
	fixedWeeks
	{...restProps}
>
	<!-- Start and end are separate inputs in one pill, with a dash between. -->
	<div
		bind:this={fieldEl}
		role="group"
		data-slot="date-range-input"
		class={cn(v.field, className)}
		{...field?.controlProps}
		id={id ?? field?.id}
		aria-label={ariaLabel}
		aria-labelledby={ariaLabel ? undefined : field?.labelId}
	>
		{#each ['start', 'end'] as const as type (type)}
			{#if type === 'end'}<span aria-hidden="true" class="px-1 text-muted-foreground">–</span>{/if}
			<DateRangePickerPrimitive.Input
				{type}
				name={type === 'start' ? startName : endName}
				class="flex items-center"
			>
				{#snippet children({ segments })}
					{#each segments as { part, value: text }, i (i)}
						<DateRangePickerPrimitive.Segment {part} class={v.segment}>
							{text}
						</DateRangePickerPrimitive.Segment>
					{/each}
				{/snippet}
			</DateRangePickerPrimitive.Input>
		{/each}
		<DateRangePickerPrimitive.Trigger aria-label={strings.openCalendar} class={v.trigger}>
			<CalendarIcon />
		</DateRangePickerPrimitive.Trigger>
	</div>
	<Portal>
		<DateRangePickerPrimitive.Content
			bind:ref={content}
			onOpenAutoFocus={v.focusDayOnOpen(() => content)}
			customAnchor={fieldEl}
			sideOffset={POPOVER_GAP}
			collisionPadding={COLLISION_PADDING}
			align="start"
			class={v.content}
		>
			<DateRangePickerPrimitive.Calendar>
				{#snippet children({ months, weekdays })}
					<DateRangePickerPrimitive.Header class={v.header}>
						<DateRangePickerPrimitive.PrevButton
							aria-label={strings.previousMonth}
							class={v.navButton}
						>
							<ChevronLeftIcon />
						</DateRangePickerPrimitive.PrevButton>
						<DateRangePickerPrimitive.Heading class={v.heading} />
						<DateRangePickerPrimitive.NextButton aria-label={strings.nextMonth} class={v.navButton}>
							<ChevronRightIcon />
						</DateRangePickerPrimitive.NextButton>
					</DateRangePickerPrimitive.Header>
					{#each months as month (month.value.toString())}
						<DateRangePickerPrimitive.Grid class={v.grid}>
							<DateRangePickerPrimitive.GridHead>
								<DateRangePickerPrimitive.GridRow class="flex">
									{#each weekdays as weekday, i (i)}
										<DateRangePickerPrimitive.HeadCell class={v.headCell}>
											{weekday.slice(0, 2)}
										</DateRangePickerPrimitive.HeadCell>
									{/each}
								</DateRangePickerPrimitive.GridRow>
							</DateRangePickerPrimitive.GridHead>
							<DateRangePickerPrimitive.GridBody>
								{#each month.weeks as week, i (i)}
									<DateRangePickerPrimitive.GridRow class="mt-1 flex">
										{#each week as date (date.toString())}
											<DateRangePickerPrimitive.Cell {date} month={month.value} class={v.cell}>
												<DateRangePickerPrimitive.Day class={v.day} />
											</DateRangePickerPrimitive.Cell>
										{/each}
									</DateRangePickerPrimitive.GridRow>
								{/each}
							</DateRangePickerPrimitive.GridBody>
						</DateRangePickerPrimitive.Grid>
					{/each}
				{/snippet}
			</DateRangePickerPrimitive.Calendar>
		</DateRangePickerPrimitive.Content>
	</Portal>
</DateRangePickerPrimitive.Root>
