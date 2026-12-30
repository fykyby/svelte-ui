<script lang="ts">
	import { DatePicker as DatePickerPrimitive } from 'bits-ui';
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
		name,
		'aria-label': ariaLabel,
		id,
		class: className,
		...restProps
	}: Omit<DatePickerPrimitive.RootProps, 'children'> & {
		/** Form field name: the date submits with the form as YYYY-MM-DD. */
		name?: string;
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

<!-- A date you can type (each part steps with the arrow keys) or pick from a calendar. The value
     is a DateValue from @internationalized/date, e.g. `today(getLocalTimeZone())`. -->
<DatePickerPrimitive.Root
	bind:value
	bind:placeholder
	bind:open
	weekdayFormat="short"
	fixedWeeks
	{...restProps}
>
	<DatePickerPrimitive.Input
		bind:ref={fieldEl}
		data-slot="date-input"
		class={cn(v.field, className)}
		{name}
		{...field?.controlProps}
		id={id ?? field?.id}
		aria-label={ariaLabel}
		aria-labelledby={ariaLabel ? undefined : field?.labelId}
	>
		{#snippet children({ segments })}
			{#each segments as { part, value: text }, i (i)}
				<DatePickerPrimitive.Segment {part} class={v.segment}>{text}</DatePickerPrimitive.Segment>
			{/each}
			<DatePickerPrimitive.Trigger aria-label={strings.openCalendar} class={v.trigger}>
				<CalendarIcon />
			</DatePickerPrimitive.Trigger>
		{/snippet}
	</DatePickerPrimitive.Input>
	<DatePickerPrimitive.Portal>
		<DatePickerPrimitive.Content
			bind:ref={content}
			onOpenAutoFocus={v.focusDayOnOpen(() => content)}
			customAnchor={fieldEl}
			sideOffset={POPOVER_GAP}
			collisionPadding={COLLISION_PADDING}
			align="start"
			class={v.content}
		>
			<DatePickerPrimitive.Calendar>
				{#snippet children({ months, weekdays })}
					<DatePickerPrimitive.Header class={v.header}>
						<DatePickerPrimitive.PrevButton aria-label={strings.previousMonth} class={v.navButton}>
							<ChevronLeftIcon />
						</DatePickerPrimitive.PrevButton>
						<DatePickerPrimitive.Heading class={v.heading} />
						<DatePickerPrimitive.NextButton aria-label={strings.nextMonth} class={v.navButton}>
							<ChevronRightIcon />
						</DatePickerPrimitive.NextButton>
					</DatePickerPrimitive.Header>
					{#each months as month (month.value.toString())}
						<DatePickerPrimitive.Grid class={v.grid}>
							<DatePickerPrimitive.GridHead>
								<DatePickerPrimitive.GridRow class="flex">
									{#each weekdays as weekday, i (i)}
										<DatePickerPrimitive.HeadCell class={v.headCell}>
											{weekday.slice(0, 2)}
										</DatePickerPrimitive.HeadCell>
									{/each}
								</DatePickerPrimitive.GridRow>
							</DatePickerPrimitive.GridHead>
							<DatePickerPrimitive.GridBody>
								{#each month.weeks as week, i (i)}
									<DatePickerPrimitive.GridRow class="mt-1 flex">
										{#each week as date (date.toString())}
											<DatePickerPrimitive.Cell {date} month={month.value} class={v.cell}>
												<DatePickerPrimitive.Day class={v.day} />
											</DatePickerPrimitive.Cell>
										{/each}
									</DatePickerPrimitive.GridRow>
								{/each}
							</DatePickerPrimitive.GridBody>
						</DatePickerPrimitive.Grid>
					{/each}
				{/snippet}
			</DatePickerPrimitive.Calendar>
		</DatePickerPrimitive.Content>
	</DatePickerPrimitive.Portal>
</DatePickerPrimitive.Root>
