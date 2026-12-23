/**
 * The block at the top of the window, by its id: the last of `ids` scrolled past the header, or the
 * last one of all at the end of the page. Call it while a component initializes.
 */
export function scrollSpy(ids: () => string[]) {
	let current = $state('');
	$effect(() => {
		const list = ids();
		current = '';
		if (!list.length) return;
		let frame = 0;
		const update = () => {
			frame = 0;
			const { scrollHeight, clientHeight } = document.documentElement;
			const atEnd = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 1;
			const passed = list.findLast((id) => {
				const el = document.getElementById(id);
				return el && el.getBoundingClientRect().top <= 120;
			});
			current = (atEnd ? list.at(-1) : passed) ?? list[0];
		};
		const schedule = () => (frame ||= requestAnimationFrame(update));
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			cancelAnimationFrame(frame);
		};
	});
	return {
		get current() {
			return current;
		}
	};
}
