<script lang="ts">
	import { Checkbox, Label } from '#lib';
</script>

<div class="grid gap-4">
	<div class="flex items-center gap-2">
		<Checkbox.Root id="terms" />
		<Label.Root for="terms">Accept terms and conditions</Label.Root>
	</div>
	<div class="flex items-center gap-2">
		<Checkbox.Root id="newsletter" checked />
		<Label.Root for="newsletter">Subscribe to the newsletter</Label.Root>
	</div>
	<div class="flex items-center gap-2">
		<Checkbox.Root id="locked" disabled />
		<Label.Root for="locked">Disabled</Label.Root>
	</div>
</div>
