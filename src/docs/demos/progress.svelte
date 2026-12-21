<script lang="ts">
	import { Progress } from '#lib';
</script>

<div class="grid w-full max-w-sm gap-4">
	<Progress.Root value={24} aria-label="Uploading photos" />
	<Progress.Root value={64} aria-label="Uploading videos" />
	<Progress.Root value={100} aria-label="Uploading documents" />
	<!-- When you can't tell how far along it is. -->
	<Progress.Root value={null} aria-label="Preparing files" />
</div>
