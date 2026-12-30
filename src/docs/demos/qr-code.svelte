<script lang="ts">
	import { QrCode } from '#lib';
	import SmartphoneIcon from '@lucide/svelte/icons/smartphone';
</script>

<div class="flex flex-wrap items-center justify-center gap-6">
	<QrCode.Root value="https://example.com/tickets/8F2K-91" label="QR code of your ticket" />
	<QrCode.Root value="https://example.com/app" label="QR code to download the app">
		{#snippet logo()}<SmartphoneIcon />{/snippet}
	</QrCode.Root>
</div>
