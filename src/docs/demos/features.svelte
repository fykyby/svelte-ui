<script lang="ts">
	import { Features, type Feature } from '#lib';
	import ZapIcon from '@lucide/svelte/icons/zap';
	import AccessibilityIcon from '@lucide/svelte/icons/accessibility';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import TableIcon from '@lucide/svelte/icons/table';
	import PackageIcon from '@lucide/svelte/icons/package';

	const features: Feature[] = [
		{
			icon: ZapIcon,
			title: 'Svelte 5 native',
			description: 'Runes, snippets and typed props throughout.'
		},
		{
			icon: AccessibilityIcon,
			title: 'Accessible',
			description: 'Keyboard and screen reader support via Bits UI.'
		},
		{
			icon: PaletteIcon,
			title: 'Themeable',
			description: 'One theme.css of tokens drives every component.'
		},
		{
			icon: MoonIcon,
			title: 'Dark mode',
			description: 'Every component ships light and dark out of the box.'
		},
		{ icon: TableIcon, title: 'App-ready', description: 'Data tables and charts for dashboards.' },
		{
			icon: PackageIcon,
			title: 'Marketing blocks',
			description: 'Hero, features and CTA sections for sites.'
		}
	];
</script>

<Features.Root
	card
	eyebrow="Features"
	title="Everything you need, nothing you don't"
	description="Composable building blocks that work the same in your app and on your landing page."
	{features}
/>
