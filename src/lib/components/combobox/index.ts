import Root from './combobox.svelte';
import Input from './combobox-input.svelte';
import Content from './combobox-content.svelte';
import Empty from './combobox-empty.svelte';

// The list's parts are Select's: Bits UI shares them between the two.
export { Item, Group, GroupHeading, Separator } from '#lib/components/select/index.js';

export {
	Root,
	Input,
	Content,
	Empty,
	//
	Root as Combobox
};
