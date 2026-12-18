<script lang="ts">
	import { Features, type Feature } from '#lib';
	import TrashIcon from '@lucide/svelte/icons/trash-2';
	import PencilIcon from '@lucide/svelte/icons/pencil';
	import MessageCircleIcon from '@lucide/svelte/icons/message-circle';
	import HeartIcon from '@lucide/svelte/icons/heart';

	const features: Feature[] = [
		{
			icon: TrashIcon,
			title: 'Spam report',
			description: 'Flag spam in one click, and similar messages are filtered from then on.'
		},
		{
			icon: PencilIcon,
			title: 'Compose in Markdown',
			description: 'Write replies with headings, lists and code, and preview them as you type.'
		},
		{
			icon: MessageCircleIcon,
			title: 'Email commenting',
			description: 'Discuss a thread with your team in private notes beside the conversation.'
		},
		{
			icon: HeartIcon,
			title: 'Customer connections',
			description: 'See every past conversation and order next to the message you are answering.'
		}
	];
</script>

<Features.Root variant="side" card title="Stay on top of customer support" {features} />
