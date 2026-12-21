// The dialog panel: centered, 28px padding and gaps, springs in. Taller than the window, it scrolls,
// 16px from the window's edges. Shared by Dialog and Alert dialog.
export const dialogPanel =
	'fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100svh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-(--card-padding) overflow-y-auto rounded-dialog glass-thick p-(--card-padding) text-subhead text-popover-foreground outline-none sm:max-w-md data-open:animate-in data-open:duration-500 data-open:ease-spring data-open:fade-in-0 data-open:zoom-in-90 data-open:slide-in-from-bottom-4 data-closed:animate-out data-closed:duration-200 data-closed:ease-glass data-closed:fade-out-0 data-closed:zoom-out-95';
