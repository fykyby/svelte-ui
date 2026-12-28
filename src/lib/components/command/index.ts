import Root from './command.svelte';
import Dialog from './command-dialog.svelte';
import Input from './command-input.svelte';
import List from './command-list.svelte';
import Empty from './command-empty.svelte';
import Group from './command-group.svelte';
import Item from './command-item.svelte';
import LinkItem from './command-link-item.svelte';
import Separator from './command-separator.svelte';

// The same as Dropdown menu's. It only shows the keys: the app listens for them itself.
export { Shortcut } from '#lib/components/dropdown-menu/index.js';

export {
	Root,
	Dialog,
	Input,
	List,
	Empty,
	Group,
	Item,
	LinkItem,
	Separator,
	//
	Root as Command,
	Dialog as CommandDialog,
	Input as CommandInput,
	List as CommandList,
	Empty as CommandEmpty,
	Group as CommandGroup,
	Item as CommandItem,
	LinkItem as CommandLinkItem,
	Separator as CommandSeparator
};
