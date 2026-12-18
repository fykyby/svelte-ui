<script lang="ts">
	import { Testimonials, type Testimonial } from '#lib';

	const testimonials: Testimonial[] = [
		{
			quote:
				'We rebuilt our dashboard in a week. Every table and chart looked right on the first try.',
			name: 'Leslie Alexander',
			role: 'Engineering lead, Northwind',
			avatar: '/demo/avatar-1.svg'
		},
		{
			quote:
				'Dark mode used to be a sprint of its own. Here it just works, down to the shadows and the charts.',
			name: 'Lindsay Walton',
			role: 'Designer, Fieldnote',
			avatar: '/demo/avatar-2.svg'
		},
		{
			quote: 'Our marketing site and our app finally look like the same product.',
			name: 'Whitney Francis',
			role: 'Founder, Parcel',
			avatar: '/demo/avatar-3.svg'
		}
	];
</script>

<Testimonials.Root card eyebrow="Testimonials" title="Loved by product teams" {testimonials} />
