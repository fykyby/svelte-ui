<script lang="ts">
	import { Button, Field, Input, Select, Textarea } from '#lib';

	let email = $state('ada@');
	let password = $state('short');
	let role = $state('');
	let submitted = $state(false);

	const emailError = $derived(
		/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? null : 'Enter a valid email address.'
	);
	const passwordErrors = $derived([
		password.length < 8 ? 'At least 8 characters.' : null,
		/\d/.test(password) ? null : 'At least one number.'
	]);
	const roleError = $derived(submitted && !role ? 'Choose a role.' : null);
</script>

<!-- Field links its label, hint and error to the control and marks it invalid while an error shows. -->
<form
	class="grid w-full max-w-sm gap-6"
	novalidate
	onsubmit={(e) => {
		e.preventDefault();
		submitted = true;
	}}
>
	<Field.Root>
		<Field.Label>Email</Field.Label>
		<Input.Root type="email" bind:value={email} />
		<Field.Error errors={emailError} />
	</Field.Root>
	<Field.Root>
		<Field.Label>Password</Field.Label>
		<Input.Root type="password" bind:value={password} />
		<Field.Description>Use a phrase you don't use anywhere else.</Field.Description>
		<Field.Error errors={passwordErrors} />
	</Field.Root>
	<Field.Root>
		<Field.Label>Role</Field.Label>
		<Select.Root type="single" bind:value={role}>
			<Select.Trigger class="w-full">{role ? role : 'Select a role'}</Select.Trigger>
			<Select.Content>
				<Select.Item value="Admin" label="Admin">Admin</Select.Item>
				<Select.Item value="Editor" label="Editor">Editor</Select.Item>
			</Select.Content>
		</Select.Root>
		<Field.Error errors={roleError} />
	</Field.Root>
	<Field.Root>
		<Field.Label>Bio</Field.Label>
		<Textarea.Root placeholder="Optional" />
		<Field.Description>Shown on your public profile.</Field.Description>
	</Field.Root>
	<Button.Root type="submit" class="justify-self-start">Create account</Button.Root>
</form>
