<script lang="ts">
	import { Avatar } from '#lib';
</script>

<div class="flex items-center gap-6">
	<Avatar.Root size="sm"><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
	<Avatar.Root><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
	<Avatar.Root size="lg"><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
	<Avatar.Group>
		{#each ['AL', 'GH', 'AT'] as initials (initials)}
			<Avatar.Root><Avatar.Fallback>{initials}</Avatar.Fallback></Avatar.Root>
		{/each}
	</Avatar.Group>
</div>
