<script lang="ts">
	import { Code, Kbd, Link, Text } from '#lib';
</script>

<div class="grid w-full max-w-xl gap-4">
	<Text.Root>
		Install with <Code.Root>npm i @fykyby/svelte-ui</Code.Root>, then import <Code.Root>
			theme.css
		</Code.Root>
		after Tailwind.
	</Text.Root>
	<Text.Root>
		Press <Kbd.Root>⌘</Kbd.Root>
		<Kbd.Root>K</Kbd.Root> to search, or <Kbd.Root>Esc</Kbd.Root> to close.
	</Text.Root>
	<Text.Root>
		Read the <Link.Root href="#typography">typography guide</Link.Root> or the
		<Link.Root href="#prose" variant="subtle">Prose docs</Link.Root>.
	</Text.Root>
</div>
