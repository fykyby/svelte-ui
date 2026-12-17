<script lang="ts">
	import { DateInput, Field } from '#lib';
	import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';

	let date = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<div class="w-full max-w-xs">
	<Field.Root>
		<Field.Label>Due date</Field.Label>
		<DateInput.Root bind:value={date} />
	</Field.Root>
</div>
