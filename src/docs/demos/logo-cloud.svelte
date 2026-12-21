<script lang="ts">
	import { LogoCloud, type Logo } from '#lib';

	const logos: Logo[] = [
		{ src: '/demo/logo-1.svg', alt: 'Lumen' },
		{ src: '/demo/logo-2.svg', alt: 'Kestrel' },
		{ src: '/demo/logo-3.svg', alt: 'Halcyon', href: '#logo-cloud' },
		{ src: '/demo/logo-4.svg', alt: 'Quarry' },
		{ src: '/demo/logo-5.svg', alt: 'Fieldnote' },
		{ src: '/demo/logo-6.svg', alt: 'Orbitly' }
	];
</script>

<LogoCloud.Root eyebrow="Trusted by more than 2,000 teams" {logos} spacing="compact" />
