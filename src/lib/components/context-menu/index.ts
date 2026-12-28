import Root from './context-menu.svelte';
import Trigger from './context-menu-trigger.svelte';
import Content from './context-menu-content.svelte';

// The items are the same parts as DropdownMenu's: Bits UI shares them between the two.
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
	Trigger,
	Content,
	//
	Root as ContextMenu
};
