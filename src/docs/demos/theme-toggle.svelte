<script lang="ts">
	import { ThemeToggle } from '#lib';
</script>

<!-- Add <ModeWatcher synchronousModeChanges disableTransitions={false} /> to your root layout. -->
<div class="flex items-center gap-3">
	<ThemeToggle.Root />
	<ThemeToggle.Root variant="outline" />
	<ThemeToggle.Root variant="secondary" size="icon-lg" />
</div>
