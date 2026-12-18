<script lang="ts">
	import { Posts, type Post } from '#lib';

	const posts: Post[] = [
		{
			title: 'Designing dashboards people actually read',
			href: '#posts',
			description:
				'Fewer numbers, clearer trends. How to decide what goes on the first screen, and what can wait a click.',
			image: '/demo/post-1.svg',
			date: 'Mar 16, 2026',
			category: 'Design',
			author: { name: 'Michael Foster', role: 'Co-founder', avatar: '/demo/avatar-4.svg' }
		},
		{
			title: 'One set of tokens for your app and your site',
			href: '#posts/tokens',
			description:
				'Why our landing page and our product share a theme file, and what it saved us in the last redesign.',
			image: '/demo/post-2.svg',
			date: 'Mar 10, 2026',
			category: 'Engineering',
			author: { name: 'Lindsay Walton', role: 'Front-end developer', avatar: '/demo/avatar-5.svg' }
		},
		{
			title: 'Dark mode without the second sprint',
			href: '#posts/dark-mode',
			description: 'Semantic colors, solid surfaces and shadows that hold up on both backgrounds.',
			image: '/demo/post-3.svg',
			date: 'Feb 12, 2026',
			category: 'Design',
			author: { name: 'Tom Cook', role: 'Director of product', avatar: '/demo/avatar-6.svg' }
		}
	];
</script>

<Posts.Root
	variant="cover"
	title="From the blog"
	description="Notes on building calm, consistent interfaces."
	{posts}
/>
