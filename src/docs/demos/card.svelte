<script lang="ts">
	import { Button, Card, Text } from '#lib';
</script>

<Card.Root class="w-full max-w-sm">
	<Card.Header>
		<Card.Title>Team plan</Card.Title>
		<Card.Description>Everything you need to ship together.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Text.Root class="text-title-2 tabular-nums">
			$24<Text.Root as="span" muted class="font-normal tracking-normal">/mo</Text.Root>
		</Text.Root>
	</Card.Content>
	<Card.Footer class="gap-2">
		<Button.Root class="flex-1">Upgrade</Button.Root>
		<Button.Root variant="outline">Learn more</Button.Root>
	</Card.Footer>
</Card.Root>
