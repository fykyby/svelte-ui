## Fields

Form controls go inside `Field.Root`, which wires up the label, hint, error message and `aria-invalid` for them. You don't set any ids.

```svelte
<script>
	import { Field, Input } from '{{package}}';

	let email = $state('');
	let error = $state(null);
</script>

<Field.Root>
	<Field.Label>Email</Field.Label>
	<Input.Root type="email" name="email" bind:value={email} />
	<Field.Description>We only use it to sign you in.</Field.Description>
	<Field.Error errors={error} />
</Field.Root>
```

## Errors

`Field.Error` takes one message or a list, for example from a validation library. While it has a message, the control is marked invalid. With `null` or an empty list, nothing shows.

## Submitting

Give a control a `name` to submit it with the form. Date and time inputs take a `name` too, and `startName` and `endName` for a date range. A tags input submits each tag under its `name`.
