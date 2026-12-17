<script lang="ts">
	import { Skeleton } from '#lib';
</script>

<div class="flex w-full max-w-sm items-center gap-4">
	<Skeleton.Root class="size-10 rounded-full" />
	<div class="grid flex-1 gap-2">
		<Skeleton.Root class="h-4 w-3/4" />
		<Skeleton.Root class="h-4 w-1/2" />
	</div>
</div>
