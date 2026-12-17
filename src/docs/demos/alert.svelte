<script lang="ts">
	import { Alert } from '#lib';
	import InfoIcon from '@lucide/svelte/icons/info';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import OctagonXIcon from '@lucide/svelte/icons/octagon-x';
</script>

<div class="grid w-full max-w-lg gap-4">
	<Alert.Root>
		<Alert.Title>Default</Alert.Title>
		<Alert.Description>A neutral message, without a status color.</Alert.Description>
	</Alert.Root>
	<Alert.Root variant="info">
		<InfoIcon />
		<Alert.Title>Heads up!</Alert.Title>
		<Alert.Description>You can add components to your app using the CLI.</Alert.Description>
	</Alert.Root>
	<Alert.Root variant="success">
		<CircleCheckIcon />
		<Alert.Title>Payment received</Alert.Title>
		<Alert.Description>Your plan renews on June 1.</Alert.Description>
	</Alert.Root>
	<Alert.Root variant="warning">
		<TriangleAlertIcon />
		<Alert.Title>Storage almost full</Alert.Title>
		<Alert.Description>You've used 92% of your storage.</Alert.Description>
	</Alert.Root>
	<Alert.Root variant="destructive">
		<OctagonXIcon />
		<Alert.Title>Payment failed</Alert.Title>
		<Alert.Description>Please update your billing details.</Alert.Description>
	</Alert.Root>
</div>
