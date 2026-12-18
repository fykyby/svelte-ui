<script lang="ts">
	import { Button, IconSwap, toast } from '#lib';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText('npm install @fykyby/svelte-ui');
		} catch {
			toast.error("Couldn't copy");
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2000);
	}
</script>

<Button.Root variant="outline" size="icon" aria-label={copied ? 'Copied' : 'Copy'} onclick={copy}>
	<IconSwap.Root active={copied}>
		{#snippet icon()}<CopyIcon />{/snippet}
		{#snippet activeIcon()}<CheckIcon />{/snippet}
	</IconSwap.Root>
</Button.Root>
