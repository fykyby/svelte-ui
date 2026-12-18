<script lang="ts">
	import * as Avatar from '#lib/components/avatar/index.js';

	type Props = {
		name?: string;
		/** Job title, company or handle, under the name. */
		role?: string;
		/** Photo URL. Without one, no avatar is shown. */
		avatar?: string;
	};

	let { name, role, avatar }: Props = $props();
</script>

<!-- An author or customer: avatar, name and role, each shown only when given. Testimonials and
     Posts both use it. -->
{#if name || role || avatar}
	<div class="flex items-center gap-3 text-left">
		{#if avatar}
			<Avatar.Root>
				<Avatar.Image src={avatar} alt="" />
			</Avatar.Root>
		{/if}
		{#if name || role}
			<div class="flex flex-col text-subhead">
				{#if name}<span class="font-semibold text-foreground">{name}</span>{/if}
				{#if role}<span class="text-muted-foreground">{role}</span>{/if}
			</div>
		{/if}
	</div>
{/if}
