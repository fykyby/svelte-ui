<script lang="ts">
	import { Label, Switch } from '#lib';
</script>

<div class="grid gap-4">
	<div class="flex items-center gap-3">
		<Switch.Root id="notifications" checked />
		<Label.Root for="notifications">Email notifications</Label.Root>
	</div>
	<div class="flex items-center gap-3">
		<Switch.Root id="compact" size="sm" />
		<Label.Root for="compact">Small</Label.Root>
	</div>
	<div class="flex items-center gap-3">
		<Switch.Root id="sync" disabled />
		<Label.Root for="sync">Disabled</Label.Root>
	</div>
</div>
