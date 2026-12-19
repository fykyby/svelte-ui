<script lang="ts">
	import { Field, Slider } from '#lib';

	let volume = $state(60);
	let price = $state([20, 80]);
</script>

<div class="grid w-full max-w-sm gap-6">
	<Field.Root>
		<div class="flex items-center justify-between">
			<Field.Label>Volume</Field.Label>
			<span class="text-subhead text-muted-foreground tabular-nums">{volume}%</span>
		</div>
		<Slider.Root type="single" bind:value={volume} max={100} step={1} />
	</Field.Root>
	<Field.Root>
		<div class="flex items-center justify-between">
			<Field.Label>Price</Field.Label>
			<span class="text-subhead text-muted-foreground tabular-nums">${price[0]} – ${price[1]}</span>
		</div>
		<!-- type="multiple" with two values: a range. -->
		<Slider.Root type="multiple" bind:value={price} max={100} step={5} />
	</Field.Root>
</div>
