<script lang="ts">
	import { Input, Label } from '#lib';
</script>

<div class="grid w-full max-w-sm gap-5">
	<div class="grid gap-2">
		<Label.Root for="email">Email</Label.Root>
		<Input.Root id="email" type="email" placeholder="you@example.com" />
	</div>
	<div class="grid gap-2">
		<Label.Root for="email-disabled">Disabled</Label.Root>
		<Input.Root id="email-disabled" disabled value="ada@example.com" />
	</div>
	<div class="grid gap-2">
		<Label.Root for="email-invalid">Invalid</Label.Root>
		<Input.Root id="email-invalid" aria-invalid="true" value="not-an-email" />
	</div>
</div>
