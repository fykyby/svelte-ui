Sections are full-width page blocks (Hero, Features, Pricing, CTA…). They all take content the same way.

## Content

- **Text** (`eyebrow`, `title`, `description`) is a string, or a snippet for a badge, link or emphasis.
- **Areas of markup** (`actions`, `media`, `brand`) are snippets.
- **Repeated items** (features, plans, posts, questions, footer columns) are typed arrays: `Feature`, `Plan`, `Post`, `Question`, `Stat`, `Testimonial`, `FooterColumn`. An `item` snippet overrides how one renders.
- **Layout is `variant`.** Options that combine with any layout, like a card surface or `reverse`, are their own props.
- **Everything is optional** except what a section can't exist without (a quote, a post's title, a stat's value and label). Leave a part out and nothing renders in its place, so don't pass empty strings or placeholders. A missing avatar or image just isn't shown.

## Images

Images in `Post`, `Step` and `GalleryImage` are a URL, or an object with `src` plus `srcset`, `sizes`, `width`, `height`, `loading`, `fetchpriority` or `decoding`. They load lazily. For images visible as the page opens, pass `loading: 'eager'`, or they show up later than they could.

```ts
const post: Post = {
	title: 'Launch day',
	image: {
		src: '/launch-800.webp',
		srcset: '/launch-400.webp 400w, /launch-800.webp 800w',
		sizes: '(min-width: 1024px) 400px, 100vw'
	}
};
```

## Links to a section

Give a section an `id` to link to it from a menu or a button:

```svelte
<Header.NavLink href="#pricing">Pricing</Header.NavLink>

<Pricing.Root id="pricing" {plans} />
```

## Spacing

Stack sections directly; each one brings its own vertical padding. Set `spacing="compact"` for about half of it, like logos right under a hero, or `spacing="none"` to set it yourself.

## Your own sections

Build on `Section.Root` and `Section.Header`, so they match the kit's.
