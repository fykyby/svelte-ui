<script lang="ts">
	import { Label, Select } from '#lib';

	const roles = [
		{ value: 'admin', label: 'Admin' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'viewer', label: 'Viewer' }
	];
	let role = $state('editor');
	const roleLabel = $derived(roles.find((r) => r.value === role)?.label ?? 'Select a role');
</script>

<div class="grid w-full max-w-sm gap-2">
	<Label.Root>Role</Label.Root>
	<Select.Root type="single" bind:value={role}>
		<Select.Trigger class="w-full">{roleLabel}</Select.Trigger>
		<Select.Content>
			{#each roles as r (r.value)}
				<Select.Item value={r.value} label={r.label}>{r.label}</Select.Item>
			{/each}
		</Select.Content>
	</Select.Root>
</div>
