<script lang="ts">
	import { DateInput, Field } from '#lib';
	import { getLocalTimeZone, today } from '@internationalized/date';
	import type { DateRange } from 'bits-ui';

	const start = today(getLocalTimeZone());
	let range = $state<DateRange>({ start, end: start.add({ days: 6 }) });
</script>

<div class="w-full max-w-sm">
	<Field.Root>
		<Field.Label>Trip dates</Field.Label>
		<DateInput.Range bind:value={range} />
	</Field.Root>
</div>
