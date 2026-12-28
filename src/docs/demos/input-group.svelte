<script lang="ts">
	import { Button, Field, IconSwap, InputGroup, Kbd } from '#lib';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
	import SearchIcon from '@lucide/svelte/icons/search';

	let password = $state('correct horse');
	let visible = $state(false);
</script>

<div class="grid w-full max-w-sm gap-6">
	<InputGroup.Root>
		<InputGroup.Addon><SearchIcon /></InputGroup.Addon>
		<InputGroup.Input type="search" placeholder="Search projects" aria-label="Search projects" />
		<InputGroup.Addon><Kbd.Root>/</Kbd.Root></InputGroup.Addon>
	</InputGroup.Root>
	<Field.Root>
		<Field.Label>Password</Field.Label>
		<InputGroup.Root>
			<InputGroup.Input type={visible ? 'text' : 'password'} bind:value={password} />
			<Button.Root
				variant="ghost"
				size="icon-sm"
				aria-label="Show password"
				aria-pressed={visible}
				onclick={() => (visible = !visible)}
			>
				<IconSwap.Root active={visible}>
					{#snippet icon()}<EyeIcon />{/snippet}
					{#snippet activeIcon()}<EyeOffIcon />{/snippet}
				</IconSwap.Root>
			</Button.Root>
		</InputGroup.Root>
	</Field.Root>
	<Field.Root>
		<Field.Label>Monthly budget</Field.Label>
		<InputGroup.Root>
			<InputGroup.Addon>$</InputGroup.Addon>
			<InputGroup.Input inputmode="decimal" placeholder="0.00" />
			<InputGroup.Addon>USD</InputGroup.Addon>
		</InputGroup.Root>
	</Field.Root>
</div>
