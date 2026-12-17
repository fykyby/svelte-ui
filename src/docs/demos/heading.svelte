<script lang="ts">
	import { Heading } from '#lib';
</script>

<!-- level sets the element (h1–h6), size the look. Without size, each level has a default. -->
<div class="grid w-full max-w-xl gap-4">
	<Heading.Root level={1}>Level 1: Title 1</Heading.Root>
	<Heading.Root level={2}>Level 2: Title 2</Heading.Root>
	<Heading.Root level={3}>Level 3: Title 3</Heading.Root>
	<Heading.Root level={4}>Level 4: Headline</Heading.Root>
	<Heading.Root level={2} size="title-3">An h2 that looks like Title 3</Heading.Root>
</div>
