<script lang="ts">
	import { Field, Label, RadioGroup } from '#lib';

	let plan = $state('monthly');
</script>

<!-- In a Field, the group is named by Field.Label and linked to its description. -->
<Field.Root class="w-full max-w-sm">
	<Field.Label>Billing</Field.Label>
	<RadioGroup.Root bind:value={plan}>
		<div class="flex items-center gap-2">
			<RadioGroup.Item value="monthly" id="plan-monthly" />
			<Label.Root for="plan-monthly">Monthly</Label.Root>
		</div>
		<div class="flex items-center gap-2">
			<RadioGroup.Item value="yearly" id="plan-yearly" />
			<Label.Root for="plan-yearly">Yearly, two months free</Label.Root>
		</div>
		<div class="flex items-center gap-2">
			<RadioGroup.Item value="lifetime" id="plan-lifetime" disabled />
			<Label.Root for="plan-lifetime">Lifetime (sold out)</Label.Root>
		</div>
	</RadioGroup.Root>
	<Field.Description>You can switch plans at any time.</Field.Description>
</Field.Root>
