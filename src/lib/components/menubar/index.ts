import Root from './menubar.svelte';
import Menu from './menubar-menu.svelte';
import Trigger from './menubar-trigger.svelte';
import Content from './menubar-content.svelte';

// The menus' contents are the same parts as DropdownMenu's: Bits UI shares them between the two.
export {
	Item,
	CheckboxItem,
	CheckboxGroup,
	RadioGroup,
	RadioItem,
	Group,
	GroupHeading,
	Label,
	Separator,
	Shortcut,
	Sub,
	SubTrigger,
	SubContent
} from '#lib/components/dropdown-menu/index.js';

export {
	Root,
	Menu,
	Trigger,
	Content,
	//
	Root as Menubar
};
