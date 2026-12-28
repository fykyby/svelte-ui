<script lang="ts">
	import { Field, TimeInput } from '#lib';
	import { Time } from '@internationalized/date';

	let start = $state<Time | undefined>(new Time(9, 30));
</script>

<div class="w-full max-w-xs">
	<Field.Root>
		<Field.Label>Start time</Field.Label>
		<TimeInput.Root bind:value={start} />
	</Field.Root>
</div>
