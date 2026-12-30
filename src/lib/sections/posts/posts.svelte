<script lang="ts" module>
	import type { ImageSource } from '#lib/internal/image.js';

	export type Post = {
		title: string;
		/** Where the post opens. With one, the whole post is clickable. */
		href?: string;
		/** A short summary under the title. */
		description?: string;
		/**
		 * Image URL, or an object with `src`, `srcset`, `sizes` and so on. Loads lazily; for one
		 * visible as the page opens, pass an object with `loading: 'eager'`.
		 */
		image?: ImageSource;
		/** Alt text for the image; leave empty when it is decorative. */
		imageAlt?: string;
		/** Formatted date, e.g. "Mar 16, 2026". */
		date?: string;
		/** Shown as a badge beside the date. */
		category?: string;
		/** Extra details after the description, e.g. a salary and a location for a job. */
		details?: string[];
		/** Each part is shown only when given. */
		author?: { name?: string; role?: string; avatar?: string };
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Badge from '#lib/components/badge/badge.svelte';
	import Link from '#lib/components/link/link.svelte';
	import Person from '#lib/internal/person.svelte';
	import * as Avatar from '#lib/components/avatar/index.js';
	import Image from '#lib/internal/image.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/**
		 * The layout. `grid`: image above the text, up to three a row. `cover`: the image fills the
		 * card and the date, author and title sit on it. `list`: one post per row, image beside
		 * the text, or text only for posts without an image (job openings, changelogs).
		 */
		variant?: 'grid' | 'cover' | 'list';
		/** Put each post on a glass card. `cover` posts are always cards. */
		card?: boolean;
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		posts: Post[];
		/** Under the posts, e.g. a "View all posts" link. */
		actions?: Snippet;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single post is rendered. */
		item?: Snippet<[Post]>;
		/** The section's id, to link to it: `#posts`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'grid',
		card = false,
		eyebrow,
		title,
		description,
		posts,
		actions,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const hasHeader = $derived(!!(eyebrow || title || description));
	const reading = 'mx-auto w-full max-w-(--reading-width)';
	const surface = 'rounded-card glass';
	// The list and a lone post are one centered column at the reading width; more posts fill the
	// container.
	const cols = $derived(
		variant === 'list'
			? reading
			: [reading, 'sm:grid-cols-2', 'sm:grid-cols-2 lg:grid-cols-3'][Math.min(posts.length, 3) - 1]
	);
	// Cards sit closer together than plain posts. Plain list rows are split by a rule, with half
	// the plain gap on each side of it.
	const gap = $derived(
		card || variant === 'cover'
			? 'gap-6'
			: variant === 'list'
				? 'divide-y divide-glass-edge'
				: 'gap-12'
	);
	// An image inside a padded card nests its corners: the card's radius minus the padding.
	const nested = 'rounded-[calc(var(--radius-card)-var(--card-padding))]';
</script>

<!-- With an href, the title links the post; its ::after stretches over the whole post, so all of
     it is clickable. -->
{#snippet heading(post: Post)}
	<h3 class="text-headline">
		{#if post.href}
			<Link
				href={post.href}
				variant="subtle"
				class="after:absolute after:inset-0 after:rounded-[inherit]"
			>
				{post.title}
			</Link>
		{:else}
			{post.title}
		{/if}
	</h3>
{/snippet}

{#snippet meta(post: Post)}
	{#if post.date || post.category}
		<div class="flex items-center gap-3 text-footnote text-muted-foreground">
			{#if post.date}<span>{post.date}</span>{/if}
			{#if post.category}<Badge variant="secondary">{post.category}</Badge>{/if}
		</div>
	{/if}
{/snippet}

<!-- Meta, title, description and details: the text of a grid or list post. -->
{#snippet body(post: Post)}
	<div class="flex flex-col gap-3">
		{@render meta(post)}
		<div class="flex flex-col gap-2">
			{@render heading(post)}
			{#if post.description}
				<p class="text-subhead leading-relaxed text-muted-foreground">{post.description}</p>
			{/if}
		</div>
		{#if post.details?.length}
			<p class="flex flex-wrap items-center gap-x-2 text-subhead text-muted-foreground">
				{#each post.details as detail, i (i)}
					{#if i > 0}<span aria-hidden="true">·</span>{/if}
					<span class={cn(i === 0 && 'font-medium text-foreground')}>{detail}</span>
				{/each}
			</p>
		{/if}
	</div>
{/snippet}

{#snippet grid(post: Post)}
	<article
		class={cn(
			'relative flex flex-col gap-6',
			card && [surface, 'overflow-hidden', post.href && 'hover:tint']
		)}
	>
		{#if post.image}
			<Image
				source={post.image}
				alt={post.imageAlt ?? ''}
				class={cn('aspect-3/2 w-full bg-fill object-cover', !card && 'rounded-card')}
			/>
		{/if}
		<div
			class={cn(
				'flex flex-1 flex-col gap-6',
				card && 'px-(--card-padding) pb-(--card-padding)',
				card && !post.image && 'pt-(--card-padding)'
			)}
		>
			{@render body(post)}
			{#if post.author}
				<div class="mt-auto"><Person {...post.author} /></div>
			{/if}
		</div>
	</article>
{/snippet}

<!-- The text sits on the image's darkest part: a scrim of the dark theme's background, so the
     text uses the dark theme's colors in either mode. -->
{#snippet cover(post: Post)}
	<article
		class={cn(
			'group/cover relative isolate flex aspect-4/5 flex-col justify-end overflow-hidden',
			surface
		)}
	>
		{#if post.image}
			<Image
				source={post.image}
				alt={post.imageAlt ?? ''}
				class="absolute inset-0 -z-10 size-full bg-fill object-cover"
			/>
		{/if}
		{#if post.href}
			<!-- The image covers the card's own surface, so the hover tint goes over the image: light in
			     either mode, since the image's bottom is dark. -->
			<div
				class="dark absolute inset-0 -z-10 transition-colors duration-200 group-hover/cover:tint"
			></div>
		{/if}
		<div
			class="dark flex flex-col gap-3 bg-linear-to-t from-background via-background/80 to-transparent p-(--card-padding) pt-24 text-foreground"
		>
			<div class="flex flex-wrap items-center gap-x-2 gap-y-2 text-footnote text-muted-foreground">
				{#if post.date}<span>{post.date}</span>{/if}
				{#if post.date && (post.author?.name || post.author?.avatar)}
					<span aria-hidden="true">·</span>
				{/if}
				{#if post.author?.name || post.author?.avatar}
					<span class="flex items-center gap-2">
						{#if post.author.avatar}
							<Avatar.Root size="sm"><Avatar.Image src={post.author.avatar} alt="" /></Avatar.Root>
						{/if}
						{post.author.name}
					</span>
				{/if}
			</div>
			{@render heading(post)}
		</div>
	</article>
{/snippet}

{#snippet row(post: Post)}
	<article
		class={cn(
			'relative flex flex-col gap-8 sm:flex-row',
			card
				? [surface, 'p-(--card-padding)', post.href && 'hover:tint']
				: 'py-6 first:pt-0 last:pb-0'
		)}
	>
		{#if post.image}
			<Image
				source={post.image}
				alt={post.imageAlt ?? ''}
				class={cn(
					'aspect-3/2 w-full shrink-0 bg-fill object-cover sm:aspect-square sm:w-56',
					card ? nested : 'rounded-card'
				)}
			/>
		{/if}
		<div class="flex flex-1 flex-col gap-6">
			{@render body(post)}
			{#if post.author}<Person {...post.author} />{/if}
		</div>
	</article>
{/snippet}

<Section {id} {tone} {spacing} class={className} data-slot="posts" data-variant={variant}>
	{#if hasHeader}<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />{/if}
	<div class={cn('grid', gap, cols)}>
		{#each posts as post, i (i)}
			{#if item}
				{@render item(post)}
			{:else if variant === 'cover'}
				{@render cover(post)}
			{:else if variant === 'list'}
				{@render row(post)}
			{:else}
				{@render grid(post)}
			{/if}
		{/each}
	</div>
	{#if actions}
		<div class="mt-16 flex flex-wrap justify-center gap-3">{@render actions()}</div>
	{/if}
</Section>
