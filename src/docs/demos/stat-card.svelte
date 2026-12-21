<script lang="ts">
	import { StatCard } from '#lib';
	import DollarSignIcon from '@lucide/svelte/icons/dollar-sign';
	import UsersIcon from '@lucide/svelte/icons/users';
	import ActivityIcon from '@lucide/svelte/icons/activity';
</script>

<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4">
	<StatCard.Root
		label="Revenue"
		value="$45,231"
		delta={20.1}
		caption="vs. last month"
		icon={DollarSignIcon}
	/>
	<StatCard.Root
		label="Active users"
		value="2,350"
		delta={8.4}
		caption="vs. last month"
		icon={UsersIcon}
	/>
	<StatCard.Root
		label="Churn"
		value="3.2%"
		delta={-1.1}
		lowerIsBetter
		caption="vs. last month"
		icon={ActivityIcon}
	/>
</div>
