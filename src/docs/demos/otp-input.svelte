<script lang="ts">
	import { Field, OtpInput } from '#lib';

	let code = $state('');
</script>

<Field.Root>
	<Field.Label>Verification code</Field.Label>
	<OtpInput.Root maxlength={6} groups={[3, 3]} bind:value={code} />
	<Field.Description>Enter the 6-digit code we sent to your phone.</Field.Description>
</Field.Root>
