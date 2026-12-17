import { tv } from '#lib/utils.js';

/** Top-level triggers and links: Header.NavLink's pill, also highlighted while its menu is open. */
export const triggerVariants = tv({
	base: 'group/navigation-menu-trigger inline-flex items-center gap-1 rounded-control px-3.5 py-2 text-subhead whitespace-nowrap text-muted-foreground focus-ring transition-colors duration-200 ease-glass outline-none hover:bg-fill hover:text-foreground data-active:font-medium data-active:text-foreground data-[state=open]:bg-fill data-[state=open]:text-foreground'
});
