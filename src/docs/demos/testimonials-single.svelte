<script lang="ts">
	import { Testimonials, type Testimonial } from '#lib';

	const testimonials: Testimonial[] = [
		{
			quote:
				'We replaced three component libraries with this one. Our app, our docs and our landing pages now share one set of tokens, and shipping a new page takes an afternoon.',
			name: 'Judith Black',
			role: 'CEO, Workcation',
			avatar: '/demo/avatar-5.svg',
			rating: 5
		}
	];
</script>

<Testimonials.Root variant="single" {testimonials} />
