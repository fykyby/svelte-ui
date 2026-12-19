<script lang="ts">
	import { Button, Spinner, Text } from '#lib';
</script>

<div class="flex flex-wrap items-center gap-6">
	<Spinner.Root />
	<Spinner.Root class="size-6 text-muted-foreground" />
	<!-- For a button, use its loading prop. -->
	<Button.Root loading>Save changes</Button.Root>
	<Text.Root as="span" muted class="flex items-center gap-2">
		<Spinner.Root label="" />
		Loading messages
	</Text.Root>
</div>
